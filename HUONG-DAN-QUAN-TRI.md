# Hướng dẫn cập nhật website Tiến Nông

Website được quản trị bằng **Pages CMS** — trang quản trị miễn phí, đăng nhập bằng tài khoản GitHub.
Mỗi lần bấm **Save**, website tự cập nhật sau khoảng **3–5 phút**. Nếu lần sửa đó làm web dựng lỗi,
web đang chạy giữ nguyên bản cũ (xem tab **Actions** của repo để biết lỗi).

## 1. Đăng nhập lần đầu

1. Mở **https://app.pagescms.org** và bấm **Sign in with GitHub**.
2. Lần đầu, Pages CMS sẽ hỏi cài ứng dụng GitHub: chọn tài khoản `ducminhnguyenvietnam-sketch`,
   chọn **Only select repositories** → `tien-nong-group-website` → **Install**.
3. Chọn kho `tien-nong-group-website`, nhánh **main**.

Mời đồng nghiệp: trong Pages CMS, bấm mục **Collaborators** ở menu bên trái, nhập email người cần mời.
Người được mời đăng nhập bằng email, không cần tài khoản GitHub.

## 2. Menu bên trái

| Mục | Dùng để |
| --- | --- |
| **Tin tức – bài viết (đăng bài hằng ngày)** | Thêm, sửa, xoá bài viết — **việc dùng nhiều nhất**, xem mục 5. Bài mới nhất tự hiện ở trang chủ và trang Tin tức. |
| **Sản phẩm** | Thêm, sửa sản phẩm; *Sản phẩm – sắp xếp thứ tự* để kéo thả thứ tự hiển thị. |
| **Các trang (nội dung cố định, ít sửa)** | Mỗi trang (Trang chủ, Về Tiến Nông, Sản phẩm…) chia theo từng mục trên trang, theo đúng thứ tự từ trên xuống. |
| **Thông tin chung** | Tên công ty, địa chỉ, điện thoại, mã số DN, mạng xã hội, tên các mục menu, chân trang. |
| **Bản tiếng Anh & tiếng Trung (ít sửa)** | Bản dịch từng câu, xem mục 7. |
| **Media** | Toàn bộ ảnh và tệp PDF đã tải lên. Ảnh chèn trong bài viết nằm trong thư mục **tin-tuc**. |

## 3. Thay ảnh — sửa ngay trên website

Ảnh được thay và căn chỉnh **ngay trên trang web thật**, thấy kết quả tức thì:

1. Mở website kèm chữ `?sua-anh` ở cuối địa chỉ:
   **https://tiennong.vn/?sua-anh** (trước khi chuyển tên miền chính sang tiennong.vn: https://tiennong.com/?sua-anh)
   Góc dưới màn hình hiện thanh **Chế độ sửa ảnh**; mọi ảnh có viền đứt và nút **✎ Thay / căn ảnh**
   (ô chưa có ảnh: **＋ Thêm ảnh**). Chế độ này vẫn bật khi chuyển sang trang khác.
2. Bấm vào ảnh cần sửa:
   - **Chọn ảnh khác…** để lấy ảnh từ máy/điện thoại;
   - **kéo ảnh ngay trong khung** để chọn phần hiển thị, kéo thanh **Phóng to** nếu cần;
   - **Về giữa** để căn lại từ đầu.
3. Bấm **Lưu**. Lần đầu sẽ được hỏi **mã GitHub** (xem bên dưới). Sau khoảng 2 phút bảng báo
   *Website đã cập nhật ✓*.
4. Bấm **Thoát** trên thanh dưới cùng để tắt chế độ sửa.

Ảnh tải lên được tự thu nhỏ (tối đa 2400 px) và nén, nên không cần xử lý trước. Có thể căn lại
ảnh bất cứ lúc nào mà không phải tải lại.

### Mã GitHub (làm một lần trên mỗi máy/điện thoại)

1. Mở https://github.com/settings/personal-access-tokens/new (đăng nhập GitHub nếu được hỏi).
2. **Token name**: `Sửa ảnh website`. **Expiration**: 90 ngày (hết hạn thì tạo mã mới).
3. **Repository access** → **Only select repositories** → chọn `tien-nong-group-website`.
4. **Permissions → Repository permissions**: **Contents** = *Read and write*; **Actions** = *Read-only*.
5. Bấm **Generate token**, sao chép mã (bắt đầu bằng `github_pat_`) và dán vào ô trên website.

