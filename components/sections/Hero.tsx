'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'

const EASE = [0.19, 1, 0.22, 1] as const

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
}
const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-16 pt-28 md:px-10"
    >
      <motion.div
        variants={group}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-[1320px]"
      >
        {/* eyebrow / status */}
        <motion.div
          variants={rise}
          className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
        >
          <span className="tracking-tight">Full-Stack Web Developer &amp; AI Expert</span>
          <span className="h-3 w-px bg-border" />
          <span>Dubai, UAE</span>
          <span className="h-3 w-px bg-border" />
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
            </span>
            Available for select projects
          </span>
        </motion.div>

        {/* headline */}
        <h1
          className="font-display text-fg"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.1rem)', lineHeight: 1.02, letterSpacing: '-0.02em' }}
        >
          <motion.span variants={rise} className="block">
            I build modern websites,
          </motion.span>
          <motion.span variants={rise} className="block">
            <span className="relative inline-block">
              <span className="text-accent">AI products</span>
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <motion.path
                  d="M2 6 C 50 2, 150 2, 198 6"
                  stroke="rgb(var(--c-accent))"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1, ease: EASE }}
                />
              </svg>
            </span>{' '}
            and the
          </motion.span>
          <motion.span variants={rise} className="block">
            automations that run them.
          </motion.span>
        </h1>

        {/* subhead */}
        <motion.p
          variants={rise}
          className="mt-9 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
        >
          I am Carlos, a full-stack web developer and AI expert based in Dubai. Two years turning
          ideas into fast, considered products, from the first pixel to the workflow running quietly
          behind it.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={rise} className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 ease-editorial hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#work"
            className="group inline-flex items-center text-sm font-medium text-fg"
          >
            <span className="relative">
              See my work
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-accent transition-transform duration-300 ease-editorial group-hover:scale-x-0" />
            </span>
            <ArrowRight className="ml-2 h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute inset-x-0 bottom-7 mx-auto flex max-w-[1320px] items-center gap-2 px-6 text-xs text-muted md:px-10"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        <span className="tracking-wide">A bit about me below</span>
      </motion.div>
    </section>
  )
}
