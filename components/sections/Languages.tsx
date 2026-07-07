'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const langs: { name: string; level: string; dots: number }[] = [
  { name: 'English', level: 'Native / Bilingual', dots: 4 },
  { name: 'French', level: 'Fluent', dots: 3 },
  { name: 'Arabic', level: 'Intermediate', dots: 2 },
  { name: 'Spanish', level: 'Learning', dots: 1 },
]

export default function Languages() {
  return (
    <section id="languages" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-sm text-muted">Languages</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              I work in <span className="text-accent">four.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base text-muted">
            Useful when a brand, its audience, or its copy does not live in English alone.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {langs.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
            >
              <h3
                className="font-display text-fg"
                style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', letterSpacing: '-0.02em' }}
              >
                {l.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{l.level}</p>
              <div className="mt-4 flex gap-1.5" aria-hidden>
                {[0, 1, 2, 3].map((d) => (
                  <span
                    key={d}
                    className={`h-1.5 w-6 rounded-full ${d < l.dots ? 'bg-accent' : 'bg-border'}`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
