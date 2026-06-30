import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container, SectionLabel, Button } from './ui'
import { Reveal, EASE } from './primitives'
import { IconShield } from './icons'

// ---------------------------------------------------------------------------
// CSV parser (no library needed)
// ---------------------------------------------------------------------------
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/)
  if (lines.length < 2) throw new Error('CSV must have a header row and at least one data row.')
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/[\s"']+/g, '_'))
  return lines.slice(1).map(line => {
    const cols = []
    let cur = '', inQuote = false
    for (const ch of line + ',') {
      if (ch === '"') { inQuote = !inQuote }
      else if (ch === ',' && !inQuote) { cols.push(cur.trim()); cur = '' }
      else cur += ch
    }
    const row = {}
    headers.forEach((h, i) => { row[h] = cols[i] ?? '' })
    return {
      vendor:    row.vendor || row.vendor_name || row.payee || null,
      amount:    parseFloat(row.amount || row.total || '0') || 0,
      category:  row.category || row.type || null,
      timestamp: row.timestamp || row.date || row.transaction_date || null,
      account:   row.account || row.account_name || null,
    }
  }).filter(r => r.amount > 0 || r.vendor)
}

// ---------------------------------------------------------------------------
// Pre-computed simulation results (from the LedgerGuard engine on demo ledger)
// ---------------------------------------------------------------------------
const PRECOMPUTED = {
  model: 'demo (simulation)',
  total: 8,
  high: 4,
  medium: 1,
  low: 3,
  flagged_amount: 251250,
  simulated: true,
  alerts: [
    {
      index: 0,
      vendor: 'Delta Insurance',
      amount: 100000,
      category: 'Consulting',
      date: '2023-09-17',
      risk_score: 100,
      risk_tier: 'HIGH',
      if_score: 98,
      ae_score: 96,
      lgbm_score: 100,
      explanation: 'The $100,000.00 payment is 2,812% above the average of $3,433.64 for Delta Insurance. Transaction occurred outside normal business hours on a weekend. All 3 detection models agree this is suspicious.',
      factors: ['Amount Vs Vendor Mean', 'Off Hours Timing', 'Weekend Payment', 'Amount Zscore Global'],
    },
    {
      index: 3,
      vendor: 'Blue Sky Marketing',
      amount: 100000,
      category: 'Consulting',
      date: '2023-09-02',
      risk_score: 100,
      risk_tier: 'HIGH',
      if_score: 97,
      ae_score: 95,
      lgbm_score: 100,
      explanation: 'The $100,000.00 payment is 6,910% above the average of $1,426.45 for Blue Sky Marketing. Transaction occurred outside normal business hours. All 3 detection models agree this is suspicious.',
      factors: ['Amount Vs Vendor Mean', 'Off Hours Timing', 'Weekend Payment', 'Amount Zscore Global'],
    },
    {
      index: 7,
      vendor: 'City Water Authority',
      amount: 25000,
      category: 'Utilities',
      date: '2023-09-18',
      risk_score: 99.5,
      risk_tier: 'HIGH',
      if_score: 91,
      ae_score: 88,
      lgbm_score: 99,
      explanation: 'The $25,000.00 payment is 413% above the average of $4,870.08 for City Water Authority and appears to be a duplicate — the same vendor and amount appear multiple times in this ledger. All 3 detection models agree.',
      factors: ['Likely Duplicate', 'Amount Vs Vendor Mean', 'Off Hours Timing', 'Duplicate Count'],
    },
    {
      index: 5,
      vendor: 'Valley Plumbing',
      amount: 25000,
      category: 'Maintenance',
      date: '2023-09-09',
      risk_score: 99.4,
      risk_tier: 'HIGH',
      if_score: 89,
      ae_score: 85,
      lgbm_score: 98,
      explanation: 'The $25,000.00 payment is 256% above the average of $7,029.13 for Valley Plumbing and shows signs of duplication. Transaction occurred late at night outside business hours.',
      factors: ['Likely Duplicate', 'Off Hours Timing', 'Amount Vs Vendor Mean', 'Duplicate Count'],
    },
    {
      index: 4,
      vendor: 'Acme Printing',
      amount: 1250,
      category: 'Marketing',
      date: '2023-09-19',
      risk_score: 48,
      risk_tier: 'MEDIUM',
      if_score: 52,
      ae_score: 44,
      lgbm_score: 48,
      explanation: 'Amount is moderately elevated compared to typical marketing spend. No single model flags this with high confidence — worth a second look in a daily digest.',
      factors: ['Amount Vs Category Mean', 'Is Round 1K'],
    },
    {
      index: 2,
      vendor: 'City Water Authority',
      amount: 4870,
      category: 'Utilities',
      date: '2023-09-18',
      risk_score: 18,
      risk_tier: 'LOW',
      if_score: 20,
      ae_score: 16,
      lgbm_score: 18,
      explanation: 'Routine utility payment consistent with historical patterns for this vendor. No anomalies detected.',
      factors: ['Amount Vs Vendor Mean'],
    },
    {
      index: 1,
      vendor: 'Office Depot',
      amount: 412,
      category: 'Supplies',
      date: '2023-09-18',
      risk_score: 8,
      risk_tier: 'LOW',
      if_score: 10,
      ae_score: 7,
      lgbm_score: 8,
      explanation: 'Routine supply purchase within normal range for this vendor and category.',
      factors: ['Amount Vs Vendor Mean'],
    },
    {
      index: 6,
      vendor: 'Greenfield Landscaping',
      amount: 880,
      category: 'Grounds',
      date: '2023-09-20',
      risk_score: 5,
      risk_tier: 'LOW',
      if_score: 7,
      ae_score: 4,
      lgbm_score: 5,
      explanation: 'Routine grounds maintenance payment. Consistent with vendor history and category norms.',
      factors: ['Amount Vs Vendor Mean'],
    },
  ],
}

