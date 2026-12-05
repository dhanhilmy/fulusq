# FulusQ — Personal Finance & Debt Tracker

A personal web app to track expenses, debts and cash runway. AI turns
screenshots of e-wallet, bank and paylater history into transactions you can
review before saving.

> **Status:** early development. The project is being set up (milestone M0),
> so most of the features below are planned, not built yet.

## Why

- **Daily use:** replace manual expense notes. Upload a screenshot, review the
  transactions, confirm, and they're saved.
- **Debt clarity:** see every debt and its schedule, see what's due this month,
  and tick off payments.
- **Runway:** "with current cash and spending, money lasts until _<month>_".

## Features (MVP)

| Feature | Description |
|---|---|
| Auth | Email magic link (Supabase Auth) |
| Accounts & categories | Banks, e-wallets, cash, credit cards and paylater; default spending categories |
| Transactions | Manual add/edit/delete, filters by month, account and category, monthly totals |
| Screenshot import | Upload a screenshot, an AI vision model extracts the transactions, you review them (duplicates and low-confidence rows are flagged), then confirm |
| Debts & installments | Generate installment schedules, tick to pay, remaining totals |
| Calendar & reminders | Private ICS feed of unpaid installments for Google, Apple or Outlook Calendar; optional daily email reminders |
| Dashboard | Cash on hand, spending by category, upcoming installments, runway date |

The app supports Indonesian rupiah (IDR) only. Money is stored as integer rupiah, never as floats.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React + Vite + TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| Data fetching | TanStack Query |
| Backend / DB | Supabase (Postgres, Auth, Storage, Edge Functions) |
| AI parsing | Vision-capable LLM, called only from a Supabase Edge Function |
| Charts | Recharts |
| Tests | Vitest + React Testing Library |
| Deploy | Cloudflare Pages (frontend) + Supabase cloud |

## Getting started

> These steps will work once M0 (project scaffolding) is finished.

**Requirements:** Node.js 22.12 or newer (24 LTS recommended) and npm.

```bash
npm install
cp .env.example .env   # then fill in your Supabase URL and anon key
npm run dev            # start the dev server
npm test               # run unit tests
npm run lint           # run ESLint
```

### Environment variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon (public) key |

The LLM API key is **never** stored in the frontend. It lives only in Supabase
Edge Function secrets.

## Project structure (planned)

```
src/
  features/<feature>/   # components, hooks and API calls per feature
  lib/                  # Supabase client, money utilities (formatRupiah, sum, runway)
supabase/
  migrations/           # SQL migrations: tables and Row Level Security policies
  functions/            # Edge Functions: parse-screenshot, calendar feed, reminders
```

## Roadmap

- [ ] **M0** Repo and tooling: Vite, React, TypeScript, Tailwind, ESLint, Prettier, CI
- [ ] **M1** Supabase setup: tables and RLS via migrations, auth
- [ ] **M2** Accounts, categories, manual transactions
- [ ] **M3** Debts and installments
- [ ] **M4** Dashboard and runway
- [ ] **M4b** Calendar feed and reminders
- [ ] **M5** Screenshot import
- [ ] **M6** Polish and deploy

## Privacy & security

- Row Level Security on every table: each user can only see their own rows.
- Screenshots are stored in a private bucket and can be deleted after import.
- This repository contains **fake demo data only**. No real financial data,
  screenshots or secrets are committed.
