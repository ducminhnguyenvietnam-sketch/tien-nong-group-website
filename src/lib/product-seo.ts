/** Search-result title and description of a product page, in the page's language. */
import type { Product } from './products';
import type { Locale } from './i18n';
import { plainText } from './seo';

type Data = Product['data'];

/** "Phân bón Lúa 1 - Chuyên lót (NPK …)": the words people search for, which many product names leave out. */
export function productTitle(p: Data, L: Locale, withPack = false): string {
  const name = p.name.trim();
  const pack = withPack && p.pack ? ({ vi: ` – bao ${p.pack}`, en: ` – ${p.pack} bag`, zh: ` – ${p.pack}装` })[L] : '';
  if (L === 'en') return `${name}${/fertili[sz]er|conditioner|phân bón/i.test(name) ? '' : ' fertiliser'}${pack}`;
  if (L === 'zh') return `${name}${/肥|调/.test(name) ? '' : ' 肥料'}${pack}`;
  return `${/phân bón|^(đạm|lân|điều hoà|điều hòa)/i.test(name) ? '' : 'Phân bón '}${name.replace(/^(Cây|Cà phê)/, (w) => w.toLowerCase())}${pack}`;
}

/** A summary worth showing: not a one-word stub ("Đạm", "KALI") or the start of a nutrient-by-nutrient list. */
const useful = (s: string) => s.length >= 15 && !/^(đạm|lân|kali|nitrogen|potassium|氮|钾)( đạm)?\s*[:：]/i.test(s);

/** What it is, for which crops, bag size, then the product's own summary. Long summaries of their own are kept as they are. */
export function productDescription(p: Data, L: Locale, withPack = false): string {
  const summary = plainText(p.summary).replace(/^[–-]\s*/, '');
  const ok = useful(summary);
  if (ok && summary.length >= 110 && !withPack) return summary;
  const title = productTitle(p, L, withPack);
  // Crop-specific products name their crop already.
  const crops = p.line === 'cd' ? [] : p.crops.slice(0, 4).map((c) => (L === 'zh' ? c : c.toLowerCase()));
  const end = (s: string) => (/[.!?。]$/.test(s) ? s : `${s}${L === 'zh' ? '。' : '.'}`);
  const pack = withPack ? '' : p.pack;
  if (L === 'en') return `${title}${crops.length ? ` for ${crops.join(', ')}` : ''}${pack ? `, ${pack} pack` : ''}. ${ok ? `${end(summary)} ` : ''}Composition, rates and directions for use.`;
  if (L === 'zh') return `${title}${crops.length ? `，适用于${crops.join('、')}` : ''}${pack ? `，规格 ${pack}` : ''}。${ok ? end(summary) : ''}查看成分、用量与使用方法。`;
  return `${title}${crops.length ? ` cho ${crops.join(', ')}` : ''}${pack ? `, quy cách ${pack}` : ''}. ${ok ? `${end(summary)} ` : ''}Xem thành phần, liều lượng và cách bón.`;
}
