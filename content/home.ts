/**
 * Nội dung trang chủ (FR-01). Định mức số chữ theo docs/REQUIREMENTS.md mục 13.
 * Không chứa số liệu/sự thật chưa xác nhận (giá, năm hoạt động, giải thưởng...).
 */
import type { StaticImageData } from 'next/image'

import heroBackground from '@/public/images/home/hero-nen-vay-cuoi.jpg'
import heroCouple from '@/public/images/home/hero-cap-doi-tron.jpg'
import introCouple from '@/public/images/home/intro-thap-champagne.jpg'
import introBride from '@/public/images/home/intro-trai-tim.jpg'
import s1Red1 from '@/public/images/home/s1-tiec-toi-rem-do-1.jpg'
import s1Red2 from '@/public/images/home/s1-tiec-toi-rem-do-2.jpg'
import s1AoDai from '@/public/images/home/s1-ao-dai-hoa-sen.jpg'
import s2Studio from '@/public/images/home/s2-phim-truong.jpg'
import s3Front from '@/public/images/home/s3-vay-luxury-mat-truoc.jpg'
import s3Back from '@/public/images/home/s3-vay-luxury-mat-sau.jpg'
import s4Makeup from '@/public/images/home/s4-makeup-co-dau.jpg'
import ctaBride from '@/public/images/home/cta-co-dau-phong-den.jpg'
import blogDress from '@/public/images/blog/chon-dang-vay-cuoi.jpg'
import blogPrep from '@/public/images/blog/chuan-bi-chup-pre-wedding.jpg'
import blogMinimal from '@/public/images/blog/concept-studio-toi-gian.jpg'

import kr1 from '@/public/images/gallery/studio-han-quoc/anh-01.jpg'
import kr2 from '@/public/images/gallery/studio-han-quoc/anh-02.jpg'
import kr3 from '@/public/images/gallery/studio-han-quoc/anh-03.jpg'
import kr4 from '@/public/images/gallery/studio-han-quoc/anh-04.jpg'
import kr5 from '@/public/images/gallery/studio-han-quoc/anh-05.jpg'
import kr6 from '@/public/images/gallery/studio-han-quoc/anh-06.jpg'
import pt1 from '@/public/images/gallery/phim-truong/anh-01.jpg'
import pt2 from '@/public/images/gallery/phim-truong/anh-02.jpg'
import pt3 from '@/public/images/gallery/phim-truong/anh-03.jpg'
import pt4 from '@/public/images/gallery/phim-truong/anh-04.jpg'
import pt5 from '@/public/images/gallery/phim-truong/anh-05.jpg'
import pt6 from '@/public/images/gallery/phim-truong/anh-06.jpg'
import ad1 from '@/public/images/gallery/ao-dai-truyen-thong/anh-01.jpg'
import ad2 from '@/public/images/gallery/ao-dai-truyen-thong/anh-02.jpg'
import ad3 from '@/public/images/gallery/ao-dai-truyen-thong/anh-03.jpg'
import ad4 from '@/public/images/gallery/ao-dai-truyen-thong/anh-04.jpg'

export type Photo = { src: StaticImageData; alt: string }

