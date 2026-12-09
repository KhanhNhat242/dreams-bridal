import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/ui/container'
import { footer, services } from '@/content/home'
import { navItems, site } from '@/content/site'
import { keepTogether } from '@/lib/typography'
import logo from '@/public/images/brand/logo-light.png'

const colTitle = 'text-xs font-medium uppercase tracking-[0.24em] text-on-ink-muted'
const linkCls =
  'inline-flex min-h-11 items-center text-base text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline'

/**
 * UI-02: footer — khối đen cục bộ nối tiếp CTA (ngăn bằng đường kẻ mảnh),
 * kết thúc bằng "statement" thương hiệu tràn chiều ngang (Exaggerated Minimalism).
 */
export function SiteFooter() {
  const serviceNames = [services.featured.name, ...services.items.map((s) => s.name)]
  const contacts = [
    { label: `Hotline ${site.phoneDisplay}`, href: site.links.tel },
    { label: `Zalo ${site.phoneDisplay}`, href: site.links.zalo, external: true },
    { label: 'Fanpage Facebook', href: site.links.facebook, external: true },
    { label: 'Xem bản đồ Google Maps', href: site.links.maps, external: true },
  ]

  return (
    <footer className="bg-ink text-white selection:bg-white selection:text-ink">
      <Container className="border-t border-white/15 pt-12 pb-8 md:pt-14 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-9">
          <div className="col-span-2 lg:col-span-4">
            <Image src={logo} alt="Dreams Bridal – Chu toàn ngày cưới" className="h-20 w-auto lg:h-24" />
            <p className="mt-6 max-w-[24rem] text-base leading-relaxed text-on-ink-muted">{keepTogether(footer.about)}</p>
          </div>

          <div className="lg:col-span-3">
            <h3 className={colTitle}>{footer.servicesTitle}</h3>
            <ul className="mt-3">
              {/* Chữ thường, không phải 4 link cùng trỏ về một chỗ */}
              {serviceNames.map((name) => (
                <li key={name} className="flex min-h-11 items-center text-base text-on-ink-muted">
                  {keepTogether(name)}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className={colTitle}>{footer.exploreTitle}</h3>
            <ul className="mt-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className={colTitle}>{footer.contactTitle}</h3>
            <ul className="mt-3">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className={linkCls}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {keepTogether(c.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Statement thương hiệu tràn chiều ngang */}
        <div className="mt-14 border-t border-white/15 pt-10 lg:mt-20 lg:pt-14">
          <svg aria-hidden viewBox="0 0 1000 118" className="block h-auto w-full text-white select-none" focusable="false">
            <text
              x="0"
              y="104"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: 138, fontWeight: 400 }}
            >
              DREAMS BRIDAL
            </text>
          </svg>
        </div>

        <p className="mt-8 text-center text-sm text-on-ink-muted lg:mt-10">{footer.copyright}</p>
      </Container>
    </footer>
  )
}
