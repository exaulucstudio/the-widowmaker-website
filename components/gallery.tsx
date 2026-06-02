'use client'

import { useState } from 'react'
import { GALLERY_ITEMS } from '@/lib/widowmaker-data'

export function Gallery() {
  const [active, setActive] = useState('All')

  const filtered = GALLERY_ITEMS

  return (
    <section
      id="gallery"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground"
            >
              From the production.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground font-sans max-w-sm">
            A collection of production screenshots from The Widowmaker.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="relative bg-wdm-charcoal border border-border overflow-hidden group hover:border-primary/30 transition-colors duration-300"
              style={{ aspectRatio: item.aspectRatio }}
            >
              {item.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={`${item.label} — ${item.detail}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center scanlines bg-[radial-gradient(circle_at_center,oklch(0.16_0_0)_0%,oklch(0.10_0_0)_65%,oklch(0.07_0_0)_100%)]">
                  <div className="absolute inset-3 border border-border/70 group-hover:border-primary/40 transition-colors duration-300" aria-hidden="true" />
                  <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-primary/25" aria-hidden="true" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-primary/25" aria-hidden="true" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-primary/25" aria-hidden="true" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-primary/25" aria-hidden="true" />

                  <div className="absolute top-3 left-3">
                    <span className="text-[8px] tracking-[0.2em] uppercase font-sans font-semibold border border-primary/30 text-primary px-2 py-0.5 bg-background/50">
                      {item.category}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center gap-2 px-4">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-foreground font-sans font-semibold leading-relaxed">
                      {item.label}
                    </p>
                    <p className="text-[9px] tracking-[0.16em] uppercase text-muted-foreground font-sans leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="absolute bottom-3 right-3">
                    <span className="font-mono text-[9px] text-muted-foreground/70">
                      {item.aspectRatio}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