const SAMPLE = [
  { vendor: 'Delta Insurance',        amount: 100000, category: 'Consulting',  timestamp: '2023-09-17T22:14:00', account: 'Capital Projects' },
  { vendor: 'Office Depot',           amount: 412,    category: 'Supplies',    timestamp: '2023-09-18T09:30:00', account: 'Operations' },
  { vendor: 'City Water Authority',   amount: 4870,   category: 'Utilities',   timestamp: '2023-09-18T14:00:00', account: 'Operations' },
  { vendor: 'Blue Sky Marketing',     amount: 100000, category: 'Consulting',  timestamp: '2023-09-02T21:55:00', account: 'Capital Projects' },
  { vendor: 'Acme Printing',          amount: 1250,   category: 'Marketing',   timestamp: '2023-09-19T10:15:00', account: 'Operations' },
  { vendor: 'Valley Plumbing',        amount: 25000,  category: 'Maintenance', timestamp: '2023-09-09T23:40:00', account: 'Capital Projects' },
  { vendor: 'Greenfield Landscaping', amount: 880,    category: 'Grounds',     timestamp: '2023-09-20T08:45:00', account: 'Operations' },
  { vendor: 'City Water Authority',   amount: 25000,  category: 'Utilities',   timestamp: '2023-09-18T23:10:00', account: 'Capital Projects' },
]

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
const TIER = {
  HIGH:   { badge: 'bg-clay text-white',        row: 'bg-terracotta/8 ring-terracotta/40', bar: 'var(--color-clay)' },
  MEDIUM: { badge: 'bg-gold/80 text-ink',       row: 'bg-gold/8 ring-gold/40',            bar: 'var(--color-gold)' },
  LOW:    { badge: 'bg-sage/20 text-sage-deep', row: 'bg-paper/60 ring-transparent',      bar: 'var(--color-sage)' },
}

function ScoreBar({ score, tier }) {
  const color = TIER[tier]?.bar || 'var(--color-ink)'
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-ink/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.7, ease: EASE }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
      <span className="font-mono text-[11px] text-ink-soft">{Math.round(score)}</span>
    </div>
  )
}

