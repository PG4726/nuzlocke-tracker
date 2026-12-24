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
