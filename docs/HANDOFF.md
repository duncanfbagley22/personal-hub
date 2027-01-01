# Handoff

Update at the end of every session.

## Last session (Jan 1, 2027)

- Hub sign-in, authenticator code, module contract and test cards are deployed and confirmed working.
- corgi-butt: moved status rules to `src/utils/taskstatus-core.ts`; `taskstatus.ts` re-exports them, so imports are unchanged. Duncan confirmed statuses look right. Check `git status` there to be sure it is committed and pushed.
- Added these notes. Not yet committed.

## Next

Step 6: changes 2 and 3 are written. The hub now calls corgi-butt through `src/lib/modules/call.ts`. Delete `src/lib/modules/fakes.ts`, then build, compare the card with corgi-butt, and push. Step 6 is done when the numbers match.

## Where things are

- Hub: `~/Desktop/Projects/personal-hub` (GitHub `duncanfbagley22/personal-hub`, private; pushes to `main` deploy).
- corgi-butt: `~/Desktop/Projects/corgi-butt` (Next.js 15). See its `PROJECT_MAP.md`.
- Ferb web app: under `~/Desktop/Projects/ios/Ferb/web`, data in the `ferb` schema. See its `PROJECT_MAP.md`.
- Hub env vars (local `.env.local` and Vercel): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `HUB_OWNER_ID`.
- `src/lib/modules/fakes.ts` is no longer used; delete it.
