import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo, Button } from './ui'
import { EASE } from './primitives'

const links = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'How it works', href: '#how' },
  { label: 'Proof', href: '#proof' },
  { label: 'Live Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full py-2.5 pl-4 pr-2.5 transition-all duration-300 ${
          scrolled
            ? 'bg-card/85 shadow-[0_12px_40px_-20px_rgba(33,28,21,0.4)] ring-1 ring-cream-line backdrop-blur-md'
            : 'bg-transparent ring-1 ring-transparent'
        }`}
      >
        <a href="#top" className="shrink-0" aria-label="LedgerGuard home">
          <Logo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:bg-paper-deep hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button as="a" href="#cta" className="hidden sm:inline-flex" withArrow>
            Request early access
          </Button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full ring-1 ring-cream-line transition-colors hover:bg-paper-deep md:hidden"
          >
            <div className="flex flex-col gap-[5px]">
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-[2px] w-5 rounded-full bg-ink"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-[2px] w-5 rounded-full bg-ink"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-[2px] w-5 rounded-full bg-ink"
              />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl bg-card p-3 shadow-lg ring-1 ring-cream-line md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block cursor-pointer rounded-2xl px-4 py-3 text-base font-medium text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <Button as="a" href="#cta" onClick={() => setOpen(false)} className="mt-2 w-full" withArrow>
              Request early access
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
