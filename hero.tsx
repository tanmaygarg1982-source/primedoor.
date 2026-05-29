import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { GalleryGrid } from '@/components/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery — Luxury Wooden Door Projects | Prime Doors',
  description:
    'Browse Prime Doors projects across villas, apartments and modern homes — doors, closets, wall cladding and built-in furniture in Chandigarh and beyond.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our work, in place"
        subtitle="A curated selection of installations across villas, apartments and modern homes."
        image="/images/gallery-villa.png"
      />
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <GalleryGrid />
        </Reveal>
      </section>
    </>
  )
}
