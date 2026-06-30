import { Container, Logo } from './ui'
import { Reveal } from './primitives'

const nav = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'How it works', href: '#how' },
  { label: 'Proof', href: '#proof' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Footer() {
  return (
    <footer className="border-t border-cream-line bg-paper-deep py-14">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <Logo />
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                Financial clarity for the organizations that need it most.
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="cursor-pointer text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream-line pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            {/* Replace with your team names */}
            Team [Your Names Here], 2026. Built for the UDC Capital Cup.
          </p>
          <p className="font-mono text-xs">© 2026 LedgerGuard</p>
        </div>
      </Container>
    </footer>
  )
}
