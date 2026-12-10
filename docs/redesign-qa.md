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
| Questerland Reservation System | Choose room/date/time and view the preview summary | Existing project image | Private project |
| Pandora Styling Studio | Add/remove sample charms | Existing project image | Private project |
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
- Booking interaction includes room, date and time selection with the local
  preview result.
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
