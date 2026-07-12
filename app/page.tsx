import ScrollProgress from '@/components/ui/scroll-progress'
import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import FullStack from '@/components/sections/FullStack'
import AiAutomation from '@/components/sections/AiAutomation'
import AiVideo from '@/components/sections/AiVideo'
import Work from '@/components/sections/Work'
import Toolkit from '@/components/sections/Toolkit'
import Languages from '@/components/sections/Languages'
import BookCall from '@/components/sections/BookCall'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <FullStack />
      <AiAutomation />
      <AiVideo />
      <Work />
      <Toolkit />
      <Languages />
      <BookCall />
      <Contact />
    </main>
  )
}
