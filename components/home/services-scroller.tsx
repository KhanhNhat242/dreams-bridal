'use client'

import Image, { type StaticImageData } from 'next/image'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { keepTogether } from '@/lib/typography'

export type ServiceItem = {
  id: string
  badge?: string
  name: string
  description: string
  photo: { src: StaticImageData; alt: string; position?: string }
  cta: { label: string; href: string }
}

/**
 * 4 dịch vụ — chồng thẻ ảnh 3D chạy theo cuộn (chuyển thể CategoryScroller do chủ dự án cung cấp, 12/12/2026).
 * - SSR, mobile/tablet (< 1024px), giảm chuyển động: danh sách tĩnh đầy đủ nội dung (SEO).
 * - Desktop: sân khấu sticky; tiến độ cuộn trong section → dịch vụ ở giữa. Thẻ giữa đứng thẳng, nét;
 *   thẻ trên/dưới nghiêng (rotateX), nhỏ & tối dần. Không chặn wheel/touch — trình duyệt cuộn bình thường.
 * Ngoại lệ đã duyệt: docs/REQUIREMENTS.md mục 15.
 */
const QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function ServicesScroller({ items }: { items: ServiceItem[] }) {
  const enhanced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
  return enhanced ? <Stage items={items} /> : <StaticList items={items} />
}

