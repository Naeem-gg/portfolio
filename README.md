# Mohammed Naeem — Portfolio

Personal portfolio with a Turso-backed CMS admin panel.

## Stack

- Next.js 14 + TypeScript
- Tailwind CSS + Framer Motion
- Drizzle ORM + Turso (libSQL)

## Setup

1. Copy env vars:

```bash
cp .env.example .env.local
```

2. Fill in:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Turso database URL |
| `AUTH_TOKEN` | Turso auth token (create a fresh one in the Turso dashboard if you get 401) |
| `ADMIN_PASSWORD` | Password for `/admin` |

No GitHub API key is required. Contact uses `mailto:naeemgg@duck.com`.

3. Push schema and seed curated projects (requires a **valid** Turso token):

```bash
pnpm db:push
pnpm db:seed
```

If Turso returns `401`, create a new token in the [Turso dashboard](https://turso.tech) and update `AUTH_TOKEN` in `.env.local`. Until then, the public site still renders curated fallback projects.

4. Run the app:

```bash
pnpm dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin CMS: [http://localhost:3000/admin](http://localhost:3000/admin) (needs working Turso + `ADMIN_PASSWORD`)

## Admin

After signing in with `ADMIN_PASSWORD` you can create, edit, feature, reorder, and delete:

- Projects
- Experience entries
- Social links

The public pages read from Turso — GitHub is only used for branding (avatar/handle) and the one-time seed script.
