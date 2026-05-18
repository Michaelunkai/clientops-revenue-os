# Security

Security rules:

- Never expose Supabase service role keys in browser code.
- Never expose Stripe secret keys in browser code.
- Never commit provider access tokens.
- Enforce authorization server-side.
- Use Supabase RLS as the final tenant-isolation boundary.
- Verify Stripe webhook signatures.
- Store OAuth tokens server-side only.
- Hide internal notes from client portal routes.
- Keep public portal links unguessable and scoped.

Before publishing, run a secret scan for `sk_`, `ghp_`, `gho_`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `client_secret`, `access_token`, `refresh_token`, `password`, and `secret`.
