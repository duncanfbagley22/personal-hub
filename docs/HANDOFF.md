# Handoff

Update at the end of every session.

## Last session (Jan 1, 2027)

- Step 6 done: the hub shows a live Chores card from corgi-butt's `GET /api/hub/summary`, called through `src/lib/modules/call.ts`.
- Chores privacy is `local-only` with AI access off.
- Step 7: Ferb web app committed, pushed and deployed to Vercel (project `ferb`, root `web`). Production build passed; the home page responds.
- Ferb `web/next.config.ts`: instant-navigation validation set to `manual-warning`.

## Next

Close out step 7 (not yet confirmed):
- Confirm public sign-ups are off in Supabase (Authentication settings).
- On the live Ferb app: sign in on the phone, create a TEST item and target, log it, reload, then archive it.

Then step 8: give Ferb a `GET /api/hub/summary` like corgi-butt's, and show it as a hub card.

## Where things are

- Hub: `~/Desktop/Projects/personal-hub` (GitHub `duncanfbagley22/personal-hub`, private; pushes to `main` deploy). Live at https://personal-hub-pied-two.vercel.app
- corgi-butt: `~/Desktop/Projects/corgi-butt` (Next.js 15), live at https://corgi-butt.vercel.app. See its `PROJECT_MAP.md`.
- Ferb web app: under `~/Desktop/Projects/ios/Ferb/web` (GitHub `duncanfbagley22/Ferb`; pushes to `main` deploy), data in the `ferb` schema. Live at https://ferb-tau.vercel.app. See its `PROJECT_MAP.md`.
- Ferb env vars (local `.env.local` and Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Hub env vars (local `.env.local` and Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `HUB_OWNER_ID`.
