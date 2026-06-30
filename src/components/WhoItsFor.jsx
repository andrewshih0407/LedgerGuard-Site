import { motion } from 'framer-motion'
import { Container, SectionLabel } from './ui'
import { Reveal, Stagger, StaggerItem } from './primitives'
import { IconBuilding, IconLandmark } from './icons'

const cols = [
  {
    icon: IconBuilding,
    eyebrow: 'Small & medium businesses',
    body: "No CFO? LedgerGuard is your financial watchdog — catching the leaks a small team can't. Built to scale from a single storefront to a regional enterprise, anywhere in the world.",
    bg: 'var(--color-clay)',
  },
  {
    icon: IconLandmark,
    eyebrow: 'Local governments',
    body: 'Fortune-500 oversight at a small-town price. From DC to Lagos to Manila — public bodies everywhere manage large budgets with small teams and deserve the same protection.',
    bg: 'var(--color-dusty)',
  },
]

export default function WhoItsFor() {
  return (
    <section id="who" className="relative bg-paper-deep py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel color="var(--color-sage)">Who it&apos;s for</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              Built for the organizations enterprise tools forgot — everywhere.
            </h2>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2" gap={0.15}>
          {cols.map((c) => {
            const Icon = c.icon
            return (
              <StaggerItem key={c.eyebrow}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="relative h-full overflow-hidden rounded-[2rem] p-8 text-white shadow-[0_36px_70px_-44px_rgba(33,28,21,0.55)] sm:p-10"
                  style={{ background: c.bg }}
                >
                  <span
                    aria-hidden
                    className="absolute -right-10 -top-12 h-44 w-44 rounded-full opacity-15"
                    style={{ background: '#fff' }}
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="relative mt-6 text-2xl font-semibold sm:text-3xl">{c.eyebrow}</h3>
                  <p className="relative mt-3 max-w-md text-lg leading-relaxed text-white/90">
                    {c.body}
                  </p>
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}
