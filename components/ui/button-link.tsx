import Link from 'next/link'
import type { ReactNode } from 'react'
import { keepTogether } from '@/lib/typography'

type Variant = 'solid' | 'outline' | 'solid-light' | 'outline-light'

/**
 * Minimalist Monochrome: hover đảo đen ↔ trắng; khi chạm (active) đảo ngay lập tức, không transition.
 * CTA nổi bật bằng độ tương phản, không dùng màu, không glow/pulse.
 */
const variants: Record<Variant, string> = {
  solid: 'border-ink bg-ink text-white hover:bg-white hover:text-ink active:bg-white active:text-ink',
  outline: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-white active:bg-ink active:text-white',
  'solid-light':
    'border-white bg-white text-ink hover:bg-transparent hover:text-white active:bg-transparent active:text-white',
  'outline-light':
    'border-white bg-transparent text-white hover:bg-white hover:text-ink active:bg-white active:text-ink',
}

const sizes = {
  default: 'px-5 text-xs tracking-[0.16em] md:px-7 md:text-[0.8125rem] lg:px-5 xl:px-7',
  // Mobile: 2 nút vừa 1 hàng ở màn 360px
  compact: 'px-2 text-xs tracking-[0.1em] sm:px-5 sm:tracking-[0.16em] md:px-7 md:text-[0.8125rem]',
}

type Props = {
  href: string
  children: string
  variant?: Variant
  size?: keyof typeof sizes
  icon?: ReactNode
  className?: string
  external?: boolean
  /** Ví dụ: đóng Modal trước khi điều hướng tới anchor */
  onClick?: () => void
}

const buttonClass = (variant: Variant, size: keyof typeof sizes, className: string) =>
  `group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap border font-medium uppercase transition-colors duration-300 active:transition-none ${sizes[size]} ${variants[variant]} ${className}`

/** Cùng kiểu với ButtonLink nhưng là <button> — cho hành động tại chỗ (mở cửa sổ xem ảnh...), không điều hướng. */
export function Button({
  children,
  variant = 'solid',
  size = 'default',
  className = '',
  onClick,
}: Pick<Props, 'children' | 'variant' | 'size' | 'className'> & { onClick: () => void }) {
  return (
    <button type="button" className={buttonClass(variant, size, className)} onClick={onClick}>
      <span>{keepTogether(children)}</span>
    </button>
  )
}

export function ButtonLink({ href, children, variant = 'solid', size = 'default', icon, className = '', external, onClick }: Props) {
  const cls = buttonClass(variant, size, className)
  const content = (
    <>
      <span>{keepTogether(children)}</span>
      {icon && (
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {content}
    </Link>
  )
}
