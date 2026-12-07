// Tells Bing (and through it ChatGPT search and Copilot), Cốc Cốc, Yandex, Naver and Seznam right after each
// deploy which pages are new or changed, using IndexNow (https://www.indexnow.org). A new article is then
// usually found within minutes instead of days. Google does not use IndexNow; it reads the sitemap.
//
// Run by the deploy workflows after the site is uploaded:  node scripts/indexnow.mjs
//   SITE_URL   address of the live site (https://tiennong.vn)
//   BEFORE     commit the push started from (github.event.before); otherwise the previous commit
//   NOINDEX=1  site kept out of search engines: nothing is sent
//   DRY_RUN=1  only print the addresses (for testing)
// The key below is public by design: the same text is published at /<key>.txt to prove the site is ours.
// Never fails the deploy: problems are only reported.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const KEY = '83d96a08b8f7d1bea7f37f622382c735';
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
const note = (m) => console.log(`[indexnow] ${m}`);

/** Address of the page made from a content file, or null. */
function pageFor(file) {
  let m = file.match(/^src\/content\/news\/(?:.*\/)?([^/]+)\.md$/);
  if (m) return `/tin-tuc/${m[1]}/`;
  m = file.match(/^src\/content\/products\/([^/]+)\.md$/);
  if (m) return `/san-pham/${m[1]}/`;
  m = file.match(/^src\/content\/pages\/([^/]+)\.json$/);
  if (m) return { 'trang-chu': '/', 'chi-tiet-san-pham': '/san-pham/', 'van-hoa-doanh-nghiep': '/ve-tien-nong/van-hoa-doanh-nghiep/', 'xanh-hoa-truong-sa': '/phat-trien-ben-vung/xanh-hoa-truong-sa/' }[m[1]] ?? `/${m[1]}/`;
  return null;
}

async function main() {
  if (!site || process.env.NOINDEX === '1') return note('bỏ qua (chưa có SITE_URL hoặc đang ẩn khỏi Google)');
  const host = new URL(site).host;
  if (/github\.io$|localhost/.test(host)) return note(`bỏ qua bản xem thử ${host}`);
  if (!fs.existsSync(path.join('public', `${KEY}.txt`))) return note('thiếu tệp khoá trong public/');

  let changed = [];
  const before = /^[0-9a-f]{40}$/.test(process.env.BEFORE || '') && !/^0+$/.test(process.env.BEFORE) ? process.env.BEFORE : 'HEAD~1';
  try { changed = execSync(`git diff --name-only ${before} HEAD`, { encoding: 'utf8' }).split('\n').filter(Boolean); }
  catch { note('không đọc được danh sách tệp thay đổi, chỉ báo trang chủ'); }

  const paths = new Set(changed.map(pageFor).filter(Boolean));
  // A new or changed article also changes the news list and the home page's "latest news" block.
  if ([...paths].some((p) => p.startsWith('/tin-tuc/'))) { paths.add('/tin-tuc/'); paths.add('/'); }
  // Deleted files: their page is gone, which search engines should also learn about.
  if (!paths.size) return note('không có trang nội dung nào thay đổi');
  const urlList = [...paths].slice(0, 1000).map((p) => `${site}${p}`);

  if (process.env.DRY_RUN === '1') return note(`(thử) sẽ báo ${urlList.length} địa chỉ:\n  ${urlList.join('\n  ')}`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList }),
  });
  note(`${res.status} ${res.statusText} — đã báo ${urlList.length} địa chỉ:\n  ${urlList.join('\n  ')}`);
}

main().catch((e) => note(`lỗi (không ảnh hưởng việc đăng web): ${e.message}`));
