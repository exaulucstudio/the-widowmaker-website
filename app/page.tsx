import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { Overview } from '@/components/overview'
import { Synopsis } from '@/components/synopsis'
import { World } from '@/components/world'
import { Characters } from '@/components/characters'
import { Themes } from '@/components/themes'
import { Teaser } from '@/components/teaser'
import { Gallery } from '@/components/gallery'
import { Production } from '@/components/production'
import { Cast } from '@/components/cast'
import { Credits } from '@/components/credits'
import { About } from '@/components/about'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Overview />
      <Synopsis />
      <World />
      <Characters />
      <Themes />
      <Teaser />
      <Gallery />
      <Production />
      <Cast />
      <Credits />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}
