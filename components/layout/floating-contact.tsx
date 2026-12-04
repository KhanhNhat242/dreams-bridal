'use client'

import { useEffect, useState } from 'react'

import { PhoneIcon } from '@/components/icons'
import { site } from '@/content/site'

/**
 * UI-03: cụm nút Gọi / Zalo ghim góc dưới trên mobile & tablet.
 * Chỉ hiện sau khi cuộn qua hero để không che nút CTA của hero.
 */
export function FloatingContact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col gap-3 transition-all duration-500 ease-editorial lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <a
        href={site.links.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo ${site.phoneDisplay}`}
        tabIndex={visible ? 0 : -1}
        className="flex size-13 items-center justify-center rounded-full border border-ink bg-white text-[0.8125rem] font-semibold tracking-wide text-ink active:bg-ink active:text-white"
      >
        Zalo
      </a>
      <a
        href={site.links.tel}
        aria-label={`Gọi điện ${site.phoneDisplay}`}
        tabIndex={visible ? 0 : -1}
        className="flex size-13 items-center justify-center rounded-full bg-ink text-xl text-white ring-1 ring-white active:bg-white active:text-ink"
      >
        <PhoneIcon />
      </a>
    </div>
  )
}
