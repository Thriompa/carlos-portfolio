'use client'

import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

const skills: [string, string, string][] = [
  [
    '01',
    'Frontend Web Development',
    'Fast, accessible, considered interfaces in React and Next.js. The part people actually feel, down to the timing and the empty states.',
  ],
  [
    '02',
    'Backend Web Development',
    'APIs, auth, and data models with the logic behind them. Node, Express, and MongoDB doing the quiet heavy lifting.',
  ],
  [
    '03',
    'Prompt Engineering',
    'Getting real, reliable output from language models. Structured prompts, guardrails, and evaluation, not hopeful guesswork.',
  ],
  [
    '04',
    'AI Automation',
    'Workflows that run themselves. I wire up n8n and AI so the repetitive, boring work happens without anyone touching it.',
  ],
]

export default function Expertise() {
  return (
    <section id="expertise" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <span className="text-sm text-muted">Expertise</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              What I <span className="text-accent">do.</span>
            </h2>
            <p className="mt-6 max-w-xs text-base text-muted">
              I work across the whole stack and the AI layer on top of it. One person, from the first
              pixel to the workflow running behind it.
            </p>
          </div>

          <div className="border-t border-border">
            {skills.map(([n, title, body], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                className="group flex gap-6 border-b border-border py-9"
              >
                <span className="pt-1 font-display text-lg text-accent">{n}</span>
                <div>
                  <h3
                    className="font-display text-fg transition-transform duration-500 ease-editorial group-hover:translate-x-1"
                    style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', letterSpacing: '-0.01em' }}
                  >
                    {title}
                  </h3>
                  <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
