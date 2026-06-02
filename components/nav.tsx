'use client'

import { useState, useEffect } from 'react'
import { PROJECT } from '@/lib/widowmaker-data'

const NAV_LINKS = [
  { label: 'Story', href: '#synopsis' },
  { label: 'World', href: '#world' },
  { label: 'Characters', href: '#characters' },
  { label: 'Production', href: '#production' },
  { label: 'Cast', href: '#cast' },
  { label: 'Credits', href: '#credits' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo / Studio */}
        <a href="#top" className="flex flex-col leading-none group">
          <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">
            {PROJECT.studio}
          </span>
          <span className="text-sm tracking-[0.15em] uppercase font-sans font-bold text-foreground group-hover:text-primary transition-colors">
            The Widowmaker
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors font-sans font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#cast"
          className="hidden md:inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors text-xs tracking-[0.15em] uppercase font-sans font-semibold px-5 py-2"
        >
          Join the Cast
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`block w-6 h-px bg-foreground transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-foreground transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-foreground transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          className="md:hidden bg-background/98 border-b border-border px-6 pb-6 pt-2 flex flex-col gap-4"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors font-sans font-medium py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cast"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center gap-2 border border-primary text-primary text-xs tracking-[0.15em] uppercase font-sans font-semibold px-5 py-2 w-fit"
          >
            Join the Cast
          </a>
        </nav>
      )}
    </header>
  )
}
