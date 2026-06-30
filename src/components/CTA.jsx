import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from './ui'
import { Reveal, EASE } from './primitives'
import { IconCheck, IconArrow } from './icons'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | sending | done

  const onSubmit = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!valid) {
      setStatus('error')
      return
    }
    setStatus('sending')
    // Demo stub — wire to a real endpoint (Formspree/API) before launch.
    setTimeout(() => setStatus('done'), 900)
  }

  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-paper sm:px-12 sm:py-20">
            {/* ambient + grid */}
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
              style={{
                background: 'radial-gradient(closest-side, rgba(221,107,63,0.4), transparent)',
              }}
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold leading-[1.1] sm:text-5xl">
                Every dollar saved is a dollar that{' '}
                <span className="italic text-terracotta">funds your mission.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-paper/70">
                Join the early-access list. Be first to put a full finance team’s oversight behind
                every transaction.
              </p>

              <div className="mx-auto mt-9 max-w-md">
                <AnimatePresence mode="wait">
                  {status === 'done' ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex items-center justify-center gap-3 rounded-full bg-sage/20 px-6 py-4 text-paper ring-1 ring-sage/40"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage text-white">
                        <IconCheck className="h-4 w-4" />
                      </span>
                      <span className="font-medium">You’re on the list — we’ll be in touch.</span>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={onSubmit}
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex flex-col gap-3 sm:flex-row"
                      noValidate
                    >
                      <div className="flex-1 text-left">
                        <label htmlFor="cta-email" className="sr-only">
                          Email address
                        </label>
                        <input
                          id="cta-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@organization.org"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (status === 'error') setStatus('idle')
                          }}
                          aria-invalid={status === 'error'}
                          className={`w-full rounded-full bg-paper/10 px-5 py-3.5 text-paper placeholder:text-paper/40 ring-1 transition-colors focus:bg-paper/15 focus:outline-none ${
                            status === 'error' ? 'ring-clay' : 'ring-paper/15'
                          }`}
                        />
                      </div>
                      <motion.button
                        type="submit"
                        disabled={status === 'sending'}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-terracotta-deep disabled:opacity-70"
                      >
                        {status === 'sending' ? 'Sending…' : 'Request early access'}
                        {status !== 'sending' && (
                          <IconArrow className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
                <div className="mt-3 h-4 text-left">
                  {status === 'error' && (
                    <span className="px-2 font-mono text-xs text-clay">
                      Please enter a valid email address.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
