import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'

import './globals.css'
import { FloatingContact } from '@/components/layout/floating-contact'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Providers } from '@/components/providers'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  style: ['normal', 'italic'],
  // Nét mảnh 400–500: thanh lịch, dấu tiếng Việt rõ (không dùng 900 như Exaggerated Minimalism gốc)
  weight: ['400', '500'],
  display: 'swap',
})

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Studio ảnh cưới TP. Hồ Chí Minh | Dreams Bridal',
    template: '%s | Dreams Bridal',
  },
  description:
    'Dreams Bridal – studio ảnh cưới tại TP. Hồ Chí Minh: gói chụp ảnh cưới pre-wedding, phim trường độc quyền, cho thuê áo cưới, váy luxury và makeup cô dâu.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Dreams Bridal',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <Suspense fallback={null}>
          {/* layer: CSS antd nằm trong @layer antd (thứ tự khai báo ở globals.css) → class Tailwind không bị đè */}
          <AntdRegistry layer>
            <Providers>
              <a href="#noi-dung" className="skip-link">
                Bỏ qua tới nội dung chính
              </a>
              <SiteHeader />
              <main id="noi-dung" tabIndex={-1} className="flex-1 outline-none">
                {children}
              </main>
              <SiteFooter />
              <FloatingContact />
            </Providers>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
