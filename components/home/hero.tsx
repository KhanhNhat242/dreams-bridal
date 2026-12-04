import Image from 'next/image'
import Link from 'next/link'

import { ArrowRight } from '@/components/icons'
import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { hero } from '@/content/home'
import { delay } from '@/lib/style'
import { keepTogether } from '@/lib/typography'
import logoMark from '@/public/images/brand/logo-mark-dark.png'

/**
 * Section 1 – Hero (FR-01) · bố cục banner:
 * ảnh nền phủ toàn khung (cặp đôi được căn về 1/3 bên trái), khung thông tin viền kép đè lên bên phải.
 * Mobile/tablet: ảnh ở phần trên (căn giữa vào cặp đôi), khung thông tin nằm dưới, chồng nhẹ lên ảnh.
 * Luôn vừa đúng 1 màn hình (100svh − header).
 */
export function Hero() {
  return (
    <section
      id="trang-chu"
      aria-label="Giới thiệu Dreams Bridal"
      className="relative isolate flex h-[calc(100svh-var(--header-h))] min-h-[36rem] flex-col overflow-hidden border-b border-line bg-paper lg:min-h-[38rem]"
    >
      {/* ---------- Ảnh nền ----------
          Ảnh gốc 3:1, cặp đôi ở khoảng 45–67% chiều ngang. Desktop đẩy ảnh sang phải (object-position)
          để cặp đôi nằm bên trái, phần tường & tranh canvas bên phải làm nền cho khung chữ. */}
      <div className="relative min-h-[12rem] flex-1 overflow-hidden lg:absolute lg:inset-0 lg:-z-10">
        <Image
          src={hero.photo.src}
          alt={hero.photo.alt}
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="hero-settle object-cover object-[55%_50%] lg:object-[80%_50%] xl:object-[92%_50%] 2xl:object-right"
        />
      </div>

      <Container className="relative shrink-0 lg:flex lg:flex-1 lg:items-center lg:justify-end">
        {/* ---------- Khung thông tin ---------- */}
        <div className="relative -mt-6 pb-8 md:pb-12 lg:mt-0 lg:w-[56%] lg:max-w-[52rem] lg:pb-0 xl:w-[50%]">
          <div className="hero-rise border border-white/60 bg-white/95 p-1.5 md:p-2" style={delay(120)}>
            <div className="flex flex-col items-center border border-ink px-5 py-6 text-center md:px-10 md:py-8 lg:px-[clamp(2rem,4vw,4.5rem)] lg:py-[min(2.5rem,4.5svh)]">
              <Image src={logoMark} alt="" className="hidden h-[min(2.75rem,5svh)] w-auto md:block" />

              <p className="flex items-center gap-4 font-serif text-xl text-ink italic md:mt-3 md:text-2xl">
                <span aria-hidden className="h-px w-10 bg-ink md:w-16" />
                {hero.eyebrow}
                <span aria-hidden className="h-px w-10 bg-ink md:w-16" />
              </p>

              <h1 className="mt-3 flex flex-col items-center font-serif font-normal text-ink uppercase">
                <span className="text-[1.875rem] leading-[1.1] md:text-[2.75rem] lg:text-[min(3.5rem,6.2svh,3.3vw)]">
                  {keepTogether(hero.titleLead)}
                </span>
                {/* Dải nhấn đảo màu — tương ứng dải tên thương hiệu của banner mẫu */}
                <span className="mt-2 bg-ink px-4 py-1 text-[1.75rem] leading-[1.2] text-white md:px-6 md:text-[2.5rem] lg:text-[min(3.25rem,5.8svh,3.1vw)]">
                  {keepTogether(hero.titleAccent)}
                </span>
              </h1>

              <p className="mt-4 max-w-[32rem] text-base leading-relaxed text-gray-700 lg:mt-[min(1.25rem,2.2svh)]">
                {keepTogether(hero.lead)}
              </p>

              <ul className="mt-4 hidden space-y-1 font-serif text-[1.25rem] leading-snug text-gray-700 md:block lg:mt-[min(1.25rem,2.2svh)]">
                {hero.highlights.map(([before, strong, after]) => (
                  <li key={strong}>
                    {before}
                    <strong className="font-medium text-ink">{strong}</strong>
                    {after}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:mt-[min(1.75rem,3svh)]">
                <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
                <Link
                  href={hero.secondaryCta.href}
                  className="group inline-flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink md:text-[0.8125rem]"
                >
                  <span className="border-b border-ink pb-1">{hero.secondaryCta.label}</span>
                  <ArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <p className="mt-4 hidden text-xs font-medium tracking-[0.2em] text-gray-700 uppercase md:block lg:mt-[min(1.25rem,2svh)]">
                {hero.city}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
