// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { readFileSync } from 'node:fs';
import oldLinks from './scripts/old-links.mjs';
import keepWords from './scripts/keep-words.mjs';
import pruneUploads from './scripts/prune-uploads.mjs';
import rehypeRaw from 'rehype-raw';
import { rehypeArticleBlocks } from './scripts/article-html.mjs';
import { parse as parseYaml } from 'yaml';
import { readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

// SITE_URL / BASE_PATH are set by the deploy workflow (e.g. GitHub Pages serves
// the site under /<repo>/). Locally the site lives at the root.
const base = process.env.BASE_PATH || '/';

/** Resized copies made by scripts/optimize-images.mjs (src/generated/images.json), read when articles render. */
/** @type {Record<string, { w: number, h: number, variants: { w: number, path: string }[] }> | null} */
let manifest = null;
/** @returns {Record<string, { w: number, h: number, variants: { w: number, path: string }[] }>} */
const sized = () => {
  if (manifest) return manifest;
  try { manifest = JSON.parse(readFileSync('src/generated/images.json', 'utf8')); } catch { manifest = {}; }
  return manifest ?? {};
};

/**
 * A photo inserted in an article from the CMS (/uploads/x.jpg, often a 2–3 MB original) is served as its
 * compressed WebP copy at most 1600 px wide, with smaller copies for phones (srcset), so editors can
 * upload photos straight from the camera without slowing the page.
 */
function rehypeArticlePhotos() {
  /** @param {any} node */
  const walk = (node) => {
    if (node.tagName === 'img' && typeof node.properties?.src === 'string') {
      const m = sized()[node.properties.src];
      if (m?.variants?.length) {
        const best = [...m.variants].filter((v) => v.w <= 1600).pop() || m.variants[0];
        node.properties.src = best.path;
        const pre = base.replace(/\/$/, '');
        node.properties.srcSet = m.variants.filter((v) => v.w <= 1600).map((v) => `${pre}${v.path} ${v.w}w`).join(', ') || undefined;
        node.properties.sizes = '(max-width: 767px) 92vw, 780px';
        node.properties.width = best.w;
        node.properties.height = Math.round((m.h / m.w) * best.w);
      } else if (m?.w && m?.h) {
        // Archive photo served as it is: its size lets the browser reserve the space (no jump while reading).
        node.properties.width ??= m.w;
        node.properties.height ??= m.h;
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

/** Prefix root-relative image/link URLs written by the CMS (/uploads/…) with the deploy base path. */
function rehypeBasePath() {
  const prefix = base.replace(/\/$/, '');
  /** @param {unknown} v */
  const fix = (v) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && prefix && !v.startsWith(prefix + '/') ? prefix + v : v);
  /** @param {any} node */
  const walk = (node) => {
    if (node.properties) {
      if ('src' in node.properties) node.properties.src = fix(node.properties.src);
      if ('href' in node.properties) node.properties.href = fix(node.properties.href);
      // Photos inside articles load as they scroll into view.
      if (node.tagName === 'img') { node.properties.loading = 'lazy'; node.properties.decoding = 'async'; }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

/**
 * Drops placeholder text the design left in articles ("[Nội dung bài viết]", "[Trích dẫn …]") so it never
 * reaches the public page: a paragraph that is only a placeholder is removed, a "[Nội dung mẫu]" lead-in is cut,
 * and a blockquote left empty is removed.
 */
function rehypeDropPlaceholders() {
  const PH = /\[[^\]\n]{1,80}\]/;
  /** @param {any} n */
  const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
  /** @param {any} n */
  const onlyPlaceholder = (n) => {
    const t = text(n).replace(/[“”"'—–\-\s]/g, ' ').trim();
    return t !== '' && t.replace(new RegExp(PH.source, 'g'), '').trim() === '';
  };
  /** @param {any} node */
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.filter((/** @type {any} */ ch) => {
      if (ch.type === 'element' && ['p', 'li', 'figcaption'].includes(ch.tagName) && onlyPlaceholder(ch)) return false;
      if (ch.type === 'text') ch.value = ch.value.replace(/^\s*\[Nội dung mẫu\]\s*/, '');
      walk(ch);
      if (ch.type === 'element' && ch.tagName === 'blockquote' && !text(ch).trim()) return false;
      return true;
    });
  };
  return walk;
}

/**
 * Publication date of each article (/tin-tuc/<file>/ → date), for <lastmod> in the sitemap: Google and Bing
 * re-read new and changed articles first.
 */
function articleDates() {
  /** @type {Map<string, string>} */
  const dates = new Map();
  /** @param {string} dir */
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!e.name.endsWith('.md')) continue;
      try {
        const fm = readFileSync(p, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1];
        const d = fm ? parseYaml(fm)?.date : null;
        const iso = d ? new Date(d).toISOString() : '';
        if (iso && !iso.startsWith('Invalid')) dates.set(`/tin-tuc/${basename(e.name, '.md')}/`, iso);
      } catch { /* unreadable front matter: no date */ }
    }
  };
  try { walk('src/content/news'); } catch { /* no articles */ }
  return dates;
}
/** @type {Record<string, string>} */
const DUPLICATES = JSON.parse(readFileSync('src/content/news-duplicates.json', 'utf8'));
const DATES = articleDates();
/** Newest article date: the date of the news list pages and the home page. */
const NEWEST = [...DATES.values()].sort().pop();

export default defineConfig({
  site: process.env.SITE_URL,
  // Sitemap only when the public URL is known (CI); internal tools stay out of it.
  integrations: [
    ...(process.env.SITE_URL ? [sitemap({
      // Articles imported twice point to the other copy (canonical), so only that one is listed.
      filter: (page) => !/\/(quan-tri|admin)\//.test(page) && !((page.replace(/\/$/, '').split('/').pop() ?? '') in DUPLICATES),
      serialize(item) {
        const p = new URL(item.url).pathname.replace(base.replace(/\/$/, ''), '') || '/';
        const last = DATES.get(p) || (p === '/' || p.startsWith('/tin-tuc/') ? NEWEST : undefined);
        return last ? { ...item, lastmod: last } : item;
      },
    })] : []),
    oldLinks({ base }), keepWords(), pruneUploads({ base }),
  ],
  base,
  // rehype-raw first: HTML written in articles (blocks from the editor's "/" menu, old imported articles) becomes
  // regular elements, so the plugins below see and fix it like the rest of the text.
  markdown: { processor: unified({ rehypePlugins: [rehypeRaw, rehypeArticleBlocks, rehypeArticlePhotos, rehypeBasePath, rehypeDropPlaceholders] }) },
  // Pages are emitted as /slug/index.html so links stay clean (/ve-tien-nong/).
  trailingSlash: 'always',
  build: { format: 'directory' },
});
