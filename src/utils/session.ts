import { auth } from "./auth";
import type { IncomingHttpHeaders } from "http";

/**
 * Get the current session on the server. Pass request headers from your framework.
 * @see https://better-auth.com/docs/basic-usage#server-side
 */
export async function getSession(headers: IncomingHttpHeaders) {
  return auth.api.getSession({
    headers: headers as HeadersInit,
  });
}
