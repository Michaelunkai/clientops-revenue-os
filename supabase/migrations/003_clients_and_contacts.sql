create table clients (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  created_by uuid references auth.users(id),
  name text not null,
  status client_status not null default 'active',
  health client_health not null default 'stable',
  industry text not null default '',
  website text,
  billing_email text,
  monthly_retainer numeric(12,2) not null default 0,
  notes text not null default '',
  portal_slug text not null unique default encode(gen_random_bytes(18), 'hex'),
  portal_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table client_contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  created_by uuid references auth.users(id),
  name text not null,
  email text not null,
  role text,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger clients_updated_at before update on clients for each row execute function set_updated_at();
create trigger client_contacts_updated_at before update on client_contacts for each row execute function set_updated_at();
