import Image from 'next/image'

import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { services } from '@/content/home'
import { keepTogether } from '@/lib/typography'

const nameCls = 'font-serif font-normal text-ink'
const desc = 'text-base leading-relaxed text-gray-700'
/** Khối chữ dưới ảnh: chỉ một đường kẻ mảnh, không hộp, không bóng */
const textBlock = 'border-t border-ink pt-5'

/**
 * Section 3 – 4 dịch vụ · tỉ lệ Bento.
 * Desktop 4 cột: S1 (2×2, lớn nhất, có CTA chính) | S2 (2×1 nằm ngang) | S3, S4 (1×1).
 * Không dùng "card" nền xám bo tròn, không hover phóng to (khối không bấm được).
 */
export function Services() {
  const { featured, items } = services
  const [p1, p2, p3] = featured.photos
  const [s2, s3, s4] = items

  return (
    <section id="dich-vu" aria-labelledby="dich-vu-title" className="border-t border-line bg-white">
      <Container className="py-14 md:py-18 lg:py-22">
        <SectionHeading id="dich-vu-title" title={services.title} className="mb-8 lg:mb-10" />

        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-9 lg:gap-y-12">
          {/* ---------- S1 – chủ lực (2×2) ---------- */}
          <article className="flex flex-col md:col-span-2 lg:row-span-2">
            <div
              data-reveal="up"
              className="grid min-h-[20rem] flex-1 grid-cols-5 grid-rows-2 gap-2 md:min-h-[28rem] lg:min-h-[32rem]"
            >
              <figure className="relative col-span-3 row-span-2 overflow-hidden rounded-photo bg-paper">
                <Image src={p1.src} alt={p1.alt} fill placeholder="blur" sizes="(min-width: 1024px) 28vw, 60vw" className="object-cover" />
              </figure>
              <figure className="relative col-span-2 overflow-hidden rounded-photo bg-paper">
                <Image src={p2.src} alt={p2.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover object-[50%_30%]" />
              </figure>
              <figure className="relative col-span-2 overflow-hidden rounded-photo bg-paper">
                <Image src={p3.src} alt={p3.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
              </figure>
            </div>

            <div className={`${textBlock} mt-6 lg:mt-8`}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink">{featured.badge}</p>
              <h3 className={`${nameCls} mt-3 text-[2rem] leading-[1.08] md:text-[2.5rem] lg:text-[3rem]`}>
                {keepTogether(featured.name)}
              </h3>
              <p className={`${desc} mt-4 max-w-[34rem] md:text-[1.0625rem]`}>{keepTogether(featured.description)}</p>
              <div className="mt-7">
                <ButtonLink href={featured.cta.href}>{featured.cta.label}</ButtonLink>
              </div>
            </div>
          </article>

          {/* ---------- S2 (2×1, nằm ngang) ---------- */}
          <article className="grid gap-6 sm:grid-cols-2 md:col-span-2">
            <figure data-reveal="up" className="relative aspect-[4/3] overflow-hidden rounded-photo bg-paper sm:aspect-auto sm:min-h-[18rem]">
              <Image src={s2.photo.src} alt={s2.photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
            </figure>
            <div className={`${textBlock} self-end`}>
              <h3 className={`${nameCls} text-[1.75rem] leading-tight lg:text-[2rem]`}>{keepTogether(s2.name)}</h3>
              <p className={`${desc} mt-3`}>{keepTogether(s2.description)}</p>
            </div>
          </article>

          {/* ---------- S3, S4 (1×1) ---------- */}
          {[s3, s4].map((item) => (
            <article key={item.id} className="flex flex-col">
              <figure data-reveal="up" className="relative aspect-[5/4] overflow-hidden rounded-photo bg-paper md:aspect-[4/3]">
                <Image src={item.photo.src} alt={item.photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw" className="object-cover object-[50%_30%]" />
                {'inset' in item && item.inset && (
                  <span className="absolute right-3 bottom-3 aspect-[2/3] w-[30%] overflow-hidden border-[0.25rem] border-white">
                    <Image src={item.inset.src} alt={item.inset.alt} fill placeholder="blur" sizes="10vw" className="object-cover" />
                  </span>
                )}
              </figure>
              <div className={`${textBlock} mt-5`}>
                <h3 className={`${nameCls} text-[1.625rem] leading-tight lg:text-[1.75rem]`}>{keepTogether(item.name)}</h3>
                <p className={`${desc} mt-3`}>{keepTogether(item.description)}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
