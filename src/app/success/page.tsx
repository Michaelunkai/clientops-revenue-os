import Link from "next/link";

export default function Page() {
  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <h1>Subscription setup complete</h1>
        <p>Stripe will update the workspace plan through the verified webhook when credentials are configured.</p>
        <Link href="/dashboard" className="button dark">
          Return to dashboard
        </Link>
      </section>
    </main>
  );
}
