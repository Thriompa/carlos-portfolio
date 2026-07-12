'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const facts: [string, string][] = [
  ['Role', 'Developer · Automation · AI Video'],
  ['Based', 'Dubai, UAE'],
  ['Experience', '2+ years, self-taught'],
  ['Available', 'Select projects, 2026'],
]

export default function About() {
  return (
    <section id="about" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <span className="text-sm text-muted">About</span>

        <motion.blockquote
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-8 max-w-4xl font-display text-fg"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)', lineHeight: 1.12, letterSpacing: '-0.02em' }}
        >
          I build the whole thing myself — design, code, AI, launch.
          Nothing gets lost <span className="text-accent">in a handoff.</span>
        </motion.blockquote>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-20">
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            I taught myself to build, and I haven&apos;t stopped since — SaaS products, automation
            systems, and AI video pipelines, shipped from Dubai for clients anywhere.
          </p>

          <dl className="space-y-0 self-start border-t border-border">
            {facts.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                className="flex items-baseline justify-between gap-4 border-b border-border py-4"
              >
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="text-right text-base text-fg">{v}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
