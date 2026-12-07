// Turns what editors write in Pages CMS into finished article HTML (used by astro.config.mjs).
//
// The "/" menu of the article editor (.pages.yml → snippets) inserts a few simple blocks; these plugins give
// them their final form, so editors never deal with fonts, sizes or alignment by hand:
//   <div class="anh-2-cot">  two (or more) photos side by side          → a grid of photos
//   <div class="anh-nho">    a smaller photo, centred                    → narrower photo
//   <div class="can-giua"> / <div class="can-phai">  centred / right-aligned text
//   <aside class="luu-y">    a highlighted note ("Lưu ý kỹ thuật")
//   <details><summary>       a question and its answer                  → accordion + FAQ data for Google / AI
//   <div class="video-youtube">https://youtube.com/…</div>                → embedded video
// A photo followed by a line in italics (or a photo with a title) becomes a photo with its caption
// (<figure><figcaption>), and a photo inserted without a description gets the article title as its alt text.

/** @typedef {{ type: string, tagName?: string, properties?: Record<string, any>, children?: Node[], value?: string }} Node */

/** @param {Node} n @returns {string} */
const text = (n) => (n.type === 'text' ? n.value || '' : (n.children || []).map(text).join(''));
/** @param {Node} n @param {string} c */
const hasClass = (n, c) => {
  const cls = n.properties?.className;
  return Array.isArray(cls) ? cls.includes(c) : typeof cls === 'string' && cls.split(/\s+/).includes(c);
};
/** @param {Node} n */
const isEl = (n, tag = '') => n?.type === 'element' && (!tag || n.tagName === tag);
/** @param {Node} n */
const blank = (n) => n.type === 'text' && !(n.value || '').trim();
/** Element children, ignoring whitespace. @param {Node} n */
const kids = (n) => (n.children || []).filter((c) => !blank(c));

/** @param {string} s */
export const youtubeId = (s) =>
  (s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/) || [])[1] || null;

/** @param {Node[]} children @returns {Node} */
const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });

/** A paragraph holding only one photo (and maybe a link around it). @param {Node} p */
const lonePhoto = (p) => {
  if (!isEl(p, 'p')) return null;
  const k = kids(p);
  if (k.length !== 1) return null;
  if (isEl(k[0], 'img')) return k[0];
  if (isEl(k[0], 'a') && kids(k[0]).length === 1 && isEl(kids(k[0])[0], 'img')) return k[0];
  return null;
};
/** A paragraph that is only a caption: one italic run. @param {Node} p */
const captionOf = (p) => {
  if (!isEl(p, 'p')) return null;
  const k = kids(p);
  return k.length === 1 && isEl(k[0], 'em') && text(k[0]).trim() ? k[0].children : null;
};

/** Photo (+ caption) as a <figure>. @param {Node} photo @param {Node[] | null} caption */
function figure(photo, caption) {
  const img = isEl(photo, 'img') ? photo : kids(photo)[0];
  const title = img.properties?.title;
  if (!caption && typeof title === 'string' && title.trim()) caption = [{ type: 'text', value: title.trim() }];
  if (img.properties) delete img.properties.title;
  return el('figure', { className: ['anh'] }, [photo, ...(caption ? [el('figcaption', {}, caption)] : [])]);
}

/** Every photo inside a block, as figures (for the photo grid). @param {Node} n @returns {Node[]} */
function photosIn(n) {
  const out = [];
  const k = kids(n);
  for (let i = 0; i < k.length; i++) {
    const c = k[i];
    if (isEl(c, 'figure')) { out.push(c); continue; }
    const one = lonePhoto(c);
    if (one) { const cap = k[i + 1] && captionOf(k[i + 1]); out.push(figure(one, cap)); if (cap) i++; continue; }
    if (isEl(c, 'img')) { out.push(figure(c, null)); continue; }
    if (c.children) out.push(...photosIn(c));
  }
  return out;
}

