# Dreams Bridal — Tài liệu yêu cầu website (Phiếu DEV 87)

> **Nguồn gốc:** chép lại từ `dreams-bridal.pdf` (Phiếu DEV 87), sale ghi.
> **Vai trò của file:** đây là **nguồn sự thật duy nhất** về phạm vi và nội dung của dự án. Mọi tính năng, trang, nội dung thêm vào phải đối chiếu với file này (xem quy tắc trong [`AGENTS.md`](../AGENTS.md)).
> **Cập nhật lần cuối:** 09/12/2026

---

## 1. Thông tin phiếu

| Trường | Giá trị |
|---|---|
| Phiếu | PHIẾU DEV 87 – Dreams Bridal |
| STT | 87 |
| Ngày giao hồ sơ | 03/12/2026 |
| Sale phụ trách | Xuân Triết |
| Mã DN (file sale) | DN013 |
| Nhắc | **SALE GHI HẠN** (hạn giao demo chưa được ghi) |

### 1.1. Các ô dev phải điền (ô vàng trên phiếu)

Phiếu ghi *"Dev điền 3 ô vàng. Chọn 'Xong – chờ sale gửi' thì phiếu này tự đóng."* nhưng thực tế có **4** dòng đánh dấu ✏. Cả 4 đang **trống**:

| Ô | Giá trị hiện tại | Ghi chú |
|---|---|---|
| Dev phụ trách | _(trống)_ | Chọn tên trên phiếu |
| Trạng thái demo | _(trống)_ | Chọn "Xong – chờ sale gửi" khi xong → phiếu tự đóng |
| Link demo | _(trống)_ | Dán link deploy khi có |
| Trạng thái gửi sale | _(trống)_ | Chọn trên phiếu |

---

## 2. Thông tin khách hàng

| Trường | Giá trị |
|---|---|
| Tên doanh nghiệp | **Dreams Bridal** |
| Ngành | Studio (ảnh cưới) |
| Tỉnh / TP | Hồ Chí Minh |
| Người liên hệ | Hồ Quốc Thống _(nội bộ — không hiển thị trên website trừ khi khách đồng ý)_ |
| SĐT / Zalo | **0989796935** |
| Facebook Page | https://www.facebook.com/profile.php?id=100068136803545 |
| Google Maps | https://maps.app.goo.gl/BMvq1pv5LXVRNaa37 |
| Website hiện tại | _Không có_ |
| Khách đồng ý xem demo? | _(trống — chưa xác nhận)_ |

> Link Facebook trên phiếu có dấu `#` thừa ở cuối (`...803545#`) — khi dùng trong code thì bỏ `#`.

---

## 3. Mục tiêu & đối tượng

- **Mục tiêu website:** Giới thiệu công ty / dịch vụ (website thương hiệu, không phải bán hàng online).
- **Khách hàng mục tiêu:** Cặp đôi sắp cưới.
- **Điểm mạnh / USP:** _(trống — sale chưa cung cấp)_. Không được tự bịa USP có số liệu cụ thể (xem mục 9).
- **Hành động chuyển đổi chính (suy ra từ mục tiêu):** khách liên hệ qua **Gọi điện / Zalo / Facebook** hoặc tới studio (Google Maps).

---

## 4. Sản phẩm / dịch vụ chính

Phiếu yêu cầu 3–5 mục, sale ghi 4 mục, **giữ đúng thứ tự** này:

| # | Dịch vụ | Ghi chú |
|---|---|---|
| S1 | **Gói chụp ảnh cưới pre-wedding** | **Sản phẩm chủ lực** → phải nổi bật nhất (vị trí đầu, diện tích lớn nhất, CTA chính) |
| S2 | Phim trường độc quyền | |
| S3 | Cho thuê áo cưới, váy luxury | |
| S4 | Makeup cô dâu | |

Bảng giá: **chưa có** → không hiển thị giá cụ thể (xem mục 9).

---

## 5. Phong cách thiết kế

- **Màu chủ đạo / phong cách:** **Trắng đen thanh lịch.**
- Website tham khảo khách thích: _(trống)_.
- Diễn giải để thực hiện:
  - Nền trắng / gần trắng, chữ đen; dùng thang xám trung tính cho phân cấp — **mã màu đã chốt ở mục 13.1** (thang xám 04/12/2026, đã đo tương phản).
  - **Không** dùng màu bão hoà (hồng, tím, xanh, đỏ…) và **không** dùng tông be / vàng kem làm màu chủ đạo. Muốn thêm màu nhấn → phải ghi vào mục 11 (Câu hỏi mở) và chờ xác nhận.
  - Ảnh cưới là "màu" của trang — để ảnh lớn, nhiều khoảng trắng, typography sang trọng (serif cho tiêu đề + sans cho nội dung, **bắt buộc hỗ trợ tiếng Việt**).

---

## 6. Phạm vi chức năng (Functional Requirements)

Phiếu liệt kê đúng 4 chức năng. Đây là **toàn bộ phạm vi demo**:

