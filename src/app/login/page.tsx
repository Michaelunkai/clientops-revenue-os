import Link from "next/link";

export default function Page() {
  return <AuthPage mode="login" />;
}

function AuthPage({ mode }: { mode: "login" | "signup" }) {
  return (
    <main className="portal-page">
      <section className="portal-sheet">
        <span className="status">Supabase Auth ready</span>
        <h1>{mode === "login" ? "Log in to ClientOps" : "Create your ClientOps workspace"}</h1>
        <p>
          Add Supabase environment variables to activate real email/password auth. In local no-credential mode, continue
          to the workspace to evaluate the full client operations flow.
        </p>
        <form className="form-grid">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" required />
          </div>
          <Link href="/onboarding" className="button dark">
            Continue to workspace
          </Link>
          <Link href={mode === "login" ? "/signup" : "/login"} className="button secondary" style={{ color: "#11201c" }}>
            {mode === "login" ? "Need an account?" : "Already have an account?"}
          </Link>
        </form>
      </section>
    </main>
  );
}

export { AuthPage };
