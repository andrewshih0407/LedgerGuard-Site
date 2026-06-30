import { motion } from 'framer-motion'
import { Container, SectionLabel, Button } from './ui'
import { Reveal, Stagger, StaggerItem } from './primitives'
import { IconCheck } from './icons'

const tiers = [
  {
    name: 'Small Business',
    price: '$49',
    period: '/mo',
    blurb: 'For lean teams that need a watchful eye.',
    features: ['Connect accounts', 'Real-time alerts', 'Contract checks'],
    accent: 'var(--color-sage)',
    featured: false,
  },
  {
    name: 'Growth Business',
    price: '$149',
    period: '/mo',
    blurb: 'More volume, more foresight, more seats.',
    features: ['Everything in Small Business', 'Higher transaction volume', 'Budget forecasting', 'Multi-user access'],
    accent: 'var(--color-terracotta)',
    featured: true,
  },
  {
    name: 'Local Government',
    price: '~$1,200',
    period: '/yr',
    blurb: 'Shared-infrastructure model for public bodies.',
    features: ['Full oversight suite', 'Pilot onboarding', 'Shared-infrastructure pricing'],
    accent: 'var(--color-dusty)',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <SectionLabel color="var(--color-gold)">Pricing</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              Priced for the people we built it for.
            </h2>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid items-stretch gap-5 lg:grid-cols-3" gap={0.12}>
          {tiers.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className={`relative flex h-full flex-col rounded-[1.85rem] p-7 sm:p-8 ${
                  t.featured
                    ? 'bg-ink text-paper shadow-[0_44px_90px_-44px_rgba(33,28,21,0.7)] ring-1 ring-ink'
                    : 'bg-card text-ink ring-1 ring-cream-line'
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-terracotta px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{t.name}</h3>
                <p
                  className={`mt-1.5 text-sm ${t.featured ? 'text-paper/60' : 'text-ink-soft'}`}
                >
                  {t.blurb}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-semibold">{t.price}</span>
                  <span className={`text-sm ${t.featured ? 'text-paper/55' : 'text-ink-faint'}`}>
                    {t.period}
                  </span>
                </div>

                <ul className="mt-7 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[0.92rem]">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: t.accent, color: '#fff' }}
                      >
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span className={t.featured ? 'text-paper/85' : 'text-ink-soft'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Button
                    as="a"
                    href="#cta"
                    variant={t.featured ? 'primary' : 'ghost'}
                    className="w-full"
                    withArrow
                  >
                    {t.name === 'Local Government' ? 'Talk to us' : 'Request early access'}
                  </Button>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-9 max-w-xl text-center text-sm text-ink-soft">
            <span className="font-semibold text-ink">Pays for itself</span> the first time it catches
            a single duplicate payment.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