| ID | Chức năng | Route đề xuất | Yêu cầu tối thiểu |
|---|---|---|---|
| FR-01 | **Trang chủ** | `/` | Hero ảnh lớn + tên thương hiệu; giới thiệu ngắn; 4 dịch vụ (S1 nổi bật nhất); trích gallery nổi bật; trích bài cẩm nang mới; khối CTA liên hệ |
| FR-02 | **Gallery theo concept** | `/bo-suu-tap`, `/bo-suu-tap/[concept]` | Ảnh được nhóm theo **concept** (ví dụ: studio, ngoại cảnh, phim trường…); lọc/chuyển concept; xem ảnh lớn (lightbox) |
| FR-03 | **Liên hệ** | `/lien-he` | SĐT (link `tel:`), Zalo (`https://zalo.me/0989796935`), Facebook, bản đồ Google Maps; CTA rõ ràng |
| FR-04 | **Blog / cẩm nang cưới** | `/cam-nang`, `/cam-nang/[slug]` | Danh sách bài + trang chi tiết bài; nội dung hướng tới cặp đôi sắp cưới |

Thành phần dùng chung (bắt buộc, phục vụ các FR trên):

| ID | Thành phần |
|---|---|
| UI-01 | Header: logo + menu (Trang chủ, Về chúng tôi, Dịch vụ, Bộ sưu tập, Cẩm nang, Liên hệ — mỗi mục cuộn tới 1 section trang chủ). Desktop: logo chính giữa, 3 mục đầu bên trái, 3 mục sau bên phải, cả 2 nhóm dồn sát về phía logo; mobile: logo trái + nút Menu. Đứng ở đầu trang (hero): nền header trong suốt, hoà vào ảnh nền hero; bắt đầu cuộn: nền trắng + kẻ đen trượt xuống (500ms, tắt khi giảm chuyển động) — tránh nội dung hero trượt dưới menu |
| UI-02 | Footer: logo, SĐT/Zalo, Facebook, link bản đồ |
| UI-03 | Nút liên hệ nhanh nổi (Gọi / Zalo) trên mobile |

**Ngoài phạm vi** (không làm khi chưa được duyệt): giỏ hàng, thanh toán, đặt lịch online, tài khoản người dùng, đa ngôn ngữ, CMS/admin, trang bảng giá.

---

## 7. Ngôn ngữ

- **Chỉ tiếng Việt**, có dấu đầy đủ, chính tả chuẩn.
- `<html lang="vi">`, metadata (title, description, OG) bằng tiếng Việt.
- Slug URL: tiếng Việt **không dấu**, kebab-case (`/cam-nang/chuan-bi-chup-anh-cuoi`).

---

## 8. Tài nguyên (assets)

| Loại | Link | Trạng thái trong repo |
|---|---|---|
| Logo | https://drive.google.com/drive/folders/1LP-7nS8VaHBSQT6x-TsAsl8bkXy3Kp1V?usp=drive_link | Chưa tải về — đang có `public/images/temp-logo.png` (logo tạm) |
| Ảnh / tư liệu | https://drive.google.com/drive/folders/1PErTJ2spzcLLxU_20owR0TcKVrKXpaRp?usp=drive_link | Chưa tải về |

Nguồn bổ sung được phép tham khảo: Facebook Page và Google Maps của khách (ảnh, địa chỉ, giờ mở cửa).

---

## 9. Nội dung sẵn có & dữ liệu chưa có

- **Nội dung sẵn có (giới thiệu, bảng giá, giờ mở cửa…): _(trống)_.**
- **Lưu ý / điều cần tránh: _(trống)_.**
- Hệ quả bắt buộc:
  - Không bịa **số liệu / sự thật cụ thể**: giá, địa chỉ, giờ mở cửa, số năm kinh nghiệm, số cặp đôi đã phục vụ, giải thưởng, đánh giá/testimonial gắn tên người thật.
  - Được phép viết **copy mô tả chung** (giới thiệu dịch vụ, bài cẩm nang) phù hợp ngành ảnh cưới.
  - Mọi chỗ cần dữ liệu thật → lấy từ file nội dung tập trung và đánh dấu `TODO(DEV87): cần xác nhận` để thay khi khách cung cấp.

---

## 10. Tiến độ

| Trường | Giá trị |
|---|---|
| Ưu tiên (GĐ chọn) | _(trống)_ |
| Hạn giao demo | _(trống — phiếu nhắc "SALE GHI HẠN")_ |
| Ngày gửi khách | _(trống)_ |
| Phản hồi của khách | _(trống)_ |

---

## 11. Câu hỏi mở (cần sale / khách xác nhận)

| # | Câu hỏi | Ảnh hưởng |
|---|---|---|
| Q1 | Hạn giao demo là ngày nào? | Tiến độ |
| Q2 | Khách đã đồng ý xem demo chưa? | Việc gửi demo |
| Q3 | USP / điểm khác biệt của studio? | Nội dung trang chủ |
| Q4 | Địa chỉ chính xác, giờ mở cửa? (có thể lấy từ Google Maps) | Liên hệ, footer |
| Q5 | Bảng giá các gói có được công khai không? | Có thêm trang/khối giá hay không |
| Q6 | ~~Danh sách concept cho gallery?~~ → Tạm dùng: Studio Hàn Quốc · Phim trường · Áo dài truyền thống (mục 13). Cần khách xác nhận tên concept chính thức. | Cấu trúc FR-02 |
| Q7 | Trang liên hệ có cần form gửi thông tin không? Nếu có, gửi về đâu (email / Zalo / Google Sheet)? | FR-03 |
| Q8 | Được phép hiển thị tên người liên hệ (Hồ Quốc Thống) không? | Liên hệ |
| Q9 | Có tên miền riêng chưa? | SEO, deploy |
| Q10 | Ô dev: dev phụ trách là ai? Phiếu ghi "3 ô vàng" nhưng có 4 ô ✏ — ô nào bắt buộc? | Quy trình phiếu |