const PLACEHOLDER = /\[[^\]\n]{1,80}\]/g;
/** @param {Node} n */
const isBlock = (n) => (isEl(n, 'div') && ['anh-nho', 'can-giua', 'can-phai', 'video-youtube', 'anh-2-cot'].some((c) => hasClass(n, c)))
  || (isEl(n, 'aside') && hasClass(n, 'luu-y')) || isEl(n, 'details');
/** Nothing but "[…]" guidance (and the "Lưu ý:" label) inside, and no photo. @param {Node} n */
const unfilled = (n) => {
  /** @param {Node} x @returns {boolean} */
  const hasImg = (x) => isEl(x, 'img') || (x.children || []).some(hasImg);
  if (hasImg(n)) return false;
  if (isEl(n, 'details')) {
    const sum = kids(n).find((k) => isEl(k, 'summary'));
    if (!sum || !text(sum).replace(PLACEHOLDER, '').trim()) return true;
  }
  return !text(n).replace(PLACEHOLDER, '').replace(/^\s*Lưu ý\s*:?/i, '').trim();
};

/** Article blocks and photo captions (see the comment at the top). */
export function rehypeArticleBlocks() {
  /** @param {Node} tree @param {{ data?: any }} file */
  return (tree, file) => {
    const title = String(file?.data?.astro?.frontmatter?.title || '').trim();
    /** @param {Node} node */
    const walk = (node) => {
      if (!node.children) return;
      const out = [];
      const k = node.children;
      for (let i = 0; i < k.length; i++) {
        const c = k[i];
        // Video: the block holds a YouTube address.
        if (isEl(c, 'div') && hasClass(c, 'video-youtube')) {
          const id = youtubeId(text(c));
          if (id) out.push(el('div', { className: ['video-embed'] }, [el('iframe', {
            src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, title: title ? `Video: ${title}` : 'Video',
            loading: 'lazy', allow: 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
            allowFullScreen: true, referrerPolicy: 'strict-origin-when-cross-origin',
          })]));
          continue;
        }
        // A block inserted from the "/" menu but never filled in (only its [hướng dẫn] left) is not published.
        if (isBlock(c) && unfilled(c)) continue;
        // Photos side by side.
        if (isEl(c, 'div') && hasClass(c, 'anh-2-cot')) {
          const photos = photosIn(c);
          if (photos.length) out.push(el('div', { className: ['anh-2-cot', `anh-2-cot--${Math.min(photos.length, 4)}`] }, photos));
          continue;
        }
        // Photo + italic caption line (or a photo with a title) → figure.
        const photo = node.tagName !== 'figure' && lonePhoto(c);
        if (photo) {
          let j = i + 1;
          while (j < k.length && blank(k[j])) j++;
          const cap = k[j] ? captionOf(k[j]) : null;
          out.push(figure(photo, cap));
          if (cap) i = j;
          continue;
        }
        walk(c);
        out.push(c);
      }
      node.children = out;
    };
    walk(tree);
    // Photos without a description: the article title describes them for Google and screen readers.
    /** @param {Node} n */
    const alt = (n) => {
      if (isEl(n, 'img') && n.properties && !String(n.properties.alt || '').trim() && title) n.properties.alt = title;
      (n.children || []).forEach(alt);
    };
    alt(tree);
  };
}

/**
 * Questions and answers written with the "Hỏi – đáp" block (<details><summary>), read from the article's
 * Markdown, for the FAQPage data in the article page.
 * @param {string} body
 * @returns {{ q: string, a: string }[]}
 */
export function faqFromMarkdown(body) {
  const plain = (s) => s
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`#>]+/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const out = [];
  for (const m of (body || '').matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)) {
    const q = plain(m[1]);
    const a = plain(m[2]);
    if (q && a && !/^\[.*\]$/.test(q)) out.push({ q, a });
  }
  return out;
}
