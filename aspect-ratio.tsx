'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { SITE, waLink } from '@/lib/site-data'

export function FloatingActions() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
      setProgress(Math.min(1, Math.max(0, scrolled)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* scroll progress */}
      <div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />

      {/* floating buttons */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={SITE.phoneHref}
          aria-label="Call Prime Doors"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/15 bg-card text-foreground shadow-lg transition-transform hover:scale-110"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={waLink('Hello Prime Doors, I am interested in your wooden doors. Please share details.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl transition-transform hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" aria-hidden />
          <MessageCircle className="relative h-6 w-6" />
        </a>
      </div>
    </>
  )
}