---

## 12. Nhật ký thay đổi yêu cầu

Mọi thay đổi phạm vi / nội dung đã được xác nhận phải ghi vào đây **trước** khi code.

| Ngày | Thay đổi | Người xác nhận |
|---|---|---|
| 04/12/2026 | Tạo tài liệu từ Phiếu DEV 87 | — |
| 04/12/2026 | Duyệt thiết kế trang chủ "Editorial Lookbook" (mục 13): bảng màu, font, spacing, định mức chữ, phân bổ ảnh, 3 concept gallery. Trang chủ là landing page — menu cuộn tới section. | Chủ dự án (dev lead) |
| 04/12/2026 | Hero dùng `hero-banner` làm **ảnh nền toàn khung**, khung chữ viền kép đè lên bên phải (giữ bố cục banner). Gallery tab **"Tất cả"** trên desktop đổi sang **mảng ghép kiểu tạp chí** (lưới 12×10: ô so le có nhãn concept, khối màu đặc, đường kẻ chéo, chữ lớn tên 3 concept); mobile/tablet và các tab concept giữ lưới so le. | Chủ dự án (dev lead) |
| 04/12/2026 | Theo ảnh mẫu do chủ dự án cung cấp: **Hero** đổi sang bố cục banner (cặp đôi `hero-img` bên trái, khung viền kép bên phải với logo, dòng nghiêng kẹp gạch, tiêu đề in hoa + dải nhấn đảo màu, 3 dòng điểm nhấn) — bỏ phần giá/khuyến mãi của mẫu vì chưa có dữ liệu thật. **Giới thiệu** đổi sang bố cục "thương hiệu + tiêu đề in hoa | ảnh lớn bo cong" kèm khối Dịch vụ nền đen 4 icon và ô trích dẫn. **Cẩm nang** đổi sang card 2 biến thể, đọc bài trong Modal (bỏ link 404 `/cam-nang`). | Chủ dự án (dev lead) |
| 04/12/2026 | Rà soát "AI slop" (skill ui-taste) — xem mục 15: bỏ eyebrow lặp tiêu đề, số thứ tự vô nghĩa, copy sáo ("câu chuyện", "ngày trọng đại"), lưới ô icon ở CTA, hiệu ứng xuất hiện lặp ở mọi khối chữ; viết lại tiêu đề Giới thiệu, Dịch vụ, Gallery, CTA. | Chủ dự án (dev lead) |
| 04/12/2026 | Chốt **bộ style** (mục 14) và **thang xám mới** có đo tương phản (mục 13.1, thay bảng cũ): nền xen kẽ `#F7F7F7`, chữ phụ `#595959`. Hero đổi sang ảnh cưới sáng tràn màn hình (Hero-Centric), CTA chính "Tư vấn gói pre-wedding". Footer chuyển nền đen (khối đen cục bộ cùng CTA). | Chủ dự án (dev lead) |
| 09/12/2026 | Theo ảnh mẫu do chủ dự án cung cấp: **Hero** đổi sang bố cục 3 cột trên ảnh nền toàn khung `hero-background` (phủ lớp trắng hai bên): trái tiêu đề lớn + dòng phụ nghiêng + đoạn ngắn; giữa ảnh tròn `hero-circle` (crop lấy cô dâu chú rể làm tâm) có dòng chữ nghiêng vắt ngang; phải S1 "Pre-wedding" + CTA — thay khối giá "12 triệu" của mẫu vì chưa có giá (mục 9). Mobile: ảnh nền + ảnh tròn ở trên, chữ dưới. **Giới thiệu** đổi tên "Về chúng tôi" (`#ve-chung-toi`), bố cục ảnh lớn + ảnh polaroid xoay nghiêng | tiêu đề + đoạn văn; giữ màu gốc của ảnh (mẫu là đen trắng); polaroid không đổ bóng; bỏ khối thương hiệu & khối Dịch vụ 4 icon. **Menu** 6 mục: Trang chủ, Về chúng tôi, Dịch vụ, Bộ sưu tập, Cẩm nang, Liên hệ. | Chủ dự án (dev lead) |
| 09/12/2026 | Hero: bỏ lớp phủ trắng làm mờ ảnh nền — ảnh nền giữ rõ nét, 2 cột chữ đặt trong khung nền trắng viền mảnh (desktop); dòng chữ nghiêng nằm trọn trong ảnh tròn. Header desktop: logo chính giữa, 3 mục trái / 3 mục phải. "Về chúng tôi": 2 ảnh nổi bồng bềnh (ngoại lệ mục 15). | Chủ dự án (dev lead) |
| 09/12/2026 | Hero: thay khung trắng sau 2 cột chữ bằng vùng kính mờ tan dần vào ảnh nền (ngoại lệ mục 15). Header: 2 nhóm menu dồn về phía logo trung tâm. | Chủ dự án (dev lead) |
| 09/12/2026 | "Về chúng tôi": đổi 2 ảnh theo chủ dự án — ảnh lớn phía sau 932457562 (tháp champagne), ảnh polaroid phía trước 932457530 (tạo hình trái tim). | Chủ dự án (dev lead) |
| 09/12/2026 | Hero: bỏ vùng kính mờ (gỡ ngoại lệ Glassmorphism ở mục 15). Chữ 2 cột desktop đậm hơn (serif 500, nội dung 500) và đặt trên dải nền trắng 90% ôm sát từng dòng; ảnh nền giữ rõ nét. Bỏ đường cong trang trí dưới "Pre-wedding" (nét mảnh bị chìm trên ảnh). | Chủ dự án (dev lead) |
| 09/12/2026 | Hero: bỏ nền trắng của các dải ôm chữ, thay bằng xử lý chính ảnh nền phía sau từng dòng chữ (blur 8px + giảm tương phản 0.4 + tăng sáng 1.8) — không phủ màu; ảnh ngoài các dải giữ rõ nét. | Chủ dự án (dev lead) |
| 09/12/2026 | Hero (desktop): chữ 2 cột đổi sang `white`; vùng ảnh sau từng dòng chữ chuyển sang làm mờ + tối (blur 8px, contrast 0.5, brightness 0.5) để chữ trắng ≥ 6:1 cả trên khăn trắng. Sửa lỗi vùng mờ không hiện ngoài thực tế: khối chữ dùng animation chỉ trượt (`.hero-slide`) vì animation opacity ở phần tử cha làm Chrome bỏ `backdrop-filter`. Mobile giữ chữ `ink` trên nền trắng. | Chủ dự án (dev lead) |
| 09/12/2026 | Hero (desktop): bỏ mọi xử lý vùng ảnh quanh chữ (không blur, không dải nền) — ảnh nền nguyên vẹn; chỉ đổi màu chữ theo nền từng cột: cột trái (trên khăn trắng) chữ `ink` + quầng trắng mảnh bám nét; cột phải (trên rêu/tán lá) chữ `white` + quầng `ink` mảnh bám nét (ngoại lệ mục 15). | Chủ dự án (dev lead) |
| 09/12/2026 | Hero: thay ảnh nền bằng ảnh váy cưới xoè trên sàn do chủ dự án cung cấp (cắt bỏ dấu ảnh AI). Ảnh sáng màu toàn khung → cột phải đổi sang chữ `ink` + quầng trắng như cột trái. Đoạn văn 2 cột đậm 600. | Chủ dự án (dev lead) |
| 09/12/2026 | Header: trong suốt khi đang ở hero (ảnh nền hero phủ lên cả vùng header), chuyển nền trắng + kẻ đen bằng hiệu ứng trượt xuống khi cuộn qua hết hero (UI-01). | Chủ dự án (dev lead) |
| 09/12/2026 | Khối nền đen (CTA liên hệ, footer): màu bôi đen chữ đảo thành nền `white` chữ `ink` (mặc định toàn site là nền `ink` chữ `white`, trùng màu nền). Dòng bản quyền footer căn giữa. | Chủ dự án (dev lead) |
| 09/12/2026 | CTA liên hệ: ảnh cô dâu thêm hiệu ứng ảnh kim loại phản chiếu (nghiêng theo con trỏ, dải sáng, vệt loá) — chuyển thể ReflectiveCard của React Bits, không thêm thư viện (bỏ video/webcam/icon @hugeicons). Ngoại lệ mục 15. | Chủ dự án (dev lead) |
| 09/12/2026 | Header: chuyển nền trắng ngay khi bắt đầu cuộn (thay vì khi qua hết hero) — nội dung hero trượt dưới header trong suốt làm chìm menu. | Chủ dự án (dev lead) |
| 09/12/2026 | Rút gọn khoảng trắng các section sau hero (theo chủ dự án): padding dọc desktop 104–136px → 80–88px, mobile 64–80px → 56px; khoảng tiêu đề → nội dung 56px → 40px (mục 13.1, 13.2). Tiêu đề "Cẩm nang cho cặp đôi sắp cưới" căn giữa. | Chủ dự án (dev lead) |
| 12/12/2026 | Gallery: các tab concept (Studio Hàn Quốc, Phim trường, Áo dài truyền thống) đổi sang xấp ảnh xoè "nảy" (`BounceCards`, chuyển thể React Bits, không thêm thư viện, bỏ bóng đổ); tab "Tất cả" giữ nguyên bố cục (mảng ghép desktop, lưới so le mobile). Nút "Xem trọn bộ sưu tập" mở cửa sổ xem lướt toàn bộ ảnh ngay trên trang chủ thay vì chuyển sang `/bo-suu-tap`. Ngoại lệ mục 15. | Chủ dự án (dev lead) |
| 12/12/2026 | Cẩm nang: ảnh bìa trong cửa sổ đọc bài có tiêu điểm riêng từng bài (`coverPosition`); bài "Gợi ý concept chụp ảnh cưới studio tối giản" canh khung 17% để không cắt mặt cặp đôi. | Chủ dự án (dev lead) |
| 12/12/2026 | Dịch vụ: theo code mẫu `CategoryScroller` do chủ dự án cung cấp, đổi bố cục Bento sang **chồng thẻ ảnh 3D chạy theo cuộn** (thay carousel ngang làm trước đó, bỏ token `rounded-card`). Tiêu đề căn giữa, không đoạn giới thiệu (bỏ theo chủ dự án). Desktop ≥ 1024px: sân khấu sticky — cột trái tên dịch vụ (+ nhãn "Dịch vụ chủ lực" cho S1), giữa chồng 4 thẻ ảnh (thẻ giữa thẳng & nét, thẻ trên/dưới nghiêng rotateX, nhỏ & tối dần), cột phải mô tả + CTA + chỉ báo vị trí bấm được; cuộn trong section đổi dịch vụ theo thứ tự S1 → S4. Mobile/tablet & giảm chuyển động: danh sách tĩnh (S1 rộng hết hàng, có CTA). Bỏ số thứ tự "01" khổng lồ của mẫu (mục 15). Ngoại lệ mục 15 (AGENTS 4.13, 4.14). | Chủ dự án (dev lead) |
| 12/12/2026 | Hero: chữ lớn "Lưu giữ khoảnh khắc" và "Pre-wedding" thêm hiệu ứng chữ "kính cong" (`WarpText`, chuyển thể React Bits, viết lại bằng WebGL2 thuần — không thêm `ogl`): gợn kính + thấu kính phồng theo con trỏ + sóng xung kích khi bấm, hiện dần khi tải. Chữ thật giữ trong DOM. Ngoại lệ mục 15. | Chủ dự án (dev lead) |
| 12/12/2026 | Hero: ảnh tròn cô dâu chú rể trôi nhẹ theo con trỏ chuột trong phạm vi hero (`PointerShift`); khung tròn, vòng kẻ và dòng chữ nghiêng đứng yên. Ngoại lệ mục 15. | Chủ dự án (dev lead) |
| 12/12/2026 | Rút gọn khoảng trắng trang chủ (theo chủ dự án): padding dọc các section sau hero desktop 80–88px → 64px, tablet 64–72px → 56px, mobile 56px → 48px (mục 13.2). Sân khấu chồng thẻ dịch vụ thấp lại vừa thẻ (37.5rem → 31rem) và kéo phần trống phía trên thẻ đầu / dưới thẻ cuối vào (−3.5rem). | Chủ dự án (dev lead) |
| 12/12/2026 | Hero (desktop): giới hạn chiều cao tối đa `header + 62.5rem` (bằng 1 màn 16:9) → trên màn lớn / cao hơn 16:9 hero co giãn theo chiều rộng như các section khác thay vì luôn cao bằng màn hình (mục 13.2). | Chủ dự án (dev lead) |
| 12/12/2026 | Menu mobile (UI-01): cao đúng 1 màn hình (`100dvh`, các mục co theo chiều cao để không cuộn trong menu), khoá cuộn trang khi menu mở. Sửa lỗi chữ menu/nút Gọi bị xanh dương: CSS antd chưa vào `@layer antd` nên đè class Tailwind → bật `layer` cho `AntdRegistry`, link antd đặt màu `ink`. | Chủ dự án (dev lead) |
| 12/12/2026 | Dịch vụ (bản tĩnh — tablet, và desktop khi giảm chuyển động): S1 giữ rộng hết hàng; S2–S4 đổi từ lưới 2 cột sang một hàng cuộn ngang (snap, tràn sát mép màn). Mobile giữ xếp dọc. Gallery (mobile): thanh tab concept đổi sang hàng cuộn ngang. Khoá cuộn trang khi mở xem ảnh Gallery / đọc bài Cẩm nang / menu mobile (`useScrollLock`). | Chủ dự án (dev lead) |
| 12/12/2026 | Hero (mobile/tablet): cao đúng 1 màn hình theo chiều dọc (chiều cao xác định để ảnh tròn đo được theo `cqh`) (tablet dọc ≥ 1024px không còn bị trần 62.5rem — trần chỉ áp cho màn ngang); hiện thêm đoạn giới thiệu "Dreams Bridal đồng hành cùng cặp đôi…" trên mobile. | Chủ dự án (dev lead) |

