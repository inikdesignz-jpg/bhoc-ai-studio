# Phase 1 setup

Secrets never go in this repository. They are typed only into the service that needs them.

## Settings the web app reads (set in Cloudflare, not in GitHub)
Cloudflare: Workers & Pages > your project > Settings > Variables and secrets.

| Name | Where to find it | Type |
|---|---|---|
| `SUPABASE_URL` | Supabase > Project Settings > API > Project URL | Text |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase > Project Settings > API Keys > Publishable key | Secret |

Not needed yet (later phases): Supabase secret/service key, Cloudflare R2 keys, Stripe keys, LLM key.

## Cloudflare build settings
- Root directory: `apps/web`
- Build command: `npm run cf:build`
- Deploy command: `npx opennextjs-cloudflare deploy`

## Database
Run `0001_foundation.sql` once in Supabase > SQL Editor.

## Phase 1 closing test
Two accounts sign in; each sees only its own data.
