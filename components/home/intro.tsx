import Image from 'next/image'
import type { ComponentType, SVGProps } from 'react'

import { ArchIcon, BrushIcon, CameraIcon, DressIcon } from '@/components/icons'
import { Container } from '@/components/ui/container'
import { Parallax } from '@/components/ui/parallax'
import { intro } from '@/content/home'
import { keepTogether } from '@/lib/typography'
import logoMark from '@/public/images/brand/logo-mark-dark.png'

const icons: Record<(typeof intro.services)[number]['icon'], ComponentType<SVGProps<SVGSVGElement>>> = {
  camera: CameraIcon,
  arch: ArchIcon,
  dress: DressIcon,
  brush: BrushIcon,
}

/**
 * Section 2 – Giới thiệu.
 * Desktop: khối thương hiệu + tiêu đề (5 cột) | ảnh lớn bo cong góc trên trái, tràn mép phải (7 cột).
 * Hàng dưới chồng lên ảnh: khối "Dịch vụ" nền đen (4 mục, ngăn bằng kẻ dọc) và ô trích dẫn nền trắng.
 */
export function Intro() {
  return (
    <section aria-labelledby="gioi-thieu-title" className="overflow-hidden bg-paper">
      <Container className="pt-18 md:pt-24 lg:pt-28">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-9 lg:gap-y-0">
          {/* ---------- Thương hiệu + tiêu đề ---------- */}
          <div className="lg:col-span-5 lg:row-start-1 lg:pb-14 xl:pb-16">
            <div className="flex flex-col items-start">
              <Image src={logoMark} alt="" className="h-12 w-auto lg:h-14" />
              <p className="mt-4 font-serif text-[2.25rem] leading-none tracking-[0.08em] whitespace-nowrap text-ink lg:text-[2.5rem] xl:text-[2.75rem]">
                DREAMS BRIDAL
              </p>
              <p className="mt-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-gray-700">
                <span aria-hidden className="h-px w-6 bg-gray-700" />
                {intro.brandLine}
                <span aria-hidden className="h-px w-6 bg-gray-700" />
              </p>
            </div>

            <h2
              id="gioi-thieu-title"
              className="mt-10 font-serif text-[2.5rem] leading-[1.08] font-normal text-ink uppercase md:text-[3.25rem] lg:mt-14 lg:text-[3.5rem] xl:text-[4rem]"
            >
              {keepTogether(intro.title)}
            </h2>
            <span aria-hidden className="mt-6 block h-px w-12 bg-ink" />
            <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-gray-700 md:text-[1.0625rem]">
              {keepTogether(intro.body)}
            </p>
          </div>

          {/* ---------- Ảnh lớn bo cong ---------- */}
          <figure
            data-reveal="up"
            className="relative aspect-[4/3] overflow-hidden rounded-tl-[6rem] bg-line md:rounded-tl-[10rem] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:-mr-16 lg:aspect-auto lg:min-h-[36rem] lg:rounded-tl-[clamp(10rem,16vw,18rem)] xl:-mr-20"
          >
            <Parallax speed={0.05}>
              <Image
                src={intro.photo.src}
                alt={intro.photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover object-[38%_40%]"
              />
            </Parallax>
          </figure>

          {/* ---------- Khối dịch vụ (nền đen) ---------- */}
          <div className="relative z-10 rounded-tr-[3rem] bg-ink px-6 py-8 text-white md:px-10 md:py-10 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:-ml-16 lg:self-end lg:rounded-tr-[5rem] lg:py-11 lg:pr-12 lg:pl-16 xl:-ml-20 xl:pl-20">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-white">{intro.servicesTitle}</p>
            <span aria-hidden className="mt-3 block h-px w-10 bg-on-ink-muted" />
            <ul className="mt-7 grid grid-cols-2 gap-y-7 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-white/20">
              {intro.services.map((s, i) => {
                const Icon = icons[s.icon]
                return (
                  <li
                    key={s.label}
                    className={`flex flex-col items-center gap-3 px-3 text-center ${i % 2 === 1 ? 'max-md:border-l max-md:border-white/20' : ''}`}
                  >
                    <Icon aria-hidden className="text-[2rem] text-white" />
                    <span className="text-xs leading-snug font-medium uppercase tracking-[0.14em] text-on-ink-muted">
                      {keepTogether(s.label)}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* ---------- Trích dẫn (nền trắng) ---------- */}
          <figure className="relative z-10 flex flex-col items-center justify-center rounded-tl-[3rem] bg-white px-8 py-9 text-center lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:-mr-16 lg:self-end lg:rounded-tl-[5rem] lg:py-11 xl:-mr-20">
            <span aria-hidden className="font-serif text-6xl leading-[0.5] text-ink">
              “
            </span>
            <blockquote className="mt-4 max-w-[18rem] font-serif text-[1.375rem] leading-snug text-ink italic">
              <p>{keepTogether(intro.quote)}</p>
            </blockquote>
          </figure>
        </div>
      </Container>
    </section>
  )
}
