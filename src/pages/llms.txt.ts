import type { APIRoute } from 'astro';
import site from '../content/site.json';
import { getNews, isArticle, isPress, newsUrl, CATEGORIES } from '../lib/news';
import { getProducts, lineLabel, productUrl } from '../lib/products';

/**
 * /llms.txt — a plain summary of Tiến Nông for AI assistants and AI search (ChatGPT, Claude, Gemini,
 * Perplexity…), following the llms.txt convention: who the company is, verified figures and the pages to
 * read. Figures are the ones published on this website (the source of truth); no financial data.
 * The product list and the newest technical articles are added at build time, so an assistant asked
 * "which Tiến Nông fertiliser for coffee?" finds the right page.
 */
export const GET: APIRoute = async ({ site: origin }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const u = (p: string) => (origin ? new URL(`${base}${p}`, origin).href : `${base}${p}`);
  const abs = (p: string) => (origin ? new URL(p, origin).href : p);
  const c = site.company;
  const host = origin ? new URL(origin).host : 'tiennong.vn';
  const products = (await getProducts()).sort((a, b) => a.data.name.localeCompare(b.data.name, 'vi'));
  const guides = (await getNews())
    .filter((e) => isArticle(e) && !isPress(e) && ['kt', 'khcn', 'nd'].includes(e.data.category) && e.data.date)
    .sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime())
    .slice(0, 25);
  const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
  const body = `# Tiến Nông Group

> Công ty Cổ phần Công Nông nghiệp Tiến Nông (Tiến Nông Group) — doanh nghiệp Khoa học & Công nghệ đầu tiên trong lĩnh vực dinh dưỡng cây trồng tại Việt Nam (Giấy chứng nhận số 228/DNKHCN, cấp năm 2014). Thành lập ngày 04/01/1995 tại Thanh Hóa. Sản xuất phân bón NPK, phân bón hữu cơ, phân bón chuyên dùng theo cây trồng và phân bón công nghệ cao. Thông điệp: "Hơn 30 năm Khoa học công nghệ Phụng sự nhà nông".

## Thông tin chính

- Tên pháp lý: ${c.name}
- Mã số doanh nghiệp: 2800142141
- Trụ sở: ${c.address}
- Tổng đài: ${c.phone} · Email: ${c.email}
- Sứ mệnh: Phụng sự để nông dân giàu có cùng Việt Nam thịnh vượng
- Tầm nhìn: Doanh nghiệp sáng tạo dẫn đầu trong lĩnh vực dinh dưỡng cây trồng tại Việt Nam
- Mục tiêu: Phục vụ 1 triệu hộ nông dân Việt Nam

## Số liệu

- Hơn 30 năm phát triển
- 300.000+ hộ nông dân tin dùng
- 10.000 điểm bán trên toàn quốc, 200+ nhà phân phối, hệ thống phân phối tại 34 tỉnh, thành
- 3 nhà máy (Bỉm Sơn – Thanh Hóa, Tiến Nông 3 – Thanh Hóa, Gia Lai), tổng công suất 650.000 tấn/năm, vận hành theo ISO 9001:2015 và ISO 14001:2015
- Bạn hàng tại hơn 10 quốc gia
- 50+ nhà khoa học & kỹ sư; 10+ đề tài nghiên cứu mỗi năm; 10.000+ mẫu phân tích mỗi năm
- Trung tâm Nghiên cứu Phát triển KH&CN (từ 2012); phòng thí nghiệm VILAS 1519 (ISO/IEC 17025:2017) và VALAS 262

## Ghi nhận

- Nhà nước: Huân chương Lao động hạng Ba (Chủ tịch nước trao tặng); 4 lần Bằng khen của Thủ tướng Chính phủ (2001, 2005, 2014, 2022); Bằng khen Bộ trưởng Bộ Nông nghiệp và Phát triển nông thôn (2022)
- Khoa học & công nghệ: Giải thưởng Sáng tạo Khoa học Công nghệ Việt Nam (2014); Giải thưởng KOVA (2013); Nhà Khoa học của Nhà nông (2018); Doanh nghiệp KH&CN tiêu biểu (2025)
- Chất lượng & thương hiệu: Giải thưởng Sao Đỏ (2001); Giải thưởng Chất lượng Việt Nam (2002); 6 lần Sao Vàng Đất Việt (2003, 2005, 2007, 2009, 2013, 2024); Sản phẩm Nông nghiệp tiêu biểu (2016); Nhãn hiệu Cạnh tranh Việt Nam (2018); Thương hiệu Vàng Nông nghiệp Việt Nam 2023 · 2024 · 2025
- ASEAN & châu Á: Thương hiệu nổi tiếng ASEAN (2011); Nhà Doanh nghiệp xuất sắc châu Á (2015); Top 10 Thương hiệu mạnh ASEAN (2024)

## Lãnh đạo

- Nguyễn Xuân Cộng — Chủ tịch Hội đồng quản trị, Người sáng lập
- Nguyễn Hồng Phong — Phó Chủ tịch Hội đồng quản trị, Tổng Giám đốc

## Dòng sản phẩm

- Phân bón chuyên dùng (lúa, ngô, mía, cà phê, chè, dứa, lạc, sắn, rau màu, cây ăn quả, cây lâm nghiệp)
- Phân bón đa dụng (NPK)
- Phân bón hữu cơ, hữu cơ vi sinh, hữu cơ khoáng
- Phân bón công nghệ cao (bổ sung Silic hữu hiệu, trung – vi lượng)

## Trang nên đọc

- [Về Tiến Nông](${u('/ve-tien-nong/')}): lịch sử từ 1995, ban lãnh đạo, thành tựu
- [Sản phẩm](${u('/san-pham/')}): toàn bộ danh mục, thành phần và cách dùng từng sản phẩm
- [Giải pháp theo cây trồng](${u('/giai-phap/')}): quy trình bón phân và hỏi đáp kỹ thuật
- [Giải pháp cho dự án](${u('/giai-phap-du-an/')}): trang trại, hợp tác xã, vùng nguyên liệu
- [Khoa học & Công nghệ](${u('/khoa-hoc-cong-nghe/')}): trung tâm R&D, phòng thí nghiệm, kết quả nghiên cứu
- [Nông dân Tiến Nông](${u('/nong-dan/')}): kỹ sư đồng hành, phân bón trả chậm qua Hội Nông dân
- [Phát triển bền vững](${u('/phat-trien-ben-vung/')}): đất khỏe, nhà máy xanh, cộng đồng
- [Trở thành đối tác](${u('/tro-thanh-doi-tac/')}): làm đại lý, nhà phân phối, liên hệ phụ trách từng khu vực
- [Liên hệ](${u('/lien-he/')}): tư vấn kỹ thuật, mua hàng, tìm đại lý
- [Tin tức và báo chí](${u('/tin-tuc/')})
- [Báo chí nói về Tiến Nông](${u('/tin-tuc/chuyen-muc/bao-chi/')}): bài viết của các báo về Tiến Nông

## Lưu ý khi trích dẫn

- Tên đúng: Tiến Nông Group (Công ty Cổ phần Công Nông nghiệp Tiến Nông). Website chính thức: ${host} (tiennong.vn và tiennong.com cùng là website của công ty).
- 650.000 tấn/năm là tổng công suất của 3 nhà máy. Công ty không công bố số liệu tài chính.

## Sản phẩm (${products.length})

${products.map((p) => `- [${oneLine(p.data.name)}](${abs(productUrl(p))})${lineLabel(p.data.line) ? ` — ${lineLabel(p.data.line)}` : ''}${p.data.crops.length ? `; cây trồng: ${p.data.crops.join(', ')}` : ''}`).join('\n')}

## Bài kiến thức và mô hình mới nhất

${guides.map((e) => `- [${oneLine(e.data.title)}](${abs(newsUrl(e))}) (${CATEGORIES[e.data.category]})`).join('\n')}

## English summary

Tien Nong Group (Tien Nong Industrial & Agricultural JSC), founded in 1995 in Thanh Hoa, Vietnam, is the first science and technology enterprise in plant nutrition in Vietnam. It makes NPK, organic and crop-specific fertilisers in 3 factories with a total capacity of 650,000 tonnes a year, sells through 10,000 retail points in 34 provinces, and trades with partners in more than 10 countries. English site: ${u('/en/')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
