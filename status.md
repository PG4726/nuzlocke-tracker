# Lockebook: status

This file is the main record for the project. Notion is no longer kept up to date.
Read it before any work. Update it in the same commit as every change.
Last updated: 2 Jan 2027.

Live site: https://lockebook.vercel.app
Code: https://github.com/PG4726/nuzlocke-tracker (branch `main`)

## Start here

1. Music: done on laptop (2 Jan). Allowing third-party cookies gave full tracks. Phone not confirmed yet. The earlier local version was never found. On his laptop the old player gave 30-second previews and Spotify's ad even though he was logged in with Premium; the cause was blocked third-party cookies.
2. Vanilla data audit: Gen 3 and Gen 5 done 2 Jan; the rest is under "Overnight queue" in Game data. The PC restarted at 04:39 on 2 Jan; no files were lost.
3. Save import for Gen 4 and Gen 3: built from documented layouts, to be corrected when Pranav supplies real saves.

## Checklist

Ticked = built and on the live site. Unticked = not built. Never delete an item; mark it "dropped" with the reason.

### Music player
- [x] Stage 1: header button and docked player. Was YouTube, which showed "video unavailable". Switched to Spotify on 1 Jan (`d1e72be`, `81d25c5`). Playlist: GlitchxCity playlist `4WCIVZPfuJ6rQuVQbf4gFd`, loaded through Spotify's iFrame API. Loads only when pressed.
- [x] "Log in to Spotify" link under the player (`81d25c5`).
- [x] Capsule redesign: music bars in the header that move while playing; player drops down only when clicked; no "Unova soundtrack" title; login tip with a ✕ that remembers being hidden. The first version was lost; rebuilt 2 Jan, not tested on a real login. Tick once Pranav has checked it on the live site. Changes from the first idea: the login tip has no ✕ and shows only when the track length says it is a preview; closing the player no longer pauses it; the player no longer reopens by itself on the next visit.
- [x] Cookie steps in the login tip, for the visitor's own browser (2 Jan). Chrome, Edge and Safari steps come from their makers' help pages. Firefox, Brave and others get general wording because their help pages could not be read. Not confirmed that allowing cookies fixes the previews.
- [x] Full tracks and no Spotify ad for logged-in listeners. Solved 2 Jan: Pranav confirmed that allowing third-party cookies fixes it. Earlier notes: the ad is inside Spotify's own frame, so our code cannot remove it. First find out whether allowing third-party cookies fixes it. Spotify's Web Playback SDK would let us draw our own player, but development apps are limited to 5 listed users, so it does not suit a public site.
- [ ] Pranav confirms playback on laptop and phone.
- [ ] Save a lite version of the music dock to Figma for now.
- Known limits: logged-out visitors hear 30-second previews. Spotify's own sign-up ad shows inside the player for logged-out visitors and can't be removed from our side. Spotify embeds in some browsers (e.g. Brave, Widevine not active) play 30 seconds even when logged in. Opening Terms, Owner, the full Hall of Fame or signing out reloads the page and stops the music.

