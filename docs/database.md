# Database

The Supabase schema is organized around tenant isolation:

- `organizations`, `profiles`, and `memberships` define workspace access.
- `clients` and `client_contacts` store real customer records.
- `deliverables`, `evidence_items`, `approval_requests`, and `approval_events` store delivery operations.
- `revenue_ledger_entries`, `stripe_customers`, `subscriptions`, and `stripe_events` store billing state.
- `integrations`, provider tables, and sync logs store external workflow proof.
- `reports`, `report_sections`, and portal tables publish client-safe output.
- `audit_events` records important business actions.

RLS policies require organization membership for tenant data, role checks for mutations, and explicit published/shared state for portal-safe reads.
