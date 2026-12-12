'use client'

import { Drawer } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/icons'
import { Container } from '@/components/ui/container'
import { navItems, site } from '@/content/site'
import { useScrollLock } from '@/lib/use-scroll-lock'
import logoMark from '@/public/images/brand/logo-mark-dark.png'
import logoName from '@/public/images/brand/logo-name-dark.png'

/** UI-01: header cố định — trong suốt khi đứng ở đầu hero, nền trắng kẻ đen ngay khi bắt đầu cuộn; menu mobile dùng antd Drawer. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  // Đứng yên ở đầu trang có hero (#trang-chu): nền trong suốt, hoà vào ảnh nền hero phía dưới.
  // Bắt đầu cuộn (nội dung hero sẽ trượt vào dưới header) hoặc trang không có hero: nền trắng + kẻ đen trượt xuống.
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(!document.getElementById('trang-chu') || window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu mobile mở → khoá cuộn trang phía sau
  useScrollLock(open)

  return (
    <header className="sticky top-0 z-40 h-(--header-h)">
      {/* Lớp nền trắng: trượt từ trên xuống khi bắt đầu cuộn, thu lên khi quay về đầu trang */}
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 origin-top border-b bg-white transition-[transform,border-color] duration-500 ease-editorial motion-reduce:transition-none ${
          solid ? 'scale-y-100 border-ink' : 'scale-y-0 border-transparent'
        }`}
      />
      {/* Desktop: lưới 3 cột — 3 mục trái | logo chính giữa | 3 mục phải, cả 2 nhóm dồn sát về phía logo. Mobile: logo trái, nút Menu phải. */}
      <Container className="flex h-full items-center justify-between lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8 xl:gap-12">
        <nav aria-label="Điều hướng – giới thiệu" className="hidden lg:block">
          <NavList items={navItems.slice(0, 3)} className="justify-end" />
        </nav>

        <Link href="#trang-chu" aria-label="Dreams Bridal – về đầu trang" className="flex min-h-11 items-center gap-3">
          <Image src={logoMark} alt="" className="h-8 w-auto lg:h-9 xl:h-10" preload />
          <Image src={logoName} alt="Dreams Bridal" className="h-[0.9rem] w-auto lg:h-4 xl:h-[1.15rem]" preload />
        </Link>

        <nav aria-label="Điều hướng – nội dung và liên hệ" className="hidden lg:block">
          <NavList items={navItems.slice(3)} />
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
        styles={{
          body: { padding: 0, overflow: 'hidden', overscrollBehavior: 'contain' },
          mask: { backgroundColor: 'rgba(17, 17, 17, 0.6)' },
        }}
      >
        {/* Cao đúng phần màn hình đang thấy (dvh, theo thanh địa chỉ co giãn); các mục tự co theo chiều cao
            để 6 mục + nút Gọi luôn vừa 1 màn (cả 360×640) → không cuộn bên trong menu */}
        <nav
          id="menu-di-dong"
          aria-label="Menu di động"
          className="flex h-dvh flex-col overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-10"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink">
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
          <ul className="flex flex-1 flex-col justify-center divide-y divide-line">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="-mx-5 flex min-h-11 items-baseline gap-4 px-5 py-[min(1.5rem,2.4dvh)] font-serif text-[min(2.25rem,5.6dvh)] leading-none text-ink hover:bg-ink hover:text-white active:bg-ink active:text-white md:-mx-10 md:px-10"
                >
                  <span className="font-sans text-xs tracking-[0.2em]">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.links.tel}
            className="mt-4 flex min-h-12 shrink-0 items-center justify-center gap-3 border border-ink bg-ink text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-white active:bg-white active:text-ink"
          >
            <PhoneIcon aria-hidden className="text-base" />
            Gọi {site.phoneDisplay}
          </a>
        </nav>
      </Drawer>
    </header>
  )
}

function NavList({ items, className = '' }: { items: readonly (typeof navItems)[number][]; className?: string }) {
  return (
    <ul className={`flex items-center gap-5 xl:gap-9 2xl:gap-12 ${className}`}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group relative flex min-h-11 items-center text-xs font-medium whitespace-nowrap uppercase tracking-[0.12em] text-ink xl:text-[0.8125rem] xl:tracking-[0.16em]"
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
  )
}
