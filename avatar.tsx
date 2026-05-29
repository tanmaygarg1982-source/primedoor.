'use client'

import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GALLERY, GALLERY_FILTERS } from '@/lib/site-data'

export function GalleryGrid() {
  const [filter, setFilter] = useState<string>('All')
  const [open, setOpen] = useState<number | null>(null)

  const items = useMemo(
    () => (filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  )

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {GALLERY_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'border px-4 py-2 text-[11px] uppercase tracking-wide-luxury transition-colors',
              filter === f
                ? 'border-foreground bg-foreground text-background'
                : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((g, i) => (
          <button
            key={g.src + i}
            onClick={() => setOpen(i)}
            className="group relative block w-full overflow-hidden break-inside-avoid"
          >
            <img
              src={g.src || '/placeholder.svg'}
              alt={g.alt}
              loading="lazy"
              className="w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/60 to-transparent p-5 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="text-[10px] uppercase tracking-wide-luxury text-background">
                {g.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {open !== null && items[open] ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/90 p-4 backdrop-blur-sm animate-slow-fade"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-background/40 text-background"
            aria-label="Close"
            onClick={() => setOpen(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-[92vw]">
            <img
              src={items[open].src || '/placeholder.svg'}
              alt={items[open].alt}
              className="max-h-[82svh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center text-[11px] uppercase tracking-wide-luxury text-background/70">
              {items[open].category}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  )
}
