'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const facts: [string, string][] = [
  ['Role', 'Full-Stack Developer & AI Expert'],
  ['Based', 'Dubai, UAE'],
  ['Experience', '2+ years, self-taught'],
  ['Focus', 'Websites, AI SaaS, Automation'],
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
          The details are not an afterthought you get to if there is time.
          To me, they are <span className="text-accent">the work.</span>
        </motion.blockquote>

        <div className="mt-16 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              I am Carlos, a full-stack web developer and AI expert based in Dubai. I taught myself
              to build, and over the last two years I have shipped modern websites, AI-powered SaaS
              products, landing pages, and automation workflows that quietly do the boring work.
            </p>
            <p>
              I work end to end, on my own. Design, frontend, backend, the AI layer, and the launch
              all come from the same hands, so nothing gets lost in a handoff. I care most about the
              parts people rush: the timing, the empty states, the last five percent that separates a
              site you forget from one you remember.
            </p>
          </div>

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
