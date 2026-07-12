'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const EASE = [0.19, 1, 0.22, 1] as const

// front → back: tilt left, straight, tilt right — each pushed further right so all three stay visible
const frames = [
  { src: '/me/video-yt.png', alt: 'AI YouTube video frame', left: '0%', rotate: -3, z: 30, top: '0px' },
  { src: '/me/video-ugc.png', alt: 'AI UGC ad frame', left: '30%', rotate: 0, z: 20, top: '6px' },
  { src: '/me/video-product.jpg', alt: 'AI product shot frame', left: '60%', rotate: 3, z: 10, top: '12px' },
]

export default function AiVideo() {
  return (
    <section id="video" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl"
        >
          <span className="text-sm text-muted">AI Video</span>
          <h2
            className="mt-6 font-display text-fg"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
          >
            Any video. <span className="text-accent">Any avatar.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Pick an avatar, tell me what the video should say, and I&apos;ll make it — a product
            shot, a UGC-style ad, or a full YouTube video, up to 60 seconds.
          </p>
        </motion.div>

        {/* the frames, stacked like a hand of cards */}
        <div className="relative mx-auto mt-16 h-[300px] w-full max-w-[980px] sm:h-[400px] md:h-[500px]">
          {frames.map((f, i) => (
            <motion.div
              key={f.src}
              initial={{ opacity: 0, y: 36, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: f.rotate }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.14, ease: EASE }}
              className="absolute h-full"
              style={{ left: f.left, top: f.top, zIndex: f.z }}
            >
              <Image
                src={f.src}
                alt={f.alt}
                width={1080}
                height={1440}
                loading="lazy"
                className="h-full w-auto rounded-2xl shadow-2xl"
                sizes="(max-width: 768px) 55vw, 380px"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