/* ---------- 1. Hero (bố cục banner 3 cột: tiêu đề | ảnh tròn cặp đôi | S1 pre-wedding, trên ảnh nền toàn khung) ---------- */
export const hero = {
  label: 'TP. Hồ Chí Minh',
  // Cột trái: tiêu đề lớn + dòng phụ nhỏ hơn (tương ứng "mình cưới thôi / let's get married" của banner mẫu)
  title: 'Lưu giữ khoảnh khắc',
  subtitle: 'chu toàn ngày cưới',
  lead: 'Dreams Bridal đồng hành cùng cặp đôi từ buổi chụp pre-wedding, chọn váy cưới đến lớp makeup cô dâu.',
  // Dòng chữ nghiêng vắt ngang ảnh tròn (2 dòng so le)
  circleCaption: ['về chung', 'một nhà'],
  // Cột phải: S1 – sản phẩm chủ lực (thay cho khối giá/ưu đãi của banner mẫu — chưa có dữ liệu giá, mục 9)
  featured: {
    kicker: 'Gói chủ lực',
    name: 'Pre-wedding',
    body: 'Chụp ảnh cưới tại phim trường độc quyền, đi cùng váy cưới luxury và makeup cô dâu của studio.',
  },
  primaryCta: { label: 'Tư vấn gói pre-wedding', href: '#lien-he' },
  // Ảnh nền: váy cưới xoè trên sàn. Ảnh do chủ dự án cung cấp, có dấu ảnh AI (đã cắt bỏ).
  // TODO(DEV87): cần xác nhận – được phép dùng ảnh tạo/chỉnh bằng AI trên web
  background: { src: heroBackground, alt: '' },
  // Ảnh tròn: crop vuông lấy cô dâu & chú rể làm tâm (scripts/prepare-images.py)
  photo: {
    src: heroCouple,
    alt: 'Cô dâu váy cưới ren trắng cầm bó hoa, đứng cạnh chú rể vest đen nơ đen bên khung cửa kính nhìn ra vườn',
  },
}

/* ---------- 2. Về chúng tôi (bố cục: ảnh lớn + ảnh polaroid xoay nghiêng | tiêu đề + đoạn văn) ---------- */
export const intro = {
  title: 'Một nơi lo trọn ngày cưới.',
  body: 'Tại Dreams Bridal, từ ý tưởng concept, trang phục đến ánh sáng, mỗi chi tiết đều được chăm chút tỉ mỉ để giữ lại cảm xúc chân thật và trọn vẹn nhất của hai bạn.',
  // Câu của chính studio (không gắn tên khách hàng), hiển thị chữ nghiêng dưới đoạn văn
  quote: 'Ảnh cưới đẹp nhất là khi cặp đôi được là chính mình.',
  // Giữ nguyên tông màu gốc của ảnh (không chuyển đen trắng như ảnh mẫu)
  photo: {
    src: introCouple,
    alt: 'Cô dâu váy ren trễ vai và chú rể vest trắng nâng ly bên tháp ly champagne, phía sau là những dải rèm nhung đỏ',
  },
  polaroid: {
    src: introBride,
    alt: 'Cô dâu áp má vào chú rể vest trắng, chú rể đưa tay tạo hình trái tim trước dải rèm đỏ và dây đèn',
  },
}

/* ---------- 3. Dịch vụ (giữ đúng thứ tự S1 → S4) ---------- */
export const services = {
  title: 'Bốn dịch vụ của Dreams Bridal',
  featured: {
    id: 'S1',
    index: '01',
    badge: 'Dịch vụ chủ lực',
    name: 'Gói chụp ảnh cưới pre-wedding',
    description:
      'Hành trình chụp ảnh cưới với concept được may đo riêng, từ studio tối giản, tiệc tối lãng mạn đến áo dài truyền thống.',
    cta: { label: 'Nhận tư vấn gói chụp', href: '#lien-he' },
    photos: [
      { src: s1Red1, alt: 'Cặp đôi nâng ly trong concept tiệc tối rèm đỏ lãng mạn' },
      { src: s1Red2, alt: 'Cô dâu chú rể tạo dáng thân mật bên rèm đỏ' },
      { src: s1AoDai, alt: 'Cặp đôi áo dài truyền thống ngồi bên bình hoa sen' },
    ] satisfies Photo[],
  },
  // CTA khi S2–S4 đang hiển thị trong chồng thẻ (mỗi lúc chỉ có 1 CTA trong DOM)
  itemCta: { label: 'Nhận tư vấn dịch vụ', href: '#lien-he' },
  items: [
    {
      id: 'S2',
      index: '02',
      name: 'Phim trường độc quyền',
      description:
        'Không gian chụp riêng của studio với bối cảnh kiến trúc châu Âu và hoa tươi, giúp từng khung hình luôn chỉn chu, sang trọng.',
      photo: { src: s2Studio, alt: 'Cặp đôi trong phim trường kiến trúc châu Âu ngập hoa trắng' },
    },
    {
      id: 'S3',
      index: '03',
      name: 'Cho thuê áo cưới, váy luxury',
      description:
        'Bộ sưu tập váy cưới luxury đính kết pha lê, phom dáng tinh tế, được tư vấn phù hợp với vóc dáng cô dâu.',
      photo: { src: s3Front, alt: 'Cận cảnh thân váy cưới đính pha lê mặt trước' },
      inset: { src: s3Back, alt: 'Dáng váy cưới tùng xòe kèm voan cài tóc mặt sau' },
    },
    {
      id: 'S4',
      index: '04',
      name: 'Makeup cô dâu',
      description:
        'Lớp trang điểm trong trẻo, tôn nét tự nhiên và giữ vẻ rạng rỡ bền lâu suốt buổi chụp hay ngày cưới.',
      photo: { src: s4Makeup, alt: 'Cận cảnh gương mặt cô dâu với lớp trang điểm trong trẻo' },
    },
  ],
}

