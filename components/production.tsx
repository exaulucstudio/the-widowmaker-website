import { PRODUCTION_PROGRESS, TIMELINE, STATS } from '@/lib/widowmaker-data'

const progressStyle = {
  complete: {
    marker: 'text-accent border-accent/40 bg-accent/5',
    label: 'text-foreground',
    status: 'text-accent',
  },
  current: {
    marker: 'text-primary border-primary bg-primary/10 glow-red',
    label: 'text-foreground',
    status: 'text-primary',
  },
  upcoming: {
    marker: 'text-muted-foreground border-border bg-secondary',
    label: 'text-foreground/70',
    status: 'text-muted-foreground',
  },
}

export function Production() {
  return (
    <section
      id="production"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="production-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
            Production
          </p>
          <h2
            id="production-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance"
          >
            Where we are.
          </h2>
        </div>

        <div className="mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium mb-8">
            Production Progress
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-border">
            {PRODUCTION_PROGRESS.map((item) => {
              const style = progressStyle[item.state]

              return (
                <div key={item.label} className="bg-background p-5 min-h-36 flex flex-col justify-between">
                  <div
                    className={`w-9 h-9 border flex items-center justify-center font-mono text-base mb-5 ${style.marker}`}
                    aria-hidden="true"
                  >
                    {item.marker}
                  </div>
                  <div>
                    <h3 className={`font-sans text-sm font-semibold mb-1 ${style.label}`}>
                      {item.label}
                    </h3>
                    <p className={`text-[10px] tracking-[0.18em] uppercase font-sans font-semibold ${style.status}`}>
                      {item.status}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium mb-8">
              Timeline
            </p>
            <ol className="relative">
              {TIMELINE.map((item, i) => (
                <li key={i} className="flex gap-6 pb-10 last:pb-0 relative">
                  {/* Vertical line */}
                  {i < TIMELINE.length - 1 && (
                    <div
                      className={`absolute left-[7px] top-4 bottom-0 w-px ${
                        item.done ? 'bg-primary/30' : 'bg-border'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {/* Dot */}
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                        item.isCurrent
                          ? 'border-primary bg-primary glow-red'
                          : item.done
                          ? 'border-primary/60 bg-primary/20'
                          : 'border-border bg-background'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  {/* Content */}
                  <div className="pb-2">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-mono text-xs text-muted-foreground">{item.date}</span>
                      {item.isCurrent && (
                        <span className="text-[8px] tracking-[0.2em] uppercase font-sans font-semibold border border-primary text-primary px-2 py-0.5">
                          Now
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-sans font-semibold text-sm mb-1 ${
                        item.isCurrent ? 'text-foreground' : item.done ? 'text-foreground/70' : 'text-muted-foreground'
                      }`}
                    >
                      {item.label}
                    </h3>
                    <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Stats grid */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium mb-8">
              By the numbers
            </p>
            <div className="grid grid-cols-2 gap-px bg-border">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-background p-6">
                  <p className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground font-sans font-medium mb-2">
                    {stat.label}
                  </p>
                  <p className="font-mono text-lg font-semibold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
