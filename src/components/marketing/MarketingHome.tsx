import Link from "next/link";
import { plans } from "@/lib/billing/plans";

export function MarketingHome() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">CO</span>
          <span>ClientOps Revenue OS</span>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link href="/pricing">Pricing</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup" className="button primary">
            Start free
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">Client operations software for retainers, approvals, billing, and proof</span>
          <h1>Turn every client relationship into a paid, proven operating system.</h1>
          <p className="hero-copy">
            ClientOps Revenue OS gives agencies and consultants one place to manage real clients, retainers, delivery
            evidence, approvals, Stripe billing, client portals, and monthly reports without stitching together ten
            different tools.
          </p>
          <div className="cta-row">
            <Link href="/signup" className="button primary">
              Start with real client data
            </Link>
            <Link href="/pricing" className="button secondary">
              See pricing
            </Link>
          </div>
        </div>
        <div className="preview-card" aria-label="Revenue operations product preview">
          <div className="preview-window">
            <div className="metric-grid">
              <div className="metric">
                <span>MRR</span>
                <strong>$12.4k</strong>
              </div>
              <div className="metric">
                <span>At risk</span>
                <strong>$2.4k</strong>
              </div>
              <div className="metric">
                <span>Approvals</span>
                <strong>6</strong>
              </div>
              <div className="metric">
                <span>Reports due</span>
                <strong>3</strong>
              </div>
            </div>
            <div className="card">
              <span className="status">needs approval</span>
              <h3>Atlas Dental Group</h3>
              <p>Patient intake automation has deploy proof, evidence, and a client-ready approval request.</p>
            </div>
            <div className="card">
              <span className="status">stripe ready</span>
              <h3>Revenue follow-through</h3>
              <p>Subscription status, delivered value, and next actions stay tied to the actual client record.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>The expensive mess this fixes</h2>
          <p>
            Client work lives in GitHub, Netlify, Stripe, task tools, email, docs, and chat. The client sees only
            fragments. Your team loses proof. Retainers become harder to defend. Follow-ups slip.
          </p>
        </div>
        <div className="grid-3">
          {["Forgotten approvals", "Unproven delivery", "Billing risk"].map((title) => (
            <article className="light-panel" key={title}>
              <h3>{title}</h3>
              <p>
                ClientOps keeps this operationally visible, assigns a next action, and ties the result to revenue.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section dark">
        <div className="section-head">
          <h2>One workspace from promise to paid</h2>
          <p>
            Add clients, map retainers, track deliverables, attach evidence, request approval, publish reports, and keep
            Stripe billing in view. This is designed to be used every week, not shown once in a demo.
          </p>
        </div>
        <div className="grid-3">
          {[
            "Client command center",
            "Revenue ledger",
            "Approval center",
            "Evidence timeline",
            "Report builder",
            "Client portal",
          ].map((title) => (
            <article className="dark-panel" key={title}>
              <h3>{title}</h3>
              <p>Built as a real workflow backed by persisted records and credential-gated integrations.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="pricing-preview">
        <div className="section-head">
          <h2>Pricing that maps to real agency operations</h2>
          <p>Start free, upgrade when you need more clients, team members, reports, integrations, and approvals.</p>
        </div>
        <div className="grid-3">
          {plans.slice(0, 3).map((plan) => (
            <article className="light-panel" key={plan.tier}>
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <p>{plan.description}</p>
              <ul className="list-clean">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="light-panel">
          <h2>Ready to make client delivery visible?</h2>
          <p>
            Create your workspace, add a real client, track the first deliverable, and publish a portal report that
            proves the value you delivered.
          </p>
          <div className="cta-row">
            <Link href="/signup" className="button dark">
              Create workspace
            </Link>
            <Link href="/portal/atlas-dental-group" className="button secondary" style={{ color: "#11201c" }}>
              View portal example
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>ClientOps Revenue OS</span>
        <span>Real client operations, billing, approvals, and reports.</span>
      </footer>
    </main>
  );
}
