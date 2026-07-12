'use client'

import { motion } from 'framer-motion'
import ImageReveal from '@/components/ui/image-tiles'

const EASE = [0.19, 1, 0.22, 1] as const

export default function AiVideo() {
  return (
    <section id="video" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          {/* text — short, on purpose */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="text-sm text-muted">AI Video</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Any video. <span className="text-accent">Any avatar.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I can build you any AI video with any avatar you wish, up to 60 seconds — a
              professional product shot, an AI UGC ad, or a full YouTube video.
            </p>
          </motion.div>

          {/* the proof — three frames from real generations */}
          <div className="flex justify-center overflow-hidden md:overflow-visible">
            <ImageReveal
              leftImage="/me/video-yt.png"
              middleImage="/me/video-ugc.png"
              rightImage="/me/video-product.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
