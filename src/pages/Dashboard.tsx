import { useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          navigate("/", { replace: true });
        },
      },
    });
  };

  if (!session) return null;

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Dashboard</h1>
        <div className="session-info">
          <p>
            <strong>Email:</strong> {session.user.email}
          </p>
          {session.user.name && (
            <p>
              <strong>Name:</strong> {session.user.name}
            </p>
          )}
          {session.user.image && (
            <p>
              <img
                src={session.user.image}
                alt=""
                width={48}
                height={48}
                style={{ borderRadius: "50%" }}
              />
            </p>
          )}
        </div>
        <button type="button" className="btn btn-primary" onClick={handleSignOut}>
          Sign out
        </button>
      </div>
    </div>
  );
}
