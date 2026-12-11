# MeetingMint

AI prospecting workspace. Next.js 16 (server mode), Supabase, Gemini.

## Local setup
0. Node 22 or newer.
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. Run `supabase/schema.sql` in the Supabase SQL editor. If it was run before and the app reports "permission denied", run `supabase/fix-grants.sql`.
4. In Supabase Auth, set Site URL and add `<site>/auth/callback` to redirect URLs.
5. `npm run dev`

## Hostinger (Business or Cloud plan, Node.js Web App)
1. hPanel > Websites > Add website > Node.js web app > Import Git repository.
2. Framework: Next.js. Node 22 or 24. Build: `npm run build`. Start: `npm start`.
3. Add every variable from `.env.example` before the first build (`NEXT_PUBLIC_*` values are read at build time).
4. Connect your domain in hPanel, set `NEXT_PUBLIC_SITE_URL` to it, redeploy, and update the Supabase URLs.

## Activating a paid plan
Confirm the payment in your provider, then run the SQL at the end of the workspace section in `supabase/schema.sql`. A checkout redirect never activates a plan.

## Status
See `docs/CHECKLIST.md`.
