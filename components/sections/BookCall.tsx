'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Loader2 } from 'lucide-react'

const EASE = [0.19, 1, 0.22, 1] as const

type Status = 'idle' | 'sending' | 'done' | 'error'

const field =
  'w-full rounded-xl border border-border bg-card px-4 py-3 text-fg placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-accent'

export default function BookCall() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const fd = new FormData(e.currentTarget)
    const payload = {
      firstName: fd.get('firstName'),
      lastName: fd.get('lastName'),
      email: fd.get('email'),
      preferredTime: fd.get('preferredTime'),
      reason: fd.get('reason'),
      company: fd.get('company'), // honeypot
    }
    setStatus('sending')
    setError('')
    try {
      const r = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) {
        setError(j.error || 'Something went wrong. Try again.')
        setStatus('error')
        return
      }
      setStatus('done')
    } catch {
      setError('Couldn’t reach the server. Try again.')
      setStatus('error')
    }
  }

  return (
    <section id="book" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-20"
        >
          <div className="md:sticky md:top-28 md:self-start">
            <span className="text-sm text-muted">Book a call</span>
            <h2
              className="mt-6 font-display text-fg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
            >
              Let&apos;s get you <span className="text-accent">on the calendar.</span>
            </h2>
            <p className="mt-6 max-w-sm text-base text-muted">
              Drop your details and what you&apos;re after. I&apos;ll email you back to lock in a time
              that works.
            </p>
          </div>

          {status === 'done' ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-col items-start justify-center rounded-2xl border border-border bg-card p-8"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-[rgb(var(--c-on-accent))]">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl text-fg">You&apos;re in.</h3>
              <p className="mt-2 max-w-sm text-base text-muted">
                Check your inbox for a confirmation. I&apos;ll be with you shortly to propose a few
                times.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
              {/* honeypot, hidden from humans */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
                aria-hidden
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-2 block text-sm text-muted">
                    First name
                  </label>
                  <input id="firstName" name="firstName" required maxLength={60} placeholder="Jane" className={field} />
                </div>
                <div>
                  <label htmlFor="lastName" className="mb-2 block text-sm text-muted">
                    Last name
                  </label>
                  <input id="lastName" name="lastName" required maxLength={60} placeholder="Doe" className={field} />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="email" className="mb-2 block text-sm text-muted">
                  Email
                </label>
                <input id="email" name="email" type="email" required maxLength={120} placeholder="jane@company.com" className={field} />
              </div>

              <div className="mt-4">
                <label htmlFor="preferredTime" className="mb-2 block text-sm text-muted">
                  A time that works for you <span className="text-muted/70">(UAE time, GMT+4)</span>
                </label>
                <input
                  id="preferredTime"
                  name="preferredTime"
                  type="datetime-local"
                  required
                  className={`${field} block w-full min-w-0 max-w-full appearance-none [color-scheme:dark]`}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="reason" className="mb-2 block text-sm text-muted">
                  What&apos;s the call about?
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  required
                  maxLength={1200}
                  rows={4}
                  placeholder="A quick line on what you want to build."
                  className={`${field} resize-none`}
                />
              </div>

              {status === 'error' && <p className="mt-4 text-sm text-accent">{error}</p>}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 ease-editorial hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending
                  </>
                ) : (
                  <>
                    Request a call
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
