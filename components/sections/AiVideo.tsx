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

        {/* three frames in a loose row: middle sits highest and on top, the others dip a little.
            1 and 2 barely overlap; 3 sits a touch apart. Widths are % so it scales on mobile. */}
        <div className="relative mx-auto mt-16 w-full max-w-[1100px]">
          {/* left frame */}
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute left-0 top-[6%] z-20 w-[44%] sm:w-[33%]"
          >
            <Image
              src="/me/video-yt.png"
              alt="AI YouTube video frame"
              width={1080}
              height={1440}
              loading="lazy"
              className="h-auto w-full rounded-2xl shadow-2xl"
              sizes="(max-width: 768px) 33vw, 360px"
            />
          </motion.div>

          {/* middle frame — in flow (sets the height), highest and on top of everything */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
            className="relative z-30 ml-[28%] w-[44%] sm:ml-[32%] sm:w-[33%]"
          >
            <Image
              src="/me/video-ugc.png"
              alt="AI UGC ad frame"
              width={1080}
              height={1440}
              loading="lazy"
              className="h-auto w-full rounded-2xl shadow-2xl"
              sizes="(max-width: 768px) 33vw, 360px"
            />
          </motion.div>

          {/* right frame */}
          <motion.div
            initial={{ opacity: 0, y: 36, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: 3 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
            className="absolute left-[56%] top-[12%] z-10 w-[44%] sm:left-[66%] sm:w-[33%]"
          >
            <Image
              src="/me/video-product.jpg"
              alt="AI product shot frame"
              width={1080}
              height={1440}
              loading="lazy"
              className="h-auto w-full rounded-2xl shadow-2xl"
              sizes="(max-width: 768px) 33vw, 360px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
