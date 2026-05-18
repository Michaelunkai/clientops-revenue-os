# Architecture

ClientOps Revenue OS uses Next.js App Router for marketing pages, authenticated workspace pages, public portal pages, and API routes. The app has a local workspace adapter for immediate testing and Supabase-ready server/client helpers for production auth and database persistence.

Core boundaries:

- UI pages render the operational workspace.
- API routes own Stripe, report, approval, and integration contracts.
- Supabase migrations own the production schema and RLS model.
- Billing logic stays server-side.
- Provider integrations are credential-gated until OAuth credentials are supplied.

The highest-value production upgrade is replacing local workspace reads/writes with Supabase CRUD functions while preserving the same domain models and tests.
