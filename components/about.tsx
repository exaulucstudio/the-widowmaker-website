import { PROJECT } from '@/lib/widowmaker-data'

export function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left */}
          <div className="lg:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              About
            </p>

            <h2
              id="about-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance mb-6"
            >
              ExauLuc Studio
            </h2>

            <p className="text-muted-foreground font-sans text-base leading-relaxed mb-4">
              ExauLuc Studio was built on a massive chip on its shoulder: the idea that Roblox is just a
              playground. It&apos;s not. Founded by Exaucé Schatz, the studio treats the platform as what it
              truly can be: a raw, powerful medium for actual cinematic storytelling.
            </p>

            <p className="text-muted-foreground font-sans text-base leading-relaxed">
              Our first feature, The Widowmaker, is where that vision comes alive. It&apos;s the collision of
              game engine technology and relentless filmmaking discipline. We don&apos;t treat this like a game.
              From the writing and set design to the final voice performances, every department operates with
              the rigorous, zero-compromise mindset of a professional film studio.
            </p>
          </div>

          {/* Right — manifesto card */}
          <div className="lg:col-span-7">
            <div className="bg-secondary border border-border p-10 relative">
              {/* Corner marks */}
              <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-primary/20" aria-hidden="true" />
              <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-primary/20" aria-hidden="true" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-primary/20" aria-hidden="true" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-primary/20" aria-hidden="true" />

              <p className="font-mono text-xs text-primary/60 tracking-[0.2em] uppercase mb-6">
                Studio Statement
              </p>
              <blockquote className="font-serif text-xl md:text-2xl font-semibold text-foreground leading-snug text-balance">
                &ldquo;We are making a film. It happens to run in a game engine. The story, the craft, and
                the intention are the same as any other cinema.&rdquo;
              </blockquote>
              <p className="mt-6 text-sm text-muted-foreground font-sans">
                — Exaucé Schatz, Director
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
