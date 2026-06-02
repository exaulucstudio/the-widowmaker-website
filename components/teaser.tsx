import { TEASER } from '@/lib/widowmaker-data'

export function Teaser() {
  return (
    <section
      id="teaser"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="teaser-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              Teaser
            </p>
            <h2
              id="teaser-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground"
            >
              The film is coming.
            </h2>
          </div>
        </div>

        {/* Video container */}
        <div
          className="relative w-full bg-wdm-charcoal border border-border overflow-hidden group"
          style={{ aspectRatio: '16/9' }}
        >
          {TEASER.src ? (
            <iframe
              src={TEASER.src}
              title="The Widowmaker — Official Teaser"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            /* Placeholder state */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-wdm-charcoal scanlines">
              {/* Play icon */}
              <div className="w-20 h-20 border border-primary/30 rounded-full flex items-center justify-center group-hover:border-primary transition-colors duration-500">
                <div
                  className="w-0 h-0 ml-1.5"
                  style={{
                    borderTop: '12px solid transparent',
                    borderBottom: '12px solid transparent',
                    borderLeft: '20px solid var(--wdm-red)',
                  }}
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col items-center gap-2">
                <p className="text-base font-serif font-semibold text-foreground tracking-wide">
                  Teaser Coming Soon
                </p>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium">
                  Replace with teaser embed when available
                </p>
              </div>

              {/* HUD corner marks */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-primary/20" aria-hidden="true" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-primary/20" aria-hidden="true" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-primary/20" aria-hidden="true" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-primary/20" aria-hidden="true" />

              {/* Progress bar placeholder */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-border" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <p className="text-sm text-muted-foreground font-sans">
            The Widowmaker &mdash; ExauLuc Studio &mdash; In Production
          </p>
          <div className="flex-1 h-px bg-border" />
          <a
            href="#overview"
            className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors font-sans font-medium"
          >
            Learn more
          </a>
        </div>
      </div>
    </section>
  )
}
