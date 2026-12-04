const NBSP = ' '
const NB_HYPHEN = '‑'

/**
 * Chống "chữ mồ côi": nối `words` chữ cuối bằng khoảng trắng không ngắt dòng,
 * để dòng cuối của đoạn văn luôn có ít nhất `words` chữ (desktop, tablet, mobile).
 * Đồng thời giữ các từ có gạch nối (pre-wedding) không bị bẻ đôi thành "pre-/wedding".
 * Dùng cho MỌI chuỗi hiển thị (tiêu đề, đoạn văn, nút) — xem AGENTS.md mục 4.
 */
export function keepTogether(text: string, words = 2): string {
  const joined = text.replace(/(\p{L})-(\p{L})/gu, `$1${NB_HYPHEN}$2`)
  const parts = joined.trim().split(/\s+/)
  if (parts.length <= words) return parts.join(NBSP)
  const head = parts.slice(0, parts.length - words)
  const tail = parts.slice(parts.length - words)
  return `${head.join(' ')} ${tail.join(NBSP)}`
}
