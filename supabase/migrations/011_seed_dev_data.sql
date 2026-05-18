insert into organizations (id, name, plan) values ('00000000-0000-0000-0000-000000000001', 'Northstar Client Operations', 'free')
on conflict do nothing;

insert into clients (id, organization_id, name, status, health, industry, billing_email, monthly_retainer, notes, portal_slug)
values ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000001', 'Atlas Dental Group', 'active', 'stable', 'Healthcare', 'billing@atlas.example', 2400, 'Fictional seed client for local development only.', 'atlas-dental-group')
on conflict do nothing;
