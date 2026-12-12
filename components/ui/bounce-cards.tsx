'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

/**
 * Xấp ảnh xoè quạt "nảy" — chuyển thể từ <BounceCards /> của React Bits (reactbits.dev).
 * Giữ: mô phỏng lò xo khi ảnh bật ra, ảnh được trỏ tới dựng thẳng + lên trước, các ảnh khác dạt sang hai bên.
 * Điều chỉnh cho dự án:
 * - Không đổ bóng (AGENTS 4.12); viền & bo góc lấy từ token (`white`, `rounded-photo`).
 * - Kích thước không cố định px: đo chiều rộng khung rồi tính cỡ ảnh/khoảng xoè để luôn nằm gọn, không tràn ngang.
 * - Ảnh dọc 4:5 (`next/image`), thay cho ô vuông.
 * - Cảm ứng: chạm lần 1 chọn ảnh (xoè ra), chạm lần 2 vào ảnh đang chọn mới mở ảnh lớn.
 * - Giảm chuyển động: không nảy, ảnh hiện ngay ở vị trí.
 * Ngoại lệ đã duyệt: docs/REQUIREMENTS.md mục 15.
 */

export type BounceCardImage = { src: StaticImageData; alt: string }

type Props = {
  images: BounceCardImage[]
  /** Mở ảnh lớn; ảnh trở thành nút bấm được bằng bàn phím */
  onCardClick: (index: number) => void
  /** Tiền tố nhãn đọc màn hình cho từng ảnh */
  labelPrefix?: string
  className?: string
}

/** Độ nghiêng tương đối của từng ảnh — như một xấp ảnh đặt lỏng tay */
const PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35, -0.85, 0.1]
const ROTATION = 8
const HOVER_SCALE = 1.06
const BOUNCINESS = 0.6
const DELAY = 0.15
const STAGGER = 0.06
const RATIO = 5 / 4

type Slot = { x: number; y: number; rotate: number }

/** Tính cỡ ảnh & vị trí từ chiều rộng khung sao cho cả lúc xoè vẫn nằm gọn trong khung */
function layout(width: number, count: number) {
  const mobile = width < 640
  const spread = mobile ? 0.3 : 0.56 // khoảng cách giữa 2 ảnh / bề ngang ảnh
  const push = mobile ? 0.12 : 0.42 // độ dạt khi trỏ / bề ngang ảnh
  const middle = (count - 1) / 2
  const half = 0.5 + middle * spread + push + 0.12 // + biên cho độ nghiêng & phóng to
  const rem = typeof window === 'undefined' ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize)
  const cardW = Math.max(40, Math.min(width / (2 * half), 20 * rem))
  const cardH = cardW * RATIO
  const arc = cardH * 0.06
  const reach = Math.max(1, middle)
  const slots: Slot[] = Array.from({ length: count }, (_, i) => {
    const offset = i - middle
    return {
      x: offset * spread * cardW,
      y: arc * (offset / reach) ** 2,
      rotate: ROTATION * PATTERN[i % PATTERN.length],
    }
  })
  return {
    cardW,
    cardH,
    push: push * cardW,
    slots,
    height: cardH * 1.22 + arc,
  }
}

