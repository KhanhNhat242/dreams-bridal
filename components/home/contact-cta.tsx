import Image from 'next/image'

import { ArrowUpRight, PhoneIcon } from '@/components/icons'
import { Container } from '@/components/ui/container'
import { Parallax } from '@/components/ui/parallax'
import { ReflectivePhoto } from '@/components/ui/reflective-photo'
import { SectionHeading } from '@/components/ui/section-heading'
import { contactCta } from '@/content/home'
import { site } from '@/content/site'
import { keepTogether } from '@/lib/typography'

/**
 * Section 6 – CTA liên hệ (FR-03): khối đen cục bộ.
 * Hành động chính = số hotline cỡ lớn (bấm để gọi); Zalo / Facebook / bản đồ là một hàng link chữ.
 * Không dùng lưới ô icon–nhãn–giá trị.
 */
export function ContactCta() {
  const links = [
    { label: contactCta.links.zalo, href: site.links.zalo },
    { label: contactCta.links.facebook, href: site.links.facebook },
    { label: contactCta.links.maps, href: site.links.maps },
  ]

  return (
    <section id="lien-he" aria-labelledby="lien-he-title" className="relative overflow-hidden bg-ink text-white selection:bg-white selection:text-ink">
      <Container className="relative grid items-center gap-12 py-14 md:py-16 lg:grid-cols-12 lg:gap-9 lg:py-20">
        <div className="lg:col-span-7">
          <SectionHeading
            id="lien-he-title"
            title={contactCta.title}
            description={contactCta.body}
            tone="light"
            className="mb-10 lg:mb-14"
          />

          <a
            href={site.links.tel}
            className="group inline-flex min-h-11 flex-col border-b border-white/40 pb-3 transition-colors hover:border-white"
          >
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-on-ink-muted">
              <PhoneIcon aria-hidden className="text-sm" />
              {contactCta.callLabel}
            </span>
            <span className="mt-2 font-serif text-[2.75rem] leading-none whitespace-nowrap md:text-[4rem] lg:text-[4.5rem]">
              {site.phoneDisplay}
            </span>
          </a>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-1 lg:mt-10">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-base text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white"
                >
                  {keepTogether(l.label)}
                  <ArrowUpRight
                    aria-hidden
                    className="text-on-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only">(mở trong thẻ mới)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Ảnh hiện dần (data-reveal ở lớp ngoài) · nghiêng + phản chiếu ánh sáng theo con trỏ (ReflectivePhoto) · parallax bên trong */}
        <div
          data-reveal="up"
          className="relative mx-auto hidden w-full max-w-[24rem] md:block lg:col-span-5 lg:max-w-none xl:col-span-4 xl:col-start-9"
        >
          <ReflectivePhoto className="aspect-[1134/1440] w-full">
            <figure className="relative size-full">
              <Parallax speed={0.06}>
                <Image
                  src={contactCta.photo.src}
                  alt={contactCta.photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 34vw, 24rem"
                  className="object-cover"
                />
              </Parallax>
            </figure>
          </ReflectivePhoto>
        </div>
      </Container>
    </section>
  )
}
