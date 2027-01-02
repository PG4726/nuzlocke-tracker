# Lockebook

A tracker for Pokémon Nuzlocke runs. Live at https://lockebook.vercel.app

This list describes what the app does today. It is updated in the same commit as any feature change.

## Runs
- Make a run for any supported game. New run asks for vanilla or ROM hack, then the generation, then the game.
  Hacks are sorted by the game they are built on. Runs are grouped by game and marked Active, Won or Lost
- The home screen leads with the run you opened last and its party
- Delete one run. The question names the game, its start date and how many Pokémon go with it
- Marking a run Won plays a short win screen and adds it to the Hall of Fame (also a full page of its own)

## Pokémon
- Add by route: the species and level choices follow the area picked
- Nickname, level, place caught, party or box
- Fainted button on every party and box card: one press sends it to the graveyard, with an optional cause and Undo
- Edit, move or delete. Deaths keep a cause and the badge count at the time
- Party, PC box, graveyard and a caught log
- Add party and boxes from a save: Ruby, Sapphire, Emerald, FireRed, LeafGreen, Diamond, Pearl, Platinum,
  HeartGold, SoulSilver, Black, White, Black 2, White 2, and Emerald Kaizo, Renegade Platinum, Sacred Gold,
  Storm Silver, Blaze Black, Volt White and both Redux games. DS saves are `.dsv` or `.sav`, GBA saves `.sav`.
  The file is read in the browser and never uploaded. You tick what to add, a save from the wrong game or with
  a bad checksum is refused, and the badge count follows the save. Gen 3 and Gen 4 are not yet tried on real saves

## Routes and rules
- Every area marked caught, skipped or open
- Dupes clause: a warning when an evolution line is already used, and struck-out lines. Can be turned off
- Level cap that follows the next gym or League, or every required fight, or is off. Warns when a party
  member is over it

## Bosses (Guide tab)
- Boss teams with levels, and moves, abilities and items where the data has them
- Every difficulty the game's data has, plus starter and rival choices where teams depend on them
- Mark a fight as beaten
- Your party against a boss team: danger from the boss's real moves, your side by type

## Team building and stats
- Six-slot team builder with type weaknesses and coverage, using the chart and types of the game's generation
- Survival rate, totals, deaths by badge count and the fallen
- Run notes, saved a moment after you stop typing and before you switch runs

## Tools
- Damage calculator (KinglerCalc) and Showdown Pokédex, opened inside the page
- Music: a capsule in the header opens a Spotify player with a Pokémon lo-fi playlist. Its bars move while music
  plays. The music keeps playing when the player is closed and while you change tabs or runs. It never starts by itself.
  A login tip, with cookie steps for the visitor's browser, shows only when Spotify is playing 30-second previews
- Repel manipulation strategies and "Did you know?" tips
- Badges with their own art, counted with + and −

## Keeping your data
- Export one run, back up everything, import a backup or the local database file
- On the website: an account with email and password or Google, and password reset. You see only your own runs
- The site owner can see game data from runs, never notes, nicknames or emails. Each account is told once,
  and it is in the terms
- The owner has a page of that data with a CSV download, and can hand ownership to another account

## Look and comfort
- Black/White style: font, Gen 5 sprites, light or dark windows, adjustable text size, hideable run list
- Works on phones
- A short feature list for new players, replayable from the sidebar

## Custom games
`/admin.html`: add your own games, areas and encounters.

## Games
| Games | Bosses | Difficulties |
|---|---|---|
| Red, Blue, Yellow, Gold, Silver, Crystal | yes | one |
| Ruby, Sapphire, Emerald, FireRed, LeafGreen | yes | one |
| Diamond, Pearl, Platinum, HeartGold, SoulSilver | yes | one |
| Black, White | yes | one |
| Black 2, White 2 | yes | Easy, Normal, Challenge |
| X, Y, Omega Ruby, Alpha Sapphire | yes | one |
| Sun, Moon, Ultra Sun, Ultra Moon | yes | one |
| Sword, Shield, Scarlet, Violet | yes | one |
| Blaze Black, Volt White | yes | one |
| Blaze Black 2 Redux, Volt White 2 Redux | yes | Easy, Normal, Challenge |
| Renegade Platinum, Emerald Kaizo | yes | one |
| Radical Red 4.1 | yes | Normal, Hardcore |
| Unbound 2.1.1.1 | yes | Difficult, Expert, Insane |
| Storm Silver, Sacred Gold | yes | one |
| Insurgence (a PC fan game) | yes | Easy, Normal, Hard |

In Unbound, the two early rival fights come from the trainer sheets alone, and the Safari Zone list has no levels.
Unbound's Vanilla difficulty, swarms and special encounters are not included.
In Insurgence, Delta Pokémon borrow the ordinary sprite and count as the same line for the dupes clause. League rematches and a few late optional fights are not included, and levels stop at 100 here, though the game goes to 120.

Games from Gen 1 to Gen 6 are checked against their sources. The other vanilla games are being checked now.

## Running it yourself
`npm install`, then `node server.js`, and open http://localhost:3000. Runs are kept in one local file, with no account.

How the game data is built: [tools/bosses/README.md](tools/bosses/README.md). Rights: [LICENSE](LICENSE).