/* ---------- 4. Gallery theo concept (FR-02) ---------- */
export type ConceptKey = 'studio-han-quoc' | 'phim-truong' | 'ao-dai-truyen-thong'

export const concepts: { key: ConceptKey; label: string }[] = [
  { key: 'studio-han-quoc', label: 'Studio Hàn Quốc' },
  { key: 'phim-truong', label: 'Phim trường' },
  { key: 'ao-dai-truyen-thong', label: 'Áo dài truyền thống' },
]

type GalleryPhoto = Photo & { concept: ConceptKey }

const kr = (src: StaticImageData, alt: string): GalleryPhoto => ({ src, alt, concept: 'studio-han-quoc' })
const pt = (src: StaticImageData, alt: string): GalleryPhoto => ({ src, alt, concept: 'phim-truong' })
const ad = (src: StaticImageData, alt: string): GalleryPhoto => ({ src, alt, concept: 'ao-dai-truyen-thong' })

const studio = [
  kr(kr1, 'Cặp đôi ngồi tựa vai trên sofa trắng trong studio Hàn Quốc'),
  kr(kr2, 'Cận cảnh cặp đôi trên phông xám tối giản'),
  kr(kr3, 'Cô dâu ngồi bên sofa trắng và hoa cỏ nhẹ nhàng'),
  kr(kr4, 'Cặp đôi nắm tay vui đùa trong studio trắng'),
  kr(kr5, 'Chú rể vest đen và cô dâu trên sofa phông xám'),
  kr(kr6, 'Chân dung cặp đôi tối giản trên phông xám'),
]
const filmSet = [
  pt(pt1, 'Cặp đôi trong nhà kính phim trường ngập nắng'),
  pt(pt2, 'Cô dâu và chú rể giữa phim trường cửa kính và hoa trắng'),
  pt(pt3, 'Cặp đôi vén voan trong phim trường nhà kính'),
  pt(pt4, 'Cặp đôi nâng ly bên rèm đỏ và bàn tiệc ngoài trời'),
  pt(pt5, 'Cặp đôi bên rèm voan trắng và hoa tươi ngoài trời'),
  pt(pt6, 'Cô dâu tựa vai chú rể vest trắng trước rèm đỏ'),
]
const aoDai = [
  ad(ad1, 'Cặp đôi áo dài xanh cầm hoa sen hồng'),
  ad(ad2, 'Cặp đôi áo dài truyền thống tạo dáng vui nhộn'),
  ad(ad3, 'Cô dâu áo dài tựa vai chú rể bên hoa sen'),
  ad(ad4, 'Cặp đôi áo dài ngồi giữa những bình hoa sen'),
]

export const gallery = {
  title: 'Ảnh cưới theo từng concept',
  description: 'Chọn một concept bên dưới để xem những bộ ảnh studio đã thực hiện.',
  allLabel: 'Tất cả',
  // Chữ lớn trong mảng ghép tab "Tất cả" (desktop) — tên rút gọn của 3 concept
  collageWords: ['Studio', 'Phim trường', 'Áo dài'],
  viewAll: 'Xem trọn bộ sưu tập',
  // "Tất cả": xen kẽ các concept, chọn ảnh có tỉ lệ đa dạng cho lưới so le
  featured: [filmSet[0], studio[0], aoDai[0], studio[2], filmSet[3], aoDai[3], filmSet[4], studio[1], aoDai[2]],
  photos: [...studio, ...filmSet, ...aoDai],
}

