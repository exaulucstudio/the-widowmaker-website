import { THEMES } from '@/lib/widowmaker-data'

export function Themes() {
  return (
    <section
      id="themes"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="themes-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              Themes
            </p>
            <h2
              id="themes-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance"
            >
              What the film is really about.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-muted-foreground font-sans text-base leading-relaxed">
              The Widowmaker operates on multiple levels simultaneously. The surface is a thriller.
              Underneath, it is a film about what it costs to pursue truth in a world designed to bury it.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {THEMES.map((theme, i) => (
            <article
              key={theme.label}
              className="bg-background px-8 py-7 flex gap-6 items-start hover:bg-secondary transition-colors duration-300 group"
            >
              {/* Index */}
              <span className="flex-shrink-0 font-mono text-xs text-primary/40 pt-1 group-hover:text-primary transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {theme.label}
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {theme.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
