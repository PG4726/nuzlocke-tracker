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