Mã chỉ lưu trong trình duyệt và **tự xoá khi đóng trình duyệt**. Trên máy riêng của mình có thể tích
**Ghi nhớ trên máy này** để không phải dán lại; không tích ô này trên máy dùng chung. Không gửi mã cho
người khác. Muốn gỡ mã: bấm **Đã kết nối GitHub ✓ → Ngắt kết nối**. Nếu nghi lộ mã, xoá mã đó ngay
ở https://github.com/settings/personal-access-tokens.

Vẫn có thể tải ảnh trong trang quản trị (ô **Ảnh** trong từng mục), nhưng khi đó không căn chỉnh
trực quan được.

## Slide đầu trang chủ, poster Sản phẩm, trang Văn hóa doanh nghiệp

- **Slide đầu trang chủ**: *Các trang → Trang chủ → 01 · Slide đầu trang*. Mỗi slide có dòng chữ
  nhỏ, tiêu đề, mô tả, 2 nút (chữ + đường dẫn) và ảnh. Bấm **Add** để thêm slide, kéo ⋮⋮ để đổi thứ tự.
  Nếu ảnh là poster đã thiết kế sẵn chữ (ví dụ ảnh chiến dịch NPK hữu cơ vi sinh), **tắt "Hiện chữ
  trên ảnh"** để website chỉ hiện ảnh. Slide tự chuyển sau 6 giây; ở chế độ sửa ảnh (`?sua-anh`)
  slide đứng yên — bấm chấm tròn bên dưới để chuyển tới slide cần thay ảnh.
- **Poster trang Sản phẩm**: *Các trang → Sản phẩm → Poster đầu trang* — tải ảnh thiết kế khổ lớn tràn ngang
  như ảnh đầu trang chủ (khoảng 2400×1200 px, đặt chữ và sản phẩm ở giữa ảnh vì trên điện thoại hai bên bị cắt bớt); có thể điền đường dẫn để khi bấm vào poster thì mở trang chiến dịch.
- **Văn hóa doanh nghiệp** (menu *Về Tiến Nông → Văn hóa doanh nghiệp*): sửa tại *Các trang → Văn hóa
  doanh nghiệp*. Điền **5 điều tâm niệm**, các **bài thơ** (mỗi câu thơ một dòng) và **video bài hát**:
  dán đường dẫn YouTube (khuyên dùng) hoặc tải tệp mp4. Các chỗ trong [ngoặc vuông] là chỗ cần điền.
- **Tên các mục menu** và menu con: *Thông tin chung → Đầu trang (menu)*.
- **Trở thành đối tác** (nút xanh trên menu): sửa tại *Các trang → Trở thành đối tác*. Điền quyền lợi,
  điều kiện, **đại lý và nhà phân phối tiêu biểu** (tên, địa chỉ, số liệu, lời chia sẻ, ảnh).
  Ở mục **07 · Giám đốc kinh doanh**, mỗi người có họ tên, số điện thoại và ô **Tỉnh/thành phụ trách**
  (chọn nhiều tỉnh trong danh sách 34 tỉnh, thành). Khách chọn tỉnh nào thì thấy người phụ trách tỉnh đó
  và nút **Liên hệ** để gọi ngay. Bản đồ Việt Nam có sẵn; nếu muốn dùng ảnh bản đồ tự thiết kế thì tải
  vào ô *Ảnh bản đồ thiết kế riêng*.
- **Trang Giải pháp → Theo vấn đề**: *Các trang → Giải pháp → 03 · Theo vấn đề – các vấn đề*. Mỗi vấn đề
  có 3 bước: biểu hiện + ảnh vấn đề → lý giải khoa học (mỗi dòng một ý) → giải pháp + ảnh bao bì + ảnh
  kết quả thực tế. Phần **Hỏi đáp** sửa ở *Hỏi đáp – câu hỏi thường gặp*.
- **Google Maps cho trụ sở, nhà máy**: *Các trang → Liên hệ → 03 · Văn phòng & nhà máy*. Dán link chia sẻ
  từ Google Maps vào từng ô; để trống thì website tự tìm theo địa chỉ.

## 4. Sửa chữ

Mỗi dòng chữ trên trang là một ô riêng, tên ô ghi loại chữ và vài chữ đầu, ví dụ
*Tiêu đề: Khoa học nền tảng, đồng ruộng là thước đo*. Sửa trực tiếp rồi bấm **Save**.

