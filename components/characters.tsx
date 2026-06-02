import { CHARACTERS } from '@/lib/widowmaker-data'

const statusStyle = {
  green: 'text-accent border-accent/40 bg-accent/5',
  red: 'text-primary border-primary/40 bg-primary/5',
  amber: 'text-yellow-500 border-yellow-500/40 bg-yellow-500/5',
  muted: 'text-muted-foreground border-border bg-secondary',
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Characters() {
  return (
    <section
      id="characters"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="characters-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
            Characters
          </p>
          <h2
            id="characters-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance"
          >
            The dossier.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHARACTERS.map((char) => (
            <article
              key={char.id}
              className="bg-card border border-border hover:border-primary/30 transition-colors duration-300 overflow-hidden group"
            >
              {/* Portrait placeholder */}
              <div
                className="relative w-full bg-secondary overflow-hidden"
                style={{ aspectRatio: '4/5' }}
                aria-label={char.portraitLabel}
              >
                {char.portraitSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={char.portraitSrc}
                    alt={`${char.name} — character portrait`}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-center bg-[radial-gradient(circle_at_center,oklch(0.16_0_0)_0%,oklch(0.10_0_0)_60%,oklch(0.07_0_0)_100%)] scanlines">
                    <div className="absolute inset-4 border border-border/70 group-hover:border-primary/40 transition-colors duration-300" aria-hidden="true" />
                    <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-primary/30" aria-hidden="true" />
                    <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-primary/30" aria-hidden="true" />
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-primary/30" aria-hidden="true" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-primary/30" aria-hidden="true" />

                    <div className="relative z-10 flex flex-col items-center gap-4 px-8">
                      <div className="w-24 h-24 border border-primary/35 bg-background/40 flex items-center justify-center glow-red">
                        <span className="font-serif text-4xl font-bold text-foreground tracking-normal">
                          {getInitials(char.name)}
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[9px] tracking-[0.24em] uppercase text-primary font-sans font-semibold">
                          Character Portrait
                        </span>
                        <span className="text-[9px] tracking-[0.16em] uppercase text-muted-foreground font-sans leading-relaxed">
                          {char.portraitLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium">
                      {char.role}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-foreground mt-0.5">
                      {char.name}
                    </h3>
                  </div>
                  <span
                    className={`flex-shrink-0 text-[9px] tracking-[0.15em] uppercase font-sans font-semibold border px-2 py-0.5 mt-1 ${
                      statusStyle[char.statusColor]
                    }`}
                  >
                    {char.status}
                  </span>
                </div>

                <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-sans font-medium mb-3">
                  {char.subtitle}
                </p>

                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {char.description}
                </p>

                {char.voiceActor && (
                  <p className="mt-4 text-[10px] tracking-[0.15em] uppercase text-muted-foreground/60 font-sans">
                    Voice: <span className="text-muted-foreground">{char.voiceActor}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
