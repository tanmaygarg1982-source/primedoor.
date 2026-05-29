'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { waLink } from '@/lib/site-data'

const SLIDES = [
  '/images/hero-door.png',
  '/images/luxury-main-door.png',
  '/images/exterior-doors.png',
]

export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-foreground text-background">
      {/* slideshow */}
      {SLIDES.map((src, i) => (
        <div
          key={src}
          className={cn(
            'absolute inset-0 transition-opacity duration-[2000ms] ease-in-out',
            i === active ? 'opacity-100' : 'opacity-0',
          )}
        >
          <img
            src={src || '/placeholder.svg'}
            alt=""
            className={cn('h-full w-full object-cover', i === active && 'animate-ken-burns')}
          />
        </div>
      ))}

      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-foreground/40" />
      <div className="absolute inset-0 bg-foreground/10" />

      {/* cinematic floating accents */}
      <div className="pointer-events-none absolute right-[8%] top-[18%] h-64 w-64 animate-drift rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[6%] top-[55%] hidden h-40 w-40 animate-float-slow rounded-full bg-background/10 blur-2xl md:block" />
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 md:block">
        <span className="animate-float text-[10px] uppercase tracking-luxury text-background/50">
          Est. 2003 · Chandigarh
        </span>
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-20 md:px-10 md:pb-28">
        <p className="animate-slow-fade text-[11px] uppercase tracking-luxury text-background/70">
          Premium Wooden Doors · Chandigarh
        </p>
        <h1 className="mt-5 max-w-4xl text-balance font-serif text-5xl font-light leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          Crafted for Luxury Living
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-background/80 md:text-lg">
          Premium wooden doors, closets, wall cladding and built-in furniture, designed for modern
          homes and the people who build them with intention.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/products"
            className="bg-background px-7 py-3.5 text-[11px] uppercase tracking-wide-luxury text-foreground transition-transform hover:scale-[1.03]"
          >
            Explore Collection
          </Link>
          <Link
            href="/contact"
            className="border border-background/40 px-7 py-3.5 text-[11px] uppercase tracking-wide-luxury text-background transition-colors hover:border-background"
          >
            Free Consultation
          </Link>
          <a
            href={waLink('Hello Prime Doors, I would like a quote for wooden doors.')}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-accent px-7 py-3.5 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Now
          </a>
        </div>

        {/* slide indicators + scroll cue */}
        <div className="mt-14 flex items-center justify-between">
          <div className="flex gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setActive(i)}
                className={cn(
                  'h-px w-10 transition-colors',
                  i === active ? 'bg-background' : 'bg-background/30',
                )}
              />
            ))}
          </div>
          <div className="hidden items-center gap-2 text-[10px] uppercase tracking-wide-luxury text-background/60 md:flex">
            Scroll <ArrowDown className="h-3 w-3 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
