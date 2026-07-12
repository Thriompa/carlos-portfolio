import ScrollProgress from '@/components/ui/scroll-progress'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import AiAutomation from '@/components/sections/AiAutomation'
import AiVideo from '@/components/sections/AiVideo'
import Work from '@/components/sections/Work'
import About from '@/components/sections/About'
import Toolkit from '@/components/sections/Toolkit'
import Languages from '@/components/sections/Languages'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <AiAutomation />
      <AiVideo />
      <Work />
      <About />
      <Toolkit />
      <Languages />
      <Contact />
    </main>
  )
}
