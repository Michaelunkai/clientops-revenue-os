import type { Client, Deliverable, EvidenceItem, Report, WorkspaceState } from "../db/models";
import { currency } from "../utils/format";

export function calculateRevenueAtRisk(state: WorkspaceState) {
  const riskyClientIds = new Set(
    state.clients.filter((client) => client.health === "at_risk" || client.health === "critical").map((client) => client.id),
  );
  return state.clients.filter((client) => riskyClientIds.has(client.id)).reduce((sum, client) => sum + client.monthlyRetainer, 0);
}

export function calculateMrr(state: WorkspaceState) {
  return state.clients
    .filter((client) => client.status === "active")
    .reduce((sum, client) => sum + client.monthlyRetainer, 0);
}

export function clientHealthScore(client: Client, deliverables: Deliverable[]) {
  const open = deliverables.filter((item) => item.clientId === client.id && !["reported", "paid_closed", "archived"].includes(item.stage));
  const waiting = open.filter((item) => item.stage === "waiting_on_client" || item.stage === "needs_approval").length;
  const base = client.health === "excellent" ? 96 : client.health === "stable" ? 82 : client.health === "watch" ? 68 : 48;
  return Math.max(0, Math.min(100, base - waiting * 8));
}

export function buildReport(state: WorkspaceState, clientId: string, period = "Current month", stableId?: string): Report {
  const client = state.clients.find((item) => item.id === clientId);
  if (!client) throw new Error("Client not found");

  const deliverables = state.deliverables.filter((item) => item.clientId === clientId);
  const visibleEvidence = state.evidence.filter((item) => item.clientId === clientId && !item.internalOnly);
  const approvals = state.approvals.filter((item) => item.clientId === clientId);
  const completed = deliverables.filter((item) => ["delivered", "reported", "paid_closed", "needs_approval"].includes(item.stage));
  const value = deliverables.reduce((sum, item) => sum + item.valueEstimate, 0);

  return {
    id: stableId ?? `report_${Date.now()}`,
    organizationId: state.organization.id,
    clientId,
    title: `${client.name} delivery and revenue report`,
    period,
    status: "draft",
    executiveSummary: `${client.name} has ${completed.length} delivery items ready or completed, ${visibleEvidence.length} client-visible evidence records, and ${currency(value)} in tracked delivery value.`,
    sections: [
      { heading: "Work completed", body: completed.map((item) => `${item.title}: ${item.clientSummary}`).join("\n") || "No completed work in this period yet." },
      { heading: "Evidence", body: formatEvidence(visibleEvidence) },
      { heading: "Approvals", body: approvals.map((item) => `${item.title}: ${item.status}`).join("\n") || "No approvals requested yet." },
      { heading: "Value delivered", body: `${currency(value)} in estimated delivery value supports a ${currency(client.monthlyRetainer)} monthly retainer.` },
      { heading: "Next actions", body: "Close open approvals, publish the final report to the portal, and confirm next-month priorities." },
    ],
    createdAt: stableId ? "2026-05-18T00:00:00.000Z" : new Date().toISOString(),
  };
}

function formatEvidence(evidence: EvidenceItem[]) {
  return evidence.map((item) => `${item.label}: ${item.summary}`).join("\n") || "No client-visible evidence attached yet.";
}