---

## 13. Thiết kế trang chủ — "Editorial Lookbook" (đã duyệt 04/12/2026)

Phong cách tạp chí cưới tối giản: nền trắng, ảnh cưới là điểm nhấn màu duy nhất, S1 ở vị trí trung tâm.

### 13.1. Design tokens (khai báo trong `app/globals.css` → `@theme`; bảng màu mặc định của Tailwind đã bị xoá)

| Token | Mã | Dùng cho | Tương phản |
|---|---|---|---|
| `white` | `#FFFFFF` | Nền chính | — |
| `paper` | `#F7F7F7` | Nền section xen kẽ, card | — |
| `ink` | `#111111` | Chữ chính, tiêu đề, nút chính, logo, nền CTA & footer | 18.88 trên trắng · 17.63 trên paper |
| `gray-700` | `#595959` | Chữ phụ, meta bài viết, chú thích ảnh | 7.0 trên trắng · 6.54 trên paper |
| `gray-500` | `#767676` | Chữ phụ nhỏ, placeholder — **chỉ trên nền trắng** | 4.54 trên trắng · 4.24 trên paper (không đạt) |
| `gray-400` | `#949494` | Viền ô input, icon phụ — **không dùng cho chữ** | 3.03 trên trắng |
| `line` | `#E5E5E5` | Đường kẻ trang trí, divider | 1.26 (chỉ trang trí) |
| `on-ink-muted` | `#A3A3A3` | Chữ phụ trên khối đen (CTA, footer); chữ chính trên đen dùng `white` | 7.49 trên ink (white: 18.88) |
| `rounded-photo` | 3px | Bo góc ảnh, card | |

