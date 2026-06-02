import { VOICE_CAST } from '@/lib/widowmaker-data'

const castStatusStyle = {
  Cast: 'text-accent border-accent/30 bg-accent/5',
  Open: 'text-primary border-primary/30 bg-primary/5',
}

export function Cast() {
  return (
    <section
      id="cast"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="cast-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
          <div className="lg:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              Voice Cast
            </p>
            <h2
              id="cast-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance"
            >
              The voices of The Widowmaker.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-muted-foreground font-sans text-base leading-relaxed">
              All voice performances are recorded to professional audio specs: WAV, 48 kHz, 24-bit.
              Casting is led by Exaucé Schatz and Yigit Polat.
            </p>
            <a
              href="mailto:contact@exauluc.com"
              className="inline-flex items-center gap-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-sans font-semibold text-xs tracking-[0.15em] uppercase px-6 py-3 w-fit"
            >
              Apply / Inquire about Open Roles
            </a>
          </div>
        </div>

        <div className="border border-border overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-secondary border-b border-border">
            <span className="col-span-1 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">#</span>
            <span className="col-span-5 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">Character</span>
            <span className="col-span-4 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">Voice Actor</span>
            <span className="col-span-2 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">Status</span>
          </div>

          {/* Rows */}
          {VOICE_CAST.map((row, i) => (
            <div
              key={row.character}
              className={`grid grid-cols-12 gap-4 px-6 py-4 border-b border-border last:border-b-0 hover:bg-secondary transition-colors ${
                row.status === 'Open' ? 'opacity-70' : ''
              }`}
            >
              <span className="col-span-1 font-mono text-xs text-muted-foreground self-center">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="col-span-5 font-sans text-sm font-semibold text-foreground self-center">
                {row.character}
              </span>
              <span className="col-span-4 font-sans text-sm text-muted-foreground self-center">
                {row.actor === 'Open' ? '— Open role' : row.actor}
              </span>
              <div className="col-span-2 self-center">
                <span
                  className={`text-[8px] tracking-[0.15em] uppercase font-sans font-semibold border px-2 py-0.5 ${
                    castStatusStyle[row.status]
                  }`}
                >
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