- Để xoá một dòng chữ, xoá hết chữ trong ô rồi Save — website sẽ để trống chỗ đó.
- Các ô **Đường dẫn** (link mạng xã hội, bài báo, PDF…): dán địa chỉ đầy đủ `https://…`.
  Để trống thì liên kết chưa dẫn đi đâu.
- Ô có chữ **Tệp/đường dẫn** (catalogue, hồ sơ năng lực…): tải PDF lên trực tiếp.
- Danh sách (sản phẩm, vị trí tuyển dụng, đại lý, hỏi đáp, các mốc lịch sử…): bấm **Add** để thêm,
  kéo biểu tượng ⋮⋮ để đổi thứ tự, biểu tượng thùng rác để xoá.
- **Căn lề chữ**: cuối mỗi trang trong CMS có nhóm *Căn lề chữ (tuỳ chọn)*.
  - *Cả trang*: kiểu căn cho mọi đoạn văn của trang (mặc định *Đều 2 bên*).
  - *Căn riêng từng mục*: bấm **Add**, chọn **Mục** (ví dụ *Lời chào của Tổng Giám đốc*) và **Kiểu căn lề**
    (giữa / trái / phải / đều). Căn giữa, trái, phải áp dụng cho cả tiêu đề lẫn đoạn văn của mục đó.
  - Muốn trở lại như cũ thì xoá dòng đó đi rồi Save.
- **Các mốc lịch sử cùng một năm** (ví dụ hai mốc 2014) chỉ hiện một năm trên dòng thời gian; khi đến năm
  đó, hai nội dung lần lượt hiện ra (có ghi 1/2, 2/2).

## 5. Đăng bài tin tức

### Các bước

1. **Tin tức – bài viết → Viết bài mới** (nút *Add an entry* ở bản tiếng Anh của Pages CMS).
2. Điền lần lượt từ trên xuống — thứ tự ô đúng bằng thứ tự viết bài:

| Ô | Cách điền |
| --- | --- |
| **Tiêu đề** (bắt buộc) | 50–70 ký tự, có cụm từ bà con hay tìm (*"Bón phân cho lúa giai đoạn đẻ nhánh"*, không chỉ *"Chăm sóc lúa"*). Địa chỉ bài được tạo từ tiêu đề lúc lưu lần đầu. |
| **Chuyên mục** (bắt buộc) | Chọn 1 trong 6 chuyên mục. |
| **Ngày đăng** (bắt buộc) | Tự điền ngày hôm nay. |
| **Ảnh đại diện** | Ảnh ngang (~16:9), tệp dưới 3 MB. Điền thêm ô **Mô tả ảnh** (ảnh có gì, ở đâu). |
| **Tóm tắt (sapo)** | 1–2 câu (~150 ký tự) nêu ý chính, có cụm từ chính. Google, Zalo, Facebook hiện đoạn này dưới tiêu đề. |
| **Nội dung bài viết** | Xem *Soạn nội dung* bên dưới. |
| **Chủ đề (thẻ)** – tuỳ chọn | Cây trồng/chủ đề chính: *lúa*, *cà phê*, *hội thảo*… |
| **Kỹ sư kiểm duyệt nội dung** – tuỳ chọn | Bài kiến thức, kỹ thuật: *KS. Nguyễn Văn A – Trung tâm R&D Tiến Nông*. Hiện dưới tiêu đề; Google và trợ lý AI tin bài hơn. |
| Chú thích ảnh đại diện, Album ảnh cuối bài, Ghim làm tin nổi bật, Tác giả | Tuỳ chọn. Chỉ ghim **1** bài nổi bật. |
| Các ô **Báo chí: …** | Chỉ dùng khi chuyên mục là *Báo chí nói về Tiến Nông*. |

3. Bấm **Save**. Web cập nhật sau khoảng 2–3 phút.

Bài có nội dung chỉ là dòng mẫu **[Nội dung bài viết]** được coi là bản nháp: chưa hiện trên web cho tới khi viết nội dung thật.

### Soạn nội dung — gõ **/** để mở menu

**Phông chữ, cỡ chữ, màu và căn lề do website tự áp theo mẫu chung** — người đăng bài không cần (và không thể)
chỉnh, nên bài nào cũng đồng bộ. Đoạn văn tự căn đều hai bên. Chỉ cần dùng các khối sau:

