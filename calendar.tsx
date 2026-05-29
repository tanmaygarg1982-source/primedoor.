'use client'

import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setOpen(src)}
            className="group relative aspect-[4/3] overflow-hidden bg-muted"
          >
            <img
              src={src || '/placeholder.svg'}
              alt={`${name} detail ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover:bg-foreground/25">
              <ZoomIn className="h-6 w-6 text-background opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
          </button>
        ))}
      </div>

      {open ? (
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
          <img
            src={open || '/placeholder.svg'}
            alt={name}
            className="max-h-[88svh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  )
}
