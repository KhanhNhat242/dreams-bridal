'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Biên độ: 0.06 ≈ ảnh dịch 6% quãng cuộn qua khung. Giữ nhỏ (≤ 0.1). */
  speed?: number
  className?: string
}

/**
 * Editorial Grid: parallax ảnh NHẸ, chỉ bật trên desktop (≥ 1024px) và khi người dùng
 * không bật "giảm chuyển động". Mobile & reduced-motion: ảnh đứng yên (trạng thái cuối).
 * Phần tử cha phải có overflow-hidden; ảnh bên trong được phóng 1.12 để không lộ mép.
 */
export function Parallax({ children, speed = 0.06, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mq = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)')
    let frame = 0

    const update = () => {
      frame = 0
      const rect = el.parentElement?.getBoundingClientRect()
      if (!rect) return
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2
      // Ảnh phóng 1.12 → dư 6% mỗi mép; không dịch quá phần dư để không lộ nền phía sau
      const limit = rect.height * 0.055
      const y = Math.max(-limit, Math.min(limit, -offset * speed))
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.12)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const setup = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (mq.matches) {
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        update()
      } else {
        el.style.transform = ''
      }
    }

    setup()
    mq.addEventListener('change', setup)
    return () => {
      mq.removeEventListener('change', setup)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [speed])

  return (
    <div ref={ref} className={`absolute inset-0 will-change-transform ${className}`}>
      {children}
    </div>
  )
}
