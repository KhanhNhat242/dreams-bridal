'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import type { ReactNode } from 'react'

/** Theme antd đồng bộ token trắng đen trong app/globals.css. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#111111',
          colorText: '#111111',
          colorTextSecondary: '#595959',
          // Link antd mặc định xanh dương → đen (AGENTS 4.1)
          colorLink: '#111111',
          colorLinkHover: '#595959',
          colorLinkActive: '#111111',
          colorBorder: '#949494',
          colorBgLayout: '#f7f7f7',
          borderRadius: 2,
          fontFamily: 'var(--font-be-vietnam), system-ui, sans-serif',
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
