# Product Overview — Yoruiro Ledger Kit

## What this is
A shared "ledger skeleton" for small businesses, plus two complete apps built on it:

- **App 1 — Delivery Log**: a delivery / expense ledger for independent delivery drivers.
- **App 2 — Salon Booking**: a reservation calendar + customer ledger for small salons.

Both apps are single-file HTML apps that run entirely in the browser.
Data is stored in `localStorage` on the user's own device. No server, no account, no fees.

## Who it is for
- Independent delivery drivers who track daily deliveries, mileage and fuel costs on paper or in scattered notes.
- Small salon owners (1–3 staff) who manage bookings in a paper notebook and lose track of repeat customers and monthly sales.

## Shared value of the skeleton
Every small-business ledger needs the same foundation: record storage, list/search,
aggregation, CSV import/export, printing, and settings. The skeleton provides all of
that once, so each new ledger app only implements its own record fields and views.

## Design principles
- Business-software look: clean, quiet, professional. It must not look out of place in a real workplace.
- Works offline, opens by double-clicking the HTML file, prints cleanly for paper filing.
- Japanese UI. Amounts in JPY. Dates in local time.