| Gõ / rồi chọn | Dùng khi |
| --- | --- |
| **Heading 2** / **Heading 3** | Tiêu đề mục trong bài (*1. Bón lót*, *2. Bón thúc*…). Bài dài nên có 3–6 tiêu đề mục. Không dùng Heading 1. |
| **Image** → **Upload** | Chèn một ảnh, rộng hết khung bài. |
| **Chú thích ảnh** | Ngay dưới ảnh: dòng in nghiêng, website tự đặt thành chú thích căn giữa dưới ảnh. |
| **Hai ảnh cạnh nhau** | 2–4 ảnh xếp lưới (trên điện thoại tự xếp gọn). Đặt con trỏ vào dòng [hướng dẫn] trong khối rồi chèn từng ảnh. |
| **Ảnh nhỏ căn giữa** | Ảnh dọc, giấy chứng nhận, ảnh chụp màn hình — không bị phóng to hết khung. |
| **Đoạn căn giữa** / **Đoạn căn phải** | Câu trích, khẩu hiệu (giữa); tên tác giả, nguồn tin cuối bài (phải). |
| **Khung lưu ý kỹ thuật** | Lời khuyên quan trọng: liều lượng, thời điểm bón, điều cần tránh (nền vàng nhạt). |
| **Hỏi – đáp** | Mỗi khối một câu hỏi bà con hay hỏi + câu trả lời ngắn. Trên web là ô bấm mở; Google và ChatGPT, Gemini… đọc được thành "câu hỏi thường gặp". Bài kiến thức nên có 2–4 khối ở cuối. |
| **Video YouTube** | Dán đường dẫn video vào khối. |

- Chữ trong **[ngoặc vuông]** của các khối là hướng dẫn: gõ đè lên. Lỡ quên xoá thì website tự ẩn khối chưa điền,
  và mục *Actions* trên GitHub báo "còn nội dung mẫu".
- **Dán từ Word**: chữ, đậm/nghiêng, danh sách giữ nguyên; phông, cỡ chữ, màu lạ tự bỏ. **Ảnh trong Word không theo sang** —
  chèn lại bằng / → Image.
- Ảnh không điền mô tả thì website tự lấy tiêu đề bài làm mô tả; điền mô tả riêng vẫn tốt hơn cho Google Hình ảnh.

### Khung liên hệ cuối bài (tự động)

Cuối **mọi** bài viết có khung *"Cần kỹ sư tư vấn cho vườn, ruộng của bạn?"* với hai nút:
**Chat Zalo với kỹ sư** và **Tìm đại lý theo tỉnh** (mở trang Trở thành đối tác, mục chọn tỉnh để gặp Giám đốc kinh doanh).

- Nút Zalo cần đường dẫn **Zalo OA** ở *Thông tin chung → Mạng xã hội → Zalo OA*. Khi chưa có, nút này thành **Gọi kỹ sư tư vấn**
  (số *Hotline kỹ sư*, hoặc số tổng đài).
- Sửa chữ trong khung: *Các trang → Tin tức → Chữ cố định trên trang bài viết → Khung liên hệ cuối bài*.
- Mỗi lượt bấm được đếm trong Google Analytics (sự kiện `click_zalo`, `click_call`, `click_find_dealer`) khi đã gắn Google Tag Manager.

### Ảnh cho bài viết — kích thước và dung lượng

Pages CMS **chỉ nhận tệp tối đa khoảng 3 MB** (lớn hơn sẽ báo lỗi) — giới hạn này nằm ở máy chủ của Pages CMS,
website không nâng được. Dưới mức đó cứ tải ảnh gốc lên: **website tự nén và thu nhỏ** cả ảnh đại diện lẫn ảnh
trong bài (bản rộng tối đa 1600–2000 px, khoảng 200–400 KB), nên trang vẫn tải nhanh.

| Ảnh | Nên dùng | Tối đa |
| --- | --- | --- |
| Ảnh đại diện | ảnh ngang, rộng từ 2080 px (tỉ lệ khoảng 16:9) | dưới 3 MB |
| Ảnh trong bài | rộng từ 1600 px | dưới 3 MB |

Ảnh lớn hơn 3 MB (thường là ảnh chụp điện thoại đời mới, 4–10 MB): mở <https://squoosh.app>, kéo ảnh vào,
ở **Resize** gõ chiều rộng 2400, chọn **MozJPEG**, chất lượng 85 → **Download** (thường còn 1–2 MB, nhìn
không khác ảnh gốc). Hoặc trên Windows: chuột phải ảnh → **Mở bằng Photos** → **…** → **Đổi kích cỡ ảnh**.

