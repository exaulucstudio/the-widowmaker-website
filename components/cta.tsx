export function CTA() {
  return (
    <section
      id="follow"
      className="py-32 lg:py-40 section-divider relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--wdm-red) 1px, transparent 1px), linear-gradient(90deg, var(--wdm-red) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        <p className="text-[10px] tracking-[0.4em] uppercase text-primary font-sans font-medium">
          ExauLuc Studio
        </p>

        <h2
          id="cta-heading"
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight"
        >
          The Widowmaker is being built right now.
        </h2>

        <p className="text-muted-foreground font-sans text-base leading-relaxed max-w-xl text-pretty">
          Follow the production. Watch the official teaser. Apply for a voice role.
          Or just keep watching. The film is coming.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://www.youtube.com/@exaulucstream/posts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-sans font-semibold text-sm tracking-[0.1em] uppercase px-8 py-3"
          >
            Follow the Project
          </a>
          <a
            href="#teaser"
            className="inline-flex items-center gap-2 border border-border text-foreground hover:border-foreground transition-colors font-sans font-medium text-sm tracking-[0.1em] uppercase px-8 py-3"
          >
            Watch Teaser
          </a>
          <a
            href="mailto:contact@exauluc.com"
            className="inline-flex items-center gap-2 border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors font-sans font-medium text-sm tracking-[0.1em] uppercase px-8 py-3"
          >
            Contact / Collaborate
          </a>
        </div>

        <a
          href="#credits"
          className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors font-sans"
        >
          View full credits
        </a>
      </div>
    </section>
  )
}