/* ---------- 5. Cẩm nang cưới (FR-04) ---------- */
// Chưa có trang /cam-nang/[slug] → bài được đọc trong cửa sổ (Modal) ngay trên trang chủ.
// Nội dung là lời khuyên chung cho cặp đôi, không chứa số liệu/cam kết của studio.
// TODO(DEV87): cần xác nhận – ngày đăng bài (chưa hiển thị vì chưa có ngày thật).
export type BlogBlock = { heading?: string; paragraphs: string[] }
export type BlogPost = {
  slug: string
  category: string
  title: string
  excerpt: string
  photo: Photo
  /** Tiêu điểm ảnh bìa trong khung 16:9 của cửa sổ đọc bài (object-position) — mặc định giữ gương mặt ở 35% */
  coverPosition?: string
  body: BlogBlock[]
}

const posts: BlogPost[] = [
  {
    slug: 'chon-dang-vay-cuoi-ton-dang',
    category: 'Váy cưới',
    title: 'Cách chọn dáng váy cưới tôn dáng',
    excerpt:
      'Gợi ý chọn phom váy theo vóc dáng, chất liệu và chiều cao để cô dâu tự tin, thoải mái trong từng khung hình.',
    photo: { src: blogDress, alt: 'Váy cưới đính kết trưng bày trong showroom' },
    body: [
      {
        heading: 'Bắt đầu từ vóc dáng',
        paragraphs: [
          'Mỗi phom váy tôn một vùng cơ thể khác nhau. Váy chữ A hợp với nhiều vóc dáng vì chân váy xoè nhẹ từ eo, giúp phần hông trông cân đối hơn.',
          'Váy đuôi cá ôm từ ngực đến gối, làm nổi bật đường cong nên hợp với cô dâu có vòng eo rõ. Váy xoè bồng mang lại vẻ lộng lẫy, đẹp nhất trong không gian rộng.',
        ],
      },
      {
        heading: 'Chất liệu và chiều cao',
        paragraphs: [
          'Ren và voan mỏng cho cảm giác nhẹ nhàng, còn satin và mikado giữ phom tốt, lên ảnh sang hơn dưới ánh đèn. Cô dâu nhỏ người nên ưu tiên thân váy gọn, tránh chân váy quá nhiều lớp.',
          'Hãy thử váy cùng đôi giày định mang trong ngày chụp để căn đúng độ dài tà váy.',
        ],
      },
      {
        heading: 'Thử váy trước buổi chụp',
        paragraphs: [
          'Nên thử váy ít nhất một lần trước ngày chụp để chỉnh độ ôm và chọn phụ kiện. Vài tấm ảnh thử bằng điện thoại cũng giúp bạn thấy chiếc váy trông thế nào trong khung hình.',
        ],
      },
    ],
  },
  {
    slug: 'chuan-bi-truoc-buoi-chup-pre-wedding',
    category: 'Pre-wedding',
    title: 'Chuẩn bị trang phục và tâm lý trước buổi chụp pre-wedding',
    excerpt:
      'Danh sách những việc nên làm trước buổi chụp: nghỉ ngơi đủ giấc, chuẩn bị phụ kiện và cùng nhau thống nhất ý tưởng.',
    photo: { src: blogPrep, alt: 'Cô dâu mặc váy cưới đứng bên cửa kính phim trường' },
    body: [
      {
        heading: 'Trước buổi chụp vài ngày',
        paragraphs: [
          'Cùng nhau thống nhất concept, số bộ trang phục và địa điểm. Chuẩn bị sẵn giày, khuyên tai, cà vạt, nhẫn và để chung một túi để không thiếu thứ gì khi thay đồ.',
          'Nếu có ý tưởng riêng, hãy lưu vài hình tham khảo để trao đổi trước với ekip chụp.',
        ],
      },
      {
        heading: 'Đêm trước và sáng hôm chụp',
        paragraphs: [
          'Ngủ đủ giấc, uống đủ nước và hạn chế đồ ăn mặn để gương mặt không bị sưng. Buổi sáng nên ăn nhẹ và mặc áo cài cúc phía trước để khi thay trang phục không làm ảnh hưởng lớp makeup.',
        ],
      },
      {
        heading: 'Thả lỏng trước ống kính',
        paragraphs: [
          'Đừng lo nếu chưa quen tạo dáng. Hãy trò chuyện với nhau như bình thường — những khoảnh khắc tự nhiên thường cho ra những tấm ảnh đẹp nhất.',
        ],
      },
    ],
  },
  {
    slug: 'goi-y-concept-studio-toi-gian',
    category: 'Concept',
    title: 'Gợi ý concept chụp ảnh cưới studio tối giản',
    excerpt:
      'Studio tối giản giúp cảm xúc của cặp đôi trở thành trung tâm. Cùng tham khảo cách phối nền, ánh sáng và hoa tươi.',
    photo: { src: blogMinimal, alt: 'Cặp đôi trong studio trắng tối giản với hoa cỏ' },
    // Ảnh dọc, gương mặt cặp đôi ở ~17–21% chiều cao → canh khung cao hơn để không cắt mặt
    coverPosition: '50% 17%',
    body: [
      {
        heading: 'Vì sao chọn studio tối giản',
        paragraphs: [
          'Phông nền đơn giản giúp ánh nhìn tập trung vào cặp đôi và trang phục. Bộ ảnh cũng ít bị lỗi thời vì không phụ thuộc vào xu hướng trang trí.',
        ],
      },
      {
        heading: 'Phối nền và ánh sáng',
        paragraphs: [
          'Nền trắng cho cảm giác trong trẻo, nền xám tạo chiều sâu và vẻ trầm lắng. Ánh sáng mềm chiếu từ một phía giúp gương mặt có khối mà vẫn dịu.',
        ],
      },
      {
        heading: 'Điểm nhấn từ hoa tươi',
        paragraphs: [
          'Một vài cụm hoa nhỏ hoặc một chiếc sofa đơn giản là đủ để khung hình có điểm nhấn. Nên chọn hoa cùng tông với váy cưới để tổng thể hài hoà.',
        ],
      },
    ],
  },
]

