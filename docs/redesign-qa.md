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
- Booking interaction was exercised in-browser, including room and time
  selection with the local preview result.
- Mobile navigation was opened and closed at a 360px viewport.
- Arabic and English mobile layouts were inspected at 360px.
- Arabic and English homepage layouts were inspected at desktop width.
- Reduced-motion styling and static-by-default motion were reviewed in source.
- Lazy demo chunks were generated separately by the Next.js build.

## Remaining verification

The twelve demos other than Questerland were compile-checked and source-reviewed
but were not individually clicked through in every locale during this pass.
Production TLS remains dependent on GitHub DNS verification and is tracked
separately from the application build.

## Captures

- `home-en-desktop.png`
- `home-ar-desktop.png`
- `home-en-mobile.png`
- `home-ar-mobile.png`
- `portfolio-en-desktop.png`
- `portfolio-ar-desktop.png`
- `project-pandora-en-desktop.png`
