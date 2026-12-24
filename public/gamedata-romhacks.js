// gamedata-romhacks.js — Drayano ROM Hack encounter data
// All Drayano hacks use the same routes as their base games,
// but with expanded encounter tables (more Pokémon per route).
// Radical Red is also included here (Kanto-based).
//
// Drayano design philosophy: every route has 3+ Pokémon available,
// version exclusives are shared, and rare Pokémon appear earlier.

Object.assign(GAME_DATA, {

  // ══════════════════════════════════════════════════════════════
  //  STORM SILVER / SACRED GOLD (Johto — HGSS base)
  //  By Drayano. All routes expanded, Pokémon available much earlier.
  // ══════════════════════════════════════════════════════════════

  "Storm Silver": {
    badgeCount: 16,
    routes: [
      // ── JOHTO ──
      { name: "Route 29",          encounters: ["Pidgey", "Rattata", "Sentret", "Hoothoot", "Poochyena", "Zigzagoon"] },
      { name: "Route 30",          encounters: ["Pidgey", "Rattata", "Caterpie", "Weedle", "Poliwag", "Ledyba", "Spinarak", "Hoothoot"] },
      { name: "Route 31",          encounters: ["Pidgey", "Bellsprout", "Caterpie", "Weedle", "Poliwag", "Ledyba", "Spinarak"] },
      { name: "Route 32",          encounters: ["Rattata", "Ekans", "Bellsprout", "Mareep", "Hoppip", "Wooper", "Qwilfish", "Tentacool"] },
      { name: "Route 33",          encounters: ["Rattata", "Ekans", "Spearow", "Hoppip", "Primeape", "Mankey"] },
      { name: "Route 34",          encounters: ["Drowzee", "Jigglypuff", "Abra", "Rattata", "Persian", "Meowth"] },
      { name: "Route 35",          encounters: ["Nidoran♀", "Nidoran♂", "Pidgey", "Yanma", "Girafarig", "Growlithe", "Vulpix"] },
      { name: "Route 36",          encounters: ["Nidoran♀", "Nidoran♂", "Pidgey", "Stantler", "Growlithe", "Vulpix", "Tauros", "Miltank"] },
      { name: "Route 37",          encounters: ["Nidoran♀", "Nidoran♂", "Pidgey", "Stantler", "Growlithe", "Vulpix"] },
      { name: "Route 38",          encounters: ["Raticate", "Snubbull", "Growlithe", "Vulpix", "Tauros", "Miltank", "Magnemite"] },
      { name: "Route 39",          encounters: ["Raticate", "Snubbull", "Growlithe", "Vulpix", "Tauros", "Miltank"] },
      { name: "Route 40",          encounters: ["Tentacool", "Tentacruel", "Magikarp", "Krabby", "Corsola", "Staryu"] },
      { name: "Route 41",          encounters: ["Tentacool", "Tentacruel", "Mantine", "Magikarp", "Chinchou", "Lanturn"] },
      { name: "Route 42",          encounters: ["Spearow", "Ekans", "Marill", "Magikarp", "Goldeen", "Slugma"] },
      { name: "Route 43",          encounters: ["Girafarig", "Rattata", "Sentret", "Flaaffy", "Magikarp", "Furret"] },
      { name: "Route 44",          encounters: ["Lickitung", "Poliwhirl", "Weepinbell", "Tangela", "Togetic"] },
      { name: "Route 45",          encounters: ["Graveler", "Geodude", "Gligar", "Skarmory", "Phanpy", "Teddiursa", "Dratini"] },
      { name: "Route 46",          encounters: ["Geodude", "Rattata", "Spearow", "Phanpy", "Teddiursa"] },
      { name: "Sprout Tower",      encounters: ["Rattata", "Gastly", "Bellsprout"] },
      { name: "Union Cave",        encounters: ["Zubat", "Geodude", "Onix", "Rattata", "Sandshrew", "Lapras", "Wooper", "Omanyte", "Kabuto"] },
      { name: "Slowpoke Well",     encounters: ["Zubat", "Slowpoke", "Shellder", "Psyduck"] },
      { name: "Ilex Forest",       encounters: ["Caterpie", "Weedle", "Oddish", "Psyduck", "Poliwag", "Scyther", "Pinsir", "Paras"] },
      { name: "National Park",     encounters: ["Caterpie", "Weedle", "Sunkern", "Scyther", "Pinsir", "Eevee"] },
      { name: "Burned Tower",      encounters: ["Koffing", "Raticate", "Magmar", "Zubat", "Slugma", "Houndour", "Growlithe"] },
      { name: "Olivine Lighthouse", encounters: ["Gastly", "Magnemite"] },
      { name: "Whirl Islands",     encounters: ["Zubat", "Golbat", "Seel", "Dewgong", "Lugia"] },
      { name: "Mt. Mortar",        encounters: ["Rattata", "Zubat", "Geodude", "Machop", "Machoke", "Marill", "Primeape"] },
      { name: "Lake of Rage",      encounters: ["Gyarados", "Magikarp", "Dratini"] },
      { name: "Team Rocket HQ",    encounters: ["Rattata", "Koffing", "Grimer", "Voltorb"] },
      { name: "Ice Path",          encounters: ["Zubat", "Golbat", "Jynx", "Swinub", "Delibird", "Sneasel"] },
      { name: "Dragon's Den",      encounters: ["Magikarp", "Dratini", "Dragonair"] },
      { name: "Dark Cave",         encounters: ["Zubat", "Geodude", "Wobbuffet", "Dunsparce", "Teddiursa", "Phanpy"] },
      // ── KANTO ──
      { name: "Route 1 (Kanto)",   encounters: ["Pidgey", "Rattata", "Sentret", "Hoothoot"] },
      { name: "Route 2 (Kanto)",   encounters: ["Pidgey", "Rattata", "Caterpie", "Weedle", "Exeggcute", "Butterfree", "Beedrill"] },
      { name: "Route 3 (Kanto)",   encounters: ["Pidgey", "Rattata", "Jigglypuff", "Spearow", "Mankey"] },
      { name: "Route 4 (Kanto)",   encounters: ["Rattata", "Spearow", "Ekans", "Arbok", "Sandshrew", "Sandslash"] },
      { name: "Route 6 (Kanto)",   encounters: ["Pidgey", "Rattata", "Oddish", "Meowth", "Drowzee", "Abra"] },
      { name: "Route 7 (Kanto)",   encounters: ["Pidgey", "Rattata", "Growlithe", "Vulpix", "Eevee"] },
      { name: "Route 8 (Kanto)",   encounters: ["Pidgey", "Growlithe", "Vulpix", "Meowth", "Eevee"] },
      { name: "Route 9 (Kanto)",   encounters: ["Rattata", "Spearow", "Ekans", "Sandshrew", "Nidoran♀", "Nidoran♂"] },
      { name: "Route 10 (Kanto)",  encounters: ["Voltorb", "Magnemite", "Spearow", "Rattata"] },
      { name: "Route 11 (Kanto)",  encounters: ["Spearow", "Drowzee", "Ekans", "Sandshrew", "Fearow"] },
      { name: "Route 12 (Kanto)",  encounters: ["Pidgey", "Snorlax", "Slowpoke", "Bellsprout", "Weepinbell"] },
      { name: "Route 13 (Kanto)",  encounters: ["Pidgey", "Bellsprout", "Weepinbell", "Scyther", "Pinsir"] },
      { name: "Route 14 (Kanto)",  encounters: ["Pidgey", "Oddish", "Gloom", "Bellsprout", "Weepinbell"] },
      { name: "Route 15 (Kanto)",  encounters: ["Pidgey", "Oddish", "Gloom", "Bellsprout", "Venomoth"] },
      { name: "Route 16 (Kanto)",  encounters: ["Rattata", "Spearow", "Doduo", "Snorlax", "Fearow"] },
      { name: "Route 17 (Kanto)",  encounters: ["Rattata", "Fearow", "Doduo", "Dodrio"] },
      { name: "Route 18 (Kanto)",  encounters: ["Rattata", "Fearow", "Doduo", "Dodrio"] },
      { name: "Route 21 (Kanto)",  encounters: ["Tangela", "Magikarp", "Tentacool"] },
      { name: "Route 22 (Kanto)",  encounters: ["Nidoran♀", "Nidoran♂", "Spearow", "Mankey"] },
      { name: "Route 24 (Kanto)",  encounters: ["Weedle", "Caterpie", "Abra", "Bellsprout", "Oddish"] },
      { name: "Route 25 (Kanto)",  encounters: ["Weedle", "Caterpie", "Abra", "Bellsprout", "Oddish"] },
      { name: "Mt. Moon (Kanto)",  encounters: ["Zubat", "Geodude", "Paras", "Clefairy", "Jigglypuff"] },
      { name: "Rock Tunnel (Kanto)", encounters: ["Zubat", "Geodude", "Machop", "Onix", "Marowak"] },
      { name: "Pokémon Tower (Kanto)", encounters: ["Gastly", "Haunter", "Cubone"] },
      { name: "Safari Zone (Kanto)", encounters: ["Kangaskhan", "Tauros", "Scyther", "Pinsir", "Chansey", "Rhyhorn", "Nidoran♀", "Nidoran♂", "Exeggcute", "Dratini"] },
      { name: "Seafoam Islands (Kanto)", encounters: ["Seel", "Shellder", "Horsea", "Krabby", "Psyduck", "Articuno"] },
      { name: "Victory Road (Kanto)", encounters: ["Geodude", "Graveler", "Machop", "Machoke", "Onix", "Rhyhorn", "Moltres"] },
      { name: "Power Plant (Kanto)", encounters: ["Voltorb", "Electrode", "Magnemite", "Magneton", "Electabuzz", "Zapdos"] },
      { name: "Cerulean Cave (Kanto)", encounters: ["Golbat", "Ditto", "Parasect", "Rhydon", "Mewtwo"] },
      { name: "Viridian Forest (Kanto)", encounters: ["Caterpie", "Metapod", "Weedle", "Kakuna", "Pikachu"] },
      { name: "Diglett's Cave (Kanto)", encounters: ["Diglett", "Dugtrio"] },
      // ── GIFTS / STATICS ──
      { name: "Gift — Totodile (New Bark Town)", encounters: ["Totodile"] },
      { name: "Gift — Chikorita (New Bark Town)", encounters: ["Chikorita"] },
      { name: "Gift — Cyndaquil (New Bark Town)", encounters: ["Cyndaquil"] },
      { name: "Gift — Togepi (Mr. Pokémon)", encounters: ["Togepi"] },
      { name: "Gift — Eevee (Bill)", encounters: ["Eevee"] },
      { name: "Gift — Dratini (Dragon's Den)", encounters: ["Dratini"] },
      { name: "Static — Sudowoodo (Route 36)", encounters: ["Sudowoodo"] },
      { name: "Static — Snorlax (Route 11/15 Kanto)", encounters: ["Snorlax"] },
      { name: "Static — Red Gyarados (Lake of Rage)", encounters: ["Gyarados"] },
    ]
  },

  "Sacred Gold": {
    badgeCount: 16,
    routes: [] // Same as Storm Silver — share via reference after load
  },

  // ══════════════════════════════════════════════════════════════
  //  RENEGADE PLATINUM (Sinnoh — Platinum base)
  //  By Drayano. Hardest of the Drayano hacks.
  //  Every route has greatly expanded encounter tables.
  // ══════════════════════════════════════════════════════════════

  "Renegade Platinum": {
    badgeCount: 8,
    routes: [
      { name: "Route 201",         encounters: ["Starly", "Bidoof", "Shinx", "Chimchar", "Piplup", "Turtwig"] },
      { name: "Route 202",         encounters: ["Starly", "Bidoof", "Shinx", "Kricketot"] },
      { name: "Route 203",         encounters: ["Starly", "Bidoof", "Shinx", "Kricketot", "Abra", "Meditite"] },
      { name: "Route 204",         encounters: ["Bidoof", "Kricketot", "Budew", "Wurmple", "Silcoon", "Cascoon", "Buneary"] },
      { name: "Route 205",         encounters: ["Bidoof", "Buizel", "Shellos", "Pachirisu", "Wurmple", "Silcoon", "Cascoon"] },
      { name: "Route 206",         encounters: ["Geodude", "Ponyta", "Gligar", "Kricketune", "Stunky", "Glameow"] },
      { name: "Route 207",         encounters: ["Geodude", "Machop", "Meditite", "Ponyta"] },
      { name: "Route 208",         encounters: ["Bidoof", "Bibarel", "Meditite", "Roselia", "Chansey"] },
      { name: "Route 209",         encounters: ["Bibarel", "Staravia", "Mime Jr.", "Spiritomb"] },
      { name: "Route 210",         encounters: ["Staravia", "Kricketune", "Roselia", "Bonsly", "Chansey", "Scyther"] },
      { name: "Route 211",         encounters: ["Meditite", "Ponyta", "Clefairy", "Chingling"] },
      { name: "Route 212",         encounters: ["Roselia", "Kricketune", "Staravia", "Croagunk", "Scyther", "Pinsir"] },
      { name: "Route 213",         encounters: ["Shellos", "Wingull", "Gastrodon", "Tentacruel"] },
      { name: "Route 214",         encounters: ["Kricketune", "Geodude", "Houndour", "Rhyhorn", "Gligar"] },
      { name: "Route 215",         encounters: ["Kadabra", "Kricketune", "Houndour", "Abra", "Elekid"] },
      { name: "Route 216",         encounters: ["Snover", "Swinub", "Meditite", "Sneasel", "Delibird"] },
      { name: "Route 217",         encounters: ["Snover", "Swinub", "Sneasel", "Mamoswine", "Delibird"] },
      { name: "Route 218",         encounters: ["Mr. Mime", "Floatzel", "Wingull", "Tentacruel"] },
      { name: "Route 219",         encounters: ["Tentacool", "Wingull", "Magikarp"] },
      { name: "Route 220",         encounters: ["Tentacool", "Wingull", "Magikarp"] },
      { name: "Route 221",         encounters: ["Roselia", "Floatzel", "Quagsire", "Snorlax"] },
      { name: "Route 222",         encounters: ["Electabuzz", "Luxio", "Magmar", "Wingull", "Tentacool"] },
      { name: "Route 223",         encounters: ["Tentacruel", "Wingull", "Lumineon", "Gyarados"] },
      { name: "Route 224",         encounters: ["Roserade", "Floatzel", "Beautifly", "Dustox", "Chansey"] },
      { name: "Route 225",         encounters: ["Geodude", "Graveler", "Golbat", "Skuntank", "Gliscor"] },
      { name: "Route 226",         encounters: ["Tentacruel", "Wingull", "Gyarados", "Mantyke"] },
      { name: "Route 227",         encounters: ["Graveler", "Skarmory", "Rhydon", "Magmar", "Magcargo"] },
      { name: "Route 228",         encounters: ["Sandshrew", "Cacnea", "Hippopotas", "Rhyhorn", "Gible"] },
      { name: "Route 229",         encounters: ["Roserade", "Budew", "Heracross", "Butterfree", "Beedrill"] },
      { name: "Route 230",         encounters: ["Tentacruel", "Gyarados", "Wingull", "Golduck"] },
      { name: "Eterna Forest",     encounters: ["Buneary", "Silcoon", "Cascoon", "Gastly", "Cherubi", "Murkrow", "Misdreavus"] },
      { name: "Mt. Coronet",       encounters: ["Geodude", "Machop", "Clefairy", "Zubat", "Golbat", "Graveler", "Medicham"] },
      { name: "Wayward Cave",      encounters: ["Geodude", "Zubat", "Bronzor", "Gible"] },
      { name: "Solaceon Ruins",    encounters: ["Unown"] },
      { name: "Lake Valor",        encounters: ["Psyduck", "Golduck", "Marill", "Azumarill"] },
      { name: "Lake Verity",       encounters: ["Psyduck", "Golduck", "Marill"] },
      { name: "Lake Acuity",       encounters: ["Psyduck", "Golduck", "Sneasel"] },
      { name: "Fuego Ironworks",   encounters: ["Koffing", "Magmar", "Elekid"] },
      { name: "Iron Island",       encounters: ["Zubat", "Golbat", "Graveler", "Riolu", "Steelix"] },
      { name: "Snowpoint Temple",  encounters: ["Golbat", "Sneasel", "Jynx", "Regice"] },
      { name: "Victory Road",      encounters: ["Graveler", "Golbat", "Rhyhorn", "Steelix", "Medicham", "Floatzel"] },
      { name: "Pal Park",          encounters: ["Cresselia"] },
      // Gifts/Statics
      { name: "Gift — Chimchar (Rowan Lab)", encounters: ["Chimchar"] },
      { name: "Gift — Piplup (Rowan Lab)",   encounters: ["Piplup"] },
      { name: "Gift — Turtwig (Rowan Lab)",  encounters: ["Turtwig"] },
      { name: "Gift — Happiny (Hiker)",      encounters: ["Happiny"] },
      { name: "Gift — Riolu (Riley)",        encounters: ["Riolu"] },
      { name: "Gift — Porygon (Veilstone)",  encounters: ["Porygon"] },
      { name: "Gift — Eevee (Bebe)",         encounters: ["Eevee"] },
      { name: "Gift — Rotom (TV)",           encounters: ["Rotom"] },
      { name: "Static — Dialga/Palkia",      encounters: ["Dialga", "Palkia"] },
      { name: "Static — Heatran (Stark Mountain)", encounters: ["Heatran"] },
      { name: "Static — Regigigas (Snowpoint)", encounters: ["Regigigas"] },
      { name: "Static — Giratina (Distortion World)", encounters: ["Giratina"] },
      { name: "Static — Cresselia (Full Moon Island)", encounters: ["Cresselia"] },
    ]
  },

  // ══════════════════════════════════════════════════════════════
  // ═══════════════════════════════════════════════════
  //  BLAZE BLACK 2 REDUX / VOLT WHITE 2 REDUX (Unova — B2W2 base)
  //  By Drayano. Source: official Redux v1.4.1 documentation
  //  (Wild Area Changes / Gift Pokemon / Legendary Locations).
  //  Each area lists the union of species across all seasons and encounter
  //  methods (grass, doubles, shaking spots, surf, fishing, cave).
  //  Redux splits Virbank Complex and Castelia City into two nuzlocke areas,
  //  and merges the Guidance Chamber into Mistralton Cave.
  //  Wild data is identical in BB2R and VW2R, so Volt White 2 Redux mirrors it.
  // ═══════════════════════════════════════════════════

  "Blaze Black 2 Redux": {
    badgeCount: 8,
    routes: [
      { name: "Aspertia City", encounters: ["Ducklett", "Surskit", "Remoraid", "Feebas"] },
      { name: "Route 19", encounters: ["Patrat", "Purrloin", "Starly", "Pidgey", "Kricketot", "Sentret", "Venonat", "Bidoof", "Ledyba", "Hoppip", "Audino", "Marill", "Surskit", "Azumarill", "Basculin", "Staryu"] },
      { name: "Route 20", encounters: ["Pidove", "Sunkern", "Sewaddle", "Venipede", "Cubone", "Wurmple", "Lotad", "Caterpie", "Seedot", "Weedle", "Bellsprout", "Ralts", "Bonsly", "Shroomish", "Mime Jr.", "Mankey", "Bagon", "Budew", "Meowth", "Audino", "Dunsparce", "Azurill", "Surskit", "Marill", "Dratini", "Dragonair", "Basculin", "Cherubi", "Swinub", "Vanillite", "Seel", "Dewgong"] },
      { name: "Floccesy Ranch", encounters: ["Lillipup", "Azurill", "Machop", "Mareep", "Riolu", "Ponyta", "Psyduck", "Taillow", "Poochyena", "Houndour", "Audino", "Dunsparce", "Teddiursa", "Happiny", "Togepi", "Magikarp", "Basculin", "Poliwag", "Goldeen"] },
      { name: "Virbank City", encounters: ["Frillish", "Alomomola", "Basculin", "Jellicent", "Tentacool", "Tentacruel", "Finneon", "Krabby", "Chinchou", "Horsea"] },
      { name: "Virbank Complex (Outside)", encounters: ["Spearow", "Ekans", "Electrike", "Zigzagoon", "Nidoran♂", "Nidoran♀", "Shellos", "Makuhita", "Tyrogue", "Buizel", "Audino", "Frillish", "Alomomola", "Basculin", "Tentacruel", "Tentacool", "Jellicent", "Finneon", "Corphish", "Qwilfish"] },
      { name: "Virbank Complex (Inside)", encounters: ["Magnemite", "Croagunk", "Growlithe", "Voltorb", "Elekid", "Magby", "Koffing", "Shinx", "Wooper", "Pawniard", "Slugma", "Klink", "Pichu", "Audino", "Porygon", "Castform", "Beldum"] },
      { name: "Castelia City", encounters: ["Cottonee", "Petilil", "Eevee", "Roselia", "Munna", "Oddish", "Buneary", "Snubbull", "Skitty", "Butterfree", "Beedrill", "Burmy", "Jigglypuff", "Abra", "Audino"] },
      { name: "Castelia Sewers", encounters: ["Grimer", "Koffing", "Rattata", "Zubat", "Gulpin", "Trubbish", "Spinarak", "Gastly", "Slowpoke", "Stunfisk", "Palpitoad", "Seismitoad", "Muk"] },
      { name: "Relic Passage (Castelia side)", encounters: ["Rhyhorn", "Diglett", "Geodude", "Onix", "Timburr", "Nincada", "Whismur", "Aron", "Woobat", "Paras", "Roggenrola", "Clefairy", "Gible", "Larvitar"] },
      { name: "Route 4", encounters: ["Dwebble", "Mandibuzz", "Darumaka", "Sandile", "Scraggy", "Numel", "Sandshrew", "Hippopotas", "Cacnea", "Elgyem", "Trapinch", "Tentacool", "Alomomola", "Frillish", "Tentacruel", "Relicanth", "Luvdisc", "Clamperl"] },
      { name: "Desert Resort", encounters: ["Scraggy", "Dwebble", "Darumaka", "Sandile", "Sigilyph", "Vullaby", "Maractus", "Rufflet", "Drifloon", "Sandshrew", "Cacnea", "Hippopotas", "Numel", "Skarmory", "Trapinch", "Elgyem", "Skorupi"] },
      { name: "Relic Castle", encounters: ["Baltoy", "Yamask", "Elgyem", "Numel", "Golett", "Bronzor", "Chingling", "Onix", "Cubone", "Litwick", "Krokorok", "Unown", "Lileep", "Omanyte", "Anorith", "Kabuto", "Cofagrigus", "Cranidos", "Tirtouga", "Shieldon", "Archen", "Claydol", "Aerodactyl", "Darmanitan"] },
      { name: "Route 5", encounters: ["Solosis", "Gothita", "Ponyta", "Doduo", "Stantler", "Blitzle", "Natu", "Farfetch'd", "Plusle", "Miltank", "Minun", "Bouffalant", "Pikachu", "Pachirisu", "Smeargle", "Audino", "Emolga"] },
      { name: "Route 16", encounters: ["Solosis", "Gothita", "Stunky", "Sawk", "Glameow", "Throh", "Drowzee", "Hoothoot", "Lickitung", "Shroomish", "Chatot", "Tympole", "Noctowl", "Minccino", "Illumise", "Pineco", "Volbeat", "Audino", "Emolga", "Cinccino", "Lickilicky"] },
      { name: "Lostlorn Forest", encounters: ["Combee", "Exeggcute", "Pinsir", "Murkrow", "Slakoth", "Misdreavus", "Carnivine", "Vigoroth", "Roselia", "Heracross", "Scyther", "Breloom", "Audino", "Emolga", "Pansage", "Pansear", "Panpour", "Vespiquen", "Nidorina", "Nidorino", "Roserade", "Buizel", "Basculin", "Floatzel", "Psyduck"] },
      { name: "Driftveil Drawbridge", encounters: ["Ducklett", "Hoppip", "Swablu"] },
      { name: "Route 6", encounters: ["Deerling", "Foongus", "Yanma", "Tranquill", "Shelmet", "Karrablast", "Pidgeotto", "Sudowoodo", "Marill", "Mr. Mime", "Bonsly", "Mime Jr.", "Audino", "Emolga", "Dunsparce", "Unfezant", "Castform", "Yanmega", "Azumarill", "Basculin", "Chinchou", "Tentacool", "Barboach", "Vanillite", "Snover", "Seel", "Dewgong"] },
      { name: "Clay Tunnel", encounters: ["Sandshrew", "Sandslash", "Woobat", "Shuckle", "Golbat", "Onix", "Lairon", "Diglett", "Golett", "Azumarill", "Palpitoad", "Seel", "Feebas", "Barboach"] },
      { name: "Relic Passage (Driftveil side)", encounters: ["Boldore", "Drilbur", "Woobat", "Onix", "Gurdurr", "Nincada", "Loudred", "Dugtrio", "Graveler", "Rhyhorn", "Meditite", "Parasect", "Clefairy"] },
      { name: "Relic Passage (Center)", encounters: ["Boldore", "Excadrill", "Gurdurr", "Onix", "Rhyhorn", "Nincada", "Machoke", "Dugtrio", "Loudred", "Graveler", "Mawile", "Sableye", "Gabite", "Pupitar", "Swoobat", "Shellos", "Basculin", "Gastrodon", "Barboach", "Whiscash"] },
      { name: "Mistralton Cave", encounters: ["Boldore", "Kangaskhan", "Aron", "Wynaut", "Axew", "Teddiursa", "Deino", "Bagon", "Larvitar", "Wobbuffet", "Lairon", "Ursaring", "Shelgon", "Pupitar"] },
      { name: "Chargestone Cave", encounters: ["Nosepass", "Klink", "Geodude", "Ferroseed", "Diglett", "Boldore", "Magnemite", "Joltik", "Tynamo", "Durant", "Heatmor", "Voltorb", "Graveler", "Dugtrio", "Magneton", "Electrode", "Probopass"] },
      { name: "Route 7", encounters: ["Yanma", "Zebstrika", "Deerling", "Sawsbuck", "Watchog", "Phanpy", "Donphan", "Aipom", "Furret", "Kecleon", "Zangoose", "Seviper", "Spinda", "Audino", "Cubchoo", "Beartic", "Snorunt", "Sneasel"] },
      { name: "Celestial Tower", encounters: ["Litwick", "Cubone", "Elgyem", "Chingling", "Shuppet", "Duskull", "Bronzor", "Haunter", "Murkrow", "Misdreavus", "Chimecho", "Lampent", "Noctowl", "Marowak", "Drifblim", "Dusclops", "Beheeyem", "Banette", "Bronzong"] },
      { name: "Reversal Mountain (Outside)", encounters: ["Spoink", "Grumpig", "Cacturne", "Camerupt", "Drifblim", "Skorupi", "Drapion", "Numel", "Rhydon", "Rhyhorn", "Skarmory", "Torkoal", "Gligar", "Trapinch", "Audino"] },
      { name: "Reversal Mountain (Inside)", encounters: ["Mienfoo", "Grumpig", "Wooper", "Spoink", "Numel", "Boldore", "Quagsire", "Druddigon", "Magcargo", "Throh", "Sawk", "Camerupt", "Golduck"] },
      { name: "Strange House", encounters: ["Litwick", "Shuppet", "Banette", "Gothorita", "Duosion", "Duskull", "Dusclops", "Drowzee", "Hypno", "Kirlia", "Bronzong", "Spiritomb"] },
      { name: "Undella Town", encounters: ["Frillish", "Staryu", "Basculin", "Jellicent", "Remoraid", "Tentacool", "Luvdisc", "Cloyster"] },
      { name: "Undella Bay", encounters: ["Frillish", "Mantyke", "Wailmer", "Wailord", "Sealeo", "Spheal", "Remoraid", "Horsea", "Chinchou", "Octillery", "Lanturn", "Jellicent"] },
      { name: "Route 14", encounters: ["Golduck", "Swablu", "Altaria", "Absol", "Drifblim", "Mienfoo", "Tropius", "Jigglypuff", "Chansey", "Audino", "Emolga", "Wigglytuff", "Basculin", "Buizel", "Floatzel", "Psyduck"] },
      { name: "Abundant Shrine", encounters: ["Cottonee", "Petilil", "Golduck", "Gloom", "Altaria", "Marill", "Swablu", "Pineco", "Eevee", "Vulpix", "Slowpoke", "Audino", "Whimsicott", "Lilligant", "Vileplume", "Bellossom", "Ninetales", "Emolga", "Goldeen", "Seaking", "Qwilfish", "Corphish", "Basculin", "Crawdaunt"] },
      { name: "Seaside Cave", encounters: ["Woobat", "Stunfisk", "Golduck", "Gurdurr", "Machoke", "Tynamo", "Seel", "Boldore", "Shuckle", "Dwebble", "Spheal", "Frillish", "Jellicent", "Dewgong", "Luvdisc", "Shellder", "Cloyster", "Eelektrik", "Crustle", "Sealeo"] },
      { name: "Route 13", encounters: ["Tangela", "Swellow", "Golbat", "Lunatone", "Solrock", "Hoppip", "Skiploom", "Wingull", "Linoone", "Audino", "Emolga", "Jumpluff", "Crobat", "Tangrowth", "Luvdisc", "Jellicent", "Frillish", "Corsola", "Krabby", "Staryu", "Kingler", "Starmie"] },
      { name: "Route 12", encounters: ["Ponyta", "Rapidash", "Combee", "Beautifly", "Dustox", "Girafarig", "Cherubi", "Cherrim", "Heracross", "Pinsir", "Doduo", "Dodrio", "Staravia", "Audino", "Emolga", "Dunsparce", "Staraptor"] },
      { name: "Village Bridge", encounters: ["Exeggcute", "Ducklett", "Bibarel", "Marill", "Rufflet", "Braviary", "Vullaby", "Mandibuzz", "Volbeat", "Zangoose", "Illumise", "Seviper", "Farfetch'd", "Chatot", "Audino", "Emolga", "Dunsparce", "Exeggutor", "Azumarill", "Swanna", "Basculin", "Lapras", "Carvanha", "Sharpedo"] },
      { name: "Route 11", encounters: ["Shelmet", "Karrablast", "Golduck", "Fearow", "Zangoose", "Seviper", "Marill", "Amoonguss", "Gligar", "Audino", "Emolga", "Azumarill", "Buizel", "Basculin", "Floatzel", "Finneon", "Lumineon"] },
      { name: "Route 9", encounters: ["Poochyena", "Mightyena", "Houndour", "Houndoom", "Garbodor", "Gothorita", "Duosion", "Swalot", "Bisharp", "Kirlia", "Weepinbell", "Victreebel", "Munchlax", "Audino", "Emolga", "Gothitelle", "Reuniclus"] },
      { name: "Route 21", encounters: ["Shellder", "Staryu", "Basculin", "Cloyster", "Relicanth"] },
      { name: "Humilau City", encounters: ["Clamperl", "Alomomola", "Tentacool", "Tentacruel", "Luvdisc", "Huntail", "Gorebyss"] },
      { name: "Route 22", encounters: ["Mienfoo", "Mienshao", "Amoonguss", "Weepinbell", "Gloom", "Venomoth", "Piloswine", "Ledian", "Ariados", "Parasect", "Delibird", "Audino", "Emolga", "Vileplume", "Victreebel", "Bellossom", "Mamoswine", "Lotad", "Lombre", "Surskit", "Masquerain", "Goldeen", "Basculin", "Seaking"] },
      { name: "Giant Chasm", encounters: ["Tangela", "Swellow", "Golbat", "Lunatone", "Solrock", "Clefairy", "Vanillish", "Piloswine", "Audino", "Vanilluxe", "Mamoswine", "Clefable", "Crobat", "Delibird", "Boldore", "Jynx", "Cryogonal", "Sneasel", "Shellos", "Seel", "Gastrodon", "Dewgong", "Shellder", "Cloyster", "Ditto", "Metang", "Snorunt", "Abomasnow", "Snover"] },
      { name: "Route 23", encounters: ["Bouffalant", "Mienfoo", "Mienshao", "Sawk", "Throh", "Vullaby", "Mandibuzz", "Rufflet", "Braviary", "Tropius", "Amoonguss", "Gligar", "Tauros", "Audino", "Emolga", "Wooper", "Shellos", "Quagsire", "Gastrodon", "Krabby", "Basculin", "Kingler"] },
      { name: "Victory Road", encounters: ["Absol", "Golurk", "Banette", "Dusclops", "Hypno", "Lampent", "Gothorita", "Duosion", "Basculin", "Marill", "Azumarill", "Frillish", "Tranquill", "Altaria", "Persian", "Scrafty", "Onix", "Skarmory", "Fearow", "Mandibuzz", "Braviary", "Audino", "Dunsparce", "Unfezant", "Buizel", "Floatzel", "Cottonee", "Petilil", "Nuzleaf", "Lombre", "Carnivine", "Roselia", "Exeggcute", "Vigoroth", "Venomoth", "Forretress", "Panpour", "Pansear", "Pansage", "Roserade", "Slaking", "Ludicolo", "Shiftry", "Boldore", "Donphan", "Lairon", "Durant", "Magneton", "Heatmor", "Kadabra", "Rhydon", "Ursaring", "Parasect", "Graveler", "Wobbuffet", "Mawile", "Sableye", "Golbat", "Electrode", "Ditto", "Excadrill", "Gurdurr", "Machoke", "Throh", "Sawk", "Nidorino", "Nidorina", "Medicham", "Primeape", "Riolu", "Nidoqueen", "Nidoking", "Lucario", "Druddigon", "Magmar", "Steelix", "Electabuzz", "Kangaskhan", "Arbok", "Shelgon", "Zweilous", "Fraxure", "Gabite", "Woobat", "Swoobat", "Hariyama", "Pupitar", "Loudred", "Bisharp"] },
      { name: "N's Castle", encounters: ["Rhydon", "Steelix", "Druddigon", "Excadrill", "Zweilous", "Durant", "Heatmor", "Fraxure", "Magmar", "Electabuzz", "Donphan", "Ursaring"] },
      { name: "Route 8 (Moor of Icirrus)", encounters: ["Palpitoad", "Quagsire", "Stunfisk", "Karrablast", "Shelmet", "Toxicroak", "Gastrodon", "Seismitoad", "Barboach", "Whiscash"] },
      { name: "Icirrus City", encounters: ["Palpitoad", "Quagsire", "Gastrodon", "Stunfisk", "Seismitoad", "Barboach", "Whiscash"] },
      { name: "Dragonspiral Tower", encounters: ["Tranquill", "Mienshao", "Sawsbuck", "Druddigon", "Kadabra", "Altaria", "Audino", "Emolga", "Alakazam", "Unfezant", "Basculin", "Lapras", "Dratini", "Dragonair", "Dragonite", "Vanillish", "Beartic", "Vanilluxe"] },
      { name: "Dragonspiral Tower (Indoors)", encounters: ["Golett", "Golurk", "Mienshao", "Druddigon", "Bronzong"] },
      { name: "Twist Mountain", encounters: ["Boldore", "Excadrill", "Woobat", "Donphan", "Ursaring", "Heatmor", "Durant", "Graveler", "Golbat", "Azumarill", "Onix", "Cryogonal", "Steelix", "Beartic", "Glalie", "Vanillish"] },
      { name: "Underground Ruins", encounters: ["Graveler", "Excadrill", "Golbat", "Onix", "Sandslash", "Steelix", "Lairon", "Durant", "Nosepass", "Lunatone", "Solrock", "Claydol", "Dusclops"] },
      { name: "Marvellous Bridge", encounters: ["Swanna", "Pelipper", "Fearow", "Skiploom", "Pidgeotto", "Farfetch'd", "Chatot"] },
      { name: "Route 15", encounters: ["Sandslash", "Gligar", "Sawk", "Throh", "Scrafty", "Pupitar", "Skarmory", "Fearow", "Primeape", "Munchlax", "Audino", "Emolga", "Snorlax", "Tyranitar", "Gliscor"] },
      { name: "Pinwheel Forest (Inside)", encounters: ["Swadloon", "Whirlipede", "Exeggcute", "Heracross", "Shroomish", "Pinsir", "Gloom", "Scyther", "Weepinbell", "Parasect", "Carnivine", "Murkrow", "Roselia", "Misdreavus", "Vigoroth", "Pikachu", "Venomoth", "Audino", "Simisage", "Simisear", "Simipour", "Scizor", "Slaking", "Raichu", "Scolipede", "Marill", "Basculin", "Azumarill", "Goldeen", "Seaking"] },
      { name: "Pinwheel Forest (Outside)", encounters: ["Gurdurr", "Ariados", "Palpitoad", "Ledian", "Throh", "Wormadam", "Sawk", "Mothim", "Medicham", "Machoke", "Toxicroak", "Hariyama", "Yanma", "Audino", "Seismitoad", "Yanmega"] },
      { name: "Route 3", encounters: ["Herdier", "Tranquill", "Zebstrika", "Liepard", "Watchog", "Yanma", "Flaaffy", "Growlithe", "Nuzleaf", "Lombre", "Audino", "Yanmega", "Ludicolo", "Shiftry", "Arcanine", "Lotad", "Basculin", "Corphish", "Crawdaunt"] },
      { name: "Wellspring Cave", encounters: ["Boldore", "Dugtrio", "Swoobat", "Excadrill", "Onix", "Golbat", "Loudred", "Wooper", "Basculin", "Quagsire", "Barboach", "Shellder", "Whiscash", "Cloyster"] },
      { name: "Striation City", encounters: ["Basculin", "Corphish", "Crawdaunt", "Goldeen", "Psyduck", "Seaking"] },
      { name: "Dreamyard", encounters: ["Watchog", "Liepard", "Munna", "Raticate", "Hypno", "Jigglypuff", "Venomoth", "Ledian", "Ariados", "Audino", "Dunsparce", "Wigglytuff", "Musharna", "Golbat", "Kirlia", "Persian", "Lunatone", "Solrock"] },
      { name: "Route 2", encounters: ["Watchog", "Herdier", "Liepard", "Mightyena", "Primeape", "Beautifly", "Dustox", "Butterfree", "Beedrill", "Audino", "Dunsparce", "Stoutland"] },
      { name: "Route 1", encounters: ["Lillipup", "Herdier", "Pidgey", "Pidgeotto", "Bidoof", "Bibarel", "Sentret", "Furret", "Patrat", "Watchog", "Zigzagoon", "Linoone", "Starly", "Staravia", "Hoothoot", "Noctowl", "Jigglypuff", "Scrafty", "Audino", "Dunsparce", "Pidgeot", "Stoutland", "Staraptor", "Wigglytuff", "Basculin", "Feebas", "Milotic"] },
      { name: "Route 17", encounters: ["Frillish", "Phione", "Mantyke", "Mantine", "Jellicent", "Finneon", "Seadra", "Qwilfish", "Lumineon", "Kingdra"] },
      { name: "Route 18", encounters: ["Scrafty", "Crustle", "Throh", "Sawk", "Watchog", "Kangaskhan", "Carnivine", "Tropius", "Audino", "Dunsparce", "Frillish", "Alomomola", "Tentacool", "Tentacruel", "Jellicent", "Finneon", "Lumineon", "Chinchou", "Qwilfish", "Seadra", "Kingdra", "Lanturn"] },
      { name: "P2 Laboratory", encounters: ["Watchog", "Herdier", "Weezing", "Magneton", "Klang", "Scrafty", "Electrode", "Klink", "Magnemite", "Audino", "Porygon", "Klinklang", "Magnezone", "Stoutland", "Porygon2", "Frillish", "Alomomola", "Tentacool", "Tentacruel", "Jellicent", "Finneon", "Lumineon", "Chinchou", "Qwilfish", "Seadra", "Kingdra", "Lanturn"] },
      { name: "The Nature Preserve", encounters: ["Servine", "Eevee", "Pignite", "Leafeon", "Dewott", "Vaporeon", "Chansey", "Jolteon", "Fraxure", "Flareon", "Kecleon", "Umbreon", "Girafarig", "Espeon", "Nuzleaf", "Glaceon", "Audino", "Dunsparce", "Serperior", "Samurott", "Emboar", "Blissey", "Psyduck", "Golduck", "Dratini", "Dragonair", "Dragonite", "Magikarp", "Feebas", "Gyarados", "Milotic"] },
      { name: "Hidden Grotto — Route 5", encounters: ["Pachirisu", "Liepard", "Minccino", "Sigilyph", "Nidorina", "Nidorino", "Gothorita", "Duosion", "Squirtle", "Totodile", "Stantler"] },
      { name: "Hidden Grotto — Lostlorn Forest", encounters: ["Pansage", "Pansear", "Panpour", "Burmy", "Heracross", "Pinsir", "Goldeen", "Exeggcute", "Bulbasaur", "Treecko", "Scyther"] },
      { name: "Hidden Grotto — Route 6 (Driftveil entrance)", encounters: ["Shroomish", "Hoothoot", "Natu", "Mankey", "Tympole", "Mime Jr.", "Bonsly", "Yanma", "Snover", "Chikorita", "Turtwig"] },
      { name: "Hidden Grotto — Route 6 (Mistralton Cave entrance)", encounters: ["Rhyhorn", "Onix", "Whismur", "Geodude", "Gurdurr", "Aron", "Nosepass", "Tyrogue", "Gible", "Cyndaquil", "Torchic"] },
      { name: "Hidden Grotto — Floccesy Ranch", encounters: ["Azumarill", "Herdier", "Quagsire", "Swellow", "Zebstrika", "Watchog", "Dunsparce", "Ponyta", "Houndour", "Miltank", "Tauros"] },
      { name: "Hidden Grotto — Route 7", encounters: ["Swinub", "Snorunt", "Phanpy", "Aipom", "Cubchoo", "Spinda", "Zangoose", "Seviper", "Sneasel", "Charmander", "Chimchar"] },
      { name: "Hidden Grotto — Abundant Shrine (entrance)", encounters: ["Oddish", "Psyduck", "Pineco", "Swablu", "Qwilfish", "Corphish", "Budew", "Marill", "Eevee", "Slowpoke", "Vulpix", "Abra"] },
      { name: "Hidden Grotto — Abundant Shrine (back pond)", encounters: ["Swablu", "Alomomola", "Corphish", "Krabby", "Qwilfish", "Carvanha", "Dratini", "Poliwag"] },
      { name: "Hidden Grotto — Route 13 (near Cobalion's Grove)", encounters: ["Hoppip", "Zigzagoon", "Lunatone", "Solrock", "Zubat", "Taillow", "Luvdisc", "Wingull", "Mudkip", "Piplup", "Staryu"] },
      { name: "Hidden Grotto — Route 9", encounters: ["Croagunk", "Scraggy", "Poochyena", "Gulpin", "Bellsprout", "Druddigon", "Houndour", "Grimer", "Ralts", "Magnemite", "Golett", "Munchlax"] },
      { name: "Hidden Grotto — Route 22", encounters: ["Venonat", "Ledyba", "Spinarak", "Shuckle", "Surskit", "Skitty", "Shelmet", "Karrablast", "Mienfoo", "Delibird", "Gligar", "Corsola"] },
      { name: "Hidden Grotto — Giant Chasm", encounters: ["Clefairy", "Absol", "Drowzee", "Castform", "Porygon", "Jynx", "Buneary", "Vanillish", "Drilbur", "Beldum", "Ditto", "Roggenrola"] },
      { name: "Hidden Grotto — Route 13 (outside Giant Chasm)", encounters: ["Kecleon", "Farfetch'd", "Shellos", "Seel", "Spheal", "Snorunt", "Horsea", "Feebas", "Drifloon", "Togepi", "Happiny"] },
      { name: "Hidden Grotto — Route 23", encounters: ["Zangoose", "Seviper", "Throh", "Sawk", "Teddiursa", "Tropius", "Wooper", "Smeargle", "Glameow", "Stunky", "Tauros", "Gastly"] },
      { name: "Hidden Grotto — Pinwheel Forest (deep in the woods)", encounters: ["Amoonguss", "Murkrow", "Pinsir", "Scyther", "Beedrill", "Butterfree", "Breloom", "Scolipede"] },
      { name: "Hidden Grotto — Pinwheel Forest (Challenger's Rock)", encounters: ["Poliwhirl", "Hariyama", "Medicham", "Shelgon", "Wormadam", "Mothim", "Ledian", "Ariados"] },
      { name: "Hidden Grotto — Route 3 (doubles grass)", encounters: ["Pachirisu", "Manectric", "Zebstrika", "Luxray", "Lombre", "Nuzleaf", "Ninetales", "Arcanine"] },
      { name: "Hidden Grotto — Route 3 (over the pond)", encounters: ["Bibarel", "Venonat", "Lombre", "Masquerain", "Basculin", "Lanturn", "Flaaffy", "Mightyena"] },
      { name: "Hidden Grotto — Route 2", encounters: ["Watchog", "Nidorino", "Nidorina", "Granbull", "Primeape", "Herdier", "Dunsparce", "Kricketune"] },
      { name: "Hidden Grotto — Route 18", encounters: ["Kingler", "Crawdaunt", "Chatot", "Dragonite", "Feebas", "Crustle", "Galvantula", "Maractus"] },
      { name: "Gift — Starter (Aspertia City)", encounters: ["Snivy", "Tepig", "Oshawott"] },
      { name: "Gift — Elemental Monkey (Floccesy Town)", encounters: ["Pansage", "Panpour", "Pansear"] },
      { name: "Gift — Egg (Floccesy Ranch)", encounters: ["Pichu", "Igglybuff", "Teddiursa", "Slugma", "Tyrogue", "Smoochum", "Elekid", "Magby", "Carvanha", "Spheal", "Budew", "Munna", "Blitzle", "Vanillite", "Litwick", "Elgyem", "Cubchoo"] },
      { name: "Gift — Kanto starter (Virbank City)", encounters: ["Bulbasaur", "Charmander", "Squirtle"] },
      { name: "Gift — Meditite Egg (Brawly)", encounters: ["Meditite"] },
      { name: "Gift — Eevee (Castelia City)", encounters: ["Eevee"] },
      { name: "Gift — Johto starter (Castelia City, Battle Company)", encounters: ["Chikorita", "Cyndaquil", "Totodile"] },
      { name: "Gift — Egg (Castelia Battle Company)", encounters: ["Bonsly", "Mime Jr.", "Glameow", "Stunky"] },
      { name: "Gift — Fossil (Relic Castle)", encounters: ["Omanyte", "Kabuto", "Lileep", "Anorith", "Cranidos", "Shieldon", "Tirtouga", "Archen"] },
      { name: "Gift — Hoenn starter (Anville Town)", encounters: ["Treecko", "Torchic", "Mudkip"] },
      { name: "Gift — Sinnoh starter (Driftveil City)", encounters: ["Turtwig", "Chimchar", "Piplup"] },
      { name: "Gift — Zorua (Plasma Safehouse)", encounters: ["Zorua"] },
      { name: "Gift — Corsola (Season Research Lab)", encounters: ["Corsola"] },
      { name: "Static — Stantler (Route 5 Hidden Grotto)", encounters: ["Stantler"] },
      { name: "Static — Volcarona (Relic Passage, PWT side)", encounters: ["Volcarona"] },
      { name: "Static — Lapras (Village Bridge)", encounters: ["Lapras"] },
      { name: "Static — Rotom (Shopping Mall Nine)", encounters: ["Rotom"] },
      { name: "Static — Crustle (Seaside Cave)", encounters: ["Crustle"] },
      { name: "Legendary — Jirachi (Dreamyard)", encounters: ["Jirachi"] },
      { name: "Legendary — Cobalion (Route 13)", encounters: ["Cobalion"] },
      { name: "Legendary — Virizion (Route 11)", encounters: ["Virizion"] },
      { name: "Legendary — Terrakion (Route 22)", encounters: ["Terrakion"] },
      { name: "Legendary — Victini (Castelia Gardens)", encounters: ["Victini"] },
      { name: "Legendary — Zapdos (Chargestone Cave)", encounters: ["Zapdos"] },
      { name: "Legendary — Moltres (Reversal Mountain)", encounters: ["Moltres"] },
      { name: "Legendary — Articuno (Giant Chasm, outside)", encounters: ["Articuno"] },
      { name: "Legendary — Regirock / Regice / Registeel (Underground Ruins)", encounters: ["Regirock", "Regice", "Registeel"] },
      { name: "Legendary — Heatran (Reversal Mountain)", encounters: ["Heatran"] },
      { name: "Legendary — Regigigas (Twist Mountain)", encounters: ["Regigigas"] },
      { name: "Legendary — Latias (Route 15)", encounters: ["Latias"] },
      { name: "Legendary — Latios (Route 18)", encounters: ["Latios"] },
      { name: "Legendary — Kyogre (Abyssal Ruins)", encounters: ["Kyogre"] },
      { name: "Legendary — Groudon (Desert Resort)", encounters: ["Groudon"] },
      { name: "Legendary — Rayquaza (Celestial Tower)", encounters: ["Rayquaza"] },
      { name: "Legendary — Deoxys (Giant Chasm)", encounters: ["Deoxys"] },
      { name: "Legendary — Uxie (Nacrene City)", encounters: ["Uxie"] },
      { name: "Legendary — Mesprit (Celestial Tower)", encounters: ["Mesprit"] },
      { name: "Legendary — Azelf (Route 23)", encounters: ["Azelf"] },
      { name: "Legendary — Mewtwo (Wellspring Cave)", encounters: ["Mewtwo"] },
      { name: "Legendary — Mew (Faraway Island)", encounters: ["Mew"] },
      { name: "Legendary — Raikou (Chargestone Cave)", encounters: ["Raikou"] },
      { name: "Legendary — Entei (Route 23)", encounters: ["Entei"] },
      { name: "Legendary — Suicune (Route 13)", encounters: ["Suicune"] },
      { name: "Legendary — Lugia (Route 17)", encounters: ["Lugia"] },
      { name: "Legendary — Ho-Oh (Aspertia Outlook)", encounters: ["Ho-Oh"] },
      { name: "Legendary — Celebi (Entralink)", encounters: ["Celebi"] },
      { name: "Legendary — Dialga (Mistralton Cave)", encounters: ["Dialga"] },
      { name: "Legendary — Palkia (Route 18)", encounters: ["Palkia"] },
      { name: "Legendary — Giratina (Unity Tower)", encounters: ["Giratina"] },
      { name: "Legendary — Arceus (Nature Preserve)", encounters: ["Arceus"] },
      { name: "Legendary — Cresselia (Marvellous Bridge)", encounters: ["Cresselia"] },
      { name: "Legendary — Darkrai (Strange House)", encounters: ["Darkrai"] },
      { name: "Gift — Manaphy Egg (Route 3 Gate)", encounters: ["Manaphy"] },
      { name: "Legendary — Shaymin (Pinwheel Forest)", encounters: ["Shaymin"] },
      { name: "Legendary — Tornadus (Route 8, Moor of Icirrus)", encounters: ["Tornadus"] },
      { name: "Legendary — Thundurus (Dragonspiral Tower)", encounters: ["Thundurus"] },
      { name: "Legendary — Landorus (Abundant Shrine)", encounters: ["Landorus"] },
      { name: "Legendary — Reshiram / Zekrom (Dragonspiral Tower)", encounters: ["Reshiram", "Zekrom"] },
      { name: "Legendary — Kyurem (Giant Chasm)", encounters: ["Kyurem"] },
      { name: "Legendary — Keldeo (Pledge Grove)", encounters: ["Keldeo"] },
      { name: "Legendary — Meloetta (Accumula Town)", encounters: ["Meloetta"] },
      { name: "Legendary — Genesect (P2 Laboratory)", encounters: ["Genesect"] },
    ]
  },

  "Volt White 2 Redux": {
    badgeCount: 8,
    routes: [] // Mirrors Blaze Black 2 Redux, with the VW2R-only swaps in mirrorVersionPairs below
  },

  // ══════════════════════════════════════════════════════════════
  //  RADICAL RED (Kanto — FireRed base)
  //  Extremely difficult, competitive movesets on all trainers.
  //  All Pokémon available by Brock, abilities changed, etc.
  // ══════════════════════════════════════════════════════════════

  // ══════════════════════════════════════════════════════════════
  //  BLAZE BLACK / VOLT WHITE (Unova — BW base)
  //  By Drayano. All 649 Pokémon available. Every route expanded.
  //  Volt White mirrors Blaze Black routes (minor version diffs noted).
  //  Version diffs: BB gets Zekrom/Thundurus/red Basculin/pink Shellos,
  //                 VW gets Reshiram/Tornadus/blue Basculin/blue Shellos.
  // ══════════════════════════════════════════════════════════════

  "Blaze Black": {
    badgeCount: 8,
    routes: [
      { name: "Route 1",             encounters: ["Lillipup", "Pidgey", "Bidoof", "Sentret", "Rattata", "Zigzagoon", "Starly", "Hoothoot"] },
      { name: "Route 2",             encounters: ["Purrloin", "Patrat", "Kricketot", "Caterpie", "Wurmple", "Weedle", "Poochyena", "Meowth", "Spearow", "Mankey"] },
      { name: "Striaton City",       encounters: ["Marill", "Psyduck", "Slowpoke", "Staryu", "Basculin"] },
      { name: "Dreamyard",           encounters: ["Munna", "Drowzee", "Spinda", "Natu", "Venonat", "Ralts", "Clefairy", "Jigglypuff", "Nidoran♂", "Nidoran♀", "Togepi", "Jirachi"] },
      { name: "Route 3",             encounters: ["Mareep", "Taillow", "Shellos", "Sunkern", "Lotad", "Seedot", "Shinx", "Abra", "Phanpy", "Blitzle", "Pidove", "Growlithe", "Vulpix", "Hoppip", "Budew", "Houndour"] },
      { name: "Wellspring Cave",     encounters: ["Woobat", "Zubat", "Geodude", "Roggenrola", "Aron", "Whismur", "Wooper", "Bronzor", "Axew", "Teddiursa", "Gible", "Diglett"] },
      { name: "Pinwheel Forest",     encounters: ["Tympole", "Timburr", "Meditite", "Spinarak", "Ledyba", "Machop", "Makuhita", "Croagunk", "Slakoth", "Throh", "Sawk", "Dunsparce", "Doduo", "Snubbull", "Aipom", "Cubone", "Heracross", "Cottonee", "Petilil", "Sewaddle", "Venipede", "Oddish", "Bellsprout", "Shroomish", "Exeggcute", "Murkrow", "Misdreavus", "Snivy", "Pansage", "Panpour", "Pansear", "Bulbasaur", "Chikorita", "Treecko", "Turtwig"] },
      { name: "Liberty Garden",      encounters: ["Victini"] },
      { name: "Route 4",             encounters: ["Sandile", "Sandshrew", "Darumaka", "Scraggy", "Cacnea", "Trapinch", "Vullaby", "Hippopotas", "Elgyem", "Frillish", "Clamperl", "Relicanth"] },
      { name: "Desert Resort",       encounters: ["Sandile", "Sandshrew", "Darumaka", "Scraggy", "Cacnea", "Dwebble", "Baltoy", "Trapinch", "Hippopotas", "Gligar", "Maractus", "Sigilyph", "Skarmory", "Darmanitan"] },
      { name: "Relic Castle",        encounters: ["Sandile", "Sandshrew", "Rhyhorn", "Numel", "Golett", "Bronzor", "Onix", "Trapinch", "Yamask", "Gastly", "Shuppet", "Duskull", "Elgyem", "Litwick", "Beldum", "Larvitar", "Larvesta", "Krokorok", "Cofagrigus", "Vibrava", "Hippowdon", "Sandslash", "Claydol", "Sigilyph", "Darmanitan", "Unown", "Regirock", "Registeel", "Regigigas", "Volcarona"] },
      { name: "Route 5",             encounters: ["Solosis", "Gothita", "Koffing", "Trubbish", "Gulpin", "Grimer", "Ditto", "Mime Jr.", "Bonsly", "Pachirisu", "Nidorina", "Nidorino", "Rufflet", "Lickitung", "Smeargle", "Minccino", "Miltank", "Tauros", "Bagon", "Munchlax"] },
      { name: "Route 16",            encounters: ["Ekans", "Pineco", "Skorupi", "Electrike", "Combee", "Paras", "Buneary", "Pawniard", "Drifloon", "Spoink", "Zangoose", "Seviper", "Stunky", "Glameow", "Slugma", "Vespiquen", "Parasect", "Girafarig"] },
      { name: "Lostlorn Forest",     encounters: ["Karrablast", "Shelmet", "Yanma", "Pichu", "Psyduck", "Surskit", "Farfetch'd", "Chatot", "Misdreavus", "Murkrow", "Escavalier", "Accelgor", "Zorua", "Eevee", "Pikachu", "Kecleon", "Whimsicott", "Lilligant", "Mew", "Celebi"] },
      { name: "Driftveil City",      encounters: ["Frillish", "Tentacool", "Staryu", "Horsea", "Wailmer", "Mantyke"] },
      { name: "Cold Storage",        encounters: ["Vanillite", "Herdier", "Snorunt", "Swinub", "Cubchoo", "Buizel", "Mienfoo", "Taillow", "Vanillish", "Floatzel", "Sneasel", "Delibird", "Smoochum", "Piloswine"] },
      { name: "Route 6",             encounters: ["Cherubi", "Deerling", "Stantler", "Foongus", "Pidgeotto", "Natu", "Mime Jr.", "Bonsly", "Plusle", "Minun", "Cherrim", "Sawsbuck", "Xatu", "Mr. Mime", "Sudowoodo", "Chansey", "Snover", "Finneon", "Goldeen", "Chinchou"] },
      { name: "Chargestone Cave",    encounters: ["Joltik", "Klink", "Elekid", "Magnemite", "Voltorb", "Ferroseed", "Nosepass", "Lairon", "Mawile", "Sableye", "Tynamo", "Durant", "Deino", "Galvantula", "Klang", "Electabuzz", "Magneton", "Electrode", "Ferrothorn", "Eelektrik", "Porygon", "Rotom", "Zapdos"] },
      { name: "Route 7",             encounters: ["Ponyta", "Aipom", "Magby", "Nincada", "Doduo", "Cubone", "Skarmory", "Pachirisu", "Torkoal", "Gligar", "Rapidash", "Ambipom", "Magmar", "Ninjask", "Dodrio", "Marowak", "Heatmor", "Bouffalant", "Miltank", "Tauros"] },
      { name: "Celestial Tower",     encounters: ["Litwick", "Elgyem", "Chingling", "Gastly", "Duskull", "Shuppet", "Wynaut", "Bronzor", "Lampent", "Beheeyem", "Chimecho", "Haunter", "Dusclops", "Banette", "Wobbuffet", "Bronzong", "Misdreavus", "Murkrow", "Drifblim", "Noctowl", "Absol", "Spiritomb", "Cresselia"] },
      { name: "Route 17 / 18",       encounters: ["Wailmer", "Corsola", "Mantyke", "Wailord", "Mantine", "Luvdisc", "Alomomola", "Throh", "Sawk", "Heracross", "Munchlax", "Dwebble", "Lickitung", "Kangaskhan", "Tropius", "Snorlax", "Lickilicky", "Carvanha", "Qwilfish", "Sharpedo", "Manaphy", "Phione"] },
      { name: "P2 Laboratory",       encounters: ["Porygon", "Klang", "Magneton", "Electrode", "Kingler", "Shuckle", "Porygon2", "Wingull", "Tentacool", "Pelipper"] },
      { name: "Mistralton Cave",     encounters: ["Onix", "Rhyhorn", "Larvitar", "Bagon", "Beldum", "Gible", "Axew", "Deino", "Steelix", "Rhydon", "Pupitar", "Shelgon", "Metang", "Gabite", "Fraxure", "Zweilous", "Uxie", "Mesprit", "Azelf", "Cobalion"] },
      { name: "Twist Mountain",      encounters: ["Phanpy", "Teddiursa", "Cubchoo", "Sneasel", "Delibird", "Swinub", "Graveler", "Boldore", "Cryogonal", "Gurdurr", "Donphan", "Ursaring", "Beartic", "Piloswine", "Mawile", "Sableye", "Durant", "Regice"] },
      { name: "Icirrus City / Route 8", encounters: ["Palpitoad", "Stunfisk", "Croagunk", "Gulpin", "Koffing", "Grimer", "Gastrodon", "Quagsire", "Toxicroak", "Swalot", "Weezing", "Muk", "Barboach", "Whiscash", "Seismitoad"] },
      { name: "Moor of Icirrus",     encounters: ["Quagsire", "Stunfisk", "Gastrodon", "Toxicroak", "Swalot", "Weezing", "Muk", "Palpitoad", "Keldeo"] },
      { name: "Dragonspiral Tower",  encounters: ["Mienfoo", "Deerling", "Druddigon", "Swablu", "Kadabra", "Mienshao", "Sawsbuck", "Altaria", "Alakazam", "Snover", "Cubchoo", "Vanillite", "Abomasnow", "Beartic", "Vanillish", "Horsea", "Dratini", "Seadra", "Dragonair", "Kingdra", "Dragonite", "Baltoy", "Golett", "Claydol", "Golurk", "Articuno", "Suicune"] },
      { name: "Route 9",             encounters: ["Gothorita", "Duosion", "Kirlia", "Minccino", "Pawniard", "Skitty", "Liepard", "Persian", "Flaaffy", "Luxio", "Hypno", "Cinccino", "Bisharp", "Garbodor", "Houndoom", "Granbull", "Gothitelle", "Reuniclus", "Raikou", "Entei"] },
      { name: "Route 10",            encounters: ["Herdier", "Pidgeotto", "Rufflet", "Vullaby", "Machoke", "Primeape", "Amoonguss", "Tranquill", "Mandibuzz", "Braviary", "Bouffalant", "Grumpig", "Drapion", "Scrafty", "Heracross", "Manectric", "Linoone", "Bibarel", "Skiploom", "Arbok", "Sandslash", "Dodrio", "Zangoose", "Seviper", "Scyther", "Pinsir", "Chansey", "Blissey", "Thundurus", "Latias", "Latios"] },
      { name: "Victory Road",        encounters: ["Heatmor", "Torkoal", "Mandibuzz", "Braviary", "Skarmory", "Gliscor", "Pupitar", "Fraxure", "Donphan", "Ursaring", "Zweilous", "Woobat", "Hariyama", "Medicham", "Lairon", "Azumarill", "Excadrill", "Dugtrio", "Steelix", "Sandslash", "Dewgong", "Lapras", "Basculin", "Gyarados", "Whiscash", "Loudred", "Durant", "Golbat", "Klang", "Rhydon", "Boldore", "Gurdurr", "Terrakion"] },
      { name: "Giant Chasm",         encounters: ["Clefairy", "Piloswine", "Vanillish", "Metang", "Deino", "Herdier", "Ditto", "Jigglypuff", "Mamoswine", "Vanilluxe", "Metagross", "Zweilous", "Stoutland", "Lugia"] },
      { name: "Challenger's Cave",   encounters: ["Mienfoo", "Aron", "Woobat", "Golbat", "Mienshao", "Lairon", "Boldore", "Excadrill", "Dugtrio", "Steelix", "Sandslash", "Tentacruel", "Kingler", "Crawdaunt", "Kyurem"] },
      // ── GIFTS / STATICS ──
      { name: "Gift — Snivy (Nuvema Town)",    encounters: ["Snivy"] },
      { name: "Gift — Tepig (Nuvema Town)",    encounters: ["Tepig"] },
      { name: "Gift — Oshawott (Nuvema Town)", encounters: ["Oshawott"] },
      { name: "Gift — Zorua (Castelia City)",  encounters: ["Zorua"] },
      { name: "Static — Zekrom / Reshiram",    encounters: ["Zekrom", "Reshiram"] },
      { name: "Static — Victini (Liberty Garden)", encounters: ["Victini"] },
      { name: "Static — Cobalion (Mistralton Cave)", encounters: ["Cobalion"] },
      { name: "Static — Virizion (Pinwheel Forest)", encounters: ["Virizion"] },
      { name: "Static — Terrakion (Victory Road)", encounters: ["Terrakion"] },
      { name: "Static — Kyurem (Giant Chasm)", encounters: ["Kyurem"] },
    ]
  },

  "Volt White": {
    badgeCount: 8,
    routes: [] // Mirrors Blaze Black — minor version diffs (Reshiram/Tornadus/blue Basculin/blue Shellos vs Zekrom/Thundurus/red)
  },

  // ══════════════════════════════════════════════════════════════
  //  RADICAL RED (Kanto — FireRed base)
  "Radical Red": {
    badgeCount: 8,
    routes: [
      { name: "Route 1",          encounters: ["Pidgey", "Rattata", "Sentret", "Zigzagoon", "Lillipup"] },
      { name: "Route 2",          encounters: ["Pidgey", "Rattata", "Caterpie", "Weedle", "Ekans", "Sandshrew", "Pikachu"] },
      { name: "Route 3",          encounters: ["Spearow", "Jigglypuff", "Mankey", "Machop", "Meditite", "Mienfoo"] },
      { name: "Route 4",          encounters: ["Spearow", "Ekans", "Sandshrew", "Magikarp", "Nidoran♀", "Nidoran♂"] },
      { name: "Route 5",          encounters: ["Pidgey", "Meowth", "Mankey", "Oddish", "Bellsprout", "Drowzee"] },
      { name: "Route 6",          encounters: ["Pidgey", "Meowth", "Mankey", "Oddish", "Bellsprout"] },
      { name: "Route 7",          encounters: ["Pidgey", "Meowth", "Growlithe", "Vulpix", "Snubbull"] },
      { name: "Route 8",          encounters: ["Pidgey", "Meowth", "Growlithe", "Vulpix", "Ekans", "Sandshrew"] },
      { name: "Route 9",          encounters: ["Rattata", "Spearow", "Ekans", "Sandshrew", "Nidoran♀", "Nidoran♂"] },
      { name: "Route 10",         encounters: ["Spearow", "Voltorb", "Magnemite", "Electrode", "Elekid"] },
      { name: "Route 11",         encounters: ["Spearow", "Drowzee", "Ekans", "Sandshrew", "Ditto"] },
      { name: "Route 12",         encounters: ["Pidgey", "Oddish", "Bellsprout", "Venonat", "Slowpoke"] },
      { name: "Route 13",         encounters: ["Pidgey", "Oddish", "Bellsprout", "Venonat", "Weepinbell"] },
      { name: "Route 14",         encounters: ["Pidgey", "Oddish", "Bellsprout", "Scyther", "Pinsir"] },
      { name: "Route 15",         encounters: ["Pidgey", "Oddish", "Gloom", "Weepinbell", "Venomoth"] },
      { name: "Route 16",         encounters: ["Rattata", "Doduo", "Snorlax", "Spearow", "Lickitung"] },
      { name: "Route 17",         encounters: ["Rattata", "Doduo", "Fearow", "Dodrio"] },
      { name: "Route 18",         encounters: ["Rattata", "Doduo", "Fearow", "Dodrio"] },
      { name: "Route 21",         encounters: ["Tangela", "Magikarp", "Tentacool", "Corsola"] },
      { name: "Route 22",         encounters: ["Nidoran♀", "Nidoran♂", "Mankey", "Spearow"] },
      { name: "Route 23",         encounters: ["Fearow", "Nidorino", "Nidorina", "Kadabra", "Golbat"] },
      { name: "Route 24",         encounters: ["Weedle", "Caterpie", "Abra", "Oddish", "Bellsprout"] },
      { name: "Route 25",         encounters: ["Weedle", "Caterpie", "Abra", "Oddish", "Bellsprout"] },
      { name: "Viridian Forest",  encounters: ["Caterpie", "Weedle", "Pikachu", "Kakuna", "Metapod"] },
      { name: "Mt. Moon",         encounters: ["Zubat", "Geodude", "Paras", "Clefairy", "Jigglypuff", "Omanyte", "Kabuto"] },
      { name: "Rock Tunnel",      encounters: ["Zubat", "Geodude", "Machop", "Onix", "Larvitar"] },
      { name: "Pokémon Tower",    encounters: ["Gastly", "Haunter", "Cubone", "Misdreavus"] },
      { name: "Safari Zone",      encounters: ["Kangaskhan", "Tauros", "Scyther", "Pinsir", "Chansey", "Rhyhorn", "Nidoran♀", "Nidoran♂", "Exeggcute", "Dratini", "Larvitar", "Bagon", "Gible"] },
      { name: "Seafoam Islands",  encounters: ["Seel", "Shellder", "Horsea", "Psyduck", "Smoochum", "Articuno"] },
      { name: "Pokémon Mansion",  encounters: ["Growlithe", "Vulpix", "Koffing", "Ditto", "Magmar"] },
      { name: "Victory Road",     encounters: ["Geodude", "Graveler", "Machop", "Onix", "Moltres", "Garchomp", "Salamence"] },
      { name: "Power Plant",      encounters: ["Voltorb", "Electrode", "Electabuzz", "Magnemite", "Jolteon", "Zapdos"] },
      { name: "Cerulean Cave",    encounters: ["Golbat", "Ditto", "Parasect", "Rhydon", "Chansey", "Mewtwo"] },
      { name: "Diglett's Cave",   encounters: ["Diglett", "Dugtrio", "Sandshrew"] },
      // Gifts/Statics
      { name: "Gift — Bulbasaur (Pallet Town)", encounters: ["Bulbasaur"] },
      { name: "Gift — Charmander (Pallet Town)", encounters: ["Charmander"] },
      { name: "Gift — Squirtle (Pallet Town)", encounters: ["Squirtle"] },
      { name: "Gift — Eevee (Celadon Mansion)", encounters: ["Eevee"] },
      { name: "Gift — Lapras (Silph Co.)", encounters: ["Lapras"] },
      { name: "Fossil — Omanyte (Mt. Moon)", encounters: ["Omanyte"] },
      { name: "Fossil — Kabuto (Mt. Moon)", encounters: ["Kabuto"] },
      { name: "Fossil — Aerodactyl (Pallet Museum)", encounters: ["Aerodactyl"] },
      { name: "Static — Snorlax (Route 12)", encounters: ["Snorlax"] },
      { name: "Static — Snorlax (Route 16)", encounters: ["Snorlax"] },
    ]
  },

});

// ── POST-LOAD: Mirror version pairs that share identical data ──────────────
// This runs after the Object.assign so GAME_DATA already has both keys
(function mirrorVersionPairs() {
  const pairs = [
    ["Sacred Gold",  "Storm Silver"],
    ["Volt White",   "Blaze Black"],
    // 3rd item = version-exclusive species swaps { "Route name": { "BB species": "VW species" } }
    ["Volt White 2 Redux", "Blaze Black 2 Redux", { "Route 4": { "Mandibuzz": "Braviary" } }],
  ];
  pairs.forEach(([target, source, swaps]) => {
    if (GAME_DATA[target] && GAME_DATA[source]) {
      GAME_DATA[target].routes = swaps
        ? GAME_DATA[source].routes.map(r => swaps[r.name]
            ? { ...r, encounters: r.encounters.map(e => swaps[r.name][e] || e) }
            : r)
        : GAME_DATA[source].routes;
    }
  });
})();