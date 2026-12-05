# Duitku — Personal Finance & Debt Tracker

A personal web app to track expenses, debts and cash runway, with AI that turns
screenshots of e-wallet / bank / paylater history into transactions.

Built by Firdhan Hilmy Purnomo as a real, daily-use project and a full-stack
portfolio piece (React + Supabase), developed with an AI coding assistant.

> Working name "Duitku" — rename freely.

---

## 1. Goals

1. **Daily use:** replace manual expense notes. Upload a screenshot → get
   transactions → confirm → saved.
2. **Debt clarity:** see every debt, its schedule, what is due this month, and
   tick off payments.
3. **Runway:** "with current cash and spending, money lasts until <date>".
4. **Portfolio:** a substantial, real GitHub project (not a tutorial or to-do app)
   that shows full-stack skills and can be explained line by line in interviews.

## 2. Non-goals (for v1)

- Automatic bank/e-wallet sync (needs licensed aggregators).
- Multi-user sharing, mobile native app, multi-currency (IDR only).
- Investment tracking.

## 3. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React + Vite + TypeScript | Matches KodingUp; fast dev server |
| Styling | Tailwind CSS | Matches KodingUp |
| Routing | React Router | Simple SPA routing |
| Data fetching | TanStack Query | Caching, loading/error states |
| Backend / DB | Supabase (Postgres + Auth + Storage + Edge Functions) | Postgres is familiar from Odoo; no custom server needed |
| AI parsing | Vision-capable LLM API called **only** from a Supabase Edge Function | Keeps the API key off the browser |
| Charts | Recharts | Simple React charts |
| Tests | Vitest + React Testing Library | Unit tests for money logic |
| Deploy | Cloudflare Pages (frontend) + Supabase cloud | Already used for ALDI Suits |

## 4. Data model (Postgres / Supabase)

All tables have `id uuid pk`, `user_id uuid` (Row Level Security: user sees only
own rows), `created_at`, `updated_at`. Money stored as **integer rupiah** (no floats).

- **accounts** — `name` (e.g. BCA, GoPay, Cash), `type` (bank | ewallet | cash | credit_card | paylater), `opening_balance`
- **categories** — `name`, `kind` (expense | income), `icon`, `is_default`
- **transactions** — `account_id`, `category_id`, `date`, `amount` (+ income / − expense), `merchant`, `note`, `source` (manual | screenshot), `import_id` (nullable)
- **debts** — `name` (e.g. KrediFazz), `lender` (Kredivo, SPayLater, …), `type` (installment | credit_card | paylater | personal), `principal`, `interest_note`, `status` (active | paid_off)
- **debt_installments** — `debt_id`, `due_date`, `amount`, `paid_at` (nullable), `paid_amount`, `transaction_id` (nullable link to the payment)
- **imports** — `storage_path` (screenshot), `status` (pending | parsed | confirmed | failed), `raw_result jsonb`, `error`
- **settings** — `monthly_living_cost_estimate`, `currency` = IDR

Odoo analogy: tables ≈ models, RLS policies ≈ record rules, Edge Function ≈ controller.

## 5. Features (MVP)

### F1. Auth
- Email magic link (Supabase Auth). Single user is fine.

### F2. Accounts & categories
- CRUD accounts; seed default categories (Makan, Transport, Tagihan, Belanja, Hiburan, Kesehatan, Cicilan, Lainnya).

### F3. Transactions
- List with filters (month, account, category), add/edit/delete manually.
- Monthly totals per category.

### F4. Screenshot import (the AI feature)
1. Upload one or more screenshots → stored in a private Supabase Storage bucket.
2. Edge Function `parse-screenshot` sends the image to the LLM with a strict
   JSON schema prompt: `[{date, merchant, amount, direction, suggested_category, confidence}]`.
3. Review screen: editable table, duplicates flagged (same date + amount + merchant
   already exists), low-confidence rows highlighted.
4. User confirms → rows inserted as transactions with `source = screenshot`.
- Never auto-save without the review step.

### F5. Debts & installments
- CRUD debts; generate installments (N months × amount × due day) or add manually.
- "Due this month" list with tick-to-pay (creates the payment transaction).
- Totals: remaining per debt, total remaining, paid this month.

