'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const groups: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['React / Next.js', 'TypeScript', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'MongoDB'] },
  { label: 'AI & Automation', items: ['n8n', 'Claude Code / Codex', 'Prompt Engineering'] },
  { label: 'AI Video', items: ['ComfyUI', 'Higgsfield', 'Seedance', 'Grok', 'ElevenLabs'] },
  { label: 'Ship it', items: ['GitHub', 'Vercel'] },
]

export default function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <span className="text-sm text-muted">Toolkit</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              What I <span className="text-accent">build with.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base text-muted">
            A small, sharp stack I know deeply, so I move fast without cutting the corners that show.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-5">
          {groups.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
            >
              <h3 className="text-sm text-accent">{g.label}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="font-display text-fg"
                    style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)', letterSpacing: '-0.01em' }}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
