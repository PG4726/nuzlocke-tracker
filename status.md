# Lockebook: status

This file is the main record for the project. Notion is no longer kept up to date.
Read it before any work. Update it in the same commit as every change.
Last updated: 2 Jan 2027.

Live site: https://lockebook.vercel.app
Code: https://github.com/PG4726/nuzlocke-tracker (branch `main`)

## Start here

1. Music: the Spotify player is live on `main` (commits `d1e72be`, `81d25c5`, deployed 1 Jan). Pranav has not yet confirmed it plays on his laptop and phone. A capsule redesign (music bars in the header, player drops down, login tip can be hidden) is written locally but NOT pushed and NOT tested on a real Spotify login.
2. Do NOT audit vanilla game data until the music feature is confirmed working (Pranav's instruction, 1 Jan).
3. After that: audit routes and bosses of the vanilla games, one game pair per chat, starting with Black and White.

## Checklist

Ticked = built and on the live site. Unticked = not built. Never delete an item; mark it "dropped" with the reason.

### Music player
- [x] Stage 1: header button and docked player. Was YouTube, which showed "video unavailable". Switched to Spotify on 1 Jan (`d1e72be`, `81d25c5`). Playlist: GlitchxCity playlist `4WCIVZPfuJ6rQuVQbf4gFd`, loaded through Spotify's iFrame API. Loads only when pressed.
- [x] "Log in to Spotify" link under the player (`81d25c5`).
- [ ] Capsule redesign: music bars in the header that move while playing; player drops down only when clicked; no "Unova soundtrack" title; login tip with a ✕ that remembers being hidden. Written locally, not pushed, not tested on a real login.
- [ ] Pranav confirms playback on laptop and phone.
- [ ] Save the music dock to Figma.
- Known limits: logged-out visitors hear 30-second previews. Spotify's own sign-up ad shows inside the player for logged-out visitors and can't be removed from our side. Spotify embeds in some browsers (e.g. Brave, Widevine not active) play 30 seconds even when logged in. Opening Terms, Owner, the full Hall of Fame or signing out reloads the page and stops the music.

### Game data
- [ ] Audit vanilla routes and bosses, one game pair per chat, starting with Black and White. Check every area and boss team against data read from the game (hzla/Dynamic-Calc backups) plus a second source. Only Black 2 and White 2 are checked today. Known gap: Pansage met in the Dreamyard is missing; check where the three monkey gifts are listed.
- [ ] Verify Blaze Black / Volt White routes and gyms against Drayano's documents. They came from partial snippets.
- [ ] Storm Silver and Sacred Gold: boss teams and accuracy check. Today they have areas only.
- [ ] Unbound Vanilla difficulty, swarms and special encounters. No Vanilla source was found. Safari Zone has no levels; two early rival fights come from trainer sheets only.

### Save file import
- [ ] Gen 4 Platinum save layout (for Renegade Platinum). Needs a Renegade Platinum `.dsv` from Pranav, saved in-game.
- [ ] Keep moves, ability and item from the save. Needs new database fields.
- [ ] Update levels from a newer save. Today Pokémon already in the run are only left unticked.
- [ ] Test Black 2 / White 2 save reading on a real save. Only tried on a rearranged copy.
- [ ] Save reading for Radical Red. The Gen 5 reader cannot read it.

### Other
- [ ] Randomizer run support (parked 29 Dec). Read the Universal Pokemon Randomizer log in the browser, not the ROM. Setting on the run's main screen: reveal an area once reached, or show all. Needs one real log and whether it is ZX or FVX.
- [x] Auto-deploy: Vercel's GitHub connection is set for `PG4726/nuzlocke-tracker` (checked 1 Jan). Pushes to `main` should build to production. The first automatic build after connecting was not seen on the dashboard; recheck that it runs on the next push.
- [ ] Move old local runs: on the main laptop, import `nuzlocke.db.json` into the site BEFORE any git pull, which can delete that file.
- [ ] Test with real accounts: sign-up, sign-in (email and Google) and import on the live site were only tested against a stand-in.

### Done: runs
- [x] Make runs for any supported game, grouped by game and marked Active, Won or Lost.
- [x] Home screen leads with the last opened run and its party.
- [x] Delete one run, or every run of a game.
- [x] Win screen and Hall of Fame, with its own page (`halloffame.html`).

### Done: Pokémon
- [x] Add by route: species and level choices follow the picked area.
- [x] Details: nickname, level, place caught, party or box; edit, move or delete. Deaths keep a cause and the badge count at the time.
- [x] Four views: party, PC box, graveyard, caught log.
- [x] Save import, Gen 5 (`91ed935`): `.dsv` or `.sav` for Black, White, Black 2, White 2, Blaze Black, Volt White and both Redux games. Read in the browser, never uploaded; wrong game or bad checksum is refused.
- [x] Drag and drop (`06570fe`).

### Done: routes, rules and bosses
- [x] Area status: every area marked caught, skipped or open.
- [x] Dupes clause: warns when an evolution line is already used. Can be turned off.
- [x] Level cap: follows the next gym or League, every required fight, or off. Warns when a party member is over it.
- [x] Guide tab: boss teams with levels, moves, abilities and items where data has them; every difficulty the data has; mark a fight beaten.
- [x] Party against a boss: danger from the boss's real moves, your side by type.

### Done: team, stats, tools
- [x] Six-slot team builder with weaknesses and coverage.
- [x] Stats: survival rate, totals, deaths by badge count, the fallen, run notes.
- [x] Damage calculator (KinglerCalc) and Showdown Pokédex inside the page.
- [x] Repel strategies and "Did you know?" tips.
- [x] Badges with their own art, counted with + and −.

### Done: data safety, accounts, owner
- [x] Export one run, back up everything, import a backup or the local database file. Import only adds, never overwrites.
- [x] Accounts: email and password or Google, password reset; you see only your own runs.
- [x] Owner page (`/owner.html`, 29 Dec): game data from runs, never notes, nicknames or emails; CSV download; ownership can be handed over.
- [x] Terms page and copyright notice (`e74b1d8`): all rights reserved.

### Done: look and comfort
- [x] Black/White style: game font, Gen 5 sprites, light or dark windows.
- [x] Adjustable text size, hideable run list, works on phones.
- [x] New player feature list (`0a3fda7`), replayable from the sidebar.
- [x] Custom games page (`/admin.html`).
- [x] Credit line in the sidebar (`7c10367`).
- [x] Small phone header (`a8a69c8`).

### Done: games supported
- [x] Mainline, Red to Violet, with bosses (only Black 2 / White 2 are source-checked, with Easy, Normal and Challenge).
- [x] Blaze Black, Volt White with bosses (accuracy check pending above).
- [x] Blaze Black 2 Redux, Volt White 2 Redux (Easy, Normal, Challenge), 147 wild areas.
- [x] Renegade Platinum (82 fights, 64 areas).
- [x] Emerald Kaizo (`7e080b0`; 35 fights, 74 areas).
- [x] Radical Red 4.1 (`201c556`; Normal and Hardcore, 40 fights, 109 areas).
- [x] Unbound 2.1.1.1 (`05f30c3`; Difficult, Expert, Insane, 30 story fights).

## Decided
- Pranav plays the Complete versions, not Classic. No Soul Link. The level cap follows gyms.
- The site is called Lockebook. The repo, Vercel and Supabase projects and the `app` marker in backup files keep the old name nuzlocke-tracker on purpose: changing the marker would stop older backups importing.
- Hosting must cost nothing. The repo stays public.
- Copyright, not a patent: `LICENSE` says all rights reserved, under PG4726. New data sources go in that list.
- Every change is pushed to `main` as it is made. Pull before starting.
- Vanilla difficulty: use whatever data can be found. If none, ship the difficulties that have data and say so.
- Level caps: use the sheet's full list, Galavan included. Where sources disagree, use the lower cap.
- Every game with several difficulties offers all of them.

## Not checked
- Signing up, signing in and importing on the live site with a real account. All tested against a local stand-in for Supabase.
- The Spotify player on the live site, with a logged-in Spotify account.

## Could not confirm
- Emerald Kaizo: Norman, Sidney and Phoebe differ most between the Mastersheet and the game file. Probably two versions of the hack.
- Redux: Ingo and Emmet (document two levels above the game file), Colress on Twist Mountain in Normal (52 against 48), Black and White Kyurem (not in the game file), Wattson's cap (list 29, roster 28).
- Redux types: the game file also changes Bayleef, Hoothoot, Slugma and Cacnea; no document mentions it, so the site does not.
- Renegade Platinum: the document gives only species and levels for the early rival fights, Fight Area and Battleground.
- Unbound: the location guide lists a few Pokémon our areas lack (Roggenrola, Sandshrew, Duskull, Golett, Bronzor, Graveler, Shuckle and some evolved forms). Not added.

## Hosting and setup
- Vercel project `nuzlocke-tracker` (team `pg-team10`), connected to GitHub `PG4726/nuzlocke-tracker`. `gate-study` on Vercel and Supabase is Pranav's other site: do not touch it.
- Supabase project `bnidoeeqkhqdjrbmjlno`. Tables and access rules in `supabase/migrations/0001_init.sql`.
- Only the publishable key is in the code. Never put a secret or service key in the repo.
- Supabase Free pauses a project after about a week of little use; it is woken from the dashboard.
- Run locally: `npm install && node server.js`, then http://localhost:3000.
- Checks before a push: `node tools/check-games.js` must pass.

## Ways of working
- Short replies, counterarguments over agreement, clarifying questions, real images and precise data.
- Heavy tasks are split into stages, with visible progress. Token use matters to Pranav.
- Game data must be exact and traceable to a named source. Say what could not be checked.
