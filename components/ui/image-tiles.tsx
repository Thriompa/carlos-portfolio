'use client'

import { motion, Variants } from 'framer-motion'
import React from 'react'

interface ImageRevealProps {
  leftImage: string
  middleImage: string
  rightImage: string
}

/**
 * Three photos fan out from a stacked deck when scrolled into view.
 * Cards are portrait (video-frame shaped); each straightens on hover.
 */
export default function ImageReveal({ leftImage, middleImage, rightImage }: ImageRevealProps) {
  const containerVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { delay: 0.2, staggerChildren: 0.2 },
    },
  }

  const leftImageVariants: Variants = {
    initial: { rotate: 0, x: 0, y: 0 },
    animate: {
      rotate: -8,
      x: -150,
      y: 10,
      transition: { type: 'spring' as const, stiffness: 120, damping: 12 },
    },
    hover: {
      rotate: 1,
      x: -160,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 200, damping: 15 },
    },
  }

  const middleImageVariants: Variants = {
    initial: { rotate: 0, x: 0, y: 0 },
    animate: {
      rotate: 6,
      x: 0,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 120, damping: 12 },
    },
    hover: {
      rotate: 0,
      x: 0,
      y: -10,
      transition: { type: 'spring' as const, stiffness: 200, damping: 15 },
    },
  }

  const rightImageVariants: Variants = {
    initial: { rotate: 0, x: 0, y: 0 },
    animate: {
      rotate: -6,
      x: 150,
      y: 20,
      transition: { type: 'spring' as const, stiffness: 120, damping: 12 },
    },
    hover: {
      rotate: 3,
      x: 150,
      y: 10,
      transition: { type: 'spring' as const, stiffness: 200, damping: 15 },
    },
  }

  const card =
    'absolute w-40 h-56 md:w-52 md:h-72 overflow-hidden rounded-xl shadow-lg bg-white'

  return (
    <motion.div
      className="relative my-12 flex h-72 w-64 scale-[0.62] items-center justify-center sm:scale-75 md:scale-100"
      variants={containerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: '-80px' }}
    >
      {/* Left image */}
      <motion.div
        className={`${card} origin-bottom-right`}
        variants={leftImageVariants}
        whileHover="hover"
        style={{ zIndex: 30 }}
      >
        <img src={leftImage} alt="AI video example" className="h-full w-full rounded-xl object-cover p-2" />
      </motion.div>

      {/* Middle image */}
      <motion.div
        className={`${card} origin-bottom-left`}
        variants={middleImageVariants}
        whileHover="hover"
        style={{ zIndex: 20 }}
      >
        <img src={middleImage} alt="AI video example" className="h-full w-full rounded-2xl object-cover p-2" />
      </motion.div>

      {/* Right image */}
      <motion.div
        className={`${card} origin-bottom-right`}
        variants={rightImageVariants}
        whileHover="hover"
        style={{ zIndex: 10 }}
      >
        <img src={rightImage} alt="AI video example" className="h-full w-full rounded-2xl object-cover p-2" />
      </motion.div>
    </motion.div>
  )
}
