import { createAuthClient } from "better-auth/react";

/** In browser: use current origin (Vite dev proxy or same host). */
const baseURL =
  typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

export const authClient = createAuthClient({
  baseURL,
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;