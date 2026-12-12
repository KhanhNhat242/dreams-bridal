import Image from 'next/image'
import type { CSSProperties } from 'react'

import { Container } from '@/components/ui/container'
import { Parallax } from '@/components/ui/parallax'
import { SectionHeading } from '@/components/ui/section-heading'
import { intro } from '@/content/home'
import { keepTogether } from '@/lib/typography'

/** Nhịp & pha của hiệu ứng nổi bồng bềnh (.float-water trong globals.css). Delay âm = bắt đầu giữa chu kỳ. */
const floatStyle = (durationMs: number, delayMs: number) =>
  ({ '--float-dur': `${durationMs}ms`, '--d': `${delayMs}ms` }) as CSSProperties

/**
 * Section 2 – Về chúng tôi (bố cục theo ảnh mẫu của chủ dự án):
 * trái: ảnh lớn 3:4 + ảnh khung polaroid xoay nghiêng chồng lên mép trái (giữ nguyên tông màu gốc) ·
 * phải: tiêu đề + đoạn văn. Mobile: cụm ảnh ở trên, chữ bên dưới.
 * Polaroid không đổ bóng (AGENTS.md 4.12): tách khỏi nền bằng viền trắng dày + kẻ mảnh `line`.
 * 2 ảnh nổi bồng bềnh liên tục, lệch nhịp (ngoại lệ đã duyệt, REQUIREMENTS mục 15); tắt khi giảm chuyển động.
 */
export function Intro() {
  return (
    <section id="ve-chung-toi" aria-labelledby="ve-chung-toi-title" className="overflow-hidden bg-paper">
      <Container className="py-12 md:py-14 lg:py-16">
        <div className="grid items-center gap-y-12 md:gap-y-14 lg:grid-cols-12 lg:gap-x-9">
          {/* ---------- Cụm ảnh ---------- */}
          <div className="relative mx-auto w-full max-w-[36rem] lg:col-span-7 lg:max-w-none lg:pr-[4%]">
            {/* 3 lớp: hiện dần (data-reveal) › nổi bồng bềnh (float-water) › khung ảnh + parallax */}
            <div data-reveal="up" className="ml-auto w-[70%]">
              <div className="float-water" style={floatStyle(8000, 0)}>
                <figure className="relative aspect-[3/4] overflow-hidden rounded-photo bg-line">
                  <Parallax speed={0.05}>
                    <Image
                      src={intro.photo.src}
                      alt={intro.photo.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 38vw, 70vw"
                      className="object-cover"
                    />
                  </Parallax>
                </figure>
              </div>
            </div>

            {/* Mỗi transform một lớp: định vị › hiện dần › nổi bồng bềnh (nhịp khác ảnh lớn, lệch pha) › xoay nghiêng */}
            <div className="absolute top-1/2 left-0 w-[44%] -translate-y-1/2">
              <div data-reveal="up">
                <div className="float-water" style={floatStyle(6500, -2600)}>
                  <figure className="-rotate-[5deg] border border-line bg-white p-[4%] pb-[16%]">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <Image
                        src={intro.polaroid.src}
                        alt={intro.polaroid.alt}
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 22vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Chữ ---------- */}
          <div className="lg:col-span-5">
            <SectionHeading id="ve-chung-toi-title" title={intro.title} />
            <span aria-hidden className="mt-6 block h-px w-12 bg-ink md:mt-8" />
            <p className="mt-6 max-w-[37.5rem] text-base leading-relaxed text-gray-700 md:mt-8 md:text-[1.0625rem]">
              {keepTogether(intro.body)}
            </p>
            <p className="mt-5 max-w-[37.5rem] font-serif text-[1.375rem] leading-snug text-ink italic md:text-[1.5rem]">
              {keepTogether(intro.quote)}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
