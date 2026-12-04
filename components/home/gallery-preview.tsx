import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { concepts, gallery } from '@/content/home'
import { routes } from '@/content/site'

import { GalleryGrid } from './gallery-grid'

/** Section 4 – Trích gallery theo concept (FR-02). */
export function GalleryPreview() {
  return (
    <section id="bo-suu-tap" aria-labelledby="bo-suu-tap-title" className="border-t border-line bg-paper">
      <Container className="py-19 md:py-24 lg:py-32">
        <SectionHeading
          id="bo-suu-tap-title"
          title={gallery.title}
          description={gallery.description}
          align="center"
          className="mb-8 lg:mb-10"
        />

        <GalleryGrid
          allLabel={gallery.allLabel}
          collageWords={gallery.collageWords}
          concepts={concepts}
          featured={gallery.featured}
          photos={gallery.photos}
        />

        <div className="mt-6 flex justify-center md:mt-8 lg:mt-6">
          <ButtonLink href={routes.gallery} variant="outline">
            {gallery.viewAll}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
