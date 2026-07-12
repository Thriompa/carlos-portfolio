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

// left → right. Every card is the SAME size (height = container, width from aspect),
// object-cover so no frame ends up longer than the others. Middle sits highest.
const frames = [
  { src: '/me/video-yt.png', alt: 'AI YouTube video frame', left: '0%', top: '6%', h: '82%', rotate: -5, z: 10, delay: 0 },
  { src: '/me/video-4.jpeg', alt: 'AI video frame', left: '18%', top: '2%', h: '82%', rotate: -2, z: 20, delay: 0.12 },
  { src: '/me/video-ugc.png', alt: 'AI UGC ad frame', left: '38%', top: '-2%', h: '90%', rotate: 2, z: 30, delay: 0.24 },
  { src: '/me/video-product.jpg', alt: 'AI product shot frame', left: '55%', top: '4%', h: '82%', rotate: 5, z: 15, delay: 0.36 },
]

export default function AiVideo() {
  return (
    <section id="video" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <motion.div
          variants={group}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-2xl"
        >
          <motion.span variants={item} className="block text-sm text-muted">
            AI Video
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-6 font-display text-fg"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
          >
            Any video. <span className="text-accent">Any avatar.</span>
          </motion.h2>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Pick an avatar, tell me what it should say, and I&apos;ll deliver the video: a product
            shot, a UGC style ad, or a full YouTube video, up to 60 seconds.
          </motion.p>
        </motion.div>

        {/* uniform card fan */}
        <div className="relative mx-auto mt-16 h-[clamp(200px,40vw,440px)] w-full max-w-[1080px]">
          {frames.map((f) => (
            <motion.div
              key={f.src}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: f.rotate }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: f.delay, ease: EASE }}
              className="absolute aspect-[4/5] overflow-hidden rounded-2xl border border-border shadow-2xl"
              style={{ left: f.left, top: f.top, height: f.h, zIndex: f.z }}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 768px) 34vw, 300px"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