- **Quy tắc:** trên nền `paper`, chữ phụ luôn dùng `gray-700`, không dùng `gray-500`.
- Không có màu nhấn: CTA nổi bật bằng tương phản (nút đen đặc trên nền trắng / nút trắng trên khối đen) và kích thước.
- Font: **Cormorant Garamond** 400–500 (tiêu đề, serif) + **Be Vietnam Pro** 400–600 (nội dung), subset `vietnamese`. Letter-spacing tiêu đề = 0. Chữ nội dung ≥ 16px, nhãn ≥ 12px.
- Khoảng cách tiêu đề section → nội dung: 32px mobile / 40px desktop (`mb-8 lg:mb-10`) — rút gọn 09/12/2026.
- Grid gap: 20–24px mobile / 32–40px desktop (`gap-5 md:gap-6 lg:gap-9`).
- Chiều rộng khối văn bản: 560–620px (`max-w-[37.5rem]`).
- Phân tách section: luân phiên `white` / `paper` + đường kẻ 1px `line`; bố cục ảnh so le, không đóng hộp dày.
- Màn hình ≥ 1920px: toàn bộ hệ `rem` phóng theo chiều rộng (`html { font-size: min(100vw/120, 24px) }`) → không có khoảng trắng thừa.

### 13.2. Cấu trúc & định mức từng section (`/`)

