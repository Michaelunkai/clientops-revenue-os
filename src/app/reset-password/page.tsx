import Link from "next/link";

export default function Page() {
  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <h1>Reset password</h1>
        <p>Supabase password reset is ready to activate once production Supabase credentials are configured.</p>
        <Link href="/login" className="button dark">
          Back to login
        </Link>
      </section>
    </main>
  );
}
