import ScrollProgress from '@/components/ui/scroll-progress'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Expertise from '@/components/sections/Expertise'
import Toolkit from '@/components/sections/Toolkit'
import Languages from '@/components/sections/Languages'
import Work from '@/components/sections/Work'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Expertise />
      <Toolkit />
      <Languages />
      <Work />
      <Contact />
    </main>
  )
}
