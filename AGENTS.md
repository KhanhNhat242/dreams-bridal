<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Dreams Bridal — Quy tắc dự án (BẮT BUỘC)

> Áp dụng cho **mọi** thay đổi: code, nội dung, ảnh, cấu hình — do người hay AI agent thực hiện.
> Nguồn sự thật về phạm vi: [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md). Đọc file đó trước khi làm bất cứ việc gì.

## 1. Phạm vi — bám sát yêu cầu

1. Mọi tính năng / trang / khối nội dung phải gắn với một ID trong `docs/REQUIREMENTS.md` (FR-01…FR-04, UI-01…UI-03, S1…S4). Không có ID → **không làm**.
2. Thứ nằm trong mục "Ngoài phạm vi" (giỏ hàng, thanh toán, đặt lịch online, tài khoản, đa ngôn ngữ, CMS, trang bảng giá…) chỉ được làm khi đã được xác nhận **và** đã ghi vào mục 12 "Nhật ký thay đổi yêu cầu".
3. Yêu cầu mới / thông tin mới từ sale hoặc khách → **cập nhật `docs/REQUIREMENTS.md` trước**, code sau. Câu hỏi đã có câu trả lời → chuyển từ mục 11 sang nội dung chính và ghi nhật ký.
4. Gặp chỗ mơ hồ → thêm vào mục 11 "Câu hỏi mở" và chọn phương án an toàn, dễ thay, không tự mở rộng phạm vi.

## 2. Nội dung — không bịa dữ liệu

1. **Cấm bịa** sự thật cụ thể: giá, địa chỉ, giờ mở cửa, số năm hoạt động, số cặp đôi, giải thưởng, đối tác, testimonial gắn tên người thật, cam kết/khuyến mãi.
2. Được viết copy mô tả chung (giới thiệu dịch vụ, bài cẩm nang) — giọng văn tinh tế, trang trọng, hướng tới cặp đôi sắp cưới.
3. Toàn bộ dữ liệu doanh nghiệp (tên, SĐT, Zalo, Facebook, Maps, dịch vụ, concept, bài viết) đặt **tập trung** trong thư mục `content/` (file TypeScript có kiểu). Component **không** hard-code các dữ liệu này.
4. Chỗ thiếu dữ liệu thật → đánh dấu `// TODO(DEV87): cần xác nhận – <nội dung>` ngay tại file `content/`, và không hiển thị chữ "placeholder", "lorem ipsum" ra giao diện.
5. Thông tin liên hệ chuẩn: SĐT `0989796935` (`tel:0989796935`), Zalo `https://zalo.me/0989796935`, Facebook `https://www.facebook.com/profile.php?id=100068136803545`, Maps `https://maps.app.goo.gl/BMvq1pv5LXVRNaa37`. Không hiển thị tên người liên hệ khi chưa được phép (Q8).
6. Dịch vụ giữ đúng thứ tự S1→S4; **S1 – Gói chụp ảnh cưới pre-wedding luôn nổi bật nhất**.

## 3. Ngôn ngữ

1. 100% giao diện bằng **tiếng Việt có dấu**, không sót chữ tiếng Anh từ template (kể cả `alt`, `aria-label`, title, thông báo lỗi, text của antd → dùng locale `vi_VN`).
2. `<html lang="vi">`; metadata từng trang (title, description, Open Graph) bằng tiếng Việt, title theo mẫu `<Tên trang> | Dreams Bridal`.
3. Slug URL: tiếng Việt không dấu, kebab-case. Route chuẩn: `/`, `/bo-suu-tap`, `/bo-suu-tap/[concept]`, `/lien-he`, `/cam-nang`, `/cam-nang/[slug]`.

## 4. Thiết kế — "Trắng đen thanh lịch"

1. Màu chỉ gồm các token ở `docs/REQUIREMENTS.md` mục 13.1 (`white`, `paper`, `ink`, `gray-700`, `gray-500`, `gray-400`, `line`, `on-ink-muted`) — bảng màu mặc định của Tailwind đã bị xoá. **Không** dùng màu bão hoà, không dùng be/vàng kem/gold; mọi màu nhấn phải được xác nhận và ghi vào REQUIREMENTS.
   - Trên nền `paper` chữ phụ luôn dùng `gray-700` (không dùng `gray-500`). `gray-400` chỉ cho viền input/icon, không cho chữ.
   - Khối nền đen (`bg-ink`) chỉ dùng cục bộ cho CTA và footer; chữ trên đó dùng `white` / `on-ink-muted`.
