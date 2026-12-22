# Jai Maa Sharda Co-op. Credit Society Ltd. — website

A React + Vite frontend for a co-operative credit society (patpedhi / patsanstha).
Content comes from the data files below. Items marked TBC show "Details coming soon" until confirmed.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # production files in dist/
```

## Where to change things

| What | File |
|---|---|
| Society name, taglines, phones, email, address, hours, registration no. | `src/data/siteConfig.js` |
| Loan schemes and loan categories | `src/data/loans.js` |
| Deposit schemes (incl. Daily Collection example and table) | `src/data/deposits.js` |
| "Why choose us" member benefits | `src/data/benefits.js` |
| Home page slider | `src/data/hero.js` |
| Branches | `src/data/branches.js` |
| Board of directors, chairman's message, vision & mission | `src/data/directors.js` |
| Gallery photos / Download PDFs | `src/data/gallery.js`, `src/data/downloads.js` |
| Menu / button / heading text (English, Marathi) | `src/i18n/en.json`, `src/i18n/mr.json` |
| Colours and fonts (Option A: Royal Trust) | top of `src/styles/index.css` |

Every card, menu, detail page, rate table and calculator reads from the data files.

### Scheme fields (loans.js / deposits.js)

`slug, category, icon, name{en,mr}, tagline{en,mr}, rateMin, rateMax, periodMin, periodMax, periodUnit, purposes[], features[{icon,en,mr}], status`

- `status: 'tbc'` or a `null` value shows a small "माहिती लवकरच / Details coming soon" badge. Never fill in a rate that is not confirmed.
- `rateType: 'aboveFd'` shows the rate as "X% above FD rate".
- `periodText` replaces min/max (e.g. "Up to the FD tenure").
- Adding a scheme = adding one object; its card, menu entry, page and table row appear automatically.

### Calculations (`src/lib/scheme.js`)

- Daily Collection interest = daily × rate% × n(n+1)/2 ÷ 365 (simple interest on the daily balance).
- EMI = standard reducing-balance formula. `#emi-<loan-slug>` opens the calculator pre-filled for that loan.

## Images and PDFs

Put files in `public/` and point to them from the data files:

- `public/images/logo.png` → `logo: '/images/logo.png'` in siteConfig
- `public/images/directors/…`, `public/images/gallery/…`, `public/images/banners/…`
- `public/downloads/membership-form.pdf` → `file: '/downloads/membership-form.pdf'`

## Pages (hash routes)

`#home`, `#about` (`#about-vision`, `#about-board`, `#about-chairman`), `#deposits`, `#deposit-<slug>`,
`#loans`, `#loan-<slug>`, `#rates`, `#calculators` (`#calc-emi`, `#calc-daily`, `#emi-<loan-slug>`), `#branches`, `#gallery`,
`#download-forms`, `#contact`, `#sitemap`.

Hash routes work on any static host. To switch to clean URLs later, replace `src/lib/router.js` with react-router.

## Before going live

- Contact form: `src/pages/Contact.jsx` only shows a demo message. Connect it to an email service or backend.
- Set `demoNote: null` in `siteConfig.js`.
- Set `minify: true` in `vite.config.js` if you want smaller files.
