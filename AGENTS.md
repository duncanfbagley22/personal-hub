<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Personal Hub rules

Start each session by reading `docs/PLAN.md` and `docs/HANDOFF.md`. End it by updating both.

- Make one change at a time. Explain pros and cons first and wait for a yes.
- Check in after each step.
- Show database changes as SQL and get approval before running them. There is no test database.
- Never commit secrets or `.env*` files. Use no Supabase secret (service role) key.
- Every protected page and server action calls `requireOwner()` (`src/lib/auth.ts`).
- Sign-out uses `scope: "local"`, so other apps stay signed in.
- Deny by default. AI access stays off until deliberately enabled.
- Say what you have not run or tested.
