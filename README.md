# Karaoke POS Demo

This is a Next.js demo app for shared karaoke room state and order management.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
cp .env.local.example .env.local
```

3. Set your Supabase values in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Supabase Setup

This app uses Supabase for shared room and order state across `/staff` and `/customer`.

- `rooms` stores karaoke room availability and status.
- `orders` stores guest orders.
- `order_items` stores individual line items for each order.

See [`SUPABASE_SCHEMA.md`](./SUPABASE_SCHEMA.md) for table definitions and example SQL.

## Routes

- `/` - landing page
- `/staff` - staff POS dashboard
- `/customer` - customer karaoke ordering UI

## Deployment

For Vercel deployment:

- Set the project framework to **Next.js** (Vercel detects this automatically for Next apps).
- In your Vercel project settings → Environment Variables, add the following keys for the appropriate environment (Preview/Production):
	- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL (no `/rest/v1/` suffix)
	- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — the anon/public key
- Build command: `npm run build`
- Output directory: leave empty (Vercel will detect Next.js)
- Deploy from your Git provider (GitHub/GitLab/Bitbucket) or use the Vercel CLI.

Recommended quick steps (GitHub → Vercel):

1. Push your repository to GitHub.
2. On Vercel, click **New Project** → import your repo.
3. In **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Leave the detected build command as `npm run build` and deploy.

Local checks before deploying:

```bash
npm install
npm run build   # ensure this completes successfully
```

If the build succeeds locally, Vercel will build the same way. See `SUPABASE_SCHEMA.md` for DB setup steps and required tables.

## Notes

- This is a mockup/demo app, not a production POS system.
- Shared rooms and orders are backed by Supabase realtime updates.
- Zustand is used as a lightweight frontend cache for cart state and selections.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
