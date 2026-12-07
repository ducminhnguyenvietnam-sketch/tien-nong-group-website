import type { APIRoute } from 'astro';

/**
 * robots.txt with the sitemap's absolute address (known only when SITE_URL is set at build time).
 * Search engines and the crawlers of AI assistants (ChatGPT, Claude, Gemini, Perplexity, Copilot…) are
 * welcome everywhere except internal tools: being read and quoted by AI answers is a goal of the site (GEO).
 * Each AI crawler is named so a reader of this file sees the choice was deliberate; /llms.txt is the
 * summary written for them.
 */
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', // OpenAI (ChatGPT, ChatGPT search)
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', // Anthropic
  'Google-Extended', // Gemini
  'PerplexityBot', 'Perplexity-User',
  'Applebot-Extended', // Apple Intelligence
  'CCBot', // Common Crawl (used to train many models)
  'Bingbot', // Bing, Copilot and ChatGPT search results
  'coccocbot-web', // Cốc Cốc
];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  // GitHub Pages preview: nothing may be indexed (the real site lives on its own domain).
  if (import.meta.env.PUBLIC_PREVIEW === '1') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const rules = ['Allow: /', 'Disallow: /quan-tri/', 'Disallow: /admin/'];
  const lines = ['User-agent: *', ...rules, '', ...AI_BOTS.map((b) => `User-agent: ${b}`), ...rules];
  if (site) lines.push('', `# Tóm tắt về Tiến Nông cho trợ lý AI: ${new URL(`${base}/llms.txt`, site).href}`, `Sitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
