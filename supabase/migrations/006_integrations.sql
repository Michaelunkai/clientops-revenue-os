create table integrations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  provider integration_provider not null,
  status integration_status not null default 'disabled',
  scopes text[] not null default '{}',
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, provider)
);

create table integration_accounts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  integration_id uuid not null references integrations(id) on delete cascade,
  external_account_id text,
  encrypted_access_token text,
  encrypted_refresh_token text,
  token_expires_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table integration_sync_runs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  integration_id uuid not null references integrations(id) on delete cascade,
  status text not null,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  summary text,
  error_code text
);

create table github_repositories (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, client_id uuid references clients(id), full_name text not null, html_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table github_pull_requests (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, repository_id uuid references github_repositories(id) on delete cascade, number integer not null, title text not null, html_url text, state text, merged_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table github_commits (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, repository_id uuid references github_repositories(id) on delete cascade, sha text not null, message text not null, html_url text, authored_at timestamptz, created_at timestamptz not null default now());
create table github_issues (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, repository_id uuid references github_repositories(id) on delete cascade, number integer not null, title text not null, html_url text, state text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table netlify_sites (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, client_id uuid references clients(id), site_id text not null, name text not null, production_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table netlify_deploys (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, site_id uuid references netlify_sites(id) on delete cascade, deploy_id text not null, deploy_url text, state text, commit_sha text, deployed_at timestamptz, created_at timestamptz not null default now());
create table external_tasks (id uuid primary key default gen_random_uuid(), organization_id uuid not null references organizations(id) on delete cascade, client_id uuid references clients(id), provider integration_provider not null, external_id text not null, title text not null, status text, url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());

create trigger integrations_updated_at before update on integrations for each row execute function set_updated_at();
create trigger integration_accounts_updated_at before update on integration_accounts for each row execute function set_updated_at();
