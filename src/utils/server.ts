import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth";
import { getSession } from "./session";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

// Better Auth API (sign-up, sign-in, sign-out, session, social, etc.)
app.all("/api/auth/*", toNodeHandler(auth));

// Example: server-side session (pass request headers)
app.get("/api/session", async (req, res) => {
  const session = await getSession(req.headers);
  if (!session) {
    return res.status(401).json({ session: null });
  }
  res.json({ session });
});

// Serve frontend when public build exists (e.g. after npm run build)
const publicDir = path.join(__dirname, "../../public");
if (existsSync(publicDir)) {
  app.use(express.static(publicDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`Better Auth app listening on http://localhost:${port}`);
});