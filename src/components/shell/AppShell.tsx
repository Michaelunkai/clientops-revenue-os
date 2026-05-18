"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { plans } from "@/lib/billing/plans";
import {
  addEvidence,
  createClient,
  createDeliverable,
  generateReport,
  loadWorkspace,
  publishReport,
  requestApproval,
  respondToApproval,
  saveWorkspace,
} from "@/lib/db/local-workspace";
import type { WorkspaceState } from "@/lib/db/models";
import { buildReport, calculateMrr, calculateRevenueAtRisk, clientHealthScore } from "@/lib/reports/report-builder";
import { currency, dateLabel, titleCase } from "@/lib/utils/format";

type View =
  | "onboarding"
  | "dashboard"
  | "clients"
  | "deliverables"
  | "approvals"
  | "revenue"
  | "reports"
  | "settings"
  | "billing"
  | "integrations"
  | "team";

export function AppShell({ view = "dashboard" }: { view?: View }) {
  const [state, setState] = useState<WorkspaceState>(() => loadWorkspace());
  const [message, setMessage] = useState("Local workspace loaded. Connect Supabase to persist across devices.");

  useEffect(() => {
    saveWorkspace(state);
  }, [state]);

  const stats = useMemo(
    () => ({
      clients: state.clients.length,
      mrr: calculateMrr(state),
      risk: calculateRevenueAtRisk(state),
      approvals: state.approvals.filter((item) => item.status === "requested").length,
      reports: state.reports.filter((item) => item.status === "draft").length,
    }),
    [state],
  );

  function update(next: WorkspaceState, nextMessage: string) {
    setState(next);
    setMessage(nextMessage);
  }

  return (
    <main className="app-shell">
      <div className="app-layout">
        <aside className="sidebar">
          <Link className="brand" href="/">
            <span className="brand-mark">CO</span>
            <span>ClientOps</span>
          </Link>
          <nav className="side-nav" aria-label="Workspace navigation">
            <Link href="/onboarding">Onboarding</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/clients">Clients</Link>
            <Link href="/deliverables">Deliverables</Link>
            <Link href="/approvals">Approvals</Link>
            <Link href="/revenue">Revenue</Link>
            <Link href="/reports">Reports</Link>
            <Link href="/settings">Settings</Link>
          </nav>
          <div className="notice" style={{ marginTop: 18 }}>
            {message}
          </div>
        </aside>
        <section className="workspace-panel">
          <div className="page-title-row">
            <div>
              <span className="status">{state.organization.plan} plan</span>
              <h1>{pageTitle(view)}</h1>
            </div>
            <Link href="/pricing" className="button dark">
              Upgrade
            </Link>
          </div>

          {view === "onboarding" && <Onboarding state={state} />}
          {view === "dashboard" && <Dashboard state={state} stats={stats} />}
          {view === "clients" && <Clients state={state} update={update} />}
          {view === "deliverables" && <Deliverables state={state} update={update} />}
          {view === "approvals" && <Approvals state={state} update={update} />}
          {view === "revenue" && <Revenue state={state} stats={stats} />}
          {view === "reports" && <Reports state={state} update={update} />}
          {(view === "settings" || view === "billing" || view === "integrations" || view === "team") && (
            <Settings view={view} />
          )}
        </section>
      </div>
    </main>
  );
}

function pageTitle(view: View) {
  return {
    onboarding: "Launch checklist",
    dashboard: "Revenue command center",
    clients: "Clients",
    deliverables: "Delivery pipeline",
    approvals: "Approval center",
    revenue: "Revenue ledger",
    reports: "Reports",
    settings: "Settings",
    billing: "Billing",
    integrations: "Integrations",
    team: "Team",
  }[view];
}

type DashboardStats = {
  clients: number;
  mrr: number;
  risk: number;
  approvals: number;
  reports: number;
};

