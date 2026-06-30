import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Container, SectionLabel } from './ui'
import { Reveal, Stagger, StaggerItem, CountUp, EASE } from './primitives'
import { alerts, proofStats } from '../data/alerts'
import { IconArrow } from './icons'

const facts = [
  {
    big: '0.1–0.5%',
    text: 'of all payments processed are estimated to be lost to duplicate payments alone (ACFE, 2024).',
  },
  {
    big: '400M+',
    text: 'small & medium businesses worldwide — most without dedicated financial leadership.',
  },
  {
    big: '$5T+',
    text: 'lost globally to fraud and financial mismanagement annually — a problem with no borders.',
  },
]

function ScoreRing({ score }) {
  const reduce = useReducedMotion()
  const r = 26
  const c = 2 * Math.PI * r
  const pct = score / 100
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="var(--color-terracotta)"
        strokeWidth="6"
        strokeLinecap="round"
        transform="rotate(-90 32 32)"
        strokeDasharray={c}
        initial={{ strokeDashoffset: reduce ? c * (1 - pct) : c }}
        animate={{ strokeDashoffset: c * (1 - pct) }}
        transition={{ duration: 1, ease: EASE }}
      />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        className="fill-white font-mono"
        style={{ fontSize: 15, fontWeight: 600 }}
      >
        {Math.round(score)}
      </text>
    </svg>
  )
}

function AlertExplorer() {
  const [active, setActive] = useState(0)
  const a = alerts[active]
  return (
    <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
      {/* list */}
      <div className="space-y-2.5">
        {alerts.map((al, i) => {
          const selected = i === active
          return (
            <button
              key={al.id}
              onClick={() => setActive(i)}
              aria-pressed={selected}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left ring-1 transition-colors duration-200 ${
                selected
                  ? 'bg-card ring-terracotta/50'
                  : 'bg-card/50 ring-cream-line hover:bg-card'
              }`}
            >
              <div className="min-w-0">
                <div className="truncate font-medium text-ink">{al.vendor}</div>
                <div className="font-mono text-[11px] text-ink-faint">
                  {al.date} · {al.category}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-clay">
                  ${al.amount.toLocaleString()}
                </span>
                <span
                  className={`hidden rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide sm:inline ${
                    selected ? 'bg-terracotta text-white' : 'bg-clay/12 text-clay'
                  }`}
                >
                  {al.tier}
                </span>
              </div>
            </button>
          )
        })}
        <p className="px-1 pt-1 font-mono text-[11px] leading-relaxed text-ink-faint">
          Projected output from the LedgerGuard engine on a 4,990-transaction simulated ledger. Click any
          row.
        </p>
      </div>

      {/* detail */}
      <div className="relative min-h-[19rem] overflow-hidden rounded-[1.75rem] bg-ink p-6 text-paper shadow-[0_40px_80px_-44px_rgba(33,28,21,0.6)] sm:p-7">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
        <AnimatePresence mode="wait">
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-terracotta">
                  Risk score · {a.tier}
                </div>
                <div className="mt-1 font-display text-2xl font-semibold">{a.vendor}</div>
                <div className="font-mono text-xs text-paper/55">
                  {a.account} · {a.date}
                </div>
              </div>
              <ScoreRing score={a.score} />
            </div>

            <p className="mt-5 text-[1.05rem] font-medium leading-snug text-white">{a.headline}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/75">{a.explanation}</p>

            <div className="mt-5 border-t border-paper/10 pt-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-paper/45">
                Top driving factors
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {a.factors.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-paper/10 px-3 py-1 font-mono text-[11px] text-paper/85"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function Proof() {
  return (
    <section id="proof" className="relative py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel color="var(--color-terracotta)">Proof</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              The math is lopsided. So are the projections.
            </h2>
          </Reveal>
        </div>

        {/* stat cards */}
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {proofStats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="h-full rounded-[1.5rem] bg-card p-6 ring-1 ring-cream-line">
                <CountUp
                  value={s.value}
                  prefix={s.prefix || ''}
                  suffix={s.suffix || ''}
                  decimals={s.decimals ?? 0}
                  formatThousands={s.formatThousands}
                  className="font-display text-4xl font-semibold sm:text-5xl"
                />
                <div className="mt-3 text-sm font-semibold text-ink">{s.label}</div>
                <div className="mt-1 text-[0.85rem] leading-snug text-ink-soft">{s.sub}</div>
                <div className="mt-4 h-1 w-9 rounded-full" style={{ background: s.color }} />
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* context facts */}
        <Stagger className="mt-5 grid gap-4 md:grid-cols-3" gap={0.1}>
          {facts.map((f) => (
            <StaggerItem key={f.big}>
              <div className="flex h-full items-baseline gap-3 rounded-[1.5rem] bg-paper-deep px-5 py-5">
                <span className="font-display text-2xl font-semibold text-clay">{f.big}</span>
                <span className="text-[0.9rem] leading-snug text-ink-soft">{f.text}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* interactive explorer */}
        <div className="mt-16">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <SectionLabel color="var(--color-clay)">Simulated proof-of-concept</SectionLabel>
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                  What the model is built to catch.
                </h3>
              </div>
              <span className="hidden items-center gap-1.5 font-mono text-xs text-ink-faint sm:flex">
                Explore the alerts <IconArrow className="h-4 w-4" />
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <AlertExplorer />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
