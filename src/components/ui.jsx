import { motion } from 'framer-motion'
import { IconArrow } from './icons'

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Logo({ className = '', dark = false }) {
  const stroke = dark ? '#FAF6EE' : '#211C15'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M32 8 L54 16 V32 C54 45 44 53.5 32 58 C20 53.5 10 45 10 32 V16 Z"
          fill="none"
          stroke="#DD6B3F"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 32 l7 7 13 -16"
          fill="none"
          stroke={stroke}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="font-display text-[1.35rem] font-semibold tracking-tight"
        style={{ color: stroke }}
      >
        LedgerGuard
      </span>
    </span>
  )
}

/* Primary / secondary button with smooth hover (color + shadow, no layout shift) */
export function Button({
  children,
  variant = 'primary',
  as = 'button',
  withArrow = false,
  className = '',
  ...rest
}) {
  const Comp = motion[as] || motion.button
  const styles = {
    primary:
      'bg-terracotta text-white shadow-[0_10px_30px_-12px_rgba(221,107,63,0.9)] hover:bg-terracotta-deep',
    dark: 'bg-ink text-paper hover:bg-[#34291d]',
    ghost: 'bg-transparent text-ink ring-1 ring-cream-line hover:bg-paper-deep',
    light: 'bg-paper text-ink hover:bg-white',
  }[variant]

  return (
    <Comp
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${styles} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      {...rest}
    >
      {children}
      {withArrow && (
        <IconArrow className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </Comp>
  )
}

export function SectionLabel({ children, color = 'var(--color-terracotta)' }) {
  return (
    <span
      className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em]"
      style={{ color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {children}
    </span>
  )
}
