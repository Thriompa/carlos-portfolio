'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { X, Menu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from '@/components/ui/theme-toggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Web Dev', href: '#fullstack' },
  { label: 'Automation', href: '#automation' },
  { label: 'AI Video', href: '#video' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const WHATSAPP_URL =
  'https://wa.me/971566224478?text=Hi%20Carlos%2C%20I%20have%20a%20project%20in%20mind.'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          scrolled ? 'border-b border-border bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
        )}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 md:px-10">
          <a href="#top" className="font-display text-xl tracking-tightish text-fg">
            Carlos Mansour
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="group relative text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-editorial group-hover:scale-x-100" />
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-fg"
            >
              <Menu className="h-[15px] w-[15px]" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-surface text-[rgb(234_231_224)]"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-xl tracking-tightish">Carlos Mansour</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20"
              >
                <X className="h-[15px] w-[15px]" />
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-1 px-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
                  className="border-b border-white/10 py-4 font-display text-5xl tracking-tightish transition-colors hover:text-accent"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
            <div className="px-6 py-8 text-xs text-white/35">© 2026 Carlos Mansour</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
