import { motion } from 'framer-motion'
import { Container, SectionLabel } from './ui'
import { Reveal, Stagger, StaggerItem, EASE } from './primitives'
import { IconPlug, IconPulse, IconCheck } from './icons'

const steps = [
  {
    n: '01',
    icon: IconPlug,
    title: 'Connect',
    body: 'Securely link your existing accounting software. No rip-and-replace.',
    color: 'var(--color-dusty)',
  },
  {
    n: '02',
    icon: IconPulse,
    title: 'Monitor',
    body: 'The engine analyzes every transaction and contract in real time.',
    color: 'var(--color-terracotta)',
  },
  {
    n: '03',
    icon: IconCheck,
    title: 'Act',
    body: 'You get ranked, explained alerts. You make every final decision.',
    color: 'var(--color-sage)',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel color="var(--color-dusty)">How it works</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              Live in an afternoon. Watching from day one.
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            className="absolute left-0 right-0 top-[2.1rem] hidden h-[2px] origin-left bg-cream-line md:block"
          />

          <Stagger className="grid gap-10 md:grid-cols-3 md:gap-8" gap={0.18}>
            {steps.map((s) => {
              const Icon = s.icon
              return (
                <StaggerItem key={s.n} className="relative">
                  <div className="flex items-center gap-4 md:block">
                    <span
                      className="relative z-10 flex h-[4.2rem] w-[4.2rem] shrink-0 items-center justify-center rounded-2xl bg-card text-ink ring-1 ring-cream-line"
                      style={{ color: s.color }}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-mono text-sm font-medium text-ink-faint md:mt-6 md:block">
                      Step {s.n}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold md:mt-2">{s.title}</h3>
                  <p className="mt-2.5 max-w-xs text-[0.98rem] leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  )
}
