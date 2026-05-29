import type { Metadata } from 'next'
import { Building2, Compass, Handshake, Percent } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { InquiryForm } from '@/components/inquiry-form'

export const metadata: Metadata = {
  title: 'Become a Partner — Architects, Designers & Contractors | Prime Doors',
  description:
    'Partner with Prime Doors. Trade pricing, dedicated support and bespoke craftsmanship for architects, interior designers and contractors.',
}

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Become a Partner"
        title="Built for those who build"
        subtitle="A dedicated partnership programme for architects, interior designers and contractors."
        image="/images/gallery-office.png"
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-luxury text-accent">Why partner with us</p>
          <h2 className="mt-5 font-serif text-4xl font-light leading-tight md:text-5xl">
            A craftsmanship partner you can specify with confidence.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Percent, title: 'Trade Pricing', text: 'Preferential pricing structured for project volume.' },
            { icon: Compass, title: 'Design Support', text: 'Collaborate with our design team on bespoke pieces.' },
            { icon: Building2, title: 'Project Delivery', text: 'Reliable lead times and white-glove installation.' },
            { icon: Handshake, title: 'Dedicated Contact', text: 'A single point of contact for every commission.' },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="bg-card p-8 md:p-10">
              <f.icon className="h-7 w-7 text-accent" strokeWidth={1.4} />
              <h3 className="mt-6 font-serif text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-luxury text-accent">Apply</p>
              <h2 className="mt-5 font-serif text-3xl font-light md:text-4xl">
                Join the Prime Doors partner network
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Tell us about your practice and the kind of projects you work on. We&apos;ll be in
                touch to discuss how we can collaborate.
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
              <InquiryForm defaultProduct="Partnership enquiry" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
