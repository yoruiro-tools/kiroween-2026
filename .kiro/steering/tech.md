# Tech — Yoruiro Ledger Kit

## Stack
- Plain HTML + CSS + JavaScript. No build step, no framework, no CDN.
- Data persistence: `localStorage`, namespaced per app (`ybase:<app>:records`).
- Distribution: GitHub Pages (static hosting) and/or a single downloaded HTML file.

## Skeleton API (`skeleton/yoruiro-base.js`, global `YBase`)
- `YBase.Store(namespace)` — CRUD over a localStorage-backed record list.
  - `all()`, `add(record)`, `update(id, patch)`, `remove(id)`, `get(id)`, `clear()`
- `YBase.settings(namespace)` — get/set a per-app settings object (business name etc.).
- Aggregation helpers: `sumBy(list, fn)`, `groupBy(list, keyFn)`, `monthKey(dateStr)`, `dayKey(dateStr)`.
- Formatting: `yen(n)`, `num(n)`, `today()`, `esc(str)` (HTML escaping — always use for user text).
- CSV: `toCSV(rows, columns)` (UTF-8 BOM for Excel), `parseCSV(text)`, `download(filename, text)`.
- UI helpers: `toast(msg)`, `confirmDialog(msg)` (native confirm wrapper), print support via base CSS `@media print`.

## Rules
- Every user-entered string rendered into HTML must pass through `YBase.esc`.
- Amounts are stored as numbers (JPY, integers).
- Dates are stored as `YYYY-MM-DD` strings; times as `HH:MM`.
- Apps must work when opened via `file://` as well as over HTTP.