**Cách không cần thu nhỏ (ảnh đại diện và album):** sau khi lưu bài lần đầu và web đã cập nhật (~2 phút),
mở bài trên web kèm `?sua-anh` ở cuối địa chỉ, bấm vào ảnh đại diện để tải ảnh lên — website tự thu nhỏ và
nén ảnh, không giới hạn dung lượng, và kéo chọn được phần ảnh hiển thị (xem mục 3).

## 6. Sau khi bấm Save

Website cập nhật sau khoảng 2 phút. Nếu sau 5 phút chưa thấy thay đổi, xem tab **Actions** của kho
GitHub: dấu ✗ đỏ nghĩa là lần cập nhật bị lỗi — liên hệ người phụ trách kỹ thuật.

Mọi lần lưu đều được ghi lại trong lịch sử GitHub, nên có thể khôi phục bản cũ nếu sửa nhầm.

## 7. Bản tiếng Anh và tiếng Trung

Website có ba thứ tiếng: tiếng Việt (địa chỉ gốc, ví dụ `/ve-tien-nong/`), tiếng Anh (`/en/about/`) và tiếng Trung giản thể (`/zh/about/`). Nút **Tiếng Việt · English · 中文** trên đầu trang chuyển sang đúng trang đó ở thứ tiếng kia.

- **Ảnh, đường dẫn, bố cục dùng chung**: thay ảnh ở bản tiếng Việt thì bản tiếng Anh và tiếng Trung đổi theo, không phải làm lại.
- **Chữ dịch nằm trong mục "Bản tiếng Anh & tiếng Trung"** ở menu trái. Mỗi trang có một danh sách hai cột: câu tiếng Việt (giữ nguyên) và bản dịch. Muốn sửa câu tiếng Anh/tiếng Trung thì sửa cột bản dịch rồi bấm Save.
- **Khi sửa một câu tiếng Việt**, bản tiếng Anh/tiếng Trung của câu đó sẽ hiện tiếng Việt cho đến khi có bản dịch mới. Vào đúng danh sách, bấm "Add an entry", dán câu tiếng Việt mới vào cột 1 và bản dịch vào cột 2. (Kỹ thuật viên có thể chạy `npm run i18n` để máy tự liệt kê các câu còn thiếu.)
- **Tin tức chỉ có tiếng Việt**: bản tiếng Anh/tiếng Trung không có mục Tin tức trên menu, không hiện khối tin mới ở trang chủ.
- **Nguyên tắc riêng cho bản tiếng Trung (chốt 6/11/2026)**: không có trang "Xanh hoá Trường Sa" và không hiện bất kỳ nội dung nào nhắc tới Hoàng Sa, Trường Sa (thẻ, chương trình, nhãn trên bản đồ). Website tự lọc theo chữ tiếng Việt, nên bài/thẻ mới có nhắc tới hai quần đảo cũng tự ẩn ở bản tiếng Trung.
- **Tên người, địa danh**: giữ nguyên tiếng Việt có dấu ở cả hai bản (ví dụ Nguyễn Hồng Phong, Thanh Hóa); tên thương hiệu luôn là **Tiến Nông**.

## Thay đổi từ bản giao diện mới (10/2026)

- **Nội dung chưa nhập không còn lộ ra ngoài.** Ô nào còn chữ trong ngoặc vuông (ví dụ `[Họ và tên]`, `[x]`)
  hoặc để trống thì tự ẩn trên trang. Nhập nội dung thật là mục đó tự hiện lại, không cần làm gì thêm.
- **Ô ảnh trống** hiện một ô màu xanh nhạt có logo thay cho khung nét đứt. Khung nét đứt và nút "＋ Thêm ảnh"
  vẫn hiện như cũ khi mở trang với `?sua-anh`.
- **Ảnh tải lên được tự thu nhỏ** khi đăng trang (bản WebP nhiều cỡ), nên cứ tải ảnh gốc chất lượng tốt;
  trang vẫn nhẹ trên điện thoại.
- **Trường mới:** *Cài đặt chung → Công ty → Hotline kỹ sư* (dùng cho nút "Gọi kỹ sư" trên điện thoại) và
  *Về Tiến Nông → 06 · Thành tựu → Tệp hồ sơ năng lực (PDF)* (nút tải chỉ hiện khi đã có tệp).