export const blog = {
  title: 'Cẩm nang cho cặp đôi sắp cưới',
  readMore: 'Đọc bài viết',
  closeLabel: 'Đóng bài viết',
  articleCta: {
    text: 'Cần tư vấn cho buổi chụp của hai bạn?',
    label: 'Liên hệ tư vấn',
    href: '#lien-he',
  },
  posts,
}

/* ---------- 6. CTA liên hệ (FR-03) ---------- */
export const contactCta = {
  title: 'Hẹn lịch tư vấn với Dreams Bridal',
  body: 'Gọi hotline hoặc nhắn Zalo để được tư vấn concept, trang phục và lịch chụp phù hợp với hai bạn.',
  callLabel: 'Gọi hotline',
  links: {
    zalo: 'Nhắn Zalo',
    facebook: 'Fanpage Facebook',
    maps: 'Xem đường đến studio',
  },
  photo: { src: ctaBride, alt: 'Cô dâu váy cưới đính kết trên phông nền đen' },
}

/* ---------- 7. Footer (UI-02) ---------- */
export const footer = {
  about:
    'Dreams Bridal – studio ảnh cưới tại TP. Hồ Chí Minh, đồng hành cùng cặp đôi qua chụp pre-wedding, phim trường, váy cưới luxury và makeup cô dâu.',
  servicesTitle: 'Dịch vụ',
  contactTitle: 'Liên hệ',
  exploreTitle: 'Khám phá',
  copyright: '© 2026 Dreams Bridal. Bảo lưu mọi quyền.',
}

