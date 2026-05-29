import Link from 'next/link'
import { Phone, MessageCircle, Mail, MapPin, Instagram, Facebook, Download } from 'lucide-react'
import { SITE, waLink, CATEGORIES } from '@/lib/site-data'

export function SiteFooter() {
  const doors = CATEGORIES.filter((c) => c.group === 'Doors').slice(0, 6)
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-background/40">
                <span className="font-serif text-xl leading-none">P</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl tracking-wide">PRIME</span>
                <span className="text-[10px] tracking-luxury opacity-70">DOORS</span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-background/70">
              Premium wooden doors, closets, wall cladding and built-in furniture, crafted for modern luxury homes.
            </p>
            <a
              href="/catalogue"
              className="mt-8 inline-flex items-center gap-2 border border-background/30 px-5 py-3 text-[11px] uppercase tracking-wide-luxury transition-colors hover:border-background"
            >
              <Download className="h-4 w-4" /> Download Catalogue
            </a>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-luxury text-background/50">Collections</p>
            <ul className="mt-6 space-y-3 text-sm text-background/80">
              {doors.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="transition-colors hover:text-background">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <p className="text-[11px] uppercase tracking-luxury text-background/50">Explore</p>
            <ul className="mt-6 space-y-3 text-sm text-background/80">
              {[
                ['About', '/about'],
                ['Owner', '/owner'],
                ['Gallery', '/gallery'],
                ['Process', '/about'],
                ['Become a Partner', '/become-a-partner'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={href + label}>
                  <Link href={href} className="transition-colors hover:text-background">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-luxury text-background/50">Contact</p>
            <ul className="mt-6 space-y-4 text-sm text-background/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SITE.address}</span>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-background">
                  <Phone className="h-4 w-4 shrink-0 text-accent" /> {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-background">
                  <Mail className="h-4 w-4 shrink-0 text-accent" /> {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={waLink('Hello Prime Doors!')}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-background"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-accent" /> WhatsApp Chat
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-background/30 transition-colors hover:border-background"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center border border-background/30 transition-colors hover:border-background"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-8 text-[11px] uppercase tracking-wide-luxury text-background/50 md:flex-row">
          <span>© {new Date().getFullYear()} Prime Doors. All rights reserved.</span>
          <span>Chandigarh · India</span>
        </div>
      </div>
    </footer>
  )
}
