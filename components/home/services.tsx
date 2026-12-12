import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { services } from '@/content/home'

import { ServicesScroller, type ServiceItem } from './services-scroller'

/**
 * Section 3 – 4 dịch vụ (FR-01) · tiêu đề căn giữa + chồng thẻ ảnh 3D chạy theo
 * cuộn trên desktop, danh sách tĩnh trên mobile/tablet & khi giảm chuyển động (ServicesScroller).
 * Thứ tự S1 → S4; S1 (chủ lực) đứng đầu, có nhãn "Dịch vụ chủ lực" và CTA chính.
 */
export function Services() {
  const { featured, items, itemCta } = services

  const list: ServiceItem[] = [
    {
      id: featured.id,
      badge: featured.badge,
      name: featured.name,
      description: featured.description,
      photo: featured.photos[0],
      cta: featured.cta,
    },
    ...items.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      photo: { ...s.photo, position: '50% 30%' },
      cta: itemCta,
    })),
  ]

  return (
    <section
      id="dich-vu"
      aria-labelledby="dich-vu-title"
      className="border-t border-line bg-white py-12 md:py-14 lg:py-16"
    >
      <Container className="mb-10 lg:mb-6">
        <SectionHeading id="dich-vu-title" title={services.title} align="center" />
      </Container>

      <ServicesScroller items={list} />
    </section>
  )
}
