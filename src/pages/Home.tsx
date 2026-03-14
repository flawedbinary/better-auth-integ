import { Link } from "react-router-dom";
import { authClient } from "../lib/auth-client";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Better Auth sample</h1>
        <p>Email/password and social sign-in (GitHub, Google) with session handling.</p>
        {isPending ? (
          <p>Loading session…</p>
        ) : session ? (
          <p>
            You are signed in as <strong>{session.user.email}</strong>.{" "}
            <Link to="/dashboard">Go to dashboard</Link> or sign out from there.
          </p>
        ) : (
          <p>
            <Link to="/sign-in">Sign in</Link> or <Link to="/sign-up">Sign up</Link> to continue.
          </p>
        )}
      </div>
    </div>
  );
}