2. Không hard-code mã màu rải rác trong component — dùng token Tailwind / theme antd.
3. Giao diện sáng cố định; không tự đổi sang dark mode theo hệ điều hành.
4. Typography: serif thanh lịch cho tiêu đề + sans dễ đọc cho nội dung, tải qua `next/font` với `subsets` có **`vietnamese`**. Kiểm tra dấu tiếng Việt hiển thị đúng.
   - Tiêu đề serif nét 400–500, **letter-spacing ≥ 0** (không tracking âm, không weight 900). Chữ nội dung ≥ 16px, nhãn ≥ 12px.
5. Ảnh là trọng tâm: ảnh lớn, nhiều khoảng trắng, bố cục tối giản. Animation nhẹ nhàng, dùng hệ `data-reveal` sẵn có trong `globals.css`, luôn tôn trọng `prefers-reduced-motion`.
6. Mobile-first: phải đẹp và dùng tốt ở 360px; có nút Gọi/Zalo nổi trên mobile (UI-03). Không tràn ngang.
7. **Không để 1 chữ rớt xuống dòng cuối** ở mọi đoạn text (desktop, tablet, mobile): mọi chuỗi hiển thị đi qua `keepTogether()` trong `lib/typography.ts` (nối 2 chữ cuối bằng NBSP), kết hợp `text-wrap: pretty/balance` sẵn có trong `globals.css`. Nhãn ngắn (menu, tab, số liệu) dùng `whitespace-nowrap`.
8. **Không có khoảng trắng thừa trên màn hình lớn**: dùng `Container` (`components/ui/container.tsx`) và đơn vị `rem` (không dùng `px` cứng cho kích thước bố cục) để bố cục phóng theo quy tắc `font-size` ≥ 1920px trong `globals.css`.
9. Tuân thủ thông số thiết kế trang chủ ở `docs/REQUIREMENTS.md` mục 13 (token màu, padding từng section, định mức số chữ, gap). Tiêu đề section dùng `SectionHeading`, nút dùng `ButtonLink` — không tự style lại.
10. Style nền (`*`, `body`, thẻ HTML) phải nằm trong `@layer base`; style ngoài layer sẽ đè lên class Tailwind.
11. **Bộ style đã chốt** ở `docs/REQUIREMENTS.md` mục 14 — mọi section mới phải theo đúng vai trò của từng style (Exaggerated Minimalism + Editorial Grid là chính; Monochrome cho đường kẻ/trạng thái; Bento cho khối dịch vụ; Hero-Centric chỉ cho hero; Accessible & Ethical là nền tảng). Không dùng các style trong danh sách "cần tránh".
12. **Không đổ bóng** (`shadow-*`), không glow/pulse. Trạng thái hover/active = đảo đen ↔ trắng; `active:` đổi ngay (`active:transition-none`).
13. Parallax chỉ qua `components/ui/parallax.tsx` (tự tắt trên mobile & reduced-motion). Không page-flip, không scroll-jacking.
14. **Một ngữ pháp chuyển động:** chỉ hero có hiệu ứng khi tải trang; ở các section khác chỉ **ảnh** dùng `data-reveal="up"` (và parallax). Chữ đứng yên — không thêm hiệu ứng xuất hiện cho từng tiêu đề/đoạn văn. Không đặt `clip-path` trên phần tử được IntersectionObserver theo dõi; không đặt `data-reveal` trên phần tử có hover transition riêng.
15. Accessibility: vùng chạm ≥ 44px (`min-h-11`), focus ring 3px giữ nguyên, có skip link, mọi nút icon có nhãn; đo lại tương phản khi thêm cặp màu mới.
16. **Chống AI slop** (chi tiết: `docs/REQUIREMENTS.md` mục 15): không eyebrow nhắc lại tiêu đề; không đánh số khi không có trình tự thật; không copy sáo ("câu chuyện", "ngày trọng đại", câu hỏi tu từ kiểu "Sẵn sàng…?") — tiêu đề nói thẳng nội dung; không lặp cùng một câu/slogan/logo nhiều lần; không lưới ô icon–nhãn–giá trị; không hover/con trỏ gợi ý bấm trên phần tử không bấm được; không nhiều link cùng trỏ một đích. Ngoại lệ đã duyệt được liệt kê ở mục 15.
17. Ảnh nền trắng đặt trên nền màu (vd. `hero-img`): dùng `mix-blend-multiply` trên chính thẻ ảnh và **không** đặt `z-index` ở wrapper (tạo stacking context riêng làm mất hiệu ứng hoà nền).

