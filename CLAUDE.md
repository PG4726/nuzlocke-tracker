# Rules for Claude in this repo

1. Pull `main` before starting. Push every change to `main` as it is made.
2. Before every push run `node tools/check-games.js`. If it fails, data was lost: fix that first.
   Run it with `--update` only when a drop is meant, and say so in the commit message.
3. `README.md` holds the full feature list. Update it in the same commit as any feature change.
   Change the onboarding list (`#intro` in `public/index.html`) from it only when Pranav asks.
4. Pushes do not deploy. Deploy to Vercel project `nuzlocke-tracker` from the pushed commit, then check the live site.
5. Game data must be exact and traceable to a named source. Say what could not be checked. Never guess.
6. Files marked GENERATED are built by `tools/`. Change the script, not the file.
7. Never put a secret or service key in the repo or chat. Do not touch `gate-study` on Supabase or Vercel. No paid hosting.
8. After the work, update the Notion page "Lockebook (Nuzlocke Tracker) – Handoff" and the "Loose ends" page.