### F5b. Calendar sync & payment reminders
- **Calendar feed (ICS):** each user gets a private, secret calendar URL
  (`/functions/v1/calendar/<secret-token>.ics`) served by an Edge Function.
  It lists every unpaid installment as an all-day event ("Bayar KrediFazz — Rp1.083.680")
  with built-in reminders (`VALARM`) 3 days and 1 day before the due date.
  Works with Google Calendar, Apple Calendar and Outlook via "Subscribe / Add by URL";
  paid installments disappear from the feed automatically.
- **Token management:** Settings page shows the URL, a "Copy link" button and
  "Regenerate link" (revokes the old one). Token stored hashed.
- **Email reminders (optional, toggle in Settings):** a scheduled Edge Function
  (Supabase cron, daily 07:00 WIB) emails a summary of installments due in 3 days
  and today. Email provider: Resend (free tier). Respect an on/off setting.
- Settings additions: `reminder_days_before int[]` (default `{3,1}`),
  `email_reminders_enabled bool`, `calendar_token_hash text`.
- Later (not v1): direct Google Calendar API sync via OAuth.

### F6. Dashboard
- Cash on hand (sum of account balances), spending this month by category (chart),
  upcoming installments (next 30 days).
- **Runway:** month-by-month simulation = cash − installments − living cost →
  "money lasts until <month>". Living cost = settings estimate, or 3-month average once data exists.

## 6. Milestones

| # | Milestone | Done when |
|---|---|---|
| M0 | Repo + tooling | Vite/React/TS/Tailwind runs; ESLint + Prettier; README; `.env.example`; CI runs lint + tests |
| M1 | Supabase setup | Tables + RLS via SQL migrations in `supabase/migrations`; auth works |
| M2 | Accounts, categories, manual transactions | CRUD + monthly list working |
| M3 | Debts & installments | Debt schedule, tick-to-pay, totals |
| M4 | Dashboard + runway | Charts and runway date shown |
| M4b | Calendar & reminders | ICS feed subscribed in Google Calendar shows due installments with reminders; optional daily email works |
| M5 | Screenshot import | Upload → parse → review → confirm, with duplicate check |
| M6 | Polish & deploy | Responsive, empty/loading/error states, deployed, README with screenshots |

Each milestone = its own branch + PR (good Git history for the portfolio).

## 7. Repo conventions

- Folders: `src/features/<feature>/` (components, hooks, api), `src/lib/` (supabase client, money utils), `supabase/` (migrations, functions).
- Money helpers in `src/lib/money.ts` with unit tests (format Rp, sum, runway calc).
- Conventional commits (`feat:`, `fix:`, `chore:`).
- **Commit messages and PR descriptions must not include AI attribution**
  (no `Co-Authored-By: Claude` trailer, no "Generated with Claude Code" line).
  The developer reviews and owns every commit.
- **Never commit:** `.env`, API keys, real screenshots, real personal financial data. Seed data must be fake.

## 8. Privacy & security

- The repo will be **public** on GitHub: use fake demo data only.
- RLS on every table; storage bucket private; LLM key only in Edge Function secrets.
- Screenshots may contain names/account numbers: delete the stored image after confirm (option) and never log raw images.

## 9. How we work (learning mode)

The developer wants to *understand* the code, not just ship it:
- Explain each new concept briefly, with an Odoo comparison when it helps.
- Prefer small steps: propose → developer reviews → implement → developer runs it.
- After each milestone, list 3 questions the developer should be able to answer
  about how that part works (interview prep).
- Don't add libraries beyond the stack above without asking.

## 10. First task for the coding assistant

Start with **M0**:
1. Scaffold Vite + React + TypeScript, add Tailwind, React Router, TanStack Query, Vitest.
2. Add ESLint/Prettier, `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`), `.gitignore`.
3. Create a simple layout (sidebar: Dashboard, Transactions, Debts, Import, Settings) with placeholder pages.
4. Write `README.md` (what/why, stack, how to run).
5. Add `src/lib/money.ts` (formatRupiah, sum) with tests.
6. Explain the folder structure and how to run dev/test, then stop for review.
