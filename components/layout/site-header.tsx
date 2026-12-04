'use client'

import { Drawer } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/icons'
import { Container } from '@/components/ui/container'
import { navItems, site } from '@/content/site'
import logoMark from '@/public/images/brand/logo-mark-dark.png'
import logoName from '@/public/images/brand/logo-name-dark.png'

/** UI-01: header cố định nền trắng, viền mảnh; menu mobile dùng antd Drawer. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 h-(--header-h) border-b bg-white transition-colors duration-300 ${
        scrolled ? 'border-ink' : 'border-line'
      }`}
    >
      <Container className="flex h-full items-center justify-between">
        <Link href="#trang-chu" aria-label="Dreams Bridal – về đầu trang" className="flex min-h-11 items-center gap-3">
          <Image src={logoMark} alt="" className="h-8 w-auto lg:h-10" preload />
          <Image src={logoName} alt="Dreams Bridal" className="h-[0.9rem] w-auto lg:h-[1.15rem]" preload />
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-10 xl:gap-12">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative flex min-h-11 items-center text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-ink transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mr-2 flex min-h-11 items-center gap-2.5 px-2 text-xs font-medium uppercase tracking-[0.2em] text-ink active:bg-ink active:text-white lg:hidden"
          aria-expanded={open}
          aria-controls="menu-di-dong"
        >
          {/* Minimalist Monochrome: nhãn chữ thay cho icon */}
          Menu
          <MenuIcon aria-hidden className="text-xl" />
        </button>
      </Container>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        size="100vw"
        closable={false}
        title={null}
        styles={{ body: { padding: 0 }, mask: { backgroundColor: 'rgba(17, 17, 17, 0.6)' } }}
      >
        <nav id="menu-di-dong" aria-label="Menu di động" className="flex h-full flex-col px-5 pb-8 md:px-10">
          <div className="flex h-16 items-center justify-between border-b border-ink">
            <Image src={logoName} alt="Dreams Bridal" className="h-[0.9rem] w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 flex min-h-11 items-center gap-2.5 px-2 text-xs font-medium uppercase tracking-[0.2em] text-ink active:bg-ink active:text-white"
            >
              Đóng
              <CloseIcon aria-hidden className="text-xl" />
            </button>
          </div>
          {/* Danh sách kẻ mảnh; chạm vào hàng nào thì hàng đó đảo đen ngay lập tức */}
          <ul className="divide-y divide-line">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="-mx-5 flex items-baseline gap-4 px-5 py-6 font-serif text-[2.25rem] leading-none text-ink hover:bg-ink hover:text-white active:bg-ink active:text-white md:-mx-10 md:px-10"
                >
                  <span className="font-sans text-xs tracking-[0.2em]">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.links.tel}
            className="mt-auto flex min-h-12 items-center justify-center gap-3 border border-ink bg-ink text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-white active:bg-white active:text-ink"
          >
            <PhoneIcon aria-hidden className="text-base" />
            Gọi {site.phoneDisplay}
          </a>
        </nav>
      </Drawer>
    </header>
  )
}