/* ───────────────────────── Bản tĩnh ───────────────────────── */
function StaticList({ items }: { items: ServiceItem[] }) {
  const [first, ...rest] = items
  return (
    <Container>
      {/* S1 chủ lực: rộng hết hàng, có CTA chính */}
      <article>
        <div data-reveal="up" className="relative aspect-[4/3] overflow-hidden rounded-photo bg-paper md:aspect-[16/9]">
          <Image
            src={first.photo.src}
            alt={first.photo.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
            style={first.photo.position ? { objectPosition: first.photo.position } : undefined}
          />
        </div>
        <div className="mt-6 border-t border-ink pt-5">
          {first.badge && <p className="text-xs font-medium tracking-[0.2em] text-ink uppercase">{first.badge}</p>}
          <h3 className="mt-2 font-serif text-[2rem] leading-[1.08] font-normal text-ink md:text-[2.5rem]">
            {keepTogether(first.name)}
          </h3>
          <p className="mt-3 max-w-[37.5rem] text-base leading-relaxed text-gray-700">
            {keepTogether(first.description)}
          </p>
          <div className="mt-6">
            <ButtonLink href={first.cta.href}>{first.cta.label}</ButtonLink>
          </div>
        </div>
      </article>

      {/* S2–S4 · mobile: xếp dọc · tablet trở lên: một hàng cuộn ngang tràn sát mép màn (bù padding Container),
          snap theo từng thẻ. Hiện dần (data-reveal) đặt trên cả khối: đặt trên từng thẻ trong vùng cuộn ngang thì
          view() bám theo vùng cuộn đó và có thể kẹt ở trạng thái ẩn. */}
      <div
        data-reveal="up"
        role="region"
        aria-label="Các dịch vụ khác, cuộn ngang để xem thêm"
        tabIndex={0}
        className="mt-12 grid gap-y-12 md:-mx-10 md:flex md:snap-x md:snap-mandatory md:gap-6 md:overflow-x-auto md:scroll-px-10 md:px-10 md:pb-5 md:[scrollbar-color:var(--color-ink)_var(--color-line)] md:[scrollbar-width:thin] lg:-mx-16 lg:gap-9 lg:scroll-px-16 lg:px-16 xl:-mx-20 xl:scroll-px-20 xl:px-20"
      >
        {rest.map((s) => (
          <article key={s.id} className="md:w-[min(26rem,62vw)] md:shrink-0 md:snap-start lg:w-[28rem]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-photo bg-paper">
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 28rem, (min-width: 768px) 62vw, 100vw"
                className="object-cover"
                style={s.photo.position ? { objectPosition: s.photo.position } : undefined}
              />
            </div>
            <div className="mt-5 border-t border-ink pt-5">
              <h3 className="font-serif text-[1.625rem] leading-tight font-normal text-ink">{keepTogether(s.name)}</h3>
              <p className="mt-3 text-base leading-relaxed text-gray-700">{keepTogether(s.description)}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  )
}

/* ───────────────────────── Sân khấu 3D sticky ───────────────────────── */
// Mỗi dịch vụ chiếm 70svh quãng cuộn, tối đa 39rem → màn cao không làm section dài thêm
const STEP = 'min(70svh, 39rem)'
// Sân khấu cao vừa thẻ (≤ 22.5rem) + phần thẻ kề ló ra trên/dưới, dính giữa vùng dưới header
const STAGE_H = 'min(calc(100svh - var(--header-h) - 3rem), 31rem)'
// Lúc đầu (S1) không có thẻ nào phía trên, lúc cuối (S4) không có thẻ nào phía dưới → kéo phần trống đó vào
// để không có khoảng trắng thừa giữa tiêu đề – thẻ đầu và thẻ cuối – section sau
const STAGE_PULL = '-3.5rem'
const STAGE_TOP = `calc(var(--header-h) + (100svh - var(--header-h) - ${STAGE_H}) / 2)`

function Stage({ items }: { items: ServiceItem[] }) {
  const n = items.length
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)

  const apply = useCallback((p: number) => {
    const card = cardRefs.current[0]
    const stage = card?.parentElement
    if (!card || !stage) return
    const w = card.offsetWidth
    const h = card.offsetHeight
    // Căn giữa theo pixel nguyên (tính cả phần lẻ vị trí sân khấu) → thẻ giữa không mờ do lệch nửa pixel
    const sr = stage.getBoundingClientRect()
    const fracX = sr.left - Math.floor(sr.left)
    const fracY = sr.top - Math.floor(sr.top)
    const x0 = Math.round(sr.width / 2 - w / 2 + fracX) - fracX
    const y0 = Math.round(sr.height / 2 - h / 2 + fracY) - fracY
    cardRefs.current.forEach((el, i) => {
      if (!el) return
      const o = i - p // vị trí tương đối so với thẻ giữa
      const a = Math.abs(o)
      const sign = Math.sign(o)
      el.style.zIndex = String(100 - Math.round(a * 10))
      if (a < 0.02) {
        // Thẻ giữa: chỉ dịch 2D, không nghiêng/scale/filter → ảnh nét nhất
        el.style.transform = `translate(${x0}px, ${y0}px)`
        el.style.opacity = '1'
        el.style.filter = 'none'
        return
      }
      // thẻ kề lệch 66% chiều cao; thẻ xa hơn dồn về mép
      const y = sign * (Math.min(a, 1) * 0.66 + Math.max(a - 1, 0) * 0.34) * h
      const rot = -sign * Math.min(a, 1.6) * 24
      const scale = 1 - Math.min(a, 2.5) * 0.08
      el.style.transform = `translate3d(${x0}px, ${Math.round(y0 + y)}px, 0) rotateX(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      el.style.opacity = String(Math.max(0, 1 - Math.max(a - 0.6, 0) * 0.45))
      el.style.filter = `brightness(${(1 - Math.min(a, 2) * 0.22).toFixed(3)})`
    })
  }, [])

  const metrics = () => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return null
    const stickyTop = parseFloat(getComputedStyle(stage).top) || 0
    const total = wrap.offsetHeight - stage.offsetHeight
    return { wrap, stickyTop, total }
  }

  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const m = metrics()
      if (!m) return
      const t = m.total > 0 ? Math.min(1, Math.max(0, (m.stickyTop - m.wrap.getBoundingClientRect().top) / m.total)) : 0
      const p = t * (n - 1)
      apply(p)
      setActive(Math.round(p))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [apply, n])

  /** Chỉ báo vị trí: cuộn trang tới đúng đoạn của dịch vụ i */
  const goTo = (i: number) => {
    const m = metrics()
    if (!m) return
    const top = m.wrap.getBoundingClientRect().top + window.scrollY - m.stickyTop
    window.scrollTo({ top: top + (m.total * i) / (n - 1) + 1, behavior: 'smooth' })
  }

  const c = items[active]

  return (
    <div
      ref={wrapRef}
      style={{ height: `calc(${STAGE_H} + ${STEP} * ${n - 1})`, marginBlock: STAGE_PULL }}
      className="relative"
    >
      <div
        ref={stageRef}
        style={{ top: STAGE_TOP, height: STAGE_H }}
        className="sticky flex items-center overflow-hidden"
      >
        <Container className="grid w-full grid-cols-12 items-center gap-9">
          {/* Cột trái: tên dịch vụ (đổi theo thẻ giữa) */}
          <div className="col-span-3 self-center">
            <div key={c.id} className="fade-in">
              {c.badge && <p className="text-xs font-medium tracking-[0.2em] text-ink uppercase">{c.badge}</p>}
              <span aria-hidden className="mt-5 block h-px w-12 bg-ink" />
              <h3 className="mt-5 font-serif text-[2.5rem] leading-[1.08] font-normal text-ink xl:text-[2.75rem]">
                {keepTogether(c.name)}
              </h3>
            </div>
          </div>

          {/* Giữa: chồng thẻ 3D */}
          <div style={{ height: STAGE_H }} className="relative col-span-6 [perspective:75rem]">
            {items.map((it, i) => (
              <div
                key={it.id}
                ref={(el) => {
                  cardRefs.current[i] = el
                }}
                className="absolute top-0 left-0 w-[min(100%,30rem)] overflow-hidden rounded-photo bg-paper will-change-transform"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={it.photo.src}
                    alt={it.photo.alt}
                    fill
                    placeholder="blur"
                    sizes="30rem"
                    className="object-cover"
                    style={it.photo.position ? { objectPosition: it.photo.position } : undefined}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Cột phải: mô tả, CTA, chỉ báo vị trí */}
          <div className="col-span-3 flex gap-6 self-center">
            <span aria-hidden className="w-px shrink-0 self-stretch bg-line" />
            <div className="min-w-0">
              <div key={c.id} className="fade-in">
                <p className="text-base leading-relaxed text-gray-700">{keepTogether(c.description)}</p>
                <div className="mt-6">
                  <ButtonLink href={c.cta.href}>{c.cta.label}</ButtonLink>
                </div>
              </div>
              <ol className="mt-10 flex gap-2" aria-label="Chuyển tới dịch vụ">
                {items.map((it, i) => (
                  <li key={it.id}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={it.name}
                      aria-current={i === active ? 'step' : undefined}
                      className="group grid h-11 w-8 place-items-center"
                    >
                      <span
                        className={`block h-1 w-full transition-colors duration-300 ${
                          i === active ? 'bg-ink' : 'bg-line group-hover:bg-gray-700'
                        }`}
                      />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
