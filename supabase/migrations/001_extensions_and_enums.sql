create extension if not exists pgcrypto;

create type membership_role as enum ('owner','admin','operator','billing_manager','client_viewer');
create type client_status as enum ('active','paused','at_risk','churned','prospect');
create type client_health as enum ('excellent','stable','watch','at_risk','critical');
create type deliverable_stage as enum ('intake','scoped','in_progress','waiting_on_client','needs_approval','delivered','reported','paid_closed','archived');
create type deliverable_priority as enum ('low','medium','high','urgent');
create type approval_status as enum ('draft','requested','approved','changes_requested','expired','cancelled');
create type evidence_type as enum ('github_commit','github_pr','github_issue','netlify_deploy','task','document','screenshot','note','invoice','payment','manual');
create type revenue_entry_type as enum ('retainer','project_fee','invoice','payment','refund','credit','upsell','at_risk','writeoff');
create type subscription_tier as enum ('free','pro','agency','enterprise');
create type subscription_status as enum ('trialing','active','past_due','canceled','incomplete','incomplete_expired','unpaid');
create type integration_provider as enum ('stripe','github','netlify','todoist','linear','gmail','google_calendar');
create type integration_status as enum ('connected','needs_reauth','failing','disabled');
create type report_status as enum ('draft','published','archived');
create type portal_visibility as enum ('private','shared_link','authenticated_client');
create type audit_action as enum ('created','updated','deleted','approved','rejected','published','synced','billed','login','logout');

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;