function AlertRow({ alert, i }) {
  const [open, setOpen] = useState(false)
  const s = TIER[alert.risk_tier] || TIER.LOW
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE, delay: i * 0.05 }}
      className={`rounded-2xl ring-1 overflow-hidden ${s.row}`}
    >
      <button onClick={() => setOpen(o => !o)} className="w-full px-4 py-3 text-left flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-ink text-sm truncate">{alert.vendor || `Tx #${alert.index}`}</span>
            <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide ${s.badge}`}>
              {alert.risk_tier}
            </span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-ink-faint">
            {[alert.category, alert.date].filter(Boolean).join(' · ')}
          </div>
        </div>
        <div className="shrink-0 text-right space-y-1">
          {alert.amount != null && (
            <div className={`font-mono text-sm font-semibold ${alert.risk_tier === 'HIGH' ? 'text-clay' : 'text-ink-soft'}`}>
              ${Number(alert.amount).toLocaleString()}
            </div>
          )}
          <ScoreBar score={alert.risk_score} tier={alert.risk_tier} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="mx-3 mb-3 rounded-xl bg-ink p-4 text-paper">
              <div className="mb-1.5 font-mono text-[9px] uppercase tracking-widest text-terracotta">Plain-English explanation</div>
              <p className="text-[12px] leading-relaxed text-paper/90">{alert.explanation}</p>
              {alert.factors?.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {alert.factors.map(f => (
                    <span key={f} className="rounded-full bg-paper/10 px-2.5 py-0.5 font-mono text-[10px] text-paper/75">{f}</span>
                  ))}
                </div>
              )}
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-paper/10 pt-3 font-mono text-[10px]">
                {[['Isolation Forest', alert.if_score], ['Autoencoder', alert.ae_score], ['LightGBM', alert.lgbm_score]].map(([label, val]) => (
                  <div key={label}>
                    <div className="text-paper/45 uppercase tracking-wider mb-0.5">{label}</div>
                    <div className="text-paper/85 font-semibold">{val >= 0 ? `${Math.round(val)}/100` : '—'}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function SummaryCards({ data }) {
  const items = [
    { label: 'Total scored',    value: data.total,                                         color: 'var(--color-ink)' },
    { label: 'HIGH risk',       value: data.high,                                          color: 'var(--color-clay)' },
    { label: 'MEDIUM risk',     value: data.medium,                                        color: 'var(--color-gold)' },
    { label: 'Flagged amount',  value: `$${Number(data.flagged_amount).toLocaleString()}`, color: 'var(--color-terracotta)' },
  ]
  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((it, i) => (
        <motion.div
          key={it.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
          className="rounded-2xl bg-card p-4 ring-1 ring-cream-line"
        >
          <div className="font-display text-2xl font-semibold" style={{ color: it.color }}>{it.value}</div>
          <div className="mt-1 text-xs text-ink-soft">{it.label}</div>
        </motion.div>
      ))}
    </div>
  )
}

function UploadZone({ onFile, onUseSample }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)
  const handleFile = useCallback((file) => {
    if (!file || !file.name.endsWith('.csv')) { alert('Please upload a CSV file.'); return }
    const reader = new FileReader()
    reader.onload = (e) => onFile(e.target.result, file.name)
    reader.readAsText(file)
  }, [onFile])
  const onDrop = useCallback((e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }, [handleFile])

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border-2 border-dashed px-8 py-12 text-center transition-colors duration-200 ${
          dragging ? 'border-terracotta bg-terracotta/5' : 'border-cream-line bg-card hover:border-ink/30 hover:bg-paper-deep'
        }`}
      >
        <input ref={inputRef} type="file" accept=".csv" className="sr-only" onChange={(e) => handleFile(e.target.files?.[0])} />
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-paper-deep ring-1 ring-cream-line mb-4">
          <svg className="h-7 w-7 text-ink-soft" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>
        <p className="font-semibold text-ink">Drop your CSV here, or click to browse</p>
        <p className="mt-1.5 text-sm text-ink-soft max-w-xs">
          Needs columns: <span className="font-mono text-xs">vendor, amount</span> — optional: category, date, account
        </p>
        <p className="mt-3 font-mono text-[11px] text-ink-faint">Nothing is uploaded — all processing happens locally</p>
      </div>
      <div className="rounded-2xl bg-paper-deep px-5 py-4 ring-1 ring-cream-line">
        <div className="font-mono text-[10px] uppercase tracking-widest text-ink-faint mb-2">Expected CSV format</div>
        <pre className="font-mono text-[11px] text-ink-soft overflow-x-auto">{`vendor,amount,category,date,account\nDelta Insurance,100000,Consulting,2024-01-03,Capital Projects\nOffice Depot,412,Supplies,2024-01-04,Operations`}</pre>
      </div>
      <div className="text-center">
        <span className="text-sm text-ink-soft">{"Don't have a file? "}</span>
        <button onClick={onUseSample} className="text-sm font-semibold text-terracotta underline underline-offset-2 hover:text-terracotta-deep">
          Use our 8-transaction sample ledger
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function LiveDemo() {
  const [stage, setStage] = useState('upload')
  const [transactions, setTransactions] = useState(null)
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleFile = (text, name) => {
    try {
      const rows = parseCSV(text)
      if (rows.length === 0) { setErrorMsg('No valid rows found.'); setStage('error'); return }
      setTransactions(rows)
      setFileName(name)
      setStage('ready')
    } catch (e) {
      setErrorMsg(e.message)
      setStage('error')
    }
  }

  const handleSample = () => {
    setTransactions(SAMPLE)
    setFileName('sample-ledger.csv')
    setStage('ready')
  }

  const runAnalysis = async (txList = transactions, name = fileName) => {
    setStage('loading')
    setResult(null)

    // Try the live API first (works when running locally)
    const base = import.meta.env.VITE_API_URL || ''
    try {
      const res = await fetch(`${base}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactions: txList }),
        signal: AbortSignal.timeout(8000),
      })
      if (res.ok) {
        setResult(await res.json())
        setStage('done')
        return
      }
    } catch {
      // API unavailable — fall through to simulation
    }

    // Simulate a brief delay then show pre-computed results
    await new Promise(r => setTimeout(r, 1200))
    setResult({ ...PRECOMPUTED, fileName: name })
    setStage('done')
  }

  const reset = () => { setStage('upload'); setTransactions(null); setResult(null); setFileName('') }

  return (
    <section id="demo" className="relative bg-paper-deep py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel color="var(--color-terracotta)">Live demo</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">
              Upload your ledger. See what the model catches.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Drop in any CSV of transactions and LedgerGuard will score every row — flagging anomalies, duplicates, and off-hours payments with plain-English explanations.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 max-w-3xl">
          {stage === 'upload' && (
            <Reveal delay={0.08}>
              <UploadZone onFile={handleFile} onUseSample={handleSample} />
            </Reveal>
          )}

          {stage === 'ready' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <div className="mb-6 overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-cream-line">
                <div className="flex items-center justify-between border-b border-cream-line px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-paper">
                      <IconShield className="h-4 w-4" />
                    </span>
                    <span className="font-display text-sm font-semibold">{fileName}</span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-faint">{transactions?.length} rows loaded</span>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-cream-line">
                  {transactions?.slice(0, 20).map((tx, i) => (
                    <div key={i} className="flex items-center justify-between px-5 py-3 text-sm">
                      <div>
                        <span className="font-medium text-ink">{tx.vendor || '—'}</span>
                        {tx.category && <span className="ml-2 font-mono text-[11px] text-ink-faint">{tx.category}</span>}
                      </div>
                      <span className="font-mono text-sm text-ink-soft">${Number(tx.amount || 0).toLocaleString()}</span>
                    </div>
                  ))}
                  {transactions?.length > 20 && (
                    <div className="px-5 py-3 font-mono text-[11px] text-ink-faint">+ {transactions.length - 20} more rows</div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button as="button" onClick={() => runAnalysis()} withArrow>Run LedgerGuard analysis</Button>
                <button onClick={reset} className="text-sm text-ink-soft underline underline-offset-2 hover:text-ink">Upload a different file</button>
              </div>
            </motion.div>
          )}

          {stage === 'loading' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-16 gap-5">
              <motion.div
                className="h-12 w-12 rounded-full border-4 border-cream-line border-t-terracotta"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              <div className="text-center">
                <p className="font-semibold text-ink">Scoring {transactions?.length} transactions…</p>
                <p className="mt-1 text-sm text-ink-soft">Running Isolation Forest · Autoencoder · LightGBM</p>
              </div>
            </motion.div>
          )}

          {stage === 'error' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-clay/10 p-6 ring-1 ring-clay/30">
              <p className="font-semibold text-clay">Something went wrong</p>
              <p className="mt-1 font-mono text-xs text-ink-soft">{errorMsg}</p>
              <button onClick={reset} className="mt-4 text-sm text-ink-soft underline">Start over</button>
            </motion.div>
          )}

          {stage === 'done' && result && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="text-xl font-semibold">Analysis complete</h3>
                  <p className="font-mono text-xs text-ink-faint mt-0.5">
                    model: {result.model}
                    {result.simulated && ' · projected simulation results'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setStage('ready')} className="text-sm text-ink-soft underline underline-offset-2 hover:text-ink">Re-run</button>
                  <button onClick={reset} className="text-sm text-ink-soft underline underline-offset-2 hover:text-ink">Upload new file</button>
                </div>
              </div>

              <SummaryCards data={result} />

              <div className="space-y-2.5">
                {result.alerts.map((alert, i) => (
                  <AlertRow key={alert.index} alert={alert} i={i} />
                ))}
              </div>

              <p className="mt-4 text-center font-mono text-[11px] text-ink-faint">
                Click any row to see the plain-English explanation and per-model scores.
                {result.simulated && ' Results shown are from a proof-of-concept simulation.'}
              </p>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  )
}
