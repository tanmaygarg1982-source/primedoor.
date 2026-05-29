import type { Metadata } from 'next'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { InquiryForm } from '@/components/inquiry-form'
import { SITE, waLink } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact — Visit, Call or WhatsApp | Prime Doors',
  description:
    'Get in touch with Prime Doors in Chandigarh. Call, WhatsApp or send an enquiry for premium wooden doors, closets and built-in furniture.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's begin a conversation"
        subtitle="Visit our showroom, call us, or send an enquiry — we respond quickly."
        image="/images/hero-door.png"
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Details */}
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-luxury text-accent">Get in touch</p>
            <h2 className="mt-5 font-serif text-3xl font-light md:text-4xl">Prime Doors, Chandigarh</h2>

            <ul className="mt-10 space-y-7">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-wide-luxury text-muted-foreground">Showroom</p>
                  <p className="mt-1">{SITE.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-wide-luxury text-muted-foreground">Call</p>
                  <a href={SITE.phoneHref} className="mt-1 block hover:text-accent">{SITE.phone}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-wide-luxury text-muted-foreground">Email</p>
                  <a href={`mailto:${SITE.email}`} className="mt-1 block hover:text-accent">{SITE.email}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] uppercase tracking-wide-luxury text-muted-foreground">Hours</p>
                  <p className="mt-1">Mon – Sat · 10:00 — 19:00</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={waLink('Hello Prime Doors, I would like to enquire.')}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-accent px-6 py-3.5 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-2 border border-foreground px-6 py-3.5 text-[11px] uppercase tracking-wide-luxury transition-colors hover:bg-foreground hover:text-background"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-card p-8 md:p-10">
              <h3 className="font-serif text-2xl">Send an enquiry</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in your details and we&apos;ll be in touch shortly.
              </p>
              <div className="mt-8">
                <InquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-border">
        <div className="relative h-[420px] w-full overflow-hidden bg-muted">
          <iframe
            title="Prime Doors location map"
            src={`https://www.google.com/maps?q=${SITE.mapsQuery}&output=embed`}
            className="h-full w-full grayscale-[0.2]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}