| # | Section | Tiêu đề | Nội dung | Padding dọc (PC / Mobile) | Nền |
|---|---|---|---|---|---|
| 1 | Hero | 6–10 từ | 15–22 từ | Mobile/tablet: đúng 1 màn hình (`max(100svh, 36rem + header)`), hiện cả đoạn giới thiệu; desktop: đúng 1 màn hình, màn ngang tối đa `62.5rem` (+ header) | `paper` + cặp đôi & khung viền kép |
| 2 | Giới thiệu ngắn | 5–8 từ | 40–55 từ | 64 / 48px | `paper` |
| 3 | 4 dịch vụ (S1 chủ lực) | 5–8 từ | 18–25 từ / dịch vụ | 64 / 48px | `paper` |
| 4 | Trích gallery concept | 5–8 từ | 10–15 từ + tab lọc | 64 / 48px | `paper` |
| 5 | Trích cẩm nang | 5–8 từ | 18–24 từ / bài | 64 / 48px | `paper` |
| 6 | CTA liên hệ | 6–10 từ | 18–25 từ | 64 / 48px | `ink` |
| 7 | Footer | Logo | 20–30 từ | 64 / 48px | `ink` |

### 13.3. Phân bổ ảnh (nguồn: `public/images/library`, xử lý bằng `scripts/prepare-images.py`)

| Vị trí | Ảnh gốc | File dùng |
|---|---|---|
| Logo | `main-logo.jpg` | `brand/logo-*.png` (tách nền, bản đen/trắng), `app/icon.png` |
| Hero – ảnh nền | `hero-background-vay-cuoi.png` do chủ dự án cung cấp (1728×576, váy cưới xoè trên sàn; thay ảnh bàn tiệc ngoài vườn `hero-background.png`). **Có dấu nhận diện ảnh AI (ngôi sao Gemini) góc dưới phải → đã cắt bỏ mép phải (x > 1575).** TODO(DEV87): cần xác nhận được phép dùng ảnh AI trên web | `home/hero-nen-vay-cuoi.jpg` |
| Hero – ảnh tròn | `hero-circle.jpg` do chủ dự án cung cấp — crop vuông lấy cô dâu & chú rể làm tâm | `home/hero-cap-doi-tron.jpg` |
| Về chúng tôi | 932457562 (tháp champagne, ảnh lớn 3:4) + 932457530 (tạo hình trái tim, ảnh polaroid 4:5) — giữ nguyên tông màu gốc, crop bỏ logo ở mép dưới | `home/intro-*.jpg` |
| S1 | 932201154, 932228296, 932200699 | `home/s1-*.jpg` |
| S2 | 825273339 — **đã crop** bỏ chữ "BEHIND THE SCENCE" và mép softbox | `home/s2-phim-truong.jpg` |
| S3 | 592934957 (bản nét cao cùng thiết kế với 594962308, ảnh 594962308 chỉ 394px), 592832007 | `home/s3-*.jpg` |
| S4 | 808431227 — crop cận gương mặt | `home/s4-makeup-co-dau.jpg` |
| CTA | 834275542 (cô dâu phông đen, hoà vào nền `ink`) | `home/cta-*.jpg` |
| Gallery | 16 ảnh theo 3 concept | `gallery/<concept>/anh-XX.jpg` |
| Cẩm nang | 592904792, 847462130, 928081278 | `blog/*.jpg` |

