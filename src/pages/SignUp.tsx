import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";

export default function SignUp() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error: err } = await authClient.signUp.email(
      {
        email,
        password,
        name: name || undefined,
        callbackURL: "http://localhost:5173/dashboard",
      },
      {
        onRequest: () => setLoading(true),
        onSuccess: () => {
          setLoading(false);
          navigate("http://localhost:5173/dashboard", { replace: true });
        },
        onError: (ctx) => {
          setLoading(false);
          setError(ctx.error.message);
        },
      }
    );

    if (err && !data) {
      setError(err.message);
      setLoading(false);
    }
  };

  const signInSocial = (provider: "github" | "google") => {
    authClient.signIn.social({
      provider,
      callbackURL: "http://localhost:5173/dashboard",
      errorCallbackURL: "http://localhost:5173/sign-in",
      newUserCallbackURL: "http://localhost:5173/dashboard",
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Sign up</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name (optional)</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password (min 8 characters)</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Creating account…" : "Sign up"}
          </button>
        </form>
        <div className="divider">or continue with</div>
        <div className="social-buttons">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => signInSocial("github")}
          >
            GitHub
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => signInSocial("google")}
          >
            Google
          </button>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#a1a1aa" }}>
          Already have an account? <Link to="/sign-in">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
