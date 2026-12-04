import { BlogPreview } from '@/components/home/blog-preview'
import { ContactCta } from '@/components/home/contact-cta'
import { GalleryPreview } from '@/components/home/gallery-preview'
import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { Services } from '@/components/home/services'

/** FR-01 – Trang chủ (landing page): 6 section + footer trong layout. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <GalleryPreview />
      <BlogPreview />
      <ContactCta />
    </>
  )
}
