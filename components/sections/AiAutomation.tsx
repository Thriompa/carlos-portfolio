'use client'

import Image from 'next/image'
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

export default function AiAutomation() {
  return (
    <section id="automation" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          {/* text — short, on purpose */}
          <motion.div
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span variants={item} className="block text-sm text-muted">
              AI Automation
            </motion.span>
            <motion.h2
              variants={item}
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Work that does <span className="text-accent">itself.</span>
            </motion.h2>
            <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I build n8n AI automation workflows for just about anything. Name the job you&apos;re
              sick of doing, and I&apos;ll make it run on its own: leads chased, inbox sorted,
              reports pulled, while you do something better.
            </motion.p>
          </motion.div>

          {/* the proof */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-border md:max-w-[420px]"
          >
            <Image
              src="/me/n8n-workflow.png"
              alt="An n8n AI automation workflow built by Carlos"
              width={1080}
              height={1448}
              loading="lazy"
              className="h-auto w-full"
              sizes="(max-width: 768px) 85vw, 420px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
