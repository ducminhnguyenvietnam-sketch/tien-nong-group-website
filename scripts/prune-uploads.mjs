// Leaves out of the published site the original uploads that no page uses.
//
// Pages show photos as the resized WebP copies made by scripts/optimize-images.mjs (/_img/…), so many
// 2–8 MB originals in public/uploads are never requested by a visitor: old photos that were replaced, and
// photos only ever shown through their resized copies. They stay in the repository (Pages CMS and the
// on-site photo editor work from there); they are just not uploaded to the hosting, which keeps the site
// well under the GitHub Pages size limit (1 GB) and makes each deploy faster.
//
// A file is kept if its address (/uploads/…) appears anywhere in the built HTML, CSS, JS, JSON, XML or text,
// written plainly, URL-encoded or HTML-escaped. PRUNE_UPLOADS=0 turns this off.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TEXT = /\.(html|css|js|mjs|json|xml|txt|webmanifest|svg)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p))); else out.push(p);
  }
  return out;
}

const unescapeHtml = (s) => s.replace(/&(amp|quot|#39|#x27|apos|lt|gt|#x2F|#47);/gi, (m, k) => ({
  amp: '&', quot: '"', '#39': "'", '#x27': "'", apos: "'", lt: '<', gt: '>', '#x2f': '/', '#47': '/',
})[k.toLowerCase()] ?? m);

export default function pruneUploads({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');
  return {
    name: 'prune-uploads',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        if (process.env.PRUNE_UPLOADS === '0') return;
        const out = fileURLToPath(dir);
        const uploadsDir = path.join(out, 'uploads');
        const uploads = await walk(uploadsDir);
        if (!uploads.length) return;
        // "/uploads/…" addresses of the published files (without the base path).
        const known = new Map(uploads.map((f) => ['/' + path.relative(out, f).split(path.sep).join('/'), f]));
        const used = new Set();
        const lookFor = `${prefix}/uploads/`;
        const collect = (raw) => {
          for (const t of new Set([raw, unescapeHtml(raw)])) {
            let i = t.indexOf(lookFor);
            while (i !== -1) {
              const chunk = t.slice(i + prefix.length, i + prefix.length + 400);
              let dec = chunk;
              try { dec = decodeURI(chunk); } catch { /* partial escape at the cut */ }
              for (const whole of new Set([chunk, dec])) {
                // The address ends at a quote, bracket, line break, "?" or "#"; a space or comma may end it too
                // (srcset lists), or be part of the file name, so every such cut is tried.
                const c = whole.split(/["'<>()\n\r\t?#\\]/)[0];
                if (known.has(c)) used.add(c);
                for (let j = 0; j < c.length; j++) if ((c[j] === ' ' || c[j] === ',') && known.has(c.slice(0, j))) used.add(c.slice(0, j));
              }
              i = t.indexOf(lookFor, i + lookFor.length);
            }
          }
        };
        for (const f of await walk(out)) {
          if (!TEXT.test(f) || f.startsWith(uploadsDir + path.sep)) continue;
          collect(await fs.readFile(f, 'utf8'));
        }
        let n = 0, bytes = 0;
        for (const [addr, f] of known) {
          if (used.has(addr)) continue;
          bytes += (await fs.stat(f)).size;
          await fs.rm(f);
          n++;
        }
        logger.info(`${n} ảnh gốc không trang nào dùng được bỏ khỏi bản đăng web (${(bytes / 1e6).toFixed(0)} MB)`);
      },
    },
  };
}
