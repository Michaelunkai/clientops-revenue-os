"use client";

import Link from "next/link";
import { useState } from "react";
import { loadWorkspace } from "@/lib/db/local-workspace";
import type { WorkspaceState } from "@/lib/db/models";
import { buildReport } from "@/lib/reports/report-builder";
import { dateLabel } from "@/lib/utils/format";

export function ReportPage({ reportId }: { reportId: string }) {
  const [state] = useState<WorkspaceState>(() => loadWorkspace());
  const report = state.reports.find((item) => item.id === reportId) ?? buildReport(state, state.clients[0].id, "Current month", reportId);
  const client = state.clients.find((item) => item.id === report.clientId) ?? state.clients[0];

  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <header className="portal-header">
          <div>
            <span className="status">{report.status}</span>
            <h1>{report.title}</h1>
            <p>
              {client.name} · {report.period} · Generated {dateLabel(report.createdAt)}
            </p>
          </div>
          <Link href={`/portal/${client.portalSlug}`} className="button dark">
            Back to portal
          </Link>
        </header>
        <section className="print-section">
          <h2>Executive summary</h2>
          <p>{report.executiveSummary}</p>
        </section>
        {report.sections.map((section) => (
          <section className="print-section" key={section.heading}>
            <h2>{section.heading}</h2>
            <p style={{ whiteSpace: "pre-wrap" }}>{section.body}</p>
          </section>
        ))}
      </section>
    </main>
  );
}
