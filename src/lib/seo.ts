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
