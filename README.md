# ClientOps Revenue OS

[Live production URL](https://clientops-revenue-os-michaelunkai.netlify.app) · [GitHub repository](https://github.com/Michaelunkai/clientops-revenue-os)

ClientOps Revenue OS is a client operations and revenue workspace for agencies, consultants, freelancers, and technical service providers. It helps you manage real clients, retainers, deliverables, approvals, evidence, reports, client portals, Stripe billing, and integration-ready workflow proof from one place.

## What This Project Is

Most agencies lose operational truth across Stripe, GitHub, Netlify, task tools, email, docs, and chat. ClientOps turns that scattered activity into a weekly operating system:

- Create real client records.
- Track real delivery work.
- Attach evidence.
- Request approvals.
- Generate client-ready reports.
- Publish a portal.
- Monitor revenue and billing risk.
- Upgrade through Stripe when credentials are configured.
- Connect GitHub and Netlify through credential-gated integration routes.

The app includes local no-credential mode so the full product can be tested immediately, while the production architecture is ready for Supabase Auth/Postgres/RLS and Stripe Billing.

## Who It Is For

- AI automation agencies.
- Web development agencies.
- Freelance developers.
- Fractional CTOs.
- SaaS implementation consultants.
- No-code/low-code operators.
- B2B service providers selling retainers.

## How To Use The App

1. Open the live app or run it locally.
2. Click **Start free**.
3. Continue to the workspace. If Supabase credentials are configured, this becomes real Supabase Auth. Without credentials, the app uses local workspace mode for safe testing.
4. Open **Clients** and create a client with contact and retainer details.
5. Open **Deliverables** and create client work.
6. Attach evidence to the deliverable.
7. Request approval.
8. Open **Reports** and generate a report from the current workspace records.
9. Publish the report to the portal.
10. Open the client portal and review client-visible proof.
11. Open **Pricing** to test the Stripe checkout route. Without Stripe env vars it returns a safe fallback; with Stripe env vars it creates a subscription Checkout Session.

## Architecture

```mermaid
flowchart LR
  User["Agency operator"] --> Next["Next.js App Router"]
  Client["Client portal visitor"] --> Portal["Portal routes"]
  Next --> Local["Local workspace mode"]
  Next --> Supabase["Supabase Auth + Postgres + RLS"]
  Next --> Stripe["Stripe Checkout + Billing Portal + Webhooks"]
  Next --> GitHub["GitHub evidence integration gate"]
  Next --> Netlify["Netlify deploy proof integration gate"]
  Supabase --> Reports["Report generation"]
  Stripe --> Revenue["Revenue ledger"]
  GitHub --> Evidence["Evidence timeline"]
  Netlify --> Evidence
  Reports --> Portal
```

## Tech Stack

- Next.js App Router.
- React.
- TypeScript.
- Supabase SSR/client helpers.
- Supabase Postgres migrations and RLS policies.
- Stripe Checkout, Billing Portal, and webhook routes.
- Zod validation.
- Vitest.
- Playwright.
- Netlify deployment.

## Routes

- `/` marketing homepage.
- `/pricing` pricing and checkout path.
- `/login`, `/signup`, `/reset-password`.
- `/onboarding`, `/dashboard`, `/clients`, `/deliverables`, `/approvals`, `/revenue`, `/reports`.
- `/portal/:portalSlug`, `/portal/:portalSlug/report/:reportId`, `/portal/:portalSlug/approval/:approvalId`.
- `/settings`, `/settings/billing`, `/settings/integrations`, `/settings/team`.
- `/api/health`.
- `/api/stripe/create-checkout-session`, `/api/stripe/create-billing-portal`, `/api/stripe/webhook`.
- `/api/integrations/github/*`, `/api/integrations/netlify/*`.

## Supabase Setup

1. Create a Supabase project.
2. Run the SQL files in `supabase/migrations` in order.
3. Add the values to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL="..."
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
SUPABASE_URL="..."
SUPABASE_ANON_KEY="..."
SUPABASE_SERVICE_ROLE_KEY="..."
```

RLS is included for tenant tables. Users read data through memberships, operators manage delivery records, billing managers manage revenue records, and public portal reads are restricted to explicitly shareable content.

## Stripe Setup

1. Create Stripe products for Pro and Agency.
2. Create monthly prices for `$29` and `$99`.
3. Add the values to `.env.local`:

```env
STRIPE_SECRET_KEY="..."
STRIPE_WEBHOOK_SECRET="..."
STRIPE_PRICE_PRO_MONTHLY="..."
STRIPE_PRICE_AGENCY_MONTHLY="..."
SITE_URL="http://localhost:3000"
```

Without these variables, checkout returns a safe `lead_capture_fallback` response. The app does not claim live billing unless Stripe is configured and tested.

## GitHub And Netlify Integrations

The integration routes and UI are credential-gated:

- GitHub: add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and optional `GITHUB_WEBHOOK_SECRET`.
- Netlify: add `NETLIFY_CLIENT_ID` and `NETLIFY_CLIENT_SECRET`.

Until credentials are configured, the app reports setup-required states instead of pretending to be connected.

## Local Development

```powershell
cd F:\study\projects\saas\clientops-revenue-os
npm install
npm run dev
```

Open:

`http://127.0.0.1:3000`

## Testing

```powershell
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run test:e2e
```

Full verification:

```powershell
npm run verify
```

Live E2E after deployment:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://clientops-revenue-os-michaelunkai.netlify.app"
npm run test:e2e
```

## Deployment

```powershell
npm run build
npx netlify-cli deploy --prod --site-name clientops-revenue-os-michaelunkai --json
```

If Netlify CLI has global install issues, use `npx netlify-cli`.

## Security Notes

- Do not commit `.env` or `.env.local`.
- Service role keys are server-only.
- Stripe secret keys are server-only.
- Provider tokens must be stored server-side only.
- Tenant isolation depends on Supabase RLS.
- Portal links expose only portal-safe data.
- Webhooks verify Stripe signatures when configured.

## Current Credential Status

This repository ships with real implementation boundaries and no secrets. Supabase, Stripe, GitHub, and Netlify provider credentials must be configured by the operator before production customer data and live billing are used.

## Verification Proof

Latest verified production URL:

`https://clientops-revenue-os-michaelunkai.netlify.app`

Initial verified Netlify deploy:

`6a0b52f6e4ba19c0496868fe`

Local verification passed:

- `npm run lint`
- `npm run typecheck`
- `npm run test:run` with 10 unit/integration tests passing.
- `npm run build`
- `npm run test:e2e` with 18 Playwright tests passing across desktop Chromium and mobile emulation.
- `npm audit --audit-level=moderate --omit=dev` with 0 vulnerabilities.

Production verification passed:

- Homepage returned HTTP 200.
- `/api/health` returned HTTP 200 and safe service status.
- Live Playwright E2E passed 18/18 tests against the production URL.

## Roadmap

- Complete Supabase-backed CRUD wiring beyond the local workspace adapter.
- Add OAuth token encryption helpers.
- Add Todoist/Linear task import.
- Add PDF export.
- Add email sending for published reports.
- Add team invitations.
- Add SSO-ready enterprise settings.

## Copyright

Copyright 2026. Built as a public B2B SaaS project by Michaelunkai.
