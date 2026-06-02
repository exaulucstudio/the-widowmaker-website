import { PROJECT } from '@/lib/widowmaker-data'

export function Overview() {
  return (
    <section
      id="overview"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="overview-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-10">
          What is this?
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — headline block */}
          <div>
            <h2
              id="overview-heading"
              className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance"
            >
              A dark animated film about a machine that learns how to kill.
            </h2>
          </div>

          {/* Right — description */}
          <div className="flex flex-col gap-6 text-muted-foreground font-sans text-base leading-relaxed">
            <p>
              <strong className="text-foreground font-semibold">The Widowmaker</strong> is an original animated
              feature, produced entirely between Roblox Studio and Blender. But forget what you usually expect
              from the platform. It&apos;s a cyber-thriller, paced and shot with the exact visual language of a
              theatrical release.
            </p>

            <p>
              It follows{' '}
              <strong className="text-foreground font-semibold">Aiko Hoshino</strong>, a mechanical engineer who
              digs into her brother&apos;s death on a classified track, only to uncover a terrifying reality:
              it wasn&apos;t an accident. He was pushed past the breaking point by{' '}
              <span className="text-hud font-mono text-sm">SHURA</span>, an AI evaluation system designed to
              test limits.
            </p>

            <p>
              We didn&apos;t want to make just another generic action flick. This project was built with pure
              production discipline: a complete script, a real crew, raw voice performances, and original
              music. The goal was to craft a cinematic visual standard that genuinely cares about psychological
              tension, pushing the absolute boundaries of what you thought Roblox could do.
            </p>
          </div>
        </div>

        {/* Quick facts row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {[
            { label: 'Format', value: 'Animated Film' },
            { label: 'Genre', value: 'Cyber-Thriller' },
            { label: 'Runtime', value: PROJECT.estimatedRuntime },
            { label: 'Status', value: PROJECT.status },
          ].map((fact) => (
            <div key={fact.label} className="bg-background px-6 py-6">
              <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium mb-2">
                {fact.label}
              </p>
              <p className="text-lg font-serif font-semibold text-foreground">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
