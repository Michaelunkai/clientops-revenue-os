create table reports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  created_by uuid references auth.users(id),
  title text not null,
  period text not null,
  status report_status not null default 'draft',
  shared_slug text unique default encode(gen_random_bytes(18), 'hex'),
  executive_summary text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table report_sections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  report_id uuid not null references reports(id) on delete cascade,
  heading text not null,
  body text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table client_portal_users (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table client_portal_links (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  visibility portal_visibility not null default 'shared_link',
  slug text not null unique default encode(gen_random_bytes(18), 'hex'),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger reports_updated_at before update on reports for each row execute function set_updated_at();
create trigger client_portal_users_updated_at before update on client_portal_users for each row execute function set_updated_at();
create trigger client_portal_links_updated_at before update on client_portal_links for each row execute function set_updated_at();
