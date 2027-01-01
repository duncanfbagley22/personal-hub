# Handoff

Update at the end of every session.

## Last session (Jan 1, 2027)

- Step 6 done: the hub shows a live Chores card from corgi-butt's `GET /api/hub/summary`, called through `src/lib/modules/call.ts`.
- Chores privacy is `local-only` with AI access off.

## Next

Step 7: finish the Ferb web app (run its tests, walk through logging). Start by reading Ferb's `PROJECT_MAP.md` and checking what is still unrun. Step 8 then gives Ferb the same kind of summary endpoint.

## Where things are

- Hub: `~/Desktop/Projects/personal-hub` (GitHub `duncanfbagley22/personal-hub`, private; pushes to `main` deploy). Live at https://personal-hub-pied-two.vercel.app
- corgi-butt: `~/Desktop/Projects/corgi-butt` (Next.js 15), live at https://corgi-butt.vercel.app. See its `PROJECT_MAP.md`.
- Ferb web app: under `~/Desktop/Projects/ios/Ferb/web`, data in the `ferb` schema. See its `PROJECT_MAP.md`.
- Hub env vars (local `.env.local` and Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `HUB_OWNER_ID`.
