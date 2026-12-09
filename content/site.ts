/** Dữ liệu doanh nghiệp dùng chung — nguồn: docs/REQUIREMENTS.md mục 2. */
export const site = {
  name: 'Dreams Bridal',
  slogan: 'Chu toàn ngày cưới',
  industry: 'Studio Ảnh Cưới',
  city: 'TP. Hồ Chí Minh',
  // TODO(DEV87): cần xác nhận – địa chỉ chính xác & giờ mở cửa (Q4)
  phone: '0989796935',
  phoneDisplay: '0989 796 935',
  links: {
    tel: 'tel:0989796935',
    zalo: 'https://zalo.me/0989796935',
    facebook: 'https://www.facebook.com/profile.php?id=100068136803545',
    maps: 'https://maps.app.goo.gl/BMvq1pv5LXVRNaa37',
  },
} as const

/** Trang chủ là landing page: menu cuộn tới từng section. */
export const navItems = [
  { label: 'Trang chủ', href: '#trang-chu' },
  { label: 'Về chúng tôi', href: '#ve-chung-toi' },
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Bộ sưu tập', href: '#bo-suu-tap' },
  { label: 'Cẩm nang', href: '#cam-nang' },
  { label: 'Liên hệ', href: '#lien-he' },
] as const

/** Route các trang con (FR-02, FR-04) — TODO(DEV87): trang chưa dựng. */
export const routes = {
  gallery: '/bo-suu-tap',
  blog: '/cam-nang',
} as const
