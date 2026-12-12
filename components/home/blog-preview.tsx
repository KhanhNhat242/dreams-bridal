import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { blog } from '@/content/home'

import { BlogCard } from './blog-card'

/**
 * Section 5 – Cẩm nang cưới (FR-04) · Editorial Grid:
 * 1 bài nổi bật (7 cột) + 2 bài nhỏ xếp dọc (5 cột), ngăn bằng đường kẻ mảnh.
 * Bài được đọc trong cửa sổ (Modal) vì chưa có trang /cam-nang/[slug].
 */
export function BlogPreview() {
  const [lead, ...rest] = blog.posts
  if (!lead) return null

  return (
    <section id="cam-nang" aria-labelledby="cam-nang-title" className="border-t border-line bg-white">
      <Container className="py-12 md:py-14 lg:py-16">
        <SectionHeading id="cam-nang-title" title={blog.title} align="center" className="mb-8 lg:mb-10" />

        <div className="grid gap-10 border-t border-ink pt-8 md:pt-10 lg:grid-cols-12 lg:gap-9 lg:pt-12">
          <div className="lg:col-span-7">
            <BlogCard post={lead} variant="featured" />
          </div>

          <ul className="grid content-start gap-8 lg:col-span-5 lg:border-l lg:border-line lg:pl-9">
            {rest.map((post, index) => (
              <li key={post.slug} className={index > 0 ? 'border-t border-line pt-8' : ''}>
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
