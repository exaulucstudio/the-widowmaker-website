import { LORE_ENTRIES } from '@/lib/widowmaker-data'

const colorMap = {
  red: {
    label: 'text-primary',
    border: 'border-l-primary',
    dot: 'bg-primary',
  },
  green: {
    label: 'text-accent',
    border: 'border-l-accent',
    dot: 'bg-accent',
  },
  muted: {
    label: 'text-muted-foreground',
    border: 'border-l-border',
    dot: 'bg-muted-foreground',
  },
}

export function World() {
  return (
    <section
      id="world"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="world-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              The World
            </p>
            <h2
              id="world-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance"
            >
              Everything you need to know. Nothing more.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground font-sans max-w-sm leading-relaxed">
            The Widowmaker is built on a dense internal world. Here are the key elements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {LORE_ENTRIES.map((entry) => {
            const colors = colorMap[entry.color]
            return (
              <article
                key={entry.id}
                className={`bg-background p-8 border-l-2 ${colors.border} hover:bg-secondary transition-colors duration-300`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className={`inline-block w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${colors.dot}`} aria-hidden="true" />
                  <div>
                    <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium mb-0.5">
                      {entry.sublabel}
                    </p>
                    <h3 className={`font-mono text-lg font-semibold ${colors.label}`}>
                      {entry.label}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {entry.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