function Dashboard({ state, stats }: { state: WorkspaceState; stats: DashboardStats }) {
  return (
    <div className="stack">
      <MetricGrid stats={stats} />
      <div className="two-col">
        <div className="card">
          <h2>Next actions</h2>
          <ul className="list-clean">
            <li>Close {stats.approvals} approval requests.</li>
            <li>Publish {stats.reports} draft reports.</li>
            <li>Connect Stripe, GitHub, and Netlify credentials for live sync.</li>
          </ul>
        </div>
        <div className="card">
          <h2>Recent evidence</h2>
          {state.evidence.slice(0, 4).map((item) => (
            <p key={item.id}>
              <strong>{item.label}</strong>: {item.summary}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricGrid({ stats }: { stats: DashboardStats }) {
  return (
    <div className="data-grid">
      <div className="metric">
        <span>Clients</span>
        <strong>{stats.clients}</strong>
      </div>
      <div className="metric">
        <span>MRR</span>
        <strong>{currency(stats.mrr)}</strong>
      </div>
      <div className="metric">
        <span>At-risk revenue</span>
        <strong>{currency(stats.risk)}</strong>
      </div>
      <div className="metric">
        <span>Open approvals</span>
        <strong>{stats.approvals}</strong>
      </div>
    </div>
  );
}

function Onboarding({ state }: { state: WorkspaceState }) {
  const steps = [
    ["Create organization", true],
    ["Add first client", state.clients.length > 0],
    ["Create first deliverable", state.deliverables.length > 0],
    ["Attach evidence", state.evidence.length > 0],
    ["Request approval", state.approvals.length > 0],
    ["Generate report", state.reports.length > 0],
  ] as const;
  return (
    <div className="grid-3">
      {steps.map(([step, done]) => (
        <article className="card" key={step}>
          <span className="status">{done ? "complete" : "next"}</span>
          <h3>{step}</h3>
          <p>{done ? "This step has real workspace data." : "Complete this to make the workspace operational."}</p>
        </article>
      ))}
    </div>
  );
}

function Clients({ state, update }: { state: WorkspaceState; update: (state: WorkspaceState, message: string) => void }) {
  return (
    <div className="stack">
      <form
        className="card form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          update(
            createClient(state, {
              name: String(form.get("name")),
              industry: String(form.get("industry")),
              contactName: String(form.get("contactName")),
              billingEmail: String(form.get("billingEmail")),
              monthlyRetainer: Number(form.get("monthlyRetainer")),
            }),
            "Client created and saved to this workspace.",
          );
          event.currentTarget.reset();
        }}
      >
        <Field name="name" label="Client name" required />
        <Field name="industry" label="Industry" required />
        <Field name="contactName" label="Main contact" required />
        <Field name="billingEmail" label="Billing email" type="email" required />
        <Field name="monthlyRetainer" label="Monthly retainer" type="number" required />
        <button className="button dark" type="submit">
          Create real client
        </button>
      </form>
      <table className="table">
        <thead>
          <tr>
            <th>Client</th>
            <th>Health</th>
            <th>Retainer</th>
            <th>Portal</th>
          </tr>
        </thead>
        <tbody>
          {state.clients.map((client) => (
            <tr key={client.id}>
              <td>
                <Link href={`/clients/${client.id}`}>{client.name}</Link>
              </td>
              <td>{clientHealthScore(client, state.deliverables)}</td>
              <td>{currency(client.monthlyRetainer)}</td>
              <td>
                <Link href={`/portal/${client.portalSlug}`}>Open portal</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Deliverables({ state, update }: { state: WorkspaceState; update: (state: WorkspaceState, message: string) => void }) {
  return (
    <div className="stack">
      <form
        className="card form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          update(
            createDeliverable(state, {
              clientId: String(form.get("clientId")),
              title: String(form.get("title")),
              description: String(form.get("description")),
              dueDate: String(form.get("dueDate")),
              valueEstimate: Number(form.get("valueEstimate")),
            }),
            "Deliverable created and tied to the selected client.",
          );
          event.currentTarget.reset();
        }}
      >
        <SelectClient state={state} />
        <Field name="title" label="Deliverable title" required />
        <Field name="description" label="Client-visible summary" required />
        <Field name="dueDate" label="Due date" type="date" required />
        <Field name="valueEstimate" label="Value estimate" type="number" required />
        <button className="button dark" type="submit">
          Create deliverable
        </button>
      </form>
      <div className="grid-3">
        {state.deliverables.map((item) => (
          <article className="card" key={item.id}>
            <span className="status">{titleCase(item.stage)}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>
              <strong>{currency(item.valueEstimate)}</strong> due {dateLabel(item.dueDate)}
            </p>
            <button
              className="button dark"
              onClick={() => update(addEvidence(state, item.clientId, item.id, `Evidence for ${item.title}`), "Evidence attached to deliverable.")}
            >
              Add evidence
            </button>
            <button
              className="button primary"
              onClick={() => update(requestApproval(state, item.clientId, item.id), "Approval request created.")}
            >
              Request approval
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function Approvals({ state, update }: { state: WorkspaceState; update: (state: WorkspaceState, message: string) => void }) {
  return (
    <div className="grid-3">
      {state.approvals.map((item) => (
        <article className="card" key={item.id}>
          <span className="status">{titleCase(item.status)}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p>Due {dateLabel(item.dueDate)}</p>
          <button className="button primary" onClick={() => update(respondToApproval(state, item.id, "approved", "Approved in portal."), "Approval marked approved.")}>
            Approve
          </button>
          <button className="button dark" onClick={() => update(respondToApproval(state, item.id, "changes_requested", "Changes requested in portal."), "Changes requested.")}>
            Request changes
          </button>
        </article>
      ))}
    </div>
  );
}

function Revenue({ stats }: { state: WorkspaceState; stats: DashboardStats }) {
  return (
    <div className="stack">
      <MetricGrid stats={stats} />
      <div className="card">
        <h2>Revenue control</h2>
        <p>
          Stripe checkout, billing portal, and webhook handlers are implemented as credential-gated routes. Add real
          Stripe env vars to activate live subscription state.
        </p>
      </div>
    </div>
  );
}

function Reports({ state, update }: { state: WorkspaceState; update: (state: WorkspaceState, message: string) => void }) {
  return (
    <div className="stack">
      <form
        className="card form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          update(generateReport(state, String(form.get("clientId"))), "Report generated from current client records.");
        }}
      >
        <SelectClient state={state} />
        <button className="button dark" type="submit">
          Generate report
        </button>
      </form>
      <div className="grid-3">
        {state.reports.map((report) => (
          <article className="card" key={report.id}>
            <span className="status">{report.status}</span>
            <h3>{report.title}</h3>
            <p>{report.executiveSummary}</p>
            <Link href={`/reports/${report.id}`}>Open report</Link>
            <button className="button primary" onClick={() => update(publishReport(state, report.id), "Report published to the client portal.")}>
              Publish to portal
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

function Settings({ view }: { view: View }) {
  const cards =
    view === "integrations"
      ? ["Stripe billing", "GitHub evidence", "Netlify deploy proof", "Todoist or Linear phase two"]
      : view === "billing"
        ? plans.map((plan) => `${plan.name}: ${plan.price}`)
        : view === "team"
          ? ["Owner", "Admin", "Operator", "Billing manager", "Client viewer"]
          : ["Organization profile", "Billing", "Integrations", "Team", "Security"];
  return (
    <div className="grid-3">
      {cards.map((card) => (
        <article className="card" key={card}>
          <h3>{card}</h3>
          <p>Ready for real configuration when credentials and team data are added.</p>
        </article>
      ))}
    </div>
  );
}

function Field({ name, label, type = "text", required = false }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} />
    </div>
  );
}

function SelectClient({ state }: { state: WorkspaceState }) {
  return (
    <div className="field">
      <label htmlFor="clientId">Client</label>
      <select id="clientId" name="clientId" required>
        {state.clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export function ClientDetail({ clientId }: { clientId: string }) {
  const [state] = useState<WorkspaceState>(() => loadWorkspace());
  const client = state.clients.find((item) => item.id === clientId) ?? state.clients[0];
  const report = buildReport(state, client.id);
  return (
    <main className="app-shell">
      <div className="app-layout">
        <aside className="sidebar">
          <Link className="brand" href="/dashboard">
            <span className="brand-mark">CO</span>
            <span>ClientOps</span>
          </Link>
          <nav className="side-nav">
            <Link href="/clients">Back to clients</Link>
            <Link href={`/portal/${client.portalSlug}`}>Open portal</Link>
          </nav>
        </aside>
        <section className="workspace-panel">
          <div className="page-title-row">
            <div>
              <span className="status">{client.health}</span>
              <h1>{client.name}</h1>
            </div>
          </div>
          <div className="data-grid">
            <div className="metric">
              <span>Retainer</span>
              <strong>{currency(client.monthlyRetainer)}</strong>
            </div>
            <div className="metric">
              <span>Health score</span>
              <strong>{clientHealthScore(client, state.deliverables)}</strong>
            </div>
            <div className="metric">
              <span>Evidence</span>
              <strong>{state.evidence.filter((item) => item.clientId === client.id).length}</strong>
            </div>
            <div className="metric">
              <span>Approvals</span>
              <strong>{state.approvals.filter((item) => item.clientId === client.id).length}</strong>
            </div>
          </div>
          <article className="card">
            <h2>Report preview</h2>
            <p>{report.executiveSummary}</p>
          </article>
        </section>
      </div>
    </main>
  );
}
