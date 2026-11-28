# Yoruiro Ledger Kit

A shared **ledger skeleton** for small businesses, with two complete apps built on top of it.
Built for **Kiroween 2026 — Skeleton Crew**.

Every small-business ledger needs the same foundation: record storage, list & search,
aggregation, CSV import/export, printing, and settings. This kit builds that foundation
once (`skeleton/`), then implements two different businesses on top of it — proving the
skeleton by shipping two real, working apps.

## The apps

### App 1 — Delivery Log (`app1-delivery-log/`)
A delivery & expense ledger for independent delivery drivers.
- Daily records: deliveries, mileage, income, fuel / toll / other expenses, memo
- Monthly summary cards: workdays, totals, expenses incl. a fixed monthly cost (e.g. vehicle lease), profit, per-delivery rate
- Month-by-month trend table, CSV export/import, print-friendly output

### App 2 — Salon Booking (`app2-salon-booking/`)
A reservation & customer ledger for small salons.
- Month calendar with per-day reservation chips; click a day to see its bookings
- Reservation list with search, status (booked / visited / cancelled), CSV export
- Customer ledger: visit count, lifetime sales and last-visit date are aggregated automatically from visit history
- Sales summary: monthly totals, per-menu breakdown, average spend

## The skeleton (`skeleton/`)
- `yoruiro-base.js` — the global `YBase`: a `localStorage`-backed record store (CRUD),
  per-app settings, aggregation helpers (`sumBy`, `groupBy`, month/day keys),
  JPY/date formatting, HTML escaping, CSV read/write (UTF-8 BOM for Excel), toast UI.
- `yoruiro-base.css` — a quiet, professional business UI (panels, cards, tables, tabs,
  badges) with print styles, shared by every app.

## Run it
No build step. Open any `index.html` in a browser, or serve the repository statically.
On GitHub Pages, the root `index.html` links to both apps.

Data never leaves the device: everything is stored in the browser's `localStorage`.

## How Kiro was used
_(Draft — to be finalized before submission.)_
- The repository is steered by documents in `.kiro/steering/` (`product.md`, `tech.md`,
  `structure.md`) that define the product concept, the skeleton API contract, and the
  folder layout before any code was written.
- Kiro was used spec-first: the shared skeleton API was fixed in `tech.md`, implemented
  once in `skeleton/`, and then both apps were generated against that contract —
  each app only implements its own record fields and views.
- Agent hooks / vibe sessions: _(fill in during the build: which parts were iterated
  with Kiro, e.g. calendar rendering in App 2, CSV round-trip tests for the skeleton.)_

## License
MIT — see `LICENSE`.

© 2026 Yoruiro Tools
