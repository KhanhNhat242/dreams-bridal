import { keepTogether } from '@/lib/typography'

type Props = { children: string; className?: string }

/**
 * Nhãn ngữ cảnh nhỏ (tối thiểu 12px). Chỉ dùng khi nhãn mang thông tin KHÔNG có trong tiêu đề
 * (ví dụ: loại hình + địa điểm ở hero) — không dùng để nhắc lại tiêu đề section.
 * Các cụm ngăn bởi " · " không bao giờ bị bẻ đôi khi xuống dòng.
 */
export function Eyebrow({ children, className = '' }: Props) {
  const parts = children.split(' · ')
  return (
    <p className={`text-xs font-medium uppercase tracking-[0.2em] text-gray-700 ${className}`}>
      {/* Dấu · dính vào cuối cụm trước để không bao giờ đứng đầu dòng */}
      {parts.map((part, i) => (
        <span key={part}>
          <span className="inline-block whitespace-nowrap">
            {keepTogether(part)}
            {i < parts.length - 1 && <span className="px-[0.45em]">·</span>}
          </span>
          {i < parts.length - 1 && ' '}
        </span>
      ))}
    </p>
  )
}
