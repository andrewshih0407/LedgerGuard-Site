import { motion } from 'framer-motion'
import { Container, SectionLabel } from './ui'
import { Reveal, Stagger, StaggerItem } from './primitives'
import { IconRadar, IconContract, IconForecast, IconExplain } from './icons'

const cards = [
  {
    icon: IconRadar,
    title: 'Flags anomalies',
    body: 'Spots duplicate payments, unusual amounts, and price spikes the moment they happen.',
    color: 'var(--color-terracotta)',
    tint: 'rgba(221,107,63,0.10)',
  },
  {
    icon: IconContract,
    title: 'Reads contracts',
    body: 'Catches auto-renewals, vague scope, and runaway price-escalation clauses before you sign.',
    color: 'var(--color-dusty)',
    tint: 'rgba(110,146,171,0.12)',
  },
  {
    icon: IconForecast,
    title: 'Forecasts budgets',
    body: 'Predicts budget stress 6–12 months out, with confidence ranges.',
    color: 'var(--color-sage)',
    tint: 'rgba(143,160,121,0.14)',
  },
  {
    icon: IconExplain,
    title: 'Explains everything',
    body: 'Every alert is a plain sentence you can act on — no black box.',
    color: 'var(--color-gold)',
    tint: 'rgba(217,164,65,0.14)',
  },
]

export default function Solution() {
  return (
    <section id="solution" className="relative bg-paper-deep py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>The solution</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              One engine watching every dollar, four ways.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              LedgerGuard reads your transactions and contracts the way a seasoned analyst would —
              continuously, and in language anyone can act on.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.12}>
          {cards.map((c) => {
            const Icon = c.icon
            return (
              <StaggerItem key={c.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group h-full cursor-default rounded-[1.75rem] bg-card p-6 ring-1 ring-cream-line transition-shadow duration-300 hover:shadow-[0_30px_60px_-34px_rgba(33,28,21,0.4)]"
                >
                  <span
                    className="flex h-13 w-13 items-center justify-center rounded-2xl transition-colors duration-300"
                    style={{ background: c.tint, color: c.color, width: '3.25rem', height: '3.25rem' }}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{c.body}</p>
                  <div
                    className="mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                    style={{ background: c.color }}
                  />
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}
