import { PROJECT, SOCIAL_LINKS } from '@/lib/widowmaker-data'

export function Footer() {
  return (
    <footer className="border-t border-border bg-wdm-charcoal">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-medium">
              {PROJECT.studio}
            </p>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              The Widowmaker
            </h2>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed">
              An original animated film. In production.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-medium mb-4">
              Navigate
            </p>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'Overview', href: '#overview' },
                { label: 'Synopsis', href: '#synopsis' },
                { label: 'Characters', href: '#characters' },
                { label: 'Production', href: '#production' },
                { label: 'Credits', href: '#credits' },
                { label: 'Voice Cast', href: '#cast' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Contact */}
          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-medium mb-4">
              Follow
            </p>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans flex items-center gap-2"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="text-sm text-muted-foreground/60 font-sans flex items-center gap-2 cursor-not-allowed"
                    >
                      {link.label}
                      <span className="text-[8px] tracking-[0.1em] uppercase border border-border text-muted-foreground/40 px-1 py-0.5">
                        Coming Soon
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href="mailto:contact@exauluc.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans"
              >
                contact@exauluc.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans">
            {PROJECT.copyright}
          </p>
          <p className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans">
            Made with Roblox Studio & Blender
          </p>
        </div>
      </div>
    </footer>
  )
}
