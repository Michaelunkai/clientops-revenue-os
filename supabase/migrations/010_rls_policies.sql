alter table organizations enable row level security;
alter table profiles enable row level security;
alter table memberships enable row level security;
alter table clients enable row level security;
alter table client_contacts enable row level security;
alter table deliverables enable row level security;
alter table evidence_items enable row level security;
alter table approval_requests enable row level security;
alter table approval_events enable row level security;
alter table revenue_ledger_entries enable row level security;
alter table stripe_customers enable row level security;
alter table subscriptions enable row level security;
alter table stripe_events enable row level security;
alter table integrations enable row level security;
alter table integration_accounts enable row level security;
alter table integration_sync_runs enable row level security;
alter table github_repositories enable row level security;
alter table github_pull_requests enable row level security;
alter table github_commits enable row level security;
alter table github_issues enable row level security;
alter table netlify_sites enable row level security;
alter table netlify_deploys enable row level security;
alter table external_tasks enable row level security;
alter table reports enable row level security;
alter table report_sections enable row level security;
alter table client_portal_users enable row level security;
alter table client_portal_links enable row level security;
alter table audit_events enable row level security;

create or replace function is_org_member(org_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships m where m.organization_id = org_id and m.user_id = auth.uid());
$$;

create or replace function has_org_role(org_id uuid, allowed membership_role[])
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from memberships m where m.organization_id = org_id and m.user_id = auth.uid() and m.role = any(allowed));
$$;

create policy organizations_member_read on organizations for select using (is_org_member(id));
create policy organizations_owner_update on organizations for update using (has_org_role(id, array['owner','admin']::membership_role[]));
create policy profiles_own_read on profiles for select using (id = auth.uid());
create policy profiles_own_update on profiles for update using (id = auth.uid());
create policy memberships_member_read on memberships for select using (is_org_member(organization_id));

create policy tenant_read_clients on clients for select using (is_org_member(organization_id));
create policy tenant_manage_clients on clients for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_contacts on client_contacts for select using (is_org_member(organization_id));
create policy tenant_manage_contacts on client_contacts for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_deliverables on deliverables for select using (is_org_member(organization_id));
create policy tenant_manage_deliverables on deliverables for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_evidence on evidence_items for select using (is_org_member(organization_id));
create policy tenant_manage_evidence on evidence_items for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_approvals on approval_requests for select using (is_org_member(organization_id));
create policy tenant_manage_approvals on approval_requests for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_reports on reports for select using (is_org_member(organization_id) or status = 'published');
create policy tenant_manage_reports on reports for all using (has_org_role(organization_id, array['owner','admin','operator']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','operator']::membership_role[]));

create policy tenant_read_portal_links on client_portal_links for select using (is_org_member(organization_id) or visibility = 'shared_link');

create policy tenant_read_revenue on revenue_ledger_entries for select using (has_org_role(organization_id, array['owner','admin','billing_manager']::membership_role[]));
create policy tenant_manage_revenue on revenue_ledger_entries for all using (has_org_role(organization_id, array['owner','admin','billing_manager']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin','billing_manager']::membership_role[]));

create policy tenant_read_integrations on integrations for select using (is_org_member(organization_id));
create policy tenant_manage_integrations on integrations for all using (has_org_role(organization_id, array['owner','admin']::membership_role[])) with check (has_org_role(organization_id, array['owner','admin']::membership_role[]));

create policy tenant_read_audit on audit_events for select using (has_org_role(organization_id, array['owner','admin']::membership_role[]));
