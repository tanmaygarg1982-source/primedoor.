import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { CATEGORIES } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Products — Wooden Doors, Closets & Built-in Furniture | Prime Doors',
  description:
    'Explore Prime Doors collections: interior, exterior, luxury main, sliding, pivot and designer doors, plus closets, wall cladding and built-in furniture.',
}

export default function ProductsPage() {
  const groups: ('Doors' | 'Spaces')[] = ['Doors', 'Spaces']

  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Crafted for every threshold"
        subtitle="A complete range of premium wooden doors and bespoke interiors, engineered and finished by hand."
        image="/images/luxury-main-door.png"
      />

      {groups.map((group) => {
        const items = CATEGORIES.filter((c) => c.group === group)
        return (
          <section key={group} className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
            <Reveal className="mb-12 flex items-end justify-between">
              <h2 className="font-serif text-3xl font-light md:text-4xl">{group}</h2>
              <span className="text-[11px] uppercase tracking-luxury text-muted-foreground">
                {items.length} collections
              </span>
            </Reveal>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c, i) => (
                <Reveal key={c.slug} delay={(i % 3) * 90}>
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
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent opacity-80" />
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
          </section>
        )
      })}
    </>
  )
}
