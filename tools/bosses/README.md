# Boss and encounter data for the Drayano hacks

The files `public/gymdata-redux.js`, `public/gymdata-renplat.js`, `public/gamedata-renplat.js` and
`public/typechanges.js` are generated. Change the scripts here, not those files.

Sources (Drayano's own text files, kept in two wiki repos):

    git clone --depth 1 https://github.com/zhenga8533/bbvw2-redux-wiki
    git clone --depth 1 https://github.com/zhenga8533/renegade-platinum-wiki

Then, with A and B as their `data/documentation` folders:

    python3 build.py A B      # write the site files
    node verify.js A B        # turn every entry back into its document line and look it up

`compare.py` is the second check, against trainer data read from the games
(`backups/bb2redux1-4.js` and `backups/rp.js` in github.com/hzla/Dynamic-Calc-decomps).
It reads them as JSON and never runs them. It writes `game-differences.json`, which becomes the
"Game file has ..." notes in the guide.

## Emerald Kaizo

`ek_build.py` writes `public/gymdata-ek.js` and `public/gamedata-ek.js`. Its header says where the three source files come from.
`ek_verify.js` reads the same files again in a different way and compares them with the site. Then run `node tools/dex/build.js`.

    python3 tools/bosses/ek_build.py mastersheet.txt encounters.txt ek2.js
    node tools/bosses/ek_verify.js mastersheet.txt encounters.txt ek2.js

## Radical Red

`rr_build.js` writes `public/gamedata-rr.js`, `public/gymdata-rr.js` and `public/typedata-rr.js`. It reads the
JSON in github.com/idoggiebites-oss/radical-red-tracker (commit of 26 Dec 2026), which imports the official 4.1
sheets. Story fights and rematches only: no grunts, optional trainers or postgame.

    npm install --no-save @pkmn/dex
    node tools/bosses/rr_build.js radical-red-tracker/src/data
    node tools/dex/build.js

## Unbound

`ub_build.js` writes `public/gamedata-ub.js`, `public/gymdata-ub.js` and `public/typedata-ub.js` (2.1.1.1, story
fights only). `ub_verify.js` is the second check. Then run `node tools/dex/build.js`.

    npm install --no-save @pkmn/dex
    node tools/bosses/ub_build.js unbound.js encounters.json sheets/
    node tools/bosses/ub_verify.js unbound.js encounters.json sheets/

Sources:

- `unbound.js`: `backups/` in github.com/hzla/Dynamic-Calc-decomps (commit 119da7e). Read as text, never run.
- `encounters.json`: `src/locations/` in github.com/ydarissep/Unbound-Pokedex (commit a250c4d). Maps it leaves
  unnamed are identified by matching their Pokémon to the location guide: group 46 is KBT Expressway, group 32
  the underwater parts of Route 14, Route 16 and Ruins of Void.
- `sheets/`: `difficult.json`, `expert.json`, `insane.json`, `loc.json`, each `{tab name: rows of cell text}`,
  saved on 30 Dec 2026 from these Google Sheets:
  [Difficult](https://docs.google.com/spreadsheets/d/1_HF-bxEfamTW8S3q7tLjHWWPjo9E1QLS5dtMIhJHoeY/),
  [Expert](https://docs.google.com/spreadsheets/d/1yl1AXKfarFb8_8-iF8We9zmLB135kxJ82yOGQDoMHOs/),
  [Insane](https://docs.google.com/spreadsheets/d/1pLTQKQkWTnSkev4_kcjHbY0AkBujbTUDybxXFNZ_aVY/),
  [location guide](https://docs.google.com/spreadsheets/d/1PyGm-yrit5Ow6cns2tBA9VEMwLVMzn3YhDRipABjLUM/).
- Fight order: the 2.1.1 walkthrough (November 2022) on archive.org. Badge names: 9thimpact.com's Unbound guide.

## Black and White

`bw_verify.js` checks the hand-written Black and White entries. Its header says where the two sources come from.

    node tools/bosses/bw_verify.js <folder of PokeAPI CSVs> <bw.js>

`b2w2_verify.js` does the same for Black 2 and White 2, with `bw2.js` from the same place:

    node tools/bosses/b2w2_verify.js <folder of PokeAPI CSVs> <bw2.js>

## Gen 1 and 2

    node tools/bosses/gen12_verify.js <folder of PokeAPI CSVs> <folder holding pokered, pokeyellow, pokegold, pokecrystal>

## Gen 3

`gen3_verify.js` checks Ruby, Sapphire, Emerald, FireRed and LeafGreen against the pret decompilations and PokeAPI.

    node tools/bosses/gen3_verify.js <folder of PokeAPI CSVs> <folder holding pokeruby, pokeemerald, pokefirered>

## Gen 4

`gen4_verify.js` does the same for Diamond to SoulSilver.

    node tools/bosses/gen4_verify.js <folder holding pokediamond, pokeplatinum, pokeheartgold>

## Gen 6

The script's header says how to get its three folders.

    node tools/bosses/gen6_verify.js <folder of PokeAPI CSVs> <nuzlocke.data files> <saved Serebii pages>

## Blaze Black, Volt White, Sacred Gold and Storm Silver

Drayano's documents come from the wikis in github.com/zhenga8533-archive, the game files (`bb.js`, `sgss.js`) from
`backups/` in github.com/hzla/Dynamic-Calc-decomps. The Sacred Gold trainer list is player-made, not Drayano's.

    python -X utf8 -I tools/bosses/bb_build.py <bbvw wiki> bb.js
    node tools/bosses/bb_verify.js <bbvw wiki> bb.js
    python -X utf8 -I tools/bosses/sg_build.py <sgss wiki> sgss.js
    node tools/bosses/sg_verify.js <sgss wiki> sgss.js
    node tools/bosses/drayano_types.js <sgss wiki> <bbvw wiki>    # changed types

## Insurgence

`insurgence_build.js` writes the three `public/*-insurgence.js` files. Its header lists the sources and how to fetch them.

    node tools/bosses/insurgence_build.js <folder>
    node tools/bosses/insurgence_verify.js <folder>
    node tools/dex/build.js
