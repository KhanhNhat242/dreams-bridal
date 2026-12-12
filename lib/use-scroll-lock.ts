'use client'

import { useEffect } from 'react'

/** Số lớp đang khoá (menu, modal, xem ảnh có thể chồng nhau) → chỉ mở khoá khi lớp cuối cùng đóng */
let locks = 0
let saved = { html: '', body: '', htmlOverscroll: '' }

/**
 * Khoá cuộn trang phía sau khi `active` (menu mobile, Modal, xem ảnh lớn).
 * Khoá cả <html> lẫn <body>: antd chỉ khoá body, nhưng iOS Safari / Chrome mobile vẫn cuộn được trang qua <html>.
 * overscroll-behavior: none chặn "kéo xuyên" khi vuốt tới mép nội dung của lớp phủ.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    if (locks === 0) {
      saved = { html: html.style.overflow, body: document.body.style.overflow, htmlOverscroll: html.style.overscrollBehavior }
      html.style.overflow = 'hidden'
      html.style.overscrollBehavior = 'none'
      document.body.style.overflow = 'hidden'
    }
    locks++
    return () => {
      locks--
      if (locks === 0) {
        html.style.overflow = saved.html
        html.style.overscrollBehavior = saved.htmlOverscroll
        document.body.style.overflow = saved.body
      }
    }
  }, [active])
}
