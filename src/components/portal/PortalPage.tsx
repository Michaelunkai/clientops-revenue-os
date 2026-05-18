"use client";

import Link from "next/link";
import { useState } from "react";
import { loadWorkspace, respondToApproval, saveWorkspace } from "@/lib/db/local-workspace";
import type { WorkspaceState } from "@/lib/db/models";
import { buildReport } from "@/lib/reports/report-builder";
import { dateLabel } from "@/lib/utils/format";

export function PortalPage({ portalSlug }: { portalSlug: string }) {
  const [state] = useState<WorkspaceState>(() => loadWorkspace());
  const client = state.clients.find((item) => item.portalSlug === portalSlug) ?? state.clients[0];
  const report =
    state.reports.find((item) => item.clientId === client.id && item.status === "published") ??
    buildReport(state, client.id, "Current month", `portal_preview_${client.id}`);
  const approvals = state.approvals.filter((item) => item.clientId === client.id);

  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <header className="portal-header">
          <div>
            <span className="status">client portal</span>
            <h1>{client.name}</h1>
            <p>{state.organization.name} delivery workspace</p>
          </div>
          <Link href="/dashboard" className="button dark">
            Operator dashboard
          </Link>
        </header>
        <section className="print-section">
          <h2>Current report</h2>
          <p>{report.executiveSummary}</p>
          <Link href={`/portal/${client.portalSlug}/report/${report.id}`}>Open printable report</Link>
        </section>
        <section className="print-section">
          <h2>Open approvals</h2>
          {approvals.map((approval) => (
            <article className="card" key={approval.id}>
              <span className="status">{approval.status}</span>
              <h3>{approval.title}</h3>
              <p>{approval.description}</p>
              <p>Due {dateLabel(approval.dueDate)}</p>
              <Link href={`/portal/${client.portalSlug}/approval/${approval.id}`}>Respond</Link>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export function ApprovalPortalPage({ approvalId }: { approvalId: string }) {
  const [state, setState] = useState<WorkspaceState>(() => loadWorkspace());
  const approval = state.approvals.find((item) => item.id === approvalId) ?? state.approvals[0];

  function respond(status: "approved" | "changes_requested") {
    const next = respondToApproval(state, approval.id, status, status === "approved" ? "Approved from portal." : "Changes requested from portal.");
    setState(next);
    saveWorkspace(next);
  }

  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <span className="status">{approval.status}</span>
        <h1>{approval.title}</h1>
        <p>{approval.description}</p>
        <div className="cta-row">
          <button className="button primary" onClick={() => respond("approved")}>
            Approve delivery
          </button>
          <button className="button dark" onClick={() => respond("changes_requested")}>
            Request changes
          </button>
        </div>
      </section>
    </main>
  );
}
