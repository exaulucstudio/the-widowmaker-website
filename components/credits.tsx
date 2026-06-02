import { CREDITS } from '@/lib/widowmaker-data'

export function Credits() {
  return (
    <section
      id="credits"
      className="py-24 lg:py-32 section-divider"
      aria-labelledby="credits-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.35em] uppercase text-primary font-sans font-medium mb-3">
            Credits
          </p>
          <h2
            id="credits-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-foreground"
          >
            The team behind it.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CREDITS.map((dept) => (
            <div key={dept.department} className="flex flex-col">
              <h3 className="text-[9px] tracking-[0.3em] uppercase text-primary font-sans font-semibold mb-4 pb-3 border-b border-border">
                {dept.department}
              </h3>
              <ul className="flex flex-col gap-3">
                {dept.roles.map((role, i) => (
                  <li key={i} className="flex flex-col">
                    <span className="text-[9px] tracking-[0.1em] uppercase text-muted-foreground font-sans">
                      {role.title}
                    </span>
                    <span className="text-sm font-sans text-foreground font-medium mt-0.5">
                      {role.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
