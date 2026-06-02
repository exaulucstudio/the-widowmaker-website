import Image from 'next/image'
import { PROJECT, POSTER } from '@/lib/widowmaker-data'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background poster image */}
      <div className="absolute inset-0 z-0">
        {POSTER.isPlaceholder ? (
          <div className="w-full h-full bg-wdm-charcoal flex items-center justify-center">
            <span className="text-muted-foreground text-sm tracking-widest uppercase font-mono">
              Replace with key art / hero image
            </span>
          </div>
        ) : (
          <Image
            src={POSTER.src}
            alt={POSTER.alt}
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
        )}
        {/* Dark overlay — heavy at bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        {/* Vignette edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-32 max-w-4xl mx-auto">
        {/* Studio label */}
        <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans font-medium mb-6">
          {PROJECT.studio} &nbsp;·&nbsp; {PROJECT.format}
        </p>

        {/* Eyebrow */}
        <p className="text-xs tracking-[0.25em] uppercase text-primary font-sans font-semibold mb-4">
          by the creator of <span className="text-primary">Blackhawk</span>
        </p>

        {/* Title */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground leading-none text-balance mb-2">
          <span className="block text-[0.45em] tracking-[0.5em] uppercase font-sans font-light text-foreground/60 mb-3">THE</span>
          WIDOWMAKER
        </h1>

        {/* Tagline */}
        <p className="mt-8 text-base sm:text-lg text-muted-foreground font-sans font-light leading-relaxed max-w-xl text-balance">
          {PROJECT.tagline}
        </p>

        {/* Project fact pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {[
            PROJECT.genre.split(' · ')[0],
            'Animated Film',
            'Made in Roblox',
            PROJECT.status,
          ].map((fact) => (
            <span
              key={fact}
              className="text-[10px] tracking-[0.2em] uppercase font-sans font-medium border border-border text-muted-foreground px-3 py-1"
            >
              {fact}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href="#teaser"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-sans font-semibold text-sm tracking-[0.12em] uppercase px-8 py-3 glow-red"
          >
            <span className="inline-block w-3 h-3 border-l-2 border-t-2 border-b-2 border-primary-foreground rotate-0" style={{ borderRight: 'none', clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} aria-hidden="true" />
            Watch Teaser
          </a>
          <a
            href="#synopsis"
            className="inline-flex items-center gap-2 border border-border text-foreground hover:border-foreground transition-colors font-sans font-medium text-sm tracking-[0.12em] uppercase px-8 py-3"
          >
            Explore the Project
          </a>
          <a
            href="#production"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-sans font-medium text-sm tracking-[0.12em] uppercase px-4 py-3"
          >
            View Production
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" aria-hidden="true">
        <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans">Scroll to reveal</span>
        <span className="block w-px h-8 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
      </div>
    </section>
  )
}
