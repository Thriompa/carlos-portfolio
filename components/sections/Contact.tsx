'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, Linkedin, Download } from 'lucide-react'
import { WHATSAPP_URL } from './Nav'

const EASE = [0.19, 1, 0.22, 1] as const

const elsewhere = [
  { label: 'WhatsApp', href: WHATSAPP_URL, icon: Phone },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carlos-mansour-263464399', icon: Linkedin },
]

export default function Contact() {
  return (
    <section id="contact" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <span className="text-sm text-muted">Contact</span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-8 max-w-4xl font-display text-fg"
          style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)', lineHeight: 1.02, letterSpacing: '-0.02em' }}
        >
          Have a project in mind?
          <br />
          <span className="text-accent">Let&apos;s talk.</span>
        </motion.h2>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Tell me what you&apos;re building. I reply to everything, and I&apos;ll be straight with
          you about whether I&apos;m the right fit. My CV is below if you want it.
        </p>

        <a
          href="/Carlos-Mansour-CV.png"
          download="Carlos-Mansour-CV.png"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 ease-editorial hover:-translate-y-0.5"
        >
          <Download className="h-4 w-4" />
          Download CV
        </a>

        <div className="mt-12 flex flex-col gap-5">
          <a
            href="mailto:carlos1010.peter@gmail.com"
            className="group inline-flex items-center gap-3 font-display text-fg"
            style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.6rem)', letterSpacing: '-0.02em' }}
          >
            <Mail className="h-6 w-6 shrink-0 text-accent" />
            <span className="relative break-all">
              carlos1010.peter@gmail.com
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
            </span>
          </a>
          <a
            href="tel:+971566224478"
            className="group inline-flex items-center gap-3 font-display text-fg"
            style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.9rem)', letterSpacing: '-0.02em' }}
          >
            <Phone className="h-5 w-5 shrink-0 text-accent" />
            <span className="relative">
              +971 56 622 4478
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
            </span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {elsewhere.map((e) => (
            <a
              key={e.label}
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-base text-muted transition-colors hover:text-fg"
            >
              <e.icon className="h-4 w-4" />
              {e.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-sm text-muted md:flex-row md:items-center">
          <span>© 2026 Carlos Mansour</span>
          <span>Based in the UAE, available worldwide.</span>
        </div>
      </div>
    </section>
  )
}
