create table deliverables (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  created_by uuid references auth.users(id),
  title text not null,
  description text not null default '',
  stage deliverable_stage not null default 'intake',
  priority deliverable_priority not null default 'medium',
  due_date date,
  value_estimate numeric(12,2) not null default 0,
  internal_notes text not null default '',
  client_summary text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table evidence_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  deliverable_id uuid references deliverables(id) on delete set null,
  created_by uuid references auth.users(id),
  type evidence_type not null default 'manual',
  label text not null,
  url text,
  summary text not null default '',
  source_provider integration_provider,
  source_external_id text,
  internal_only boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table approval_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  deliverable_id uuid references deliverables(id) on delete set null,
  created_by uuid references auth.users(id),
  title text not null,
  description text not null default '',
  requested_from text,
  status approval_status not null default 'draft',
  due_date date,
  client_comment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table approval_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  approval_id uuid not null references approval_requests(id) on delete cascade,
  actor_email text,
  status approval_status not null,
  comment text,
  created_at timestamptz not null default now()
);

create trigger deliverables_updated_at before update on deliverables for each row execute function set_updated_at();
create trigger evidence_items_updated_at before update on evidence_items for each row execute function set_updated_at();
create trigger approval_requests_updated_at before update on approval_requests for each row execute function set_updated_at();
