// Projected output from the LedgerGuard engine, simulated on a synthetic
// 5,000-transaction ledger with ~3.5% injected anomalies.
// These illustrate what the model is designed to surface — not real customer data.
export const alerts = [
  {
    id: 3752,
    vendor: 'Delta Insurance',
    category: 'Consulting',
    account: 'Capital Projects',
    amount: 100000,
    date: '2023-09-17',
    score: 100,
    tier: 'HIGH',
    headline: '$100,000 payment, 2,812% above this vendor\'s average',
    explanation:
      'The $100,000.00 payment is 2,812% above the average of $3,433.64 for Delta Insurance. Transaction occurred outside normal business hours. All 3 detection models agree this is suspicious.',
    factors: ['Amount vs. category mean', 'Off-hours timing', 'Weekend payment'],
  },
  {
    id: 4061,
    vendor: 'Blue Sky Marketing',
    category: 'Consulting',
    account: 'Capital Projects',
    amount: 100000,
    date: '2023-09-02',
    score: 100,
    tier: 'HIGH',
    headline: '$100,000 payment, 6,910% above this vendor\'s average',
    explanation:
      'The $100,000.00 payment is 6,910% above the average of $1,426.45 for Blue Sky Marketing. Transaction occurred outside normal business hours. All 3 detection models agree this is suspicious.',
    factors: ['Amount vs. category mean', 'Off-hours timing', 'Weekend payment'],
  },
  {
    id: 4384,
    vendor: 'City Water Authority',
    category: 'Utilities',
    account: 'Capital Projects',
    amount: 25000,
    date: '2023-09-18',
    score: 99.5,
    tier: 'HIGH',
    headline: '$25,000 likely-duplicate payment flagged',
    explanation:
      'The $25,000.00 payment is 413% above the average of $4,870.08 for City Water Authority. This appears to be a potential duplicate — the same amount and vendor appear multiple times. All 3 detection models agree.',
    factors: ['Likely duplicate', 'Off-hours timing', 'Amount vs. category mean'],
  },
  {
    id: 1025,
    vendor: 'Valley Plumbing',
    category: 'Maintenance',
    account: 'Capital Projects',
    amount: 25000,
    date: '2023-09-09',
    score: 99.4,
    tier: 'HIGH',
    headline: '$25,000 likely-duplicate payment flagged',
    explanation:
      'The $25,000.00 payment is 256% above the average of $7,029.13 for Valley Plumbing. This appears to be a potential duplicate — the same amount and vendor appear multiple times. All 3 detection models agree.',
    factors: ['Likely duplicate', 'Off-hours timing', 'Duplicate count'],
  },
]

// Projected figures based on model simulation on a synthetic 5,000-transaction ledger.
// These are estimated outcomes, not results from live customer deployments.
export const proofStats = [
  {
    value: 89,
    suffix: '%',
    label: 'projected anomaly-detection rate',
    sub: 'F1 score on benchmark credit-card fraud dataset',
    color: 'var(--color-terracotta)',
  },
  {
    value: 484,
    prefix: '$',
    suffix: 'K',
    label: 'projected flagged in simulation',
    sub: 'estimated suspicious payments in a 5,000-tx demo ledger',
    color: 'var(--color-clay)',
  },
  {
    value: 4990,
    suffix: '',
    label: 'transactions simulated',
    sub: 'every record scored, not a 3% sample',
    color: 'var(--color-sage)',
    formatThousands: true,
  },
  {
    value: 0.73,
    suffix: '%',
    decimals: 2,
    label: 'estimated false-positive rate',
    sub: 'at the HIGH-confidence threshold in simulation',
    color: 'var(--color-dusty)',
  },
]
