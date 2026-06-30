# LedgerGuard — Landing Site

Single-page marketing site for LedgerGuard, built for the UDC Capital Cup.
React + Vite + Framer Motion + Tailwind v4. Warm, trust-forward design.

## Run it

```bash
cd ledgerguard-site
npm install      # first time only
npm run dev      # http://localhost:5173
```

## Build / deploy

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

`dist/` is a static folder — drag it into **Netlify**, **Vercel**, **Cloudflare Pages**,
or GitHub Pages. No backend required.

## Things to fill in before judging

| What | Where |
|------|-------|
| **Team names** | `src/components/Footer.jsx` — replace `[Your Names Here]` |
| **Email form endpoint** | `src/components/CTA.jsx` — the submit is a demo stub (`setTimeout`). Wire it to Formspree / your API. See note below. |
| **Proof numbers** | `src/data/alerts.js` — already populated with **real output** from the `../ledgerguard` POC run (`results.json`). Re-run the model and update if you want fresh figures. |

### Wiring the email form to Formspree (quickest option)

1. Create a free form at [formspree.io](https://formspree.io) → copy your endpoint.
2. In `src/components/CTA.jsx`, replace the `setTimeout(...)` stub inside `onSubmit` with:

```js
fetch('https://formspree.io/f/XXXXXXX', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify({ email }),
})
  .then((r) => setStatus(r.ok ? 'done' : 'error'))
  .catch(() => setStatus('error'))
```

## Structure

```
src/
├── App.jsx                 # section composition
├── index.css               # design tokens (@theme) + base styles
├── data/alerts.js          # REAL POC alerts + proof stats
└── components/
    ├── Nav, Hero, Problem, Solution, HowItWorks,
    ├── WhoItsFor, Proof, Pricing, CTA, Footer
    ├── ui.jsx              # Logo, Button, Container, SectionLabel
    ├── primitives.jsx      # Reveal, Stagger, CountUp (Framer Motion)
    └── icons.jsx           # SVG icon set (no emojis)
```

## Design system

- **Palette:** warm cream paper `#FAF6EE`, ink `#211C15`, terracotta CTA `#DD6B3F`,
  plus sage / gold / clay / dusty-blue accents. Edit in `src/index.css` `@theme`.
- **Type:** Bricolage Grotesque (display), Inter (body), IBM Plex Mono (labels/figures).
- **Motion:** scroll-triggered fades, staggered reveals, count-ups, smooth hovers.
  All animation respects `prefers-reduced-motion`.
- **Accessibility:** semantic landmarks, labelled form, visible focus rings, 44px+ targets.
