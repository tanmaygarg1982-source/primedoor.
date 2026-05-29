'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, MessageCircle, Menu, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CATEGORIES, SITE, waLink } from '@/lib/site-data'

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', mega: true },
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Owner', href: '/owner' },
  { label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isHome = pathname === '/'
  const transparent = isHome && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [pathname])

  const doors = CATEGORIES.filter((c) => c.group === 'Doors')
  const spaces = CATEGORIES.filter((c) => c.group === 'Spaces')

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        transparent
          ? 'bg-transparent text-background'
          : 'bg-background/85 text-foreground backdrop-blur-md border-b border-border',
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="flex h-9 w-9 items-center justify-center border border-current/40 transition-colors group-hover:border-current">
            <span className="font-serif text-xl leading-none">P</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-wide">PRIME</span>
            <span className="text-[10px] tracking-luxury opacity-70">DOORS</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) =>
            item.mega ? (
              <button
                key={item.href}
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((v) => !v)}
                className="group flex items-center gap-1 text-[12px] tracking-wide-luxury uppercase"
              >
                <span className="relative">
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                </span>
                <ChevronDown className={cn('h-3 w-3 transition-transform', megaOpen && 'rotate-180')} />
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="group text-[12px] tracking-wide-luxury uppercase"
              >
                <span className="relative">
                  {item.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-px bg-current transition-all duration-300 group-hover:w-full',
                      pathname === item.href ? 'w-full' : 'w-0',
                    )}
                  />
                </span>
              </Link>
            ),
          )}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.phoneHref}
            aria-label="Call Prime Doors"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-current"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={waLink('Hello Prime Doors, I would like to enquire about your products.')}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[11px] uppercase tracking-wide-luxury text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mega menu */}
      <div
        className={cn(
          'absolute inset-x-0 top-20 hidden overflow-hidden border-b border-border bg-background text-foreground transition-all duration-500 lg:block',
          megaOpen ? 'max-h-[520px] opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
        onMouseEnter={() => setMegaOpen(true)}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-10 px-10 py-12">
          <div className="col-span-3">
            <p className="text-[11px] uppercase tracking-luxury text-muted-foreground">Collections</p>
            <h3 className="mt-4 font-serif text-3xl leading-tight">
              Crafted to define every threshold of your home.
            </h3>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-wide-luxury text-accent"
            >
              View all products
            </Link>
          </div>
          <div className="col-span-5">
            <p className="mb-4 text-[11px] uppercase tracking-luxury text-muted-foreground">Doors</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
              {doors.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="group block border-b border-transparent py-1 transition-colors hover:border-border"
                  >
                    <span className="text-sm">{c.name}</span>
                    <span className="block text-[11px] text-muted-foreground">{c.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4">
            <p className="mb-4 text-[11px] uppercase tracking-luxury text-muted-foreground">Spaces</p>
            <ul className="grid gap-3">
              {spaces.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="group block border-b border-transparent py-1 transition-colors hover:border-border"
                  >
                    <span className="text-sm">{c.name}</span>
                    <span className="block text-[11px] text-muted-foreground">{c.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-background text-foreground transition-transform duration-500 lg:hidden',
          mobileOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <nav className="flex flex-col px-6 py-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-border py-4 font-serif text-2xl"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/become-a-partner" className="border-b border-border py-4 font-serif text-2xl">
            Become a Partner
          </Link>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={waLink('Hello Prime Doors, I would like to enquire about your products.')}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-[12px] uppercase tracking-wide-luxury text-accent-foreground"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
            <a
              href={SITE.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-foreground px-5 py-3.5 text-[12px] uppercase tracking-wide-luxury"
            >
              <Phone className="h-4 w-4" /> Call Us
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
