'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const EASE = [0.19, 1, 0.22, 1] as const

const featured = {
  name: 'HireCheck',
  desc: 'An AI tool that vets freelancers before you pay them. Paste a profile, message, or contract and get the red flags, the scam risk, and a fair-price read in about a minute. I designed and built all of it, the marketing site, the product, and the AI analysis running behind it.',
  meta: 'AI SaaS · Design, build & AI',
  href: 'https://hirecheck-xi.vercel.app/',
  image: '/showcase/hirecheck.png',
}

export default function Work() {
  return (
    <section id="work" className="relative border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <span className="text-sm text-muted">Full-Stack Development</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', letterSpacing: '-0.02em' }}
            >
              I ship <span className="text-accent">whole products.</span>
            </h2>
          </div>
          <p className="max-w-xs text-base text-muted">
            Designed, built, and launched by one person, front to back.
          </p>
        </div>

        <motion.a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="group block border-t border-border pt-10 md:pt-14"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-16">
            {/* text */}
            <div>
              <div className="flex items-center gap-3">
                <h3
                  className="font-display leading-none text-fg transition-all duration-500 ease-editorial group-hover:translate-x-1.5 group-hover:text-accent"
                  style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)', letterSpacing: '-0.02em' }}
                >
                  {featured.name}
                </h3>
                <ArrowUpRight className="h-7 w-7 shrink-0 text-muted transition-all duration-500 ease-editorial group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{featured.desc}</p>
              <div className="mt-8 flex items-center gap-4">
                <span className="text-sm text-muted">{featured.meta}</span>
                <span className="h-px w-8 bg-border" />
                <span className="relative text-sm font-medium text-fg">
                  Visit the live site
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
                </span>
              </div>
            </div>

            {/* image */}
            <motion.div
              initial={{ opacity: 0, scale: 1.06 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: EASE }}
              className="overflow-hidden rounded-xl border border-border"
            >
              <Image
                src={featured.image}
                alt="HireCheck, the AI freelancer vetting tool"
                width={1709}
                height={936}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 90vw, 700px"
              />
            </motion.div>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
