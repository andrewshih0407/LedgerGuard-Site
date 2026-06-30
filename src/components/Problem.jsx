import { motion } from 'framer-motion'
import { Container, SectionLabel } from './ui'
import { Reveal, CountUp, EASE } from './primitives'

export default function Problem() {
  return (
    <section id="problem" className="relative py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Reveal>
              <SectionLabel color="var(--color-clay)">The problem</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-[1.08] sm:text-5xl">
                Small organizations lose money they never see.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Small businesses and small towns manage huge sums with no dedicated analyst.
                Duplicate payments, overpriced contracts, and budget overruns slip past manual
                review — and by the time anyone notices, the money’s gone. Traditional auditing
                catches roughly <strong className="text-ink">3% of waste</strong>, reactively,
                months too late.
              </p>
            </Reveal>
          </div>

          {/* visual: 97% missed bar */}
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-ink p-7 text-paper shadow-[0_40px_80px_-44px_rgba(33,28,21,0.6)] sm:p-9">
              <p className="font-mono text-xs uppercase tracking-widest text-paper/50">
                What manual auditing catches
              </p>
              <div className="mt-4 flex items-end gap-2">
                <CountUp
                  value={3}
                  suffix="%"
                  className="font-display text-7xl font-semibold leading-none text-terracotta sm:text-8xl"
                />
              </div>

              {/* bar */}
              <div className="mt-7">
                <div className="relative h-4 w-full overflow-hidden rounded-full bg-paper/10">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: '3%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
                    className="absolute inset-y-0 left-0 rounded-full bg-terracotta"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-paper/55">
                  <span>3% caught</span>
                  <span className="text-clay">97% slips through</span>
                </div>
              </div>

              <p className="mt-7 border-t border-paper/10 pt-5 text-sm leading-relaxed text-paper/70">
                The other 97% isn’t a rounding error — it’s duplicate invoices, runaway contracts,
                and quiet overspend that compounds every single month.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
