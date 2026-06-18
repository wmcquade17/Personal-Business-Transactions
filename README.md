# Tandem

**Keep business and personal money separate — without the headache.**

Tandem is a guided web app for people *just starting a business*. Many new
owners run everything through one bank account, fall behind on bookkeeping,
and overpay at tax time. Tandem walks them through it step by step:

1. **Connect accounts** — even a single account shared between business and
   personal life.
2. **Tag transactions** — one question per transaction (business or
   personal?), with smart suggestions.
3. **Stay tax-ready** — a running total of deductible business spend, plus
   nudges like buying needed equipment before year-end.

> This is an early MVP. It uses **simulated bank data** and does **not**
> provide tax, legal, or financial advice.

## What's in this version

- **Landing page** (`/`) — explains the problem and the approach.
- **Guided onboarding** (`/onboarding`) — a 5-step wizard: welcome → connect a
  (simulated) bank → describe your business → practice tagging → tax-ready tips.
- **Dashboard** (`/dashboard`) — the interactive tagging experience with live
  summaries (tagged count, business spend, potential deductions).

## Tech

- [Next.js 14](https://nextjs.org/) (App Router) + React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)

## Running locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build a production bundle:

```bash
npm run build && npm start
```

## Architecture notes

The whole app talks to a **`BankProvider`** interface (`lib/bank.ts`), never to
a specific vendor. Today it returns `MockBankProvider` (sample data, no API
keys, safe to demo). When we're ready for real bank linking, implement a
`PlaidBankProvider` against the same interface and swap the one line in
`getBankProvider()` — the UI doesn't change. The interface methods map directly
onto Plaid's link-token / token-exchange / accounts / transactions endpoints.

```
app/
  page.tsx              Landing page
  onboarding/page.tsx   Guided setup wizard (client)
  dashboard/page.tsx    Transaction dashboard (server -> client tagger)
components/
  TransactionTagger.tsx Interactive tag-as-business/personal UI
lib/
  types.ts              Domain types (accounts, transactions, summary)
  sampleData.ts         Realistic demo data (mixed business/personal)
  bank.ts               BankProvider abstraction (Plaid-ready)
  summary.ts            Roll-ups + currency/date formatting
```

## Roadmap (where we go next)

- Real bank linking via Plaid (the seam is already in place).
- Receipt splitting for mixed purchases.
- CSV import + manual entry.
- Deeper tax insights (estimated quarterly taxes, mileage, home office).
- Reports & export for an accountant.