Không dùng ảnh có chữ "BEHIND THE SCENCE" (sai chính tả) hoặc ảnh khuyến mãi có giá/ưu đãi (703745968, 802308488...).

---

## 14. Bộ style giao diện (đã chốt 04/12/2026, đối chiếu `styles.csv` của skill ui-ux-pro-max)

| Mức | Style (No.) | Áp dụng ở | Cách điều chỉnh cho dự án |
|---|---|---|---|
| Chính | Exaggerated Minimalism (47) | Ngôn ngữ tổng thể: đen trên trắng, khoảng trắng rộng, tiêu đề serif cỡ rất lớn; "statement" DREAMS BRIDAL tràn ngang cuối footer | **Không** dùng weight 900 và letter-spacing âm (dấu tiếng Việt chồng nhau): serif 400–500, tracking ≥ 0 |
| Chính | Editorial Grid / Magazine (66) | Giới thiệu (lưới 5/7, một drop cap), Gallery (nhãn concept khi xem "Tất cả"), Cẩm nang (bài nổi bật 7/5 + chuyên mục) | Parallax ảnh **nhẹ, chỉ desktop**, tắt trên mobile & khi giảm chuyển động. **Bỏ** page-flip |
| Bổ trợ | Minimalist Monochrome (70) | Đường kẻ mảnh phân cách, hover/active đảo đen ↔ trắng (nút, tab gallery, ô liên hệ, menu), menu mobile toàn màn hình + nhãn chữ "Menu", không đổ bóng | Chỉ mượn chi tiết; không ép radius 0 cho ảnh; sự ấm áp do ảnh cưới đảm nhận |
| Bổ trợ | Hero-Centric (20 — deprecated, theo mẫu thay thế `landing/hero-centric-design`) | Chỉ hero trang chủ: ảnh cưới tràn màn hình, 1 CTA chính "Tư vấn gói pre-wedding" | **Bỏ** CTA glow/pulse; CTA tĩnh khi giảm chuyển động. Mobile: ảnh ở trên, chữ trên nền trắng bên dưới (không đè chữ lên ảnh) |
| Bổ trợ | Bento Box Grid (39) | ~~Khối 4 dịch vụ~~ — từ 12/12/2026 khối dịch vụ là carousel ngang (mục 12); chỉ giữ nguyên tắc S1 nổi bật nhất (thẻ đầu, đứng giữa khi vào section, nhãn "Dịch vụ chủ lực", CTA chính luôn hiện) | Chỉ giữ **tỉ lệ** Bento: ảnh + khối chữ có 1 đường kẻ mảnh; không card nền xám bo tròn, không hover phóng to (khối không bấm được) |
| Nền tảng | Accessible & Ethical (8) | Toàn site | Focus ring 3px (trắng trên khối đen), skip link, vùng chạm ≥ 44px, alt tiếng Việt, `prefers-reduced-motion` |

**Style cần tránh:** Vintage Analog / Retro Film (68) — grain, sepia ngược quy định màu; Parallax Storytelling (49) — không thân thiện mobile, hại SEO cẩm nang; Dark Mode OLED (7) — chỉ dùng khối đen cục bộ (CTA, footer), không làm nền chính; Swiss Modernism 2.0 (50) — thiếu cảm xúc, sans Helvetica lệch yêu cầu serif; Social Proof-Focused (24) — mục 9 cấm testimonial/số liệu chưa xác nhận; Glassmorphism (3), Aurora (65), Soft UI Evolution (19) — phụ thuộc màu/gradient/pastel.

**Nếu Q7 chốt có form liên hệ:** đặt trong khối riêng, bố cục thường (không theo Exaggerated Minimalism); viền ô input dùng `gray-400` (≥ 3:1); nhãn luôn hiển thị, lỗi ngay dưới ô.

---

## 15. Chống "AI slop" (rà soát 04/12/2026 bằng skill ui-taste)

Các mẫu đã gỡ khỏi trang chủ và **không được đưa lại** ở section mới:

