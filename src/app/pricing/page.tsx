import Link from "next/link";
import { plans } from "@/lib/billing/plans";

export default function Page() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">CO</span>
          <span>ClientOps Revenue OS</span>
        </Link>
        <nav className="nav">
          <Link href="/signup" className="button primary">
            Start free
          </Link>
        </nav>
      </header>
      <section className="section dark">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h1>Pay when ClientOps is running real client operations.</h1>
          <p>Stripe Checkout is wired through secure server routes and activates when Stripe environment variables are configured.</p>
        </div>
        <div className="grid-3">
          {plans.map((plan) => (
            <article className="dark-panel" key={plan.tier}>
              <h2>{plan.name}</h2>
              <div className="price">{plan.price}</div>
              <p>{plan.description}</p>
              <ul className="list-clean">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <form action="/api/stripe/create-checkout-session" method="post">
                <input type="hidden" name="tier" value={plan.tier} />
                <button className="button primary" type="submit">
                  {plan.cta}
                </button>
              </form>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
