/**
 * Shared pieces of structured data (JSON-LD) for Google, Bing and AI assistants. The company itself is
 * described once, in Layout.astro, under the id "<site>/#organization"; pages point to it with orgRef()
 * instead of repeating it, so every article and product is tied to the same verified company.
 */
import { asset } from './routes';

/** Reference to the Organization described in Layout.astro. */
export const orgRef = (site?: URL) => (site ? { '@id': `${new URL(asset('/'), site).href}#organization` } : undefined);

/** BreadcrumbList from [name, path] pairs (paths as built by url()/newsUrl()). */
export function breadcrumb(site: URL | undefined, items: [string, string][]) {
  if (!site) return [];
  return [{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(path, site).href })),
  }];
}

/** Plain text of a CMS value: bullets, line breaks and Markdown marks removed. */
export const plainText = (s: string) => (s || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/[*_`#>•]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

/** FAQPage from question / answer pairs (empty when there are none). */
export function faqPage(items: { q: string; a: string }[]) {
  const qa = items.map(({ q, a }) => ({ q: plainText(q), a: plainText(a) })).filter(({ q, a }) => q && a && !/\[[^\]]{1,80}\]/.test(q + a));
  if (!qa.length) return [];
  return [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }];
}

/** Longest title Google usually shows in full. */
const TITLE_MAX = 65;
/**
 * <title> text with the brand at the end, as long as it fits: " · Tiến Nông Group", else " · Tiến Nông", else
 * (a long headline, or one that already names Tiến Nông) the headline alone, so its own words are not cut off.
 */
export function seoTitle(title: string): string {
  const t = title.replace(/\s+/g, ' ').trim();
  if (`${t} · Tiến Nông Group`.length <= TITLE_MAX) return `${t} · Tiến Nông Group`;
  if (!/tiến nông/i.test(t) && `${t} · Tiến Nông`.length <= TITLE_MAX) return `${t} · Tiến Nông`;
  return t;
}

/** Meta description: at most ~160 characters, cut at the end of a sentence when there is one, else between words. */
export function metaDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max + 10) return t;
  const head = t.slice(0, max + 1);
  const ends = [...head.matchAll(/[.!?。！？](?=\s|$)/g)].map((m) => m.index! + 1).filter((i) => i >= max * 0.6);
  if (ends.length) return head.slice(0, ends.at(-1)).trim();
  const cut = head.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:–—-]+$/, '')}…`;
}
