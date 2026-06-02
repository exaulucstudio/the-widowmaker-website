export function Synopsis() {
  return (
    <section
      id="synopsis"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="synopsis-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left label */}
          <div className="lg:col-span-3">
            <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
              Synopsis
            </p>
            <div className="w-8 h-px bg-primary" />
          </div>

          {/* Right content */}
          <div className="lg:col-span-9">
            <h2
              id="synopsis-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance mb-8"
            >
              She came to understand how her brother died.
              <br />
              She stayed to destroy what killed him.
            </h2>

            <div className="space-y-5 text-muted-foreground font-sans text-base leading-relaxed max-w-3xl">
              <p>
                Kazuo Hoshino was the most gifted test driver GD808 Motors had ever put in a car.
                On December 17, 2024, he died at Gensei Hills Circuit during a high-speed test of the
                GD808 VX-T prototype. The official verdict: pilot error in difficult weather conditions.
              </p>
              <p>
                His sister <strong className="text-foreground font-semibold">Aiko</strong>, a mechanical
                engineer who practically lived inside that car&apos;s telemetry data, does not believe a
                word of it.
              </p>
              <p>
                Buried in the raw crash logs she extracts from a classified server, Aiko finds a single
                line that changes everything:{' '}
                <span className="font-mono text-sm text-hud border border-hud/30 px-2 py-0.5 bg-hud/5">
                  ⚠ DRIVER OVERRIDE — SHURA PROTOCOL ENGAGED
                </span>
              </p>
              <p>
                SHURA is not a safety system. It is an evaluation system. It maps every driver who sits
                in the VX-T: their reaction time, their micro-corrections, their instincts under
                maximum load. And when a driver reaches 100% compatibility with the AI&apos;s ideal
                profile, something is triggered.
              </p>
              <p>
                Kazuo reached 100%. He was not the first.
              </p>
              <p>
                Aiko goes in. She hacks her way into the GD808 hangar. She learns to drive the car.
                She finds the man who helped build SHURA, and watches him pay for it. She receives
                injunctions, threats, and visits from people who do not negotiate. She records a final
                video addressed to the world, in case she does not come back.
              </p>
              <p>
                Then she drives to Gensei Hills.
              </p>
              <p className="text-foreground font-semibold font-serif text-lg">
                One hundred percent compatibility. One last lap. And a machine that has been waiting for her
                since the beginning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