- **Biểu mẫu** (Đăng ký nông dân, Liên hệ, Dự án) chỉ hoạt động khi đã khai báo địa chỉ nhận dữ liệu
  (biến `FORM_ENDPOINT` của repo). Khi chưa có, trang hiện nút Gọi / Zalo / Email thay cho biểu mẫu.
- **Kiểm tra nội dung còn thiếu:** mỗi lần đăng, mục *Actions* của GitHub liệt kê các ô còn nội dung mẫu,
  ảnh còn trống và bài viết chưa có ngày (bước "check:content").

## 8. Để bài viết lên Google và được trợ lý AI trích dẫn

Phần kỹ thuật (dữ liệu cấu trúc cho bài viết, hỏi – đáp, đường dẫn breadcrumb, sitemap có ngày đăng, RSS
`/tin-tuc/rss.xml`, `/llms.txt` cho trợ lý AI, báo Bing/ChatGPT search ngay khi đăng qua IndexNow) đã tự động.
Phần còn lại nằm ở **nội dung** — mỗi bài nên đạt:

1. **Một câu hỏi thật của bà con** làm trục bài: tiêu đề chứa cụm từ đó (*"Bón phân cho cà phê mùa mưa"*).
2. **Trả lời ngay ở sapo và đoạn đầu** (con số, thời điểm, liều lượng cụ thể) — AI và Google trích đoạn này.
3. **3–6 tiêu đề mục (Heading 2)**, đoạn văn ngắn, có danh sách gạch đầu dòng khi liệt kê.
4. **2–4 khối Hỏi – đáp** ở cuối bài kiến thức.
5. **Ảnh thật** của đồng ruộng, kỹ sư, nhà máy Tiến Nông (không dùng ảnh mạng), có mô tả.
6. **Ô Kỹ sư kiểm duyệt** cho bài kỹ thuật; nêu nguồn số liệu (thử nghiệm, phòng thí nghiệm VILAS 1519…).
7. **Một đường dẫn tới sản phẩm** phù hợp (bôi chữ → nút liên kết → dán địa chỉ trang sản phẩm) và, nếu có, một bài liên quan.

**Nhịp đăng nên giữ:** mỗi tuần 2–3 bài *Kiến thức nông nghiệp* theo lịch mùa vụ (đăng trước vụ 2–4 tuần: vụ Đông
Xuân, Hè Thu, mùa khô/mưa cà phê…), 1 bài *Nông dân & Mô hình hiệu quả* (có số liệu năng suất trước/sau), cộng tin
hoạt động. Mỗi cây trồng chính (lúa, ngô, mía, cà phê, chè, sắn, rau màu, cây ăn quả) nên dần có đủ bài cho từng
giai đoạn: bón lót – bón thúc – nuôi quả/hạt – xử lý thiếu dinh dưỡng.

## Đăng web lên tiennong.vn (hosting Mắt Bão)

Website là trang tĩnh: GitHub dựng sẵn các tệp HTML và ảnh rồi tải lên hosting qua FTPS (FTP có mã hoá).
Không có cơ sở dữ liệu hay trang đăng nhập trên hosting.

**Tên miền chính là tiennong.vn** (chốt 7/12/2026): Google hiển thị tiennong.vn; tiennong.com, www.… tự chuyển về
tiennong.vn (chuyển hướng 301), và **hơn 1.000 địa chỉ bài viết, sản phẩm, trang của web WordPress cũ** chuyển
thẳng về đúng trang mới — giữ thứ hạng Google mà tiennong.vn đã có.

- Quy trình **Deploy to tiennong.vn (Mắt Bão)** (`.github/workflows/deploy-mat-bao.yml`) chạy sau mỗi
  thay đổi trên nhánh `main`, kể cả mỗi lần lưu trong Pages CMS. Bước dựng hoặc kiểm tra lỗi thì không tải gì lên.
- Thông tin FTP nằm ở **Settings → Secrets and variables → Actions → Secrets**: `FTP_SERVER`, `FTP_USERNAME`,
  `FTP_PASSWORD`. Dùng một tài khoản FTP riêng chỉ vào được thư mục web; không ghi mật khẩu vào tệp nào.
