import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { waLink } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Owner — Founder Message | Prime Doors',
  description:
    'A message from the founder of Prime Doors on craftsmanship, vision and the philosophy behind every piece.',
}

export default function OwnerPage() {
  return (
    <>
      {/* Split hero */}
      <section className="grid min-h-[80svh] grid-cols-1 pt-20 lg:grid-cols-2 lg:pt-0">
        <div className="relative order-2 min-h-[420px] lg:order-1">
          <img src="/images/owner.png" alt="Founder of Prime Doors" className="h-full w-full object-cover" />
        </div>
        <div className="order-1 flex items-center bg-card lg:order-2">
          <Reveal className="px-5 py-16 md:px-14 md:py-24">
            <p className="text-[11px] uppercase tracking-luxury text-accent">Founder &amp; Owner</p>
            <h1 className="mt-6 font-serif text-4xl font-light leading-tight md:text-5xl">
              Arjun Mehta
            </h1>
            <p className="mt-2 text-[12px] uppercase tracking-wide-luxury text-muted-foreground">
              Founder · Master Craftsman
            </p>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              &ldquo;I grew up in a workshop, surrounded by the smell of fresh-cut timber. I learned
              early that wood remembers how it&apos;s treated. Rush it, and it shows. Respect it, and
              it rewards you for a lifetime.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Message */}
      <section className="mx-auto max-w-[900px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-luxury text-accent">Founder&apos;s Message</p>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              When I founded Prime Doors, I did not set out to build the biggest workshop. I set out
              to build the most trusted one. A door is touched every single day, for decades. It
              deserves to be made with care.
            </p>
            <p>
              Every commission we take on is personal. We treat your home as we would our own —
              choosing the finest materials, drawing every detail, and finishing each piece by hand.
              That is the only way we know how to work.
            </p>
            <p>
              My promise to you is simple: honesty in our materials, precision in our craft, and a
              result you will be proud of for years to come.
            </p>
            <p className="font-serif text-2xl text-foreground">— Arjun Mehta</p>
          </div>
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-px border border-border bg-border md:grid-cols-3">
            {[
              ['Honesty', 'Real timber, real craft — no shortcuts, no compromises.'],
              ['Precision', 'Engineered and finished to the millimetre, every time.'],
              ['Legacy', 'We build pieces meant to outlast us.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="bg-card p-8 md:p-10">
                <h3 className="font-serif text-2xl">{t}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 text-center md:px-10 md:py-28">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-balance font-serif text-4xl font-light md:text-5xl">
            Speak with our team directly.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-foreground px-8 py-4 text-[11px] uppercase tracking-wide-luxury text-background transition-transform hover:scale-[1.03]"
            >
              Contact Us
            </Link>
            <a
              href={waLink('Hello Prime Doors, I would like to speak with your team.')}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-foreground px-8 py-4 text-[11px] uppercase tracking-wide-luxury transition-colors hover:bg-foreground hover:text-background"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