export function BounceCards({ images, onCardClick, labelPrefix = 'Xem ảnh lớn', className = '' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const wakeRef = useRef<(() => void) | null>(null)
  const [width, setWidth] = useState(0)

  const geo = layout(width, images.length)
  const settingsRef = useRef(geo)
  const clickRef = useRef(onCardClick)
  // Đồng bộ thông số mới nhất cho vòng lặp animation, rồi đánh thức để ảnh trượt về vị trí mới
  useLayoutEffect(() => {
    settingsRef.current = geo
    clickRef.current = onCardClick
    wakeRef.current?.()
  })

  // Đo chiều rộng khung (đổi theo màn hình & quy tắc font-size ≥ 1920px)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(root)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    type Body = {
      x: number
      y: number
      rotate: number
      scale: number
      vx: number
      vy: number
      vr: number
      vs: number
      born: number
    }
    const bodies: Body[] = []
    const state = { hovered: -1, time: 0, layer: -2 }
    let raf = 0
    let last = performance.now()
    let alive = true
    let pointerType = 'mouse'
    let hoveredBeforeDown = -1

    const body = (i: number) => {
      if (!bodies[i]) {
        const slot = settingsRef.current.slots[i] ?? { x: 0, y: 0, rotate: 0 }
        bodies[i] = {
          ...slot,
          scale: reduce ? 1 : 0,
          vx: 0,
          vy: 0,
          vr: 0,
          vs: 0,
          born: state.time,
        }
      }
      return bodies[i]
    }

    const step = (value: number, velocity: number, target: number, k: number, damping: number, dt: number) => {
      const next = velocity + ((target - value) * k - velocity * damping) * dt
      return [value + next * dt, next] as const
    }

    const frame = (now: number) => {
      raf = 0
      if (!alive) return
      const s = settingsRef.current
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000))
      last = now
      state.time += dt

      const hovered = state.hovered
      const popK = 170
      const popDamping = 2 * (1 - 0.85 * BOUNCINESS) * Math.sqrt(popK)
      const moveK = 210
      const moveDamping = 2 * (reduce ? 1 : 0.72) * Math.sqrt(moveK)
      const substeps = Math.ceil(dt / (1 / 240))
      const h = dt / substeps
      let moving = 0

      for (let i = 0; i < s.slots.length; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const card = body(i)
        const slot = s.slots[i]
        const appeared = reduce || state.time - card.born >= DELAY + i * STAGGER
        let tx = slot.x
        let ty = slot.y
        let tr = slot.rotate
        const ts = appeared ? (i === hovered ? HOVER_SCALE : 1) : 0
        if (hovered >= 0 && appeared) {
          if (i === hovered) {
            ty = slot.y - s.cardH * 0.04
            tr = 0
          } else {
            tx = slot.x + Math.sign(i - hovered) * s.push
          }
        }
        for (let k = 0; k < substeps; k++) {
          ;[card.x, card.vx] = step(card.x, card.vx, tx, moveK, moveDamping, h)
          ;[card.y, card.vy] = step(card.y, card.vy, ty, moveK, moveDamping, h)
          ;[card.rotate, card.vr] = step(card.rotate, card.vr, tr, moveK, moveDamping, h)
          if (reduce) {
            card.scale = ts
            card.vs = 0
          } else {
            ;[card.scale, card.vs] = step(card.scale, card.vs, ts, popK, popDamping, h)
          }
        }
        moving +=
          Math.abs(card.vx) +
          Math.abs(card.vy) +
          Math.abs(card.vr) +
          Math.abs(card.vs) * 100 +
          Math.abs(tx - card.x) +
          Math.abs(ty - card.y) +
          Math.abs(tr - card.rotate) +
          Math.abs(ts - card.scale) * 100 +
          (appeared ? 0 : 1)
        el.style.transform = `translate(-50%, -50%) translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, 0) rotate(${card.rotate.toFixed(3)}deg) scale(${Math.max(0, card.scale).toFixed(4)})`
      }

      if (state.layer !== hovered) {
        state.layer = hovered
        cardRefs.current.forEach((el, i) => {
          if (!el) return
          el.style.zIndex = i === hovered ? String(s.slots.length + 1) : String(i + 1)
          el.toggleAttribute('data-active', i === hovered)
        })
      }

      if (moving > 0.02) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !alive) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const setHovered = (next: number) => {
      if (next === state.hovered) return
      state.hovered = next
      wake()
    }

    /** Ảnh nằm dưới con trỏ (theo trục ngang, ưu tiên giữ ảnh đang chọn để không giật qua lại) */
    const pick = (event: PointerEvent | MouseEvent) => {
      const s = settingsRef.current
      const rect = root.getBoundingClientRect()
      const px = event.clientX - rect.left - rect.width / 2
      const py = event.clientY - rect.top - rect.height / 2
      let best = -1
      let distance = Infinity
      s.slots.forEach((slot, i) => {
        const gap = Math.abs(px - slot.x)
        if (gap < distance) {
          distance = gap
          best = i
        }
      })
      if (best < 0) return -1
      const slot = s.slots[best]
      if (Math.abs(py - slot.y) > s.cardH / 2 + 12 || distance > s.cardW / 2 + 12) return -1
      if (state.hovered >= 0 && state.hovered !== best) {
        const current = s.slots[state.hovered]
        if (current && Math.abs(px - current.x) - distance < 6) return state.hovered
      }
      return best
    }

    const bounce = (index: number) => {
      if (bodies[index] && !reduce) bodies[index].vs -= 2.2
      wake()
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return // kéo ngón tay = cuộn trang
      setHovered(pick(event))
    }
    const onDown = (event: PointerEvent) => {
      pointerType = event.pointerType
      hoveredBeforeDown = state.hovered
      setHovered(pick(event))
    }
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') setHovered(-1)
    }
    const onClick = (event: MouseEvent) => {
      const index = pick(event)
      if (index < 0) return
      bounce(index)
      // Cảm ứng: chạm lần đầu chỉ chọn ảnh, chạm lại ảnh đang chọn mới mở ảnh lớn
      if (pointerType === 'touch' && hoveredBeforeDown !== index) return
      clickRef.current(index)
    }
    const onOutside = (event: PointerEvent) => {
      if (!root.contains(event.target as Node)) setHovered(-1)
    }
    const onFocus = (event: FocusEvent) => {
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement)
      if (index >= 0) setHovered(index)
    }
    const onBlur = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node)) setHovered(-1)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement)
      if (index < 0) return
      event.preventDefault()
      bounce(index)
      clickRef.current(index)
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('click', onClick)
    root.addEventListener('focusin', onFocus)
    root.addEventListener('focusout', onBlur)
    root.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    wake()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      wakeRef.current = null
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('click', onClick)
      root.removeEventListener('focusin', onFocus)
      root.removeEventListener('focusout', onBlur)
      root.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [])

  const border = Math.min(6, Math.max(3, geo.cardW * 0.025))

  return (
    <div
      ref={rootRef}
      className={`bounce-cards ${className}`}
      style={
        {
          height: width ? geo.height : undefined,
          '--bounce-cards-w': `${geo.cardW}px`,
          '--bounce-cards-border': `${border}px`,
        } as CSSProperties
      }
    >
      {width > 0 &&
        images.map((image, i) => (
          <div
            key={image.src.src}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            role="button"
            tabIndex={0}
            aria-label={`${labelPrefix}: ${image.alt}`}
            className="bounce-cards__card"
            style={{ zIndex: i + 1 }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              draggable={false}
              sizes="(min-width: 640px) 22vw, 35vw"
              className="object-cover"
            />
          </div>
        ))}
    </div>
  )
}
