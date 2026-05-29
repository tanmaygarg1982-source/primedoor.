import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Download, FileText } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { InquiryForm } from '@/components/inquiry-form'
import { SITE, waLink } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Catalogue | Prime Doors — Luxury Wooden Doors Chandigarh',
  description:
    'Download the Prime Doors catalogue collections — luxury wooden doors, interior & exterior doors, closets, wall cladding and bespoke joinery. Premium doors crafted in Chandigarh, India.',
  keywords: [
    'wooden doors Chandigarh catalogue',
    'luxury wooden doors',
    'door catalogue India',
    'custom wooden doors',
    'premium doors India',
  ],
}

const CATALOGUES = [
  {
    title: 'The Signature Collection',
    blurb: 'Our complete portfolio — luxury main doors, pivot systems and statement entrances.',
    pages: '64 pages',
    size: '18 MB',
    image: '/images/luxury-main-door.png',
    featured: true,
  },
  {
    title: 'Interior Doors',
    blurb: 'Flush, panelled and concealed interior doors with engineered cores.',
    pages: '32 pages',
    size: '9 MB',
    image: '/images/interior-doors.png',
  },
  {
    title: 'Exterior & Main Doors',
    blurb: 'Weather-sealed solid timber entrances built for the elements.',
    pages: '28 pages',
    size: '8 MB',
    image: '/images/exterior-doors.png',
  },
  {
    title: 'Closets & Wardrobes',
    blurb: 'Walk-in wardrobes and fitted storage, crafted to the millimetre.',
    pages: '24 pages',
    size: '7 MB',
    image: '/images/closets.png',
  },
  {
    title: 'Wall Cladding & Panels',
    blurb: 'Slatted and panelled feature walls with acoustic backing.',
    pages: '20 pages',
    size: '6 MB',
    image: '/images/wall-cladding.png',
  },
  {
    title: 'Built-in Furniture',
    blurb: 'Integrated joinery, media walls and bespoke shelving.',
    pages: '22 pages',
    size: '7 MB',
    image: '/images/built-in-furniture.png',
  },
]

export default function CataloguePage() {
  const featured = CATALOGUES.find((c) => c.featured)!
  const rest = CATALOGUES.filter((c) => !c.featured)

  return (
    <>
      <PageHero
        eyebrow="Collections in print"
        title="The Prime Doors Catalogue"
        subtitle="Browse our complete collections, finishes and bespoke detailing — curated into beautifully presented catalogues you can keep."
        image="/images/craftsmanship.png"
      />

      {/* Featured catalogue */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -inset-6 -z-10 animate-drift rounded-full bg-accent/10 blur-3xl" />
            <div className="animate-float overflow-hidden">
              <img
                src={featured.image || '/placeholder.svg'}
                alt={featured.title}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden animate-float-delayed bg-foreground px-6 py-4 text-background sm:block">
              <p className="font-serif text-3xl font-light leading-none">2026</p>
              <p className="mt-1 text-[10px] uppercase tracking-wide-luxury text-background/70">Edition</p>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-luxury text-accent">Flagship catalogue</p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight md:text-5xl">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">{featured.blurb}</p>
            <div className="mt-6 flex items-center gap-6 text-[11px] uppercase tracking-wide-luxury text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" /> {featured.pages}
              </span>
              <span className="h-3 w-px bg-border" />
              <span>PDF · {featured.size}</span>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={waLink(`Hello Prime Doors, I'd like to receive the ${featured.title} catalogue.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-accent px-8 py-4 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" /> Request Catalogue
              </a>
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-3 border border-border px-8 py-4 text-[11px] uppercase tracking-wide-luxury text-foreground transition-colors hover:border-foreground"
              >
                View Collections
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Collection catalogues grid */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <Reveal className="mb-14 text-center">
            <p className="text-[11px] uppercase tracking-luxury text-accent">By collection</p>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">Download individual catalogues</h2>
            <span className="mx-auto mt-6 block h-px w-24 origin-center animate-shimmer-line bg-accent" />
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 90}>
                <article className="group flex h-full flex-col border border-border bg-background transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={cat.image || '/placeholder.svg'}
                      alt={cat.title}
                      className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 bg-background/90 px-3 py-1.5 text-[10px] uppercase tracking-wide-luxury text-foreground backdrop-blur">
                      <FileText className="h-3 w-3 text-accent" /> {cat.pages}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-serif text-2xl font-light">{cat.title}</h3>
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {cat.blurb}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <span className="text-[11px] uppercase tracking-wide-luxury text-muted-foreground">
                        PDF · {cat.size}
                      </span>
                      <a
                        href={waLink(`Hello Prime Doors, I'd like the ${cat.title} catalogue.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 text-[11px] uppercase tracking-wide-luxury text-foreground transition-colors hover:text-accent"
                      >
                        <Download className="h-4 w-4" /> Download
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Request by enquiry */}
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 animate-drift rounded-full bg-accent/15 blur-3xl" />
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <Reveal>
            <p className="text-[11px] uppercase tracking-luxury text-accent">Prefer a tailored set?</p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-light leading-tight md:text-5xl">
              Request a curated catalogue for your project
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-background/70">
              Tell us about your home or development and our team will send a personalised selection of finishes,
              styles and pricing guidance.
            </p>
            <div className="mt-9 space-y-1 text-sm text-background/70">
              <p className="text-[11px] uppercase tracking-wide-luxury text-background/50">Speak to us directly</p>
              <a href={SITE.phoneHref} className="block font-serif text-2xl font-light text-background">
                {SITE.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm defaultProduct="Catalogue request" variant="dark" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