- Tuỳ chọn (tab **Variables**): `SITE_URL` (mặc định `https://tiennong.vn`; nếu biến này đang đặt
  `https://tiennong.com` thì sửa lại hoặc xoá), `FTP_DIR` (mặc định `public_html/`),
  `FTP_SECURITY` (mặc định `strict`: kiểm tra chứng chỉ máy chủ FTP để mật khẩu chỉ đi đến đúng máy chủ.
  Nếu lần chạy báo lỗi chứng chỉ, ưu tiên đổi `FTP_SERVER` sang tên máy chủ Mắt Bão ghi trong chứng chỉ;
  chỉ đặt `loose` khi không còn cách khác).
- Tệp `public/.htaccess` ép https, chuyển mọi tên miền khác về tên miền chính, chuyển địa chỉ cũ của WordPress
  (dòng do website tự sinh khi dựng), chặn tệp ẩn và tệp mã máy chủ, đặt các lớp bảo vệ trình duyệt
  (CSP, HSTS, chống nhúng trang) và trang 404. Thư mục `/.well-known/` luôn mở để hosting tự gia hạn SSL.
- Ảnh gốc không trang nào dùng (ảnh đã thay, ảnh chỉ hiện qua bản nén) không được tải lên hosting; vẫn nằm trong repo.
- Bản xem thử trên GitHub Pages chỉ chạy khi repo để public; repo private thì bỏ qua bước đó.

### Chuyển hẳn sang Mắt Bão và tiennong.vn — làm theo đúng thứ tự

1. **Sao lưu web cũ tiennong.vn** trên BKNS (cPanel → Backup → tải bản đầy đủ). Giữ gói BKNS đến hết hạn 10/1/2028
   để có chỗ quay lại nếu cần; sau đó không gia hạn hosting, chỉ gia hạn tên miền.
2. Trên Mắt Bão, **thêm tiennong.vn làm tên miền phụ (alias / parked domain) trỏ cùng thư mục** với website,
   và bật SSL cho **cả hai** tên miền (tiennong.vn, tiennong.com, kèm www).
3. Kiểm tra `public_html` trên Mắt Bão chỉ còn website mới (xoá `index.php`, WordPress cũ nếu có — đã sao lưu).
4. **Đổi DNS tiennong.vn** (bản ghi A của `@` và `www`) sang IP hosting Mắt Bão. **Giữ nguyên bản ghi MX và TXT**
   (SPF, DKIM) — email `@tiennong.vn` đang chạy qua đó.
5. Khi tiennong.vn đã mở đúng web mới có khoá SSL: **chuyển repo sang private** (Settings → General → Danger Zone →
   Change visibility). Từ lúc này chỉ còn Mắt Bão đăng web; GitHub Pages tự dừng.
6. **Đổi DNS tiennong.com** sang IP Mắt Bão (bỏ 4 IP 185.199.108–111.153 của GitHub). Giữ MX/TXT nếu có.
7. **Google Search Console**: thêm *Domain property* cho tiennong.vn và tiennong.com, gửi sitemap
   `https://tiennong.vn/sitemap-index.xml`; với tiennong.com dùng *Change of address* → tiennong.vn.
   **Bing Webmaster Tools**: nhập từ Search Console (Bing cấp kết quả cho ChatGPT search và Copilot).
8. Mở thử vài địa chỉ cũ (ví dụ một bài trên tiennong.vn đã được Google lưu) để thấy tự chuyển đúng bài mới.

## Bảo mật — việc định kỳ

- **Tài khoản**: bật xác thực 2 lớp (2FA) cho GitHub, Mắt Bão và hộp thư info@; mỗi người dùng tài khoản riêng.
- **Cập nhật tự động**: Dependabot mở pull request cập nhật thư viện (hằng tuần) và GitHub Actions (hằng tháng).
  Chỉ merge khi bước kiểm tra của pull request báo xanh.
- **Các bước đăng web** chỉ dùng phiên bản cố định của từng công cụ (ghi rõ mã commit), bản thay thế đến qua
  Dependabot nên không ai đổi được công cụ ở giữa chừng.
- **Biểu mẫu Liên hệ**: sau khi hộp thư bấm xác nhận FormSubmit lần đầu, dán chuỗi bí danh trong thư
  xác nhận vào *Các trang → Liên hệ → Biểu mẫu → Mã bí danh FormSubmit*.
- **Mã sửa ảnh GitHub**: đặt hạn 90 ngày, xoá mã của người đã nghỉ việc ở trang quản lý mã của GitHub.
