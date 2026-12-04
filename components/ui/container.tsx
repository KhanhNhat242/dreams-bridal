import type { ComponentProps } from 'react'

/** Khung nội dung chuẩn: max 120rem (tự phóng theo màn hình lớn), lề 20/40/64/80px. */
export function Container({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={`mx-auto w-full max-w-[120rem] px-5 md:px-10 lg:px-16 xl:px-20 ${className}`} {...props} />
}
