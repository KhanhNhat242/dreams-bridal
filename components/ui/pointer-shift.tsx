'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Độ dịch tối đa theo mỗi trục, tính theo % kích thước khung (phải ≤ phần dư do phóng `scale`) */
  range?: number
  /** Độ phóng sẵn để khi dịch không lộ mép khung */
  scale?: number
  className?: string
}

/**
 * Ảnh dịch nhẹ theo con trỏ trong phạm vi <section> chứa nó; khung bên ngoài (phần tử cha, overflow-hidden) đứng yên.
 * Ảnh trôi về phía con trỏ, làm mượt bằng nội suy; con trỏ rời section → trôi về giữa.
 * Tắt trên thiết bị cảm ứng (không có hover) và khi giảm chuyển động.
 * Ngoại lệ đã duyệt: docs/REQUIREMENTS.md mục 15.
 */
export function PointerShift({ children, range = 4, scale = 1.1, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const area = el?.closest('section')
    if (!el || !area) return

    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let raf = 0

    const render = () => {
      el.style.transform = `translate3d(${current.x.toFixed(3)}%, ${current.y.toFixed(3)}%, 0) scale(${scale})`
    }
    const frame = () => {
      raf = 0
      current.x += (target.x - current.x) * 0.08
      current.y += (target.y - current.y) * 0.08
      if (Math.abs(target.x - current.x) < 0.005 && Math.abs(target.y - current.y) < 0.005) {
        current.x = target.x
        current.y = target.y
      } else {
        raf = requestAnimationFrame(frame)
      }
      render()
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect()
      // -1 … 1 theo vị trí con trỏ trong section
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      target.x = Math.max(-1, Math.min(1, nx)) * range
      target.y = Math.max(-1, Math.min(1, ny)) * range
      wake()
    }
    const onLeave = () => {
      target.x = 0
      target.y = 0
      wake()
    }

    const attach = () => {
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      if (mq.matches) {
        area.addEventListener('pointermove', onMove)
        area.addEventListener('pointerleave', onLeave)
        render()
      } else {
        if (raf) cancelAnimationFrame(raf)
        raf = 0
        target.x = target.y = current.x = current.y = 0
        el.style.transform = `scale(${scale})`
      }
    }

    attach()
    mq.addEventListener('change', attach)
    return () => {
      mq.removeEventListener('change', attach)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [range, scale])

  return (
    // Phóng sẵn ngay từ SSR → không giật khi JS gắn hiệu ứng
    <div ref={ref} style={{ transform: `scale(${scale})` }} className={`absolute inset-0 will-change-transform ${className}`}>
      {children}
    </div>
  )
}
