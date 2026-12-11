# Pixel&Code redesigned experience

## Routes

- Arabic homepage: `/`
- English homepage: `/en/`
- Arabic portfolio: `/portfolio/`
- English portfolio: `/en/portfolio/`
- Project demos: `/{locale-prefix}portfolio/{slug}/#demo`

The existing locale routing is unchanged. Arabic uses unprefixed routes; English
uses the `/en/` prefix.

## Interaction checklist

| Project | Demo task | Asset/source | External destination |
| --- | --- | --- | --- |
| Questerland Reservation System | Choose team size/day/time and view the per-team CZK preview | Current public schedule capture | [Public reservation schedule](https://questerland.cz/unikovy-pokoj-carodejnicka-skola/#rozvrh) |
| Pandora Styling Studio | Add/remove charms and compare bracelet with tray | Supplied production capture | No verified public link |
| Automotive Digital Retail | Compare sample vehicle configurations | Existing project image | Private project |
| Internal Financial Application | Switch reporting month | Clearly labelled illustrative image | Private project |
| Insurance Purchasing Journey | Select coverage and review summary | Existing public-interface reference | Private project |
| Enterprise React Platform | Change component density/state | Clearly labelled concept | Private project |
| AI Agent Automation Platform | Step through a predefined request trace | Clearly labelled concept | Private project |
| PropertyOps | Approve/defer a fictional request | Unsplash property image | Private concept |
| Real Estate Portfolio Intelligence | Select a property and inspect metrics | Unsplash interior image | Private concept |
| Agent Reliability Lab | Compare expected and simulated decisions | Clearly labelled concept | GitHub repository |
| Users Widget | Change the reporting range | Clearly labelled concept | GitHub repository |
| CRUD Application | Add/edit/delete/reset records | Clearly labelled concept | GitHub repository |
| DVD Rental System | Reserve/return a title and reset | Clearly labelled concept | GitHub repository |

## Verification performed

- Production static export succeeds for 57 routes.
- All Arabic and English project routes return `200`.
- Internal asset/link crawl reports no missing targets.
- All 13 project demos were exercised in both Arabic and English: each task,
  visible result and reset state was checked in-browser.
- Booking interaction includes team size, day and time selection, per-team CZK
  pricing, Prague-local time and the no-booking confirmation.
- Pandora keeps the bracelet and selected-piece tray visible above the mobile
  picker, and both update when a charm is added or removed.
- The featured booking preview completes directly on the portfolio index
  without navigating away.
- Mobile navigation was opened and closed at a 360px viewport.
- Language switching preserves both portfolio filters and deep-linked `#demo`
  anchors.
- Inquiry links from the hero, navigation, and footer resolve to the configured
  email destination in both locales.
- Arabic and English mobile layouts were inspected at a 360px viewport with no
  horizontal page overflow.
- Arabic and English homepage layouts were inspected at desktop width.
- Reduced-motion styling and static-by-default motion were reviewed in source.
- Lazy demo chunks were generated separately by the Next.js build.
- All 13 portfolio cards use the same 16:9 graphite media stage and expose the
  same title, caption and task-link hierarchy.
- The Questerland and Pandora production captures are reused between Work and
  their detail pages; full-size detail views open the same approved asset.
- All public repositories and the Questerland reservation schedule returned
  `200` during link verification.
- Five independent public destinations were checked separately from the local
  interactive previews.
- At 390px and 1440px, a square moved at least 14 CSS pixels and a code glyph
  moved at least 15 CSS pixels within two seconds.
- Pause stops movement and persists after refresh; reduced motion renders the
  same field statically.
- Filtered Back behaviour and language switching from `#demo` preserve the
  selected project, query state and demo anchor.
- GitHub Pages reports a successful DNS check and an active certificate for
  `pixelandcode.ae` and `www.pixelandcode.ae`.
- The certificate is GitHub Pages-managed Let's Encrypt, valid through
  10 March 2027. It was verified directly over TLS.
- Enforce HTTPS is enabled; HTTP requests return a permanent redirect to HTTPS.
- Tasjeel's active services and invoice history were checked. The current
  service list contains WordPress hosting only, and the paid invoices visible
  in the account cover hosting and domain renewal rather than a separate SSL
  certificate product.

## Remaining verification

No application blockers remain. Performance measurements in the redesign brief
are release targets and still require a production field-data sample; no field
analytics report is included here.

## Captures

- `home-en-desktop.png`
- `home-ar-desktop.png`
- `home-en-mobile.png`
- `home-ar-mobile.png`
- `portfolio-en-desktop.png`
- `portfolio-ar-desktop.png`
- `project-pandora-en-desktop.png`
- `project-questerland-en-desktop.png`

The approval-review captures are in `docs/screenshots/review-2026-12/`:

- Home, Work, Pandora and Questerland at 390px and 1440px.
- Pandora and Questerland detail mastheads and demos at both widths.
- Motion start and after-two-seconds frames at both widths.

## Novartis finance dashboard review

The existing `/portfolio/novartis-financial-platform/` route now contains an
interactive enterprise finance case-study preview using 240 fictional cost
lines. It includes:

- A responsive D3 spend and forecast chart with mouse and keyboard inspection.
- A D3 regional-allocation chart with selectable regions.
- A TanStack Table ledger with global search, status filtering, sortable
  columns, pagination and record detail.
- A touch-friendly mobile record-card view driven by the same TanStack row
  model.
- English and Arabic controls, currency formatting and explanatory copy.
- An explicit statement that no Novartis or real financial data is shown.

Production build and lint pass. English at 1440px and Arabic at 390px were
tested for filtering, sorting, record drill-down, chart keyboard interaction,
D3 hover output, reset behaviour and horizontal overflow.

Captures:

- `novartis-finance-dashboard-1440.png`
- `novartis-finance-dashboard-390.png`
- `novartis-finance-ledger-1440.png`
- `novartis-finance-ledger-390.png`
