import Link from 'next/link'
import { ArrowUpRight, Hammer, Ruler, ShieldCheck, Sparkles } from 'lucide-react'
import { Hero } from '@/components/home/hero'
import { Reveal } from '@/components/reveal'
import { CATEGORIES, GALLERY, waLink } from '@/lib/site-data'

export default function HomePage() {
  const featured = CATEGORIES.slice(0, 6)
  const galleryPreview = GALLERY.slice(0, 6)

  return (
    <>
      <Hero />

      {/* Intro statement */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-luxury text-accent">The Prime Standard</p>
            <h2 className="mt-6 text-balance font-serif text-4xl font-light leading-tight md:text-5xl">
              A door is the first impression of a home worth remembering.
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-muted-foreground">
              For over two decades, Prime Doors has crafted wooden doors and bespoke interiors for
              villas, luxury apartments and the architects who design them. Every piece is built in
              our Chandigarh workshop, by hand, from carefully selected timber.
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              We believe true luxury is felt in the details — the weight of a pivot, the grain of a
              veneer, the silence of a soft close. This is craftsmanship designed to last
              generations.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-[12px] uppercase tracking-wide-luxury text-foreground"
            >
              Our story
              <ArrowUpRight className="h-4 w-4 text-accent" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Products showcase */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-luxury text-accent">Collections</p>
              <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">Explore our craft</h2>
            </div>
            <Link
              href="/products"
              className="text-[12px] uppercase tracking-wide-luxury text-muted-foreground transition-colors hover:text-foreground"
            >
              View all products
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 100}>
                <Link
                  href={`/products/${c.slug}`}
                  className="group relative block h-full overflow-hidden bg-card"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={c.image || '/placeholder.svg'}
                      alt={c.name}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-80" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-background">
                    <div>
                      <h3 className="font-serif text-2xl">{c.name}</h3>
                      <p className="mt-1 text-[12px] text-background/75">{c.short}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-background/40 transition-colors group-hover:bg-background group-hover:text-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="text-[11px] uppercase tracking-luxury text-accent">Why Prime Doors</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight md:text-5xl">
            Built on craftsmanship, trust and an obsession with detail.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Hammer, title: 'Master Craftsmanship', text: 'Hand-built by artisans with decades of experience in fine joinery.' },
            { icon: Ruler, title: 'Made to Measure', text: 'Every door and unit is engineered precisely for your space.' },
            { icon: ShieldCheck, title: 'Premium Materials', text: 'Only carefully selected timber, veneers and hardware.' },
            { icon: Sparkles, title: 'Luxury Finishes', text: 'Hand-applied oils and lacquers for a flawless, lasting surface.' },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="bg-card p-8 md:p-10">
              <f.icon className="h-7 w-7 text-accent" strokeWidth={1.4} />
              <h3 className="mt-6 font-serif text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process band */}
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0">
          <img src="/images/craftsmanship.png" alt="" className="h-full w-full object-cover opacity-25" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
          <Reveal>
            <p className="text-[11px] uppercase tracking-luxury text-background/60">Our Process</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light md:text-5xl">
              From sketch to threshold
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-12 md:grid-cols-4">
            {[
              ['01', 'Consult', 'We understand your space, style and vision.'],
              ['02', 'Design', 'Bespoke drawings, materials and finishes are proposed.'],
              ['03', 'Craft', 'Each piece is built and finished by hand in our workshop.'],
              ['04', 'Install', 'Precise, white-glove installation at your home.'],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 100}>
                <p className="font-serif text-3xl text-accent">{n}</p>
                <h3 className="mt-4 text-lg uppercase tracking-wide-luxury">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-background/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-luxury text-accent">Selected Work</p>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">From recent projects</h2>
          </div>
          <Link
            href="/gallery"
            className="text-[12px] uppercase tracking-wide-luxury text-muted-foreground transition-colors hover:text-foreground"
          >
            Full gallery
          </Link>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {galleryPreview.map((g, i) => (
            <Reveal
              key={g.src}
              delay={(i % 3) * 80}
              className={i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  src={g.src || '/placeholder.svg'}
                  alt={g.alt}
                  className="aspect-square h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-wide-luxury text-background opacity-0 transition-opacity group-hover:opacity-100">
                  {g.category}
                </span>
                <div className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/15" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10 md:py-32">
          <Reveal>
            <p className="text-[11px] uppercase tracking-luxury text-accent">Begin Your Project</p>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance font-serif text-4xl font-light leading-tight md:text-6xl">
              Let&apos;s craft something worthy of your home.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-foreground px-8 py-4 text-[11px] uppercase tracking-wide-luxury text-background transition-transform hover:scale-[1.03]"
              >
                Get Free Consultation
              </Link>
              <a
                href={waLink('Hello Prime Doors, I would like to start a project.')}
                target="_blank"
                rel="noreferrer"
                className="border border-foreground px-8 py-4 text-[11px] uppercase tracking-wide-luxury transition-colors hover:bg-foreground hover:text-background"
              >
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
