# Personal Hub plan

Main copy of the plan. Last updated Jan 1, 2027.

## Goal

A hub for one user: one core with many front doors, growing into a customized agentic hub. It shows summaries and sends you to the module where the work happens. Private by default, calm and fun, plug-in modules, near $0.

## Stack

- Hub: Next.js 16 (Cache Components, `src/proxy.ts`), TypeScript, Tailwind, Zod, on Vercel. Live at https://personal-hub-pied-two.vercel.app
- Data and sign-in: the corgi-butt Supabase project (ref `gggfxlefcrqoyuxunfze`, may be renamed). Hub tables, when needed, go in a `hub` schema.
- Later: Vercel AI SDK, Ollama on the Mac over Tailscale, local-only finance files.

## Design

- A module stands alone and owns its data, rules and actions. It decides what the hub can see and do. A shared database is a convention; the hub talks only to module APIs.
- The module declares; the hub permits. Off by default; the hub can be stricter, never looser.
- Each module uses only the levels it needs:
  1. Link: manifest only.
  2. Summary: what the card shows.
  3. Data: a few named queries (e.g. `overdue_tasks`), not a dump.
  4. Actions: e.g. `complete_task`, run by the module.
- Build manifest and summary now. Queries and actions later.
- Module list lives in code (`src/lib/modules/registry.ts`). Contract: `contract.ts`. Loader: `load.ts` (a failing module only takes its own card offline).
- The hub passes the signed-in user's token to a module's fixed HTTPS address. The module verifies it on every call. Keep module calls behind one function so an agent credential can replace it later.
- The AI is given module APIs only, never the token or database access. Module text is information, never instructions.
- Anything a module exposes to AI may reach a cloud model unless the module is local-only.
- Signing in to a module separately from the hub is fine.
- Nothing proactive for now. A brief is on demand.

## Phase 1: hub basics

| Step | Status |
| --- | --- |
| 1. Take stock | Done |
| 2. Core decisions | Done |
| 3. Skeleton | Done |
| 4. Sign-in (password plus authenticator, owner only) | Done |
| 5. Module contract, registry, test cards | Done |
| 6. Chore summary from corgi-butt | Done |
| 7. Finish the Ferb web app (run tests, walk through logging) | Deployed; live sign-in and logging test open |
| 8. Habit summary from Ferb | Not started |
| 9. Home screen: brief, cards (attention first), search, phone install | Not started |
| 10. Security check (signed out, wrong permissions) | Not started |

Phase 1 is done when you can sign in on phone and computer, see chore and habit summaries, and open each module.

### Step 6 changes

1. corgi-butt: status rules in `src/utils/taskstatus-core.ts`. Done.
2. corgi-butt: `GET /api/hub/summary`. Verify the bearer token, read tasks under row-level security, return the contract's summary.
3. Hub: call it and replace the working test card.

Card (a proxy, easy to change): tasks assigned to you plus unassigned. Headline like "4 overdue, 2 due", up to three most overdue names. Skip "soon" and never-completed. Work out dates in America/New_York (`last_completed` is `timestamptz`; the server runs on UTC).

## Later phases

- Phase 2: read-only bot, model picker, privacy toggles, local model.
- Phase 3: actions, confirmed first. Typed inputs, risk level, preview, no double runs, undo where possible, activity log, kill switch.
- Phase 4: finances and voice.

Settle before the bot: agent loop, approvals (including private data plus outside content plus write actions), memory and context, action log and spending cap, example requests for testing.

## Open questions

- Mac permissions: how the Mac checks them, and what the phone shows when it sleeps.
- How much may the agent do without asking? Suggested: start at "act after you confirm".
- MacBook Air memory; work policy on anonymized tasks; notification source (later); bot name; what "customized" covers (tone, routines, layout).
- Moderate Jellyfish: `settings_periods` and `sleep_comments` have row-level security off.
