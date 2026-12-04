# Dreams Bridal — Tài liệu yêu cầu website (Phiếu DEV 87)

> **Nguồn gốc:** chép lại từ `dreams-bridal.pdf` (Phiếu DEV 87), sale ghi.
> **Vai trò của file:** đây là **nguồn sự thật duy nhất** về phạm vi và nội dung của dự án. Mọi tính năng, trang, nội dung thêm vào phải đối chiếu với file này (xem quy tắc trong [`AGENTS.md`](../AGENTS.md)).
> **Cập nhật lần cuối:** 04/12/2026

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
| UI-01 | Header: logo + menu (Trang chủ, Bộ sưu tập, Cẩm nang, Liên hệ); menu mobile |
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
- Khoảng cách tiêu đề section → nội dung: 32–40px mobile / 48–64px desktop (`mb-9 lg:mb-14`).
- Grid gap: 20–24px mobile / 32–40px desktop (`gap-5 md:gap-6 lg:gap-9`).
- Chiều rộng khối văn bản: 560–620px (`max-w-[37.5rem]`).
- Phân tách section: luân phiên `white` / `paper` + đường kẻ 1px `line`; bố cục ảnh so le, không đóng hộp dày.
- Màn hình ≥ 1920px: toàn bộ hệ `rem` phóng theo chiều rộng (`html { font-size: min(100vw/120, 24px) }`) → không có khoảng trắng thừa.

### 13.2. Cấu trúc & định mức từng section (`/`)

| # | Section | Tiêu đề | Nội dung | Padding dọc (PC / Mobile) | Nền |
|---|---|---|---|---|---|
| 1 | Hero | 6–10 từ | 15–22 từ | Vừa đúng 1 màn hình (`100svh − header`) | `paper` + cặp đôi & khung viền kép |
| 2 | Giới thiệu ngắn | 5–8 từ | 40–55 từ | 120 / 72px | `paper` |
| 3 | 4 dịch vụ (S1 chủ lực) | 5–8 từ | 18–25 từ / dịch vụ | 136 / 80px | `paper` |
| 4 | Trích gallery concept | 5–8 từ | 10–15 từ + tab lọc | 128 / 76px | `paper` |
| 5 | Trích cẩm nang | 5–8 từ | 18–24 từ / bài | 120 / 72px | `paper` |
| 6 | CTA liên hệ | 6–10 từ | 18–25 từ | 104 / 64px | `ink` |
| 7 | Footer | Logo | 20–30 từ | 64 / 48px | `ink` |

### 13.3. Phân bổ ảnh (nguồn: `public/images/library`, xử lý bằng `scripts/prepare-images.py`)

| Vị trí | Ảnh gốc | File dùng |
|---|---|---|
| Logo | `main-logo.jpg` | `brand/logo-*.png` (tách nền, bản đen/trắng), `app/icon.png` |
| Hero (ảnh nền banner) | `hero-banner.png` do chủ dự án cung cấp (3648×1152). **Ảnh có dấu nhận diện tạo bằng AI (ngôi sao Gemini) ở góc dưới phải → đã cắt bỏ mép phải.** TODO(DEV87): cần xác nhận được phép dùng ảnh AI-edit trên web | `home/hero-banner.jpg` |
| Giới thiệu | 807938607 (ngang, phông lụa & hoa sen) | `home/intro-phong-lua.jpg` |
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
| Bổ trợ | Bento Box Grid (39) | Khối 4 dịch vụ: S1 ô 2×2 lớn nhất có CTA chính, S2 2×1, S3/S4 1×1 | Chỉ giữ **tỉ lệ** Bento: ảnh + khối chữ có 1 đường kẻ mảnh; không card nền xám bo tròn, không hover phóng to (khối không bấm được) |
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
| _Ngoại lệ đã duyệt:_ khối "Dịch vụ" 4 icon và khối thương hiệu lặp logo trong section Giới thiệu | Giữ vì làm theo ảnh mẫu chủ dự án yêu cầu (04/12/2026); 4 mục là chữ, không phải 4 link trùng đích |
| Card nền xám bo tròn + hover phóng to ở khối **không bấm được** | Ảnh + khối chữ kẻ mảnh, không hover |
| Cùng một hiệu ứng xuất hiện ở mọi khối chữ (fade-up, "kéo màn", stagger) + "Cuộn để khám phá" | Một ngữ pháp chuyển động: hero hiện 1 lần khi tải; ảnh hiện dần + parallax nhẹ; chữ đứng yên |
| 4 link footer cùng trỏ về một anchor | Danh sách dịch vụ là chữ thường |
| Mũi tên trên mọi nút | Nút không icon; mũi tên chỉ ở link chữ dẫn đi nơi khác |
