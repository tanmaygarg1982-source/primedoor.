import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ProductGallery } from '@/components/product-gallery'
import { InquiryForm } from '@/components/inquiry-form'
import { CATEGORIES, GALLERY, waLink } from '@/lib/site-data'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) return { title: 'Product · Prime Doors' }
  return {
    title: `${category.name} — Premium Wooden ${category.name} | Prime Doors`,
    description: category.description,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) notFound()

  const related = CATEGORIES.filter((c) => c.slug !== category.slug && c.group === category.group).slice(0, 3)
  const galleryImages = [
    category.image,
    ...GALLERY.filter((g) => g.src !== category.image).slice(0, 5).map((g) => g.src),
  ]

  const specs = [
    ['Material', category.material],
    ['Finish', category.finish],
    ['Design Style', category.style],
    ['Customisation', 'Fully bespoke sizing & finishes'],
  ]

  return (
    <>
      <PageHero eyebrow={category.group} title={category.name} subtitle={category.short} image={category.image} />

      {/* Overview */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-luxury text-accent">Overview</p>
            <h2 className="mt-5 text-balance font-serif text-3xl font-light leading-snug md:text-4xl">
              {category.description}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {category.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="border border-border bg-card p-8">
              <p className="text-[11px] uppercase tracking-luxury text-muted-foreground">Specifications</p>
              <dl className="mt-6 divide-y divide-border">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-6 py-4">
                    <dt className="text-[12px] uppercase tracking-wide-luxury text-muted-foreground">{label}</dt>
                    <dd className="max-w-[60%] text-right text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={waLink(`Hello Prime Doors, I am interested in ${category.name}. Please share details.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-accent px-6 py-3.5 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <Reveal className="mb-10">
            <p className="text-[11px] uppercase tracking-luxury text-accent">Gallery</p>
            <h2 className="mt-4 font-serif text-3xl font-light md:text-4xl">Detail & finish</h2>
          </Reveal>
          <Reveal delay={80}>
            <ProductGallery images={galleryImages} name={category.name} />
          </Reveal>
        </div>
      </section>

      {/* Inquiry */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-luxury text-accent">Enquire</p>
            <h2 className="mt-5 font-serif text-3xl font-light md:text-4xl">
              Request a quote for {category.name.toLowerCase()}
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Tell us about your project and our team will get back to you with materials, finishes
              and pricing tailored to your space.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <InquiryForm defaultProduct={category.name} />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
            <Reveal className="mb-10 flex items-end justify-between">
              <h2 className="font-serif text-3xl font-light md:text-4xl">Related collections</h2>
              <Link
                href="/products"
                className="text-[11px] uppercase tracking-luxury text-muted-foreground transition-colors hover:text-foreground"
              >
                All products
              </Link>
            </Reveal>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
              {related.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="group relative block overflow-hidden bg-card"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={c.image || '/placeholder.svg'}
                      alt={c.name}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent opacity-80" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-background">
                    <h3 className="font-serif text-xl">{c.name}</h3>
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
