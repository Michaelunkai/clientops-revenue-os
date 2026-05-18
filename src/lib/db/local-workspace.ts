"use client";

import { initialWorkspace } from "./demo-workspace";
import type { ApprovalRequest, Client, Deliverable, EvidenceItem, Report, WorkspaceState } from "./models";
import { buildReport } from "../reports/report-builder";

const key = "clientops-revenue-os-workspace-v1";

export function loadWorkspace(): WorkspaceState {
  if (typeof window === "undefined") return initialWorkspace;
  const stored = window.localStorage.getItem(key);
  if (!stored) return initialWorkspace;
  try {
    return JSON.parse(stored) as WorkspaceState;
  } catch {
    return initialWorkspace;
  }
}

export function saveWorkspace(state: WorkspaceState) {
  window.localStorage.setItem(key, JSON.stringify(state));
}

export function createClient(state: WorkspaceState, input: Pick<Client, "name" | "industry" | "contactName" | "billingEmail" | "monthlyRetainer">): WorkspaceState {
  const id = `client_${crypto.randomUUID()}`;
  const client: Client = {
    ...input,
    id,
    organizationId: state.organization.id,
    status: "active",
    health: "stable",
    website: "",
    notes: "Created from the live app workspace.",
    portalSlug: input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || id,
    portalEnabled: true,
    createdAt: new Date().toISOString(),
  };
  return { ...state, clients: [client, ...state.clients] };
}

export function createDeliverable(
  state: WorkspaceState,
  input: Pick<Deliverable, "clientId" | "title" | "description" | "dueDate" | "valueEstimate">,
): WorkspaceState {
  const deliverable: Deliverable = {
    ...input,
    id: `deliv_${crypto.randomUUID()}`,
    organizationId: state.organization.id,
    stage: "in_progress",
    priority: "high",
    internalNotes: "Created from the live delivery pipeline.",
    clientSummary: input.description,
    createdAt: new Date().toISOString(),
  };
  return { ...state, deliverables: [deliverable, ...state.deliverables] };
}

export function addEvidence(state: WorkspaceState, clientId: string, deliverableId: string | undefined, label: string): WorkspaceState {
  const evidence: EvidenceItem = {
    id: `ev_${crypto.randomUUID()}`,
    organizationId: state.organization.id,
    clientId,
    deliverableId,
    type: "manual",
    label,
    summary: "Manual delivery proof added by the operator.",
    internalOnly: false,
    createdAt: new Date().toISOString(),
  };
  return { ...state, evidence: [evidence, ...state.evidence] };
}

export function requestApproval(state: WorkspaceState, clientId: string, deliverableId: string | undefined): WorkspaceState {
  const client = state.clients.find((item) => item.id === clientId);
  const approval: ApprovalRequest = {
    id: `approval_${crypto.randomUUID()}`,
    organizationId: state.organization.id,
    clientId,
    deliverableId,
    title: `Approval requested from ${client?.name ?? "client"}`,
    description: "Please approve this delivery item or request changes through the portal.",
    requestedFrom: client?.contactName ?? "Client contact",
    status: "requested",
    dueDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    createdAt: new Date().toISOString(),
  };
  return { ...state, approvals: [approval, ...state.approvals] };
}

export function respondToApproval(state: WorkspaceState, approvalId: string, status: "approved" | "changes_requested", comment: string): WorkspaceState {
  return {
    ...state,
    approvals: state.approvals.map((item) => (item.id === approvalId ? { ...item, status, clientComment: comment } : item)),
  };
}

export function generateReport(state: WorkspaceState, clientId: string): WorkspaceState {
  const report: Report = buildReport(state, clientId);
  return { ...state, reports: [report, ...state.reports] };
}

export function publishReport(state: WorkspaceState, reportId: string): WorkspaceState {
  return {
    ...state,
    reports: state.reports.map((report) => (report.id === reportId ? { ...report, status: "published" } : report)),
  };
}
