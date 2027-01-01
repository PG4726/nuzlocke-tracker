# Rules for Claude in this repo

0. `status.md` is the main record of the project: the checklist, the current state, what is next, and what was not checked. Read it before any work. Update it in the same commit as every change, and never remove an item from it; mark dropped items "dropped" with the reason. Notion is no longer kept up to date.
1. Pull `main` before starting. Push every change to `main` as it is made.
2. Before every push run `node tools/check-games.js`. If it fails, data was lost: fix that first.
   Run it with `--update` only when a drop is meant, and say so in the commit message.
3. `README.md` holds the full feature list. Update it in the same commit as any feature change.
   Change the onboarding list (`#intro` in `public/index.html`) from it only when Pranav asks.
4. Pushes to `main` deploy to Vercel automatically (project `nuzlocke-tracker`). Check the live site after a push.
5. Game data must be exact and traceable to a named source. Say what could not be checked. Never guess.
6. Files marked GENERATED are built by `tools/`. Change the script, not the file.
7. Never put a secret or service key in the repo or chat. Do not touch `gate-study` on Supabase or Vercel. No paid hosting.
8. After the work, update `status.md` in the same commit. Do not wait for a later step.
