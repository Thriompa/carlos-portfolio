'use client'

import Image from 'next/image'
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

const roles = ['Full-Stack Web Developer', 'AI Automation Specialist', 'AI Video Creator']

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
        className="mx-auto grid w-full max-w-[1320px] items-center gap-12 md:grid-cols-[1.35fr_1fr] md:gap-16"
      >
        {/* left — me */}
        <div>
          <motion.div
            variants={rise}
            className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
          >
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

          <h1
            className="font-display text-fg"
            style={{ fontSize: 'clamp(2.9rem, 7vw, 5.6rem)', lineHeight: 1.02, letterSpacing: '-0.02em' }}
          >
            <motion.span variants={rise} className="block">
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span className="text-accent">Carlos.</span>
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
                    transition={{ duration: 1, delay: 0.9, ease: EASE }}
                  />
                </svg>
              </span>
            </motion.span>
            <motion.span variants={rise} className="block">
              I build things
            </motion.span>
            <motion.span variants={rise} className="block">
              most teams can&apos;t.
            </motion.span>
          </h1>

          {/* the three hats */}
          <motion.div
            variants={rise}
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted md:text-base"
          >
            {roles.map((r, i) => (
              <span key={r} className="flex items-center gap-x-4">
                {i > 0 && <span className="h-3.5 w-px bg-border" aria-hidden />}
                <span className={i === 0 ? 'text-fg' : ''}>{r}</span>
              </span>
            ))}
          </motion.div>

          <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 ease-editorial hover:-translate-y-0.5"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#automation" className="group inline-flex items-center text-sm font-medium text-fg">
              <span className="relative">
                See what I can do
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-accent transition-transform duration-300 ease-editorial group-hover:scale-x-0" />
              </span>
              <ArrowRight className="ml-2 h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        {/* right — the face behind it */}
        <motion.figure variants={rise} className="relative mx-auto w-full max-w-[380px] md:max-w-none">
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src="/me/headshot.png"
              alt="Carlos Mansour"
              width={1080}
              height={1440}
              priority
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 90vw, 440px"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs text-muted">
            <span>Carlos Mansour</span>
            <span>Dubai · 2026</span>
          </figcaption>
        </motion.figure>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute inset-x-0 bottom-7 mx-auto flex max-w-[1320px] items-center gap-2 px-6 text-xs text-muted md:px-10"
      >
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        <span className="tracking-wide">What I can do, below</span>
      </motion.div>
    </section>
  )
}