### Game data
- [ ] Audit vanilla routes and bosses, one game pair per chat, starting with Black and White. Check every area and boss team against data read from the game (hzla/Dynamic-Calc backups) plus a second source. Only Black 2 and White 2 bosses were checked before.
- [x] Black and White audited, 2 Jan: wild areas, gifts, statics, trades and bosses, against PokeAPI, hzla's `bw.js` and Serebii (`tools/bosses/bw_verify.js`). Much was wrong, including Alder's levels (54 to 56, now 75 to 77). Monkey gifts are in the Dreamyard: Snivy gets Panpour, Tepig gets Pansage, Oshawott gets Pansear. "Castelia Sewers" and "Reversal Mountain" were removed: neither source has wild Pokémon there in these games. Older runs keep renamed places as text, but the new area is not marked as used.
- [x] Black 2 and White 2 audited, 2 Jan, against PokeAPI, Serebii and hzla's `bw2.js` (`tools/bosses/b2w2_verify.js`). The wild areas had been copied from Black and White; now 107 areas and 771 encounters each. Black 2 has Zekrom and White 2 Reshiram (they were swapped). Left out: N's Pokémon and the Yancy and Curtis trades. Easy Mode levels were not rechecked.
- [ ] Black and White abilities where the sources disagree (Krokorok, Swanna, Drayden's Haxorus, Accelgor, Escavalier, Lillipup, Whirlipede, Dwebble, Excadrill, Swoobat). The site's value was kept. Clay's Palpitoad, N's Klinklang and Ghetsis's Seismitoad and Bisharp show none.
- [x] Blaze Black and Volt White (Complete), 2 Jan: 50 fights, 80 and 81 areas, from Drayano's documents and the game file (`bb_verify.js`). Wild levels were never published. Icirrus City has no source. Repel tips in `app.js` have no source for their levels.
- [x] Sacred Gold and Storm Silver, 2 Jan: 77 fights, 144 areas each (`sg_verify.js`). Not sourced: trades, Game Corner, Headbutt, Lugia and Ho-Oh levels, most gift levels. Some late fights show "Place not documented". The fight list is player-made, backed by the game file.
- [ ] Unbound Vanilla difficulty, swarms and special encounters. No Vanilla source was found. Safari Zone has no levels; two early rival fights come from trainer sheets only.

#### Overnight queue, asked for by Pranav on 2 Jan (tick only when audited and checked)
- [x] 1. Black 2 and White 2
- [x] 2. Renegade Platinum (every boss Pokémon now has full details), Blaze Black and Volt White, Sacred Gold and Storm Silver
- [ ] 3. Other vanilla games: Gen 3 done 2 Jan. Gen 4, Gen 6 and Gen 1 with 2 are running. Gen 7, 8 and 9 to do
- [ ] 4. Hacks already listed: both Redux games, Emerald Kaizo, Radical Red, Unbound
- [ ] 5. Missing Drayano hacks, then missing Kaizo hacks
- [x] 6. New: Pokémon Insurgence (2 Jan). 108 areas, 215 gifts, trades and statics, 42 fights on Easy, Normal and Hard. Built by `tools/bosses/insurgence_build.js` from the game's files and the wiki. Its own "Fan game" row in the New run box.
  - [ ] Left out: League rematches, Damian in Erebus City, Tobias and Graham, Suzerain, Gail, Memory Chamber, Home of the Timeless. Some areas may miss a few Pokémon (Mt. Rose Base, Mountainous Cave, Infernal Dungeon, Deep Mantle).
  - [ ] Unsure: Delta Ditto is Normal in the game file but Water on the wiki. Jaern's Hard Rayquaza (51) is above the cap the wiki gives (49).
  - [ ] Levels above 100 cannot be logged. The site and the database both stop at 100, and Insurgence goes to 120.

- [x] Importing a backup reset Hardcore, Difficult, Expert and Insane runs to Normal. Fixed 2 Jan (`public/shape.js`).
- [x] Gen 3 audited, 2 Jan, against the pret decompilations, PokeAPI and Serebii (`gen3_verify.js`). Ruby and Sapphire had Emerald's boss teams, so they lost 6 boss Pokémon on purpose. Emerald now has Juan as gym 8 and Wallace as champion. Rival fights and event-only Pokémon left out.
- [x] Changed types in Sacred Gold, Storm Silver, Blaze Black and Volt White (`tools/bosses/drayano_types.js`), 2 Jan.
- [x] "Beaten" marks from before these corrections still count (`beatenIndex` in `runtools.js`). All 759 old marks tried.
- [ ] Renamed areas: an older run keeps the old name as text, so the corrected area shows as unused. Mostly Sacred Gold, Storm Silver, Blaze Black, Volt White and Gen 3.

### Save file import
- [x] Gen 3 and Gen 4 save import, built 2 Jan from PKHeX and pret layouts. Ruby to LeafGreen, Diamond to SoulSilver, Emerald Kaizo, Renegade Platinum, Sacred Gold, Storm Silver. Tested on made-up saves only (`node tools/saves/check.js`). The four hacks rest on one source (hzla/pk-savereader).
- [x] Pokémon Unbound save import (2 Jan), built for the CFRU layout on a FireRed base. Checks the 0x01121999 sector signature and the checksums of the parts read. Reads the party (plaintext fixed-order core) and the 25 PC boxes (58-byte compact records across sections and fixed areas). Species names and growth rates come from PKForge/PUSE and PokeAPI (`tools/saves/unbound_build.js` -> `public/savedata-unbound.js`). Tested against a real Unbound v2.1.1.1 `.sav` from `Dump/`: 6 party Pokémon, 1 boxed Pokémon, damaged copies refused. Unbound does not store a met place, so imported Pokémon show "Place unknown"; badges are not read.
- [ ] Try Gen 3 and Gen 4 import on real saves: Renegade Platinum and Emerald Kaizo first, then one of each vanilla family. Save in-game, then run `node tools/saves/check.js <file>`.
- [ ] Gen 4 Platinum save layout (for Renegade Platinum). Written, see above. Needs a Renegade Platinum `.dsv` from Pranav, saved in-game.
- [ ] Keep moves, ability and item from the save. Needs new database fields.
- [ ] Update levels from a newer save. Today Pokémon already in the run are only left unticked.
- [ ] Test Black 2 / White 2 save reading on a real save. Only tried on a rearranged copy.
- [ ] Save reading for Radical Red. The Gen 5 reader cannot read it.

### Major: Soul Link (not started)
- [ ] Soul Link runs for two players: Pokémon caught in the same area are linked, and when one dies its partner dies too. Needs careful design first: how two accounts share a run, the database access rules, and what happens when the two sides disagree. Do not begin until Pranav says so.

### Going public (planning)
- [ ] Plan a public launch to real users on Reddit, Twitter and similar. Settle first: real-account tests (below), free hosting and database limits under many users, community self-promotion rules, and the rights position on Pokémon names, sprites and game data.

### Other
- [ ] Randomizer run support (parked 29 Dec). Read the Universal Pokemon Randomizer log in the browser, not the ROM. Setting on the run's main screen: reveal an area once reached, or show all. Needs one real log and whether it is ZX or FVX.
- [x] Auto-deploy: Vercel's GitHub connection is set for `PG4726/nuzlocke-tracker` (checked 1 Jan). Pushes to `main` should build to production. The first automatic build after connecting was not seen on the dashboard; recheck that it runs on the next push.
- [ ] Move old local runs: on the main laptop, import `nuzlocke.db.json` into the site BEFORE any git pull, which can delete that file.
- [ ] Test with real accounts: sign-up, sign-in (email and Google) and import on the live site were only tested against a stand-in.

### Done: runs
- [x] New run box (2 Jan): vanilla or ROM hack, then generation, then game, in place of one long list. Hacks sit under the generation of the game they are built on. A new game needs a line in `GAME_TREE` in `gamelist.js`.
- [x] Make runs for any supported game, grouped by game and marked Active, Won or Lost.
- [x] Home screen leads with the last opened run and its party.
- [x] Delete one run. Its question names the game, start date and number of Pokémon.
- Dropped 2 Jan, at Pranav's request: the ✕ that deleted every run of a game. Too easy to lose everything.
- [x] Notes save themselves a second after typing stops, and before switching runs (2 Jan).
- [x] Win screen and Hall of Fame, with its own page (`halloffame.html`).

### Done: Pokémon
- [x] Add by route: species and level choices follow the picked area.
- [x] Details: nickname, level, place caught, party or box; edit, move or delete. Deaths keep a cause and the badge count at the time.
- [x] Four views: party, PC box, graveyard, caught log.
- [x] Save import, Gen 5 (`91ed935`): `.dsv` or `.sav` for Black, White, Black 2, White 2, Blaze Black, Volt White and both Redux games. Read in the browser, never uploaded; wrong game or bad checksum is refused.
- [x] Drag and drop (`06570fe`).
- [x] Fainted button on party and box cards, with an optional cause and Undo (2 Jan).
- [x] Games with no route data: type the location and species. A removed or moved catch frees its route at once (2 Jan).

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
- Pranav plays the Complete versions, not Classic. Soul Link was ruled out earlier; since 2 Jan it is planned (see Major). The level cap follows gyms.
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
