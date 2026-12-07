import type { APIRoute } from 'astro';
import { CATEGORIES, getNews, isArticle, isPress, newsUrl } from '../../lib/news';
import { asset } from '../../lib/routes';

/**
 * RSS feed of the 50 newest articles (/tin-tuc/rss.xml): news readers, Google News, Bing, Zalo / Facebook tools
 * and AI search engines use it to find new articles within hours instead of waiting for the next crawl.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => (site ? new URL(p, site).href : p);
  const items = (await getNews())
    .filter((e) => isArticle(e) && !isPress(e) && e.data.date)
    .sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime())
    .slice(0, 50);
  const newest = items[0]?.data.date ?? new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Tin tức Tiến Nông Group</title>
<link>${esc(abs(asset('/tin-tuc/')))}</link>
<atom:link href="${esc(abs(asset('/tin-tuc/rss.xml')))}" rel="self" type="application/rss+xml" />
<description>Tin tức, kiến thức nông nghiệp và mô hình hiệu quả từ Tiến Nông Group — hơn 30 năm khoa học phụng sự nhà nông.</description>
<language>vi</language>
<lastBuildDate>${newest.toUTCString()}</lastBuildDate>
${items.map((e) => `<item>
<title>${esc(e.data.title)}</title>
<link>${esc(abs(newsUrl(e)))}</link>
<guid isPermaLink="true">${esc(abs(newsUrl(e)))}</guid>
<pubDate>${e.data.date!.toUTCString()}</pubDate>
<category>${esc(CATEGORIES[e.data.category] ?? '')}</category>
${e.data.summary ? `<description>${esc(e.data.summary)}</description>` : ''}
${e.data.cover?.src ? `<enclosure url="${esc(abs(asset(e.data.cover.src)))}" type="${/\.png$/i.test(e.data.cover.src) ? 'image/png' : /\.webp$/i.test(e.data.cover.src) ? 'image/webp' : 'image/jpeg'}" length="0" />` : ''}
</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