| Mẫu | Thay bằng |
|---|---|
| Eyebrow nhắc lại tiêu đề ("— DỊCH VỤ" trên "Dịch vụ…") | Không eyebrow. Chỉ dùng nhãn khi mang thông tin mới (hero: "Studio ảnh cưới · TP. Hồ Chí Minh") |
| Số thứ tự không biểu thị trình tự (№ 01, 01–09 dưới ảnh, 01–03 ở bài viết, "01" khổng lồ ở dịch vụ) | Bỏ. Thứ tự S1 → S4 thể hiện bằng vị trí & kích thước |
| Copy sáo: "câu chuyện" lặp, "ngày trọng đại", "Sẵn sàng viết nên…" | Tiêu đề nói thẳng nội dung: "Một nơi lo trọn ngày cưới", "Bốn dịch vụ của Dreams Bridal", "Ảnh cưới theo từng concept", "Hẹn lịch tư vấn với Dreams Bridal" |
| Pull quote chép lại câu ngay phía trên; chữ ký logo dưới đoạn văn; slogan lặp 4 lần | Bỏ phần lặp |
| Lưới ô icon–nhãn–giá trị–mũi tên (CTA liên hệ) | Số hotline cỡ lớn bấm để gọi + một hàng link chữ |
| ~~_Ngoại lệ đã duyệt:_ khối "Dịch vụ" 4 icon và khối thương hiệu lặp logo trong section Giới thiệu~~ | Đã gỡ khi đổi bố cục "Về chúng tôi" (09/12/2026) |
| _Ngoại lệ đã duyệt (09/12/2026):_ 2 ảnh section "Về chúng tôi" nổi bồng bềnh liên tục (`.float-water`) | Chủ dự án yêu cầu. Biên độ ≤ 14px, nghiêng ≤ 0.6°, nhịp 6.5–8s lệch pha; tắt hoàn toàn khi `prefers-reduced-motion`. Không áp dụng cho section khác |
| _Ngoại lệ đã duyệt (09/12/2026):_ quầng `text-shadow` bám nét chữ ở 2 cột chữ hero (desktop) | Chỉ để chữ đọc được trên ảnh nền nhiều mảng sáng/tối; màu lấy từ token (`white` sau chữ `ink`, `ink` sau chữ `white`), bán kính ≤ 0.7em, không màu, không chuyển động. Không dùng ở section khác |
| _Ngoại lệ đã duyệt (09/12/2026):_ ảnh cô dâu ở khối CTA liên hệ nghiêng theo con trỏ + dải sáng / vệt loá phản chiếu kiểu kim loại (`ReflectivePhoto`, chuyển thể từ React Bits ReflectiveCard) | Chủ dự án yêu cầu. Chỉ cộng ánh sáng trắng (WebGL, hoà `screen`), không màu, không bóng đổ, không con trỏ bấm; nghiêng ≤ 10°; tắt nghiêng khi `prefers-reduced-motion`; không WebGL2 → ảnh tĩnh. Không áp dụng cho section khác |
| _Ngoại lệ đã duyệt (12/12/2026):_ tab concept của gallery dùng xấp ảnh xoè `BounceCards` — ảnh bật ra kiểu lò xo khi mở tab, ảnh được trỏ/chọn dựng thẳng & phóng 1.06, ảnh khác dạt sang hai bên | Chủ dự án yêu cầu. Không bóng đổ, viền `white`, bo `rounded-photo`; ảnh bấm được (mở ảnh lớn) nên có hover; cảm ứng: chạm lần 1 chọn, lần 2 mở; giảm chuyển động → không nảy. Tab "Tất cả" không dùng |
| _Ngoại lệ đã duyệt (12/12/2026):_ chồng thẻ ảnh dịch vụ chạy theo cuộn trang (sân khấu `sticky`) — khác "scroll-jacking" ở AGENTS 4.13 vì không chặn wheel/touch, trình duyệt vẫn cuộn bình thường | Chủ dự án yêu cầu. Chỉ desktop ≥ 1024px & không giảm chuyển động; còn lại danh sách tĩnh. Tên/mô tả/CTA đổi (fade-in) theo thẻ giữa — ngoại lệ "chữ đứng yên" (4.14); mỗi lúc chỉ 1 CTA trong DOM. Thẻ không bấm được (không hover); chỉ báo vị trí là nút cuộn tới dịch vụ. Không áp dụng cho section khác |
| _Ngoại lệ đã duyệt (12/12/2026):_ chữ "Lưu giữ khoảnh khắc" & "Pre-wedding" ở hero gợn kính liên tục + thấu kính phồng theo con trỏ (`WarpText`) | Chủ dự án yêu cầu, theo cấu hình React Bits (warpStrength 0.08, warpScale 1.7, speed 0.55, lens bulge, pointerInfluence 0.42, pointerStrength 0.38, refraction 0.018, chromatic 0.35, idleDrift 0.2, ripple, clickRipple, intro). Chỉ 2 dòng chữ này; khúc xạ/chromatic chuyển sang tách lớp đơn sắc (không viền màu); gợn xung kích khi bấm không đổi con trỏ; giữ đúng font/weight/tracking/quầng trắng của chữ gốc (canvas vẽ lại theo vị trí ký tự trình duyệt đã dàn trang); chữ DOM giữ cho SEO & trình đọc màn hình; giảm chuyển động hoặc không có WebGL2 → chữ tĩnh. Không áp dụng cho section khác |
| _Ngoại lệ đã duyệt (12/12/2026):_ ảnh trong khung tròn hero trôi theo con trỏ (`PointerShift`) | Chủ dự án yêu cầu. Ảnh phóng sẵn 1.1, dịch tối đa ±4% kích thước khung, làm mượt; khung tròn đứng yên, không đổi con trỏ. Tắt trên thiết bị cảm ứng và khi giảm chuyển động. Không áp dụng cho section khác |
| Card nền xám bo tròn + hover phóng to ở khối **không bấm được** | Ảnh + khối chữ kẻ mảnh, không hover |
| Cùng một hiệu ứng xuất hiện ở mọi khối chữ (fade-up, "kéo màn", stagger) + "Cuộn để khám phá" | Một ngữ pháp chuyển động: hero hiện 1 lần khi tải; ảnh hiện dần + parallax nhẹ; chữ đứng yên |
| 4 link footer cùng trỏ về một anchor | Danh sách dịch vụ là chữ thường |
| Mũi tên trên mọi nút | Nút không icon; mũi tên chỉ ở link chữ dẫn đi nơi khác |