## 5. Kỹ thuật

1. Stack cố định: **Next.js 16.4.6 (App Router), React 19.3, TypeScript, Tailwind CSS 4, Ant Design 6**. Không thêm thư viện mới khi chưa cần thiết; nếu thêm phải nêu lý do.
2. **Trước khi viết code Next.js, đọc tài liệu tương ứng trong `node_modules/next/dist/docs/`** (xem khối ở đầu file). Dự án bật `cacheComponents` và `partialPrefetching` trong `next.config.ts` — đọc `01-app/02-guides/migrating-to-cache-components.md` / các guide liên quan trước khi xử lý dữ liệu, caching, params động.
3. Mặc định là **Server Component**; chỉ thêm `'use client'` cho phần thật sự cần tương tác (menu mobile, lightbox, lọc gallery…) và tách thành component nhỏ.
4. Tailwind dùng cho layout/spacing/typography; antd dùng cho component phức tạp (Modal, Form, Drawer, Image preview…) với theme token trắng đen. Giữ nguyên thứ tự `@layer theme, base, antd, components, utilities`.
5. Ảnh luôn dùng `next/image` với `alt` tiếng Việt mô tả, `sizes` hợp lý, ảnh hero có `priority`. Ảnh để trong `public/images/<nhóm>/`, tên file kebab-case không dấu (vd. `public/images/gallery/ngoai-canh/anh-01.jpg`), đã nén/resize trước khi commit (cạnh dài ≤ 2400px).
6. Không dùng ảnh có watermark / ảnh bản quyền của bên khác. Ảnh tạm (stock) phải ghi chú trong `content/` để thay bằng ảnh khách.
   - Ảnh gốc của khách để nguyên trong `public/images/library/`; ảnh dùng trên web được sinh bằng `scripts/prepare-images.py` (crop/resize/nén). Thêm ảnh mới → thêm vào script rồi chạy lại, không sửa tay file đã xử lý.
   - Ưu tiên ảnh có sẵn; chỉ tạo ảnh AI khi kho ảnh thật sự không có ảnh phù hợp và phải ghi chú vào REQUIREMENTS.
7. Cấu trúc thư mục: `app/` (routes), `components/` (UI dùng chung, theo nhóm `layout/`, `home/`, `gallery/`, `blog/`…), `content/` (dữ liệu), `lib/` (tiện ích), `public/images/`.
8. SEO: metadata mỗi trang, `sitemap.ts`, `robots.ts`, JSON-LD `LocalBusiness` (chỉ với dữ liệu đã xác nhận). Accessibility: heading đúng cấp, tương phản đạt WCAG AA, focus nhìn thấy được, mọi nút icon có `aria-label`.
9. Không đưa secret / token vào repo.

## 6. Định nghĩa "Hoàn thành" (mỗi thay đổi)

- [ ] Gắn với ID trong `docs/REQUIREMENTS.md`, không vượt phạm vi.
- [ ] Không có dữ liệu bịa; chỗ thiếu đã có `TODO(DEV87)`.
- [ ] Toàn bộ chữ hiển thị là tiếng Việt có dấu.
- [ ] Đúng phong cách trắng đen, dùng token, không màu lạ.
- [ ] Hiển thị tốt ở mobile (360px), tablet, desktop; không tràn ngang.
- [ ] `npm run lint` và `npm run build` chạy thành công.
- [ ] Nếu phạm vi/nội dung thay đổi → đã cập nhật `docs/REQUIREMENTS.md` (mục 12).
