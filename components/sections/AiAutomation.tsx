'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

export default function AiAutomation() {
  return (
    <section id="automation" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.3fr] md:gap-16">
          {/* text — short, on purpose */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="text-sm text-muted">AI Automation</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Workflows that <span className="text-accent">run themselves.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I build n8n AI automation workflows for just about anything — leads, inboxes,
              reports, entire processes running quietly on autopilot.
            </p>
          </motion.div>

          {/* the proof */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="overflow-hidden rounded-2xl border border-border"
          >
            <Image
              src="/me/n8n-workflow.png"
              alt="An n8n AI automation workflow built by Carlos"
              width={1080}
              height={1448}
              loading="lazy"
              className="h-auto w-full"
              sizes="(max-width: 768px) 90vw, 640px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
