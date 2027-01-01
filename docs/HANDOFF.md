# Handoff

Update at the end of every session.

## Last session (Jan 1, 2027)

- Hub sign-in, authenticator code, module contract and test cards are deployed and confirmed working.
- corgi-butt: moved status rules to `src/utils/taskstatus-core.ts`; `taskstatus.ts` re-exports them, so imports are unchanged. Duncan confirmed statuses look right. Check `git status` there to be sure it is committed and pushed.
- Added these notes. Not yet committed.

## Next

Step 6: change 2 (`GET /api/hub/summary` in corgi-butt) is written but not yet built, tested or confirmed pushed. Then change 3: the hub calls it and replaces the working test card. See `PLAN.md`.

## Where things are

- Hub: `~/Desktop/Projects/personal-hub` (GitHub `duncanfbagley22/personal-hub`, private; pushes to `main` deploy).
- corgi-butt: `~/Desktop/Projects/corgi-butt` (Next.js 15). See its `PROJECT_MAP.md`.
- Ferb web app: under `~/Desktop/Projects/ios/Ferb/web`, data in the `ferb` schema. See its `PROJECT_MAP.md`.
- Hub env vars (local `.env.local` and Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `HUB_OWNER_ID`.
- Temporary: `src/lib/modules/fakes.ts`, to remove as real modules arrive.
