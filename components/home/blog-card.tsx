'use client'

import { Modal } from 'antd'
import Image from 'next/image'
import { useId, useState } from 'react'

import { ArrowRight } from '@/components/icons'
import { ButtonLink } from '@/components/ui/button-link'
import { blog, type BlogPost } from '@/content/home'
import { keepTogether } from '@/lib/typography'
import { useScrollLock } from '@/lib/use-scroll-lock'

type Props = { post: BlogPost; variant?: 'featured' | 'compact' }

/**
 * Thẻ bài viết kiểu Editorial (FR-04). Chưa có trang /cam-nang/[slug] → đọc bài trong Modal.
 * - featured: ảnh lớn phía trên, chữ bên dưới.
 * - compact: ảnh trái – chữ phải.
 * Cả thẻ bấm được (nút "Đọc bài viết" phủ toàn thẻ bằng ::after), nên hover ảnh là phản hồi đúng.
 */
export function BlogCard({ post, variant = 'compact' }: Props) {
  const [open, setOpen] = useState(false)
  // Đang đọc bài trong Modal → khoá cuộn trang phía sau (cần cho mobile)
  useScrollLock(open)
  const titleId = useId()
  const featured = variant === 'featured'

  return (
    <article
      className={`group relative h-full ${
        featured ? 'flex flex-col' : 'grid grid-cols-[7.5rem_1fr] items-start gap-4 sm:grid-cols-[11rem_1fr] sm:gap-6'
      }`}
    >
      <div
        data-reveal="up"
        className={`relative overflow-hidden rounded-photo bg-paper ${featured ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}
      >
        <Image
          src={post.photo.src}
          alt={post.photo.alt}
          fill
          placeholder="blur"
          sizes={featured ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 640px) 176px, 120px'}
          className={`object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.04] ${
            featured ? 'object-[50%_35%]' : ''
          }`}
        />
      </div>

      <div className={`flex min-w-0 flex-1 flex-col ${featured ? 'pt-6' : ''}`}>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-700">{post.category}</p>
        <h3
          id={titleId}
          className={`mt-3 font-serif font-normal text-ink transition-colors group-hover:text-gray-700 ${
            featured
              ? 'text-[2rem] leading-[1.1] md:text-[2.5rem] lg:text-[2.75rem]'
              : 'text-[1.375rem] leading-[1.2] md:text-[1.625rem]'
          }`}
        >
          {keepTogether(post.title)}
        </h3>
        <p
          className={`mt-3 text-base leading-relaxed text-gray-700 ${
            featured ? 'max-w-[37.5rem] md:text-[1.0625rem]' : 'line-clamp-3 max-sm:hidden'
          }`}
        >
          {keepTogether(post.excerpt)}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-describedby={titleId}
          aria-haspopup="dialog"
          className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.16em] text-ink after:absolute after:inset-0 after:content-['']"
        >
          <span className="border-b border-ink pb-1 whitespace-nowrap">{blog.readMore}</span>
          <ArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      <Modal
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width={760}
        centered
        destroyOnHidden
        // Tiêu đề bài làm tên truy cập của dialog (aria-labelledby); ẩn khỏi giao diện vì đã hiện trong thân bài
        title={post.title}
        closable={{ 'aria-label': blog.closeLabel }}
        styles={{
          container: { padding: 0, overflow: 'hidden', borderRadius: 3 },
          header: { position: 'absolute', width: 1, height: 1, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)' },
          close: {
            top: 12,
            insetInlineEnd: 12,
            width: 44,
            height: 44,
            background: '#ffffff',
            borderRadius: 0,
            color: '#111111',
          },
          body: { padding: 0 },
        }}
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-paper">
          <Image
            src={post.photo.src}
            alt={post.photo.alt}
            fill
            sizes="760px"
            className="object-cover"
            style={{ objectPosition: post.coverPosition ?? '50% 35%' }}
          />
        </div>

        <div className="px-6 pt-7 pb-8 md:px-10 md:pt-9 md:pb-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-700">{post.category}</p>
          <h2 className="mt-3 font-serif text-[2rem] leading-[1.1] font-normal text-ink md:text-[2.5rem]">
            {keepTogether(post.title)}
          </h2>

          <div className="mt-6 space-y-7 text-base leading-relaxed text-ink">
            {post.body.map((block, index) => (
              <section key={block.heading ?? index}>
                {block.heading && (
                  <h3 className="mb-2 font-serif text-[1.5rem] leading-tight font-normal text-ink">
                    {keepTogether(block.heading)}
                  </h3>
                )}
                {block.paragraphs.map((p) => (
                  <p key={p} className="mt-3 first:mt-0">
                    {keepTogether(p)}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-ink bg-paper p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
            <p className="font-serif text-[1.375rem] leading-snug text-ink">{keepTogether(blog.articleCta.text)}</p>
            <ButtonLink href={blog.articleCta.href} onClick={() => setOpen(false)} className="shrink-0">
              {blog.articleCta.label}
            </ButtonLink>
          </div>
        </div>
      </Modal>
    </article>
  )
}
