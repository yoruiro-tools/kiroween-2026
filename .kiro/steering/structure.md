# Structure — Yoruiro Ledger Kit

```
kiroween-2026/
├─ .kiro/steering/        Kiro steering documents (product / tech / structure)
├─ skeleton/               The shared ledger skeleton
│  ├─ yoruiro-base.css     Shared business UI styles + print styles
│  └─ yoruiro-base.js      Shared store / aggregation / CSV / UI helpers (YBase)
├─ app1-delivery-log/
│  └─ index.html           App 1: delivery & expense ledger for delivery drivers
├─ app2-salon-booking/
│  └─ index.html           App 2: reservation calendar & customer ledger for salons
├─ LICENSE                 MIT
├─ README.md
└─ STATUS.md               Build status and remaining submission tasks
```

Each app is a separate folder (Skeleton Crew requirement) and loads the shared
skeleton with relative paths (`../skeleton/yoruiro-base.css`, `../skeleton/yoruiro-base.js`),
so the whole repository works as-is on GitHub Pages.
