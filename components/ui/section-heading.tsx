import { keepTogether } from '@/lib/typography'

type Props = {
  /** id của thẻ h2 – dùng cho aria-labelledby của section */
  id?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

/**
 * Tiêu đề section — serif cỡ lớn, nét 400, letter-spacing = 0.
 * Không eyebrow nhắc lại tiêu đề, không hiệu ứng xuất hiện riêng: chữ đứng yên,
 * chuyển động chỉ dành cho ảnh (một "ngữ pháp" chuyển động cho cả trang).
 * Khoảng cách tới nội dung do section đặt (mb-8 lg:mb-10).
 */
export function SectionHeading({ id, title, description, align = 'left', tone = 'dark', className = '' }: Props) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-[52rem] ${className}`}>
      <h2
        id={id}
        className={`font-serif text-[2.625rem] leading-[1.04] font-normal md:text-[3.75rem] lg:text-[4.5rem] ${
          tone === 'dark' ? 'text-ink' : 'text-white'
        }`}
      >
        {keepTogether(title)}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-[37.5rem] text-base leading-relaxed md:mt-6 md:text-[1.0625rem] ${
            tone === 'dark' ? 'text-gray-700' : 'text-on-ink-muted'
          } ${center ? 'mx-auto' : ''}`}
        >
          {keepTogether(description)}
        </p>
      )}
    </div>
  )
}
