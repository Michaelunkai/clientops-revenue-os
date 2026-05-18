import Link from "next/link";

export default function Page() {
  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <h1>Checkout cancelled</h1>
        <p>No plan changes were made. You can keep using the free workspace or return to pricing.</p>
        <Link href="/pricing" className="button dark">
          Back to pricing
        </Link>
      </section>
    </main>
  );
}
