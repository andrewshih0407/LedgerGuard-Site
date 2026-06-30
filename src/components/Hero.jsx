import { motion, useReducedMotion } from 'framer-motion'
import { Container, Button } from './ui'
import { EASE } from './primitives'
import { IconShield, IconCheck } from './icons'

const headline = ['Catch the waste', 'before it costs you.']

const rows = [
  { vendor: 'Office Depot', cat: 'Supplies', amt: '$412.00', tier: 'ok' },
  { vendor: 'City Water Authority', cat: 'Utilities', amt: '$4,870.08', tier: 'ok' },
  { vendor: 'Delta Insurance', cat: 'Consulting', amt: '$100,000.00', tier: 'high' },
  { vendor: 'Acme Printing', cat: 'Marketing', amt: '$1,250.00', tier: 'ok' },
  { vendor: 'Greenfield Landscaping', cat: 'Grounds', amt: '$880.00', tier: 'ok' },
]

function FloatingShape({ className, color, delay = 0, shape = 'circle' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ background: color, borderRadius: shape === 'circle' ? '999px' : '30%' }}
      animate={reduce ? {} : { y: [0, -18, 0], rotate: shape === 'circle' ? 0 : [0, 8, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

function LiveLedger() {
  const reduce = useReducedMotion()
  return (
    <div className="relative">
      {/* decorative shapes */}
      <FloatingShape className="-left-6 -top-6 h-16 w-16 opacity-80" color="var(--color-gold)" />
      <FloatingShape
        className="-bottom-8 -right-4 h-20 w-20 opacity-80"
        color="var(--color-sage)"
        shape="rounded"
        delay={1.2}
      />
      <FloatingShape
        className="-right-10 top-10 hidden h-10 w-10 opacity-70 sm:block"
        color="var(--color-dusty)"
        delay={0.6}
      />

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
        className="relative overflow-hidden rounded-[2rem] bg-card p-4 shadow-[0_40px_80px_-40px_rgba(33,28,21,0.45)] ring-1 ring-cream-line sm:p-5"
      >
        {/* panel header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-paper">
              <IconShield className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-semibold">Live transaction feed</span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
            <motion.span
              className="h-2 w-2 rounded-full bg-sage"
              animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            monitoring
          </span>
        </div>

        {/* rows */}
        <div className="relative space-y-1.5">
          {/* scan line */}
          {!reduce && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 h-12 rounded-xl bg-gradient-to-b from-terracotta/0 via-terracotta/10 to-terracotta/0"
              animate={{ top: ['-10%', '92%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          {rows.map((r, i) => {
            const high = r.tier === 'high'
            return (
              <motion.div
                key={r.vendor}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.6 + i * 0.12 }}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ring-1 ${
                  high
                    ? 'bg-terracotta/8 ring-terracotta/40'
                    : 'bg-paper/60 ring-transparent'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-ink">{r.vendor}</div>
                  <div className="font-mono text-[11px] text-ink-faint">{r.cat}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-[13px] ${high ? 'font-semibold text-clay' : 'text-ink-soft'}`}>
                    {r.amt}
                  </span>
                  {high ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.35, type: 'spring', stiffness: 400, damping: 14 }}
                      className="rounded-full bg-clay px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white"
                    >
                      High risk
                    </motion.span>
                  ) : (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/20 text-sage">
                      <IconCheck className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* explanation callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6, ease: EASE }}
          className="mt-3 rounded-2xl bg-ink p-3.5 text-paper"
        >
          <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-terracotta">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            Plain-English alert
          </div>
          <p className="text-[13px] leading-relaxed text-paper/90">
            This <strong className="text-white">$100,000</strong> payment to Delta Insurance is{' '}
            <strong className="text-white">2,812% above</strong> this vendor’s average and landed
            outside business hours. All 3 models agree.
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      {/* warm ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(221,107,63,0.18), rgba(217,164,65,0.10), transparent)',
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full bg-paper-deep px-3.5 py-1.5 font-mono text-xs font-medium text-ink-soft ring-1 ring-cream-line"
            >
              <IconShield className="h-3.5 w-3.5 text-terracotta" />
              AI financial oversight · global market · UDC Capital Cup 2026
            </motion.span>

            <h1 className="mt-6 text-[2.7rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.1rem]">
              {headline.map((line, li) => (
                <span key={li} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reduce ? { opacity: 0 } : { y: '110%' }}
                    animate={reduce ? { opacity: 1 } : { y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + li * 0.12 }}
                  >
                    {li === 1 ? (
                      <>
                        before it{' '}
                        <span className="italic text-terracotta">costs</span> you.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
            >
              AI-powered financial oversight for small businesses and local governments — the
              analytical power of a full finance team, at a fraction of the cost.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.58 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button as="a" href="#cta" withArrow>
                Request early access
              </Button>
              <Button as="a" href="#proof" variant="ghost">
                See it catch real waste
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="mt-6 font-mono text-xs text-ink-faint"
            >
              Connects to QuickBooks · Xero · MUNIS — no rip-and-replace
            </motion.p>
          </div>

          {/* visual */}
          <LiveLedger />
        </div>
      </Container>
    </section>
  )
}
