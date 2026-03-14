# Better Auth integration sample

A minimal web app demonstrating [Better Auth](https://better-auth.com/docs/basic-usage) with:

- **Email & password**: sign-up, sign-in
- **Social providers**: GitHub and Google (optional; configure via env)
- **Session**: client-side `useSession` / `getSession` and server-side `getSession(headers)`
- **Sign-out** with optional redirect

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **PostgreSQL with Docker** (recommended for local dev)

   From the project root, run:

   ```bash
   # One-time: install Docker (if needed) and start PostgreSQL
   bash scripts/setup-docker-postgres.sh
   ```

   Or manually: install [Docker](https://docs.docker.com/engine/install/), then:

   ```bash
   docker compose up -d
   ```

   Use this URL in `.env`:

   ```
   DATABASE_URL=postgresql://better_auth:better_auth_secret@localhost:5432/better_auth
   ```

3. **Environment**

   Copy `.env.example` to `.env` and set:

   - `BETTER_AUTH_SECRET` – required (min 32 chars)
   - `BETTER_AUTH_URL` – e.g. `http://localhost:3000`
   - `DATABASE_URL` – see above (Docker) or your own Postgres connection string
   - Optionally: `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` for social sign-in

4. **Database**

   Use Better Auth’s CLI to generate and run migrations:

   ```bash
   npx @better-auth/cli generate
   npx @better-auth/cli migrate
   ```

   Or point `DATABASE_URL` to your existing DB and run the schema from the [Better Auth docs](https://better-auth.com/docs).

## Run

- **Development** (API on port 3000, Vite on 5173 with proxy):

  ```bash
  npm run dev
  ```

  Open **http://localhost:5173** for the app; `/api/*` is proxied to the Express server.

- **Production**: build the client, then run the server (serves built files from `public/`):

  ```bash
  npm run build
  PORT=3000 node --experimental-strip-types src/utils/server.ts
  ```

  Or use `tsx` if you prefer: `tsx src/utils/server.ts`. Open **http://localhost:3000**.

## Project layout

| Path | Purpose |
|------|--------|
| `src/lib/auth-client.ts` | Better Auth client (`signUp`, `signIn`, `signOut`, `useSession`, `getSession`) |
| `src/utils/auth.ts` | Server Better Auth config (email/password + optional GitHub/Google) |
| `src/utils/session.ts` | Server-side `getSession(headers)` helper |
| `src/utils/server.ts` | Express app: `/api/auth/*`, `/api/session`, static frontend |
| `src/pages/*` | Sign-up, sign-in, dashboard (session + sign-out) |

## API

- **`/api/auth/*`** – Better Auth handlers (sign-up, sign-in, sign-out, OAuth, session, etc.)
- **`GET /api/session`** – Returns current session from cookies (for server-side usage).

All features follow the [Better Auth – Basic usage](https://better-auth.com/docs/basic-usage) guide.

## Publishing to GitHub

1. **Initialize git** (if you haven’t already):

   ```bash
   git init
   ```

2. **Stage and commit** (`.env` is ignored and won’t be committed):

   ```bash
   git add .
   git commit -m "Initial commit: Better Auth sample app"
   ```

3. **Create a new repository on GitHub**

   - Go to [github.com/new](https://github.com/new).
   - Choose a name (e.g. `better-auth-integ`), leave “Initialize with README” **unchecked**.
   - Create the repository.

4. **Add the remote and push**

   Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name:

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

   If you use SSH:

   ```bash
   git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

   **Important:** Never commit `.env`. It’s in `.gitignore`; keep secrets only in your local `.env` or in GitHub Actions / your host’s environment variables.
