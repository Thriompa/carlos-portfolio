'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

const builds: [string, string][] = [
  ['Landing pages', 'Pages that look expensive, load fast, and get people to click.'],
  ['Portfolios', 'Personal sites with actual personality, not a template.'],
  ['SaaS products', 'Marketing site, dashboard, auth, payments. The whole thing, live.'],
]

export default function FullStack() {
  return (
    <section id="fullstack" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-20">
          <motion.div
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="md:sticky md:top-28 md:self-start"
          >
            <motion.span variants={item} className="block text-sm text-muted">
              Full-Stack Web Development
            </motion.span>
            <motion.h2
              variants={item}
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              From idea to <span className="text-accent">live site.</span>
            </motion.h2>
            <motion.p variants={item} className="mt-6 max-w-xs text-base text-muted">
              Tell me what you need and I&apos;ll design it, build it, and put it live. No agency,
              no handoffs. One person doing the whole job.
            </motion.p>
          </motion.div>

          <div className="border-t border-border">
            {builds.map(([title, body], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                className="group flex gap-6 border-b border-border py-8"
              >
                <span className="pt-1 font-display text-lg text-accent">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3
                    className="font-display text-fg transition-transform duration-500 ease-editorial group-hover:translate-x-1"
                    style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', letterSpacing: '-0.01em' }}
                  >
                    {title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-lg leading-relaxed text-muted">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
