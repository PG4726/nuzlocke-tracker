// gymdata-gen6.js — X, Y, Omega Ruby, Alpha Sapphire
//
// X and Y: serebii.net/xy (gyms, elitefour) and github.com/domtronn/nuzlocke.data (leagues/xy.txt); species and
// levels also against pokemondb.net. Where the first two disagree, the value the site already had was kept
// (Korrina's Mienfoo: Inner Focus; Diantha's Gardevoir: Pixilate; Drasna's Noivern: Boomburst), and Ramos's Jumpluff
// lists only the two moves both give.
// Omega Ruby and Alpha Sapphire: serebii.net/omegarubyalphasapphire and leagues/oras.txt of the same repository;
// species and levels also against pokemondb.net. Abilities come from leagues/oras.txt alone.
// First story fight only, no rematches. "recommend" is the site's own advice. Check: tools/bosses/gen6_verify.js
Object.assign(GYM_DATA, {

"Pokémon X": [
  { name:"Viola", title:"Gym Leader 1", badge:"Bug Badge", location:"Santalune City", type:"Bug",
    recommend:["Fire","Flying","Rock"],
    teams:[
      {team:[
        {species:"Surskit",     level:10, ability:"Swift Swim",    held:"—",            moves:["Bubble","Water Sport","Quick Attack"]},
        {species:"Vivillon",    level:12, ability:"Shield Dust",   held:"—",            moves:["Harden","Tackle","Infestation"]},
      ]},
    ]},
  { name:"Grant", title:"Gym Leader 2", badge:"Cliff Badge", location:"Cyllage City", type:"Rock",
    recommend:["Water","Grass","Fighting","Ground","Steel"],
    teams:[
      {team:[
        {species:"Amaura",      level:25, ability:"Refrigerate",   held:"—",            moves:["Thunder Wave","Rock Tomb","Aurora Beam","Take Down"]},
        {species:"Tyrunt",      level:25, ability:"Strong Jaw",    held:"—",            moves:["Bite","Rock Tomb","Stomp"]},
      ]},
    ]},
  { name:"Korrina", title:"Gym Leader 3", badge:"Rumble Badge", location:"Shalour City", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Mienfoo",     level:29, ability:"Inner Focus",   held:"—",            moves:["Fake Out","Doubleslap","Power-Up Punch"]},
        {species:"Machoke",     level:28, ability:"Guts",          held:"—",            moves:["Rock Tomb","Power-Up Punch","Leer"]},
        {species:"Hawlucha",    level:32, ability:"Unburden",      held:"—",            moves:["Hone Claws","Flying Press","Power-Up Punch"]},
      ]},
    ]},
  { name:"Ramos", title:"Gym Leader 4", badge:"Plant Badge", location:"Coumarine City", type:"Grass",
    recommend:["Fire","Flying","Ice","Poison","Bug"],
    teams:[
      {team:[
        {species:"Jumpluff",    level:30, ability:"Chlorophyll",   held:"—",            moves:["Acrobatics","Leech Seed"]},
        {species:"Weepinbell",  level:31, ability:"Chlorophyll",   held:"—",            moves:["Grass Knot","Poison Powder","Acid","Gastro Acid"]},
        {species:"Gogoat",      level:34, ability:"Sap Sipper",    held:"—",            moves:["Bulldoze","Grass Knot","Take Down"]},
      ]},
    ]},
  { name:"Clemont", title:"Gym Leader 5", badge:"Voltage Badge", location:"Lumiose City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Emolga",      level:35, ability:"Static",        held:"—",            moves:["Volt Switch","Quick Attack","Aerial Ace"]},
        {species:"Magneton",    level:35, ability:"Sturdy",        held:"—",            moves:["Thunderbolt","Electric Terrain","Mirror Shot"]},
        {species:"Heliolisk",   level:37, ability:"Dry Skin",      held:"—",            moves:["Thunderbolt","Quick Attack","Grass Knot"]},
      ]},
    ]},
  { name:"Valerie", title:"Gym Leader 6", badge:"Fairy Badge", location:"Laverre City", type:"Fairy",
    recommend:["Steel","Poison"],
    teams:[
      {team:[
        {species:"Mawile",      level:38, ability:"Hyper Cutter",  held:"—",            moves:["Feint Attack","Crunch","Iron Defense"]},
        {species:"Mr. Mime",    level:39, ability:"Soundproof",    held:"—",            moves:["Light Screen","Reflect","Psychic","Dazzling Gleam"]},
        {species:"Sylveon",     level:42, ability:"Cute Charm",    held:"—",            moves:["Dazzling Gleam","Quick Attack","Swift","Charm"]},
      ]},
    ]},
  { name:"Olympia", title:"Gym Leader 7", badge:"Psychic Badge", location:"Anistar City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Sigilyph",    level:44, ability:"Magic Guard",   held:"—",            moves:["Psychic","Air Slash","Light Screen","Reflect"]},
        {species:"Slowking",    level:45, ability:"Oblivious",     held:"—",            moves:["Psychic","Calm Mind","Power Gem","Yawn"]},
        {species:"Meowstic",    level:48, ability:"Infiltrator",   held:"—",            moves:["Psychic","Calm Mind","Fake Out","Shadow Ball"]},
      ]},
    ]},
  { name:"Wulfric", title:"Gym Leader 8", badge:"Iceberg Badge", location:"Snowbelle City", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Abomasnow",   level:56, ability:"Snow Warning",  held:"—",            moves:["Ice Beam","Ice Shard","Energy Ball"]},
        {species:"Cryogonal",   level:55, ability:"Levitate",      held:"—",            moves:["Ice Beam","Confuse Ray","Flash Cannon","Hail"]},
        {species:"Avalugg",     level:59, ability:"Ice Body",      held:"—",            moves:["Avalanche","Crunch","Curse","Gyro Ball"]},
      ]},
    ]},
  { name:"Malva", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Pyroar",      level:63, ability:"Rivalry",       held:"—",            moves:["Hyper Voice","Noble Roar","Flamethrower","Wild Charge"]},
        {species:"Torkoal",     level:63, ability:"White Smoke",   held:"—",            moves:["Curse","Flame Wheel","Stone Edge","Earthquake"]},
        {species:"Chandelure",  level:63, ability:"Flame Body",    held:"—",            moves:["Flamethrower","Confuse Ray","Confide","Shadow Ball"]},
        {species:"Talonflame",  level:65, ability:"Flame Body",    held:"—",            moves:["Quick Attack","Brave Bird","Flare Blitz","Flail"]},
      ]},
    ]},
  { name:"Siebold", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Clawitzer",   level:63, ability:"Mega Launcher", held:"—",            moves:["Dragon Pulse","Water Pulse","Aura Sphere","Dark Pulse"]},
        {species:"Starmie",     level:63, ability:"Illuminate",    held:"—",            moves:["Psychic","Light Screen","Surf","Dazzling Gleam"]},
        {species:"Gyarados",    level:63, ability:"Intimidate",    held:"—",            moves:["Waterfall","Ice Fang","Dragon Dance","Earthquake"]},
        {species:"Barbaracle",  level:65, ability:"Tough Claws",   held:"—",            moves:["Stone Edge","Razor Shell","Cross Chop","X-Scissor"]},
      ]},
    ]},
  { name:"Wikstrom", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Steel",
    recommend:["Fire","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Klefki",      level:63, ability:"Prankster",     held:"—",            moves:["Spikes","Torment","Dazzling Gleam","Flash Cannon"]},
        {species:"Probopass",   level:63, ability:"Sturdy",        held:"—",            moves:["Power Gem","Earth Power","Flash Cannon","Discharge"]},
        {species:"Scizor",      level:63, ability:"Technician",    held:"—",            moves:["X-Scissor","Iron Head","Bullet Punch","Night Slash"]},
        {species:"Aegislash",   level:65, ability:"Stance Change", held:"—",            moves:["Sacred Sword","Iron Head","King's Shield","Shadow Claw"]},
      ]},
    ]},
  { name:"Drasna", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Dragalge",    level:63, ability:"Poison Point",  held:"—",            moves:["Sludge Bomb","Surf","Thunderbolt","Dragon Pulse"]},
        {species:"Druddigon",   level:63, ability:"Rough Skin",    held:"—",            moves:["Dragon Tail","Revenge","Retaliate","Chip Away"]},
        {species:"Altaria",     level:63, ability:"Natural Cure",  held:"—",            moves:["Dragon Pulse","Moonblast","Sing","Cotton Guard"]},
        {species:"Noivern",     level:65, ability:"Frisk",         held:"—",            moves:["Flamethrower","Boomburst","Air Slash","Dragon Pulse"]},
      ]},
    ]},
  { name:"Diantha", title:"Champion", badge:"—", location:"Pokémon League", type:"Mixed",
    recommend:["Steel and Poison wall the Fairy core"],
    teams:[
      {team:[
        {species:"Hawlucha",    level:64, ability:"Limber",        held:"—",            moves:["Poison Jab","Flying Press","Swords Dance","X-Scissor"]},
        {species:"Tyrantrum",   level:65, ability:"Strong Jaw",    held:"—",            moves:["Head Smash","Dragon Claw","Earthquake","Crunch"]},
        {species:"Aurorus",     level:65, ability:"Refrigerate",   held:"—",            moves:["Thunder","Blizzard","Reflect","Light Screen"]},
        {species:"Gourgeist",   level:65, ability:"Pickup",        held:"—",            moves:["Trick-or-Treat","Phantom Force","Seed Bomb","Shadow Sneak"]},
        {species:"Goodra",      level:66, ability:"Sap Sipper",    held:"—",            moves:["Focus Blast","Dragon Pulse","Fire Blast","Muddy Water"]},
        {species:"Gardevoir",   level:68, ability:"Pixilate",      held:"Gardevoirite", moves:["Thunderbolt","Moonblast","Psychic","Shadow Ball"]},
      ]},
    ]},
],

"Pokémon Omega Ruby": [
  { name:"Roxanne", title:"Gym Leader 1", badge:"Stone Badge", location:"Rustboro City", type:"Rock",
    recommend:["Water","Grass","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Geodude",     level:12, ability:"Sturdy",        held:"—",            moves:["Tackle","Defense Curl","Rock Tomb"]},
        {species:"Nosepass",    level:14, ability:"Sturdy",        held:"—",            moves:["Tackle","Harden","Rock Tomb"]},
      ]},
    ]},
  { name:"Brawly", title:"Gym Leader 2", badge:"Knuckle Badge", location:"Dewford Town", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Machop",      level:14, ability:"Guts",          held:"—",            moves:["Leer","Karate Chop","Seismic Toss","Bulk Up"]},
        {species:"Makuhita",    level:16, ability:"Guts",          held:"—",            moves:["Arm Thrust","Knock Off","Sand Attack","Bulk Up"]},
      ]},
    ]},
  { name:"Wattson", title:"Gym Leader 3", badge:"Dynamo Badge", location:"Mauville City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Magnemite",   level:19, ability:"Sturdy",        held:"—",            moves:["Thunder Wave","Tackle","Volt Switch"]},
        {species:"Voltorb",     level:19, ability:"Soundproof",    held:"—",            moves:["Rollout","Charge","Volt Switch"]},
        {species:"Magneton",    level:21, ability:"Magnet Pull",   held:"—",            moves:["Supersonic","Magnet Bomb","Volt Switch"]},
      ]},
    ]},
  { name:"Flannery", title:"Gym Leader 4", badge:"Heat Badge", location:"Lavaridge Town", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Slugma",      level:26, ability:"Flame Body",    held:"—",            moves:["Overheat","Rock Throw","Light Screen","Sunny Day"]},
        {species:"Numel",       level:26, ability:"Simple",        held:"—",            moves:["Earth Power","Lava Plume","Amnesia","Sunny Day"]},
        {species:"Torkoal",     level:28, ability:"White Smoke",   held:"—",            moves:["Overheat","Body Slam","Curse","Sunny Day"]},
      ]},
    ]},
  { name:"Norman", title:"Gym Leader 5", badge:"Balance Badge", location:"Petalburg City", type:"Normal",
    recommend:["Fighting","Ghost"],
    teams:[
      {team:[
        {species:"Slaking",     level:28, ability:"Truant",        held:"—",            moves:["Encore","Retaliate","Yawn","Feint Attack"]},
        {species:"Vigoroth",    level:28, ability:"Vital Spirit",  held:"—",            moves:["Fury Swipes","Feint Attack","Retaliate","Encore"]},
        {species:"Slaking",     level:30, ability:"Truant",        held:"—",            moves:["Chip Away","Swagger","Retaliate","Feint Attack"]},
      ]},
    ]},
  { name:"Winona", title:"Gym Leader 6", badge:"Feather Badge", location:"Fortree City", type:"Flying",
    recommend:["Electric","Ice","Rock"],
    teams:[
      {team:[
        {species:"Swellow",     level:33, ability:"Guts",          held:"—",            moves:["Quick Attack","Aerial Ace","Double Team","Endeavor"]},
        {species:"Pelipper",    level:33, ability:"Keen Eye",      held:"—",            moves:["Water Pulse","Roost","Protect","Aerial Ace"]},
        {species:"Skarmory",    level:33, ability:"Keen Eye",      held:"—",            moves:["Sand Attack","Air Cutter","Steel Wing","Aerial Ace"]},
        {species:"Altaria",     level:35, ability:"Natural Cure",  held:"—",            moves:["Earthquake","Dragon Breath","Cotton Guard","Roost"]},
      ]},
    ]},
  { name:"Tate & Liza", title:"Gym Leader 7", badge:"Mind Badge", location:"Mossdeep City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {format:"Double", team:[
        {species:"Lunatone",    level:45, ability:"Levitate",      held:"—",            moves:["Light Screen","Psychic","Hypnosis","Calm Mind"]},
        {species:"Solrock",     level:45, ability:"Levitate",      held:"—",            moves:["Sunny Day","Rock Slide","Psychic","Solar Beam"]},
      ]},
    ]},
  { name:"Wallace", title:"Gym Leader 8", badge:"Rain Badge", location:"Sootopolis City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Luvdisc",     level:44, ability:"Swift Swim",    held:"—",            moves:["Water Pulse","Attract","Sweet Kiss","Draining Kiss"]},
        {species:"Whiscash",    level:44, ability:"Oblivious",     held:"—",            moves:["Mud Sport","Waterfall","Zen Headbutt","Earthquake"]},
        {species:"Sealeo",      level:44, ability:"Thick Fat",     held:"—",            moves:["Encore","Body Slam","Aurora Beam","Waterfall"]},
        {species:"Seaking",     level:44, ability:"Swift Swim",    held:"—",            moves:["Aqua Ring","Rain Dance","Waterfall","Horn Drill"]},
        {species:"Milotic",     level:46, ability:"Marvel Scale",  held:"—",            moves:["Hydro Pump","Disarming Voice","Recover","Ice Beam"]},
      ]},
    ]},
  { name:"Sidney", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Dark",
    recommend:["Fighting","Bug","Fairy"],
    teams:[
      {team:[
        {species:"Mightyena",   level:50, ability:"Intimidate",    held:"—",            moves:["Swagger","Take Down","Sucker Punch","Crunch"]},
        {species:"Shiftry",     level:50, ability:"Chlorophyll",   held:"—",            moves:["Fake Out","Feint Attack","Extrasensory","Leaf Blade"]},
        {species:"Cacturne",    level:50, ability:"Sand Veil",     held:"—",            moves:["Leech Seed","Payback","Needle Arm","Spiky Shield"]},
        {species:"Sharpedo",    level:50, ability:"Rough Skin",    held:"—",            moves:["Crunch","Poison Fang","Aqua Jet","Slash"]},
        {species:"Absol",       level:52, ability:"Super Luck",    held:"—",            moves:["Aerial Ace","Night Slash","Psycho Cut","Slash"]},
      ]},
    ]},
  { name:"Phoebe", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Ghost","Dark"],
    teams:[
      {team:[
        {species:"Dusclops",    level:51, ability:"Pressure",      held:"—",            moves:["Shadow Punch","Confuse Ray","Curse","Future Sight"]},
        {species:"Banette",     level:51, ability:"Insomnia",      held:"—",            moves:["Shadow Ball","Spite","Will-O-Wisp","Feint Attack"]},
        {species:"Sableye",     level:51, ability:"Keen Eye",      held:"—",            moves:["Shadow Claw","Foul Play","Power Gem","Fake Out"]},
        {species:"Banette",     level:51, ability:"Insomnia",      held:"—",            moves:["Shadow Ball","Grudge","Toxic","Psychic"]},
        {species:"Dusknoir",    level:53, ability:"Pressure",      held:"—",            moves:["Hex","Fire Punch","Ice Punch","Thunder Punch"]},
      ]},
    ]},
  { name:"Glacia", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Glalie",      level:52, ability:"Inner Focus",   held:"—",            moves:["Light Screen","Ice Shard","Hail","Crunch"]},
        {species:"Froslass",    level:52, ability:"Snow Cloak",    held:"—",            moves:["Confuse Ray","Blizzard","Hail","Ominous Wind"]},
        {species:"Glalie",      level:52, ability:"Inner Focus",   held:"—",            moves:["Protect","Ice Shard","Hail","Freeze-Dry"]},
        {species:"Froslass",    level:52, ability:"Snow Cloak",    held:"—",            moves:["Draining Kiss","Blizzard","Hail","Shadow Ball"]},
        {species:"Walrein",     level:54, ability:"Thick Fat",     held:"—",            moves:["Surf","Body Slam","Blizzard","Sheer Cold"]},
      ]},
    ]},
  { name:"Drake", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Altaria",     level:53, ability:"Natural Cure",  held:"—",            moves:["Aerial Ace","Cotton Guard","Dragon Pulse","Moonblast"]},
        {species:"Flygon",      level:53, ability:"Levitate",      held:"—",            moves:["Earthquake","Dragon Claw","Rock Slide","Supersonic"]},
        {species:"Kingdra",     level:53, ability:"Sniper",        held:"—",            moves:["Dragon Pulse","Surf","Yawn","Ice Beam"]},
        {species:"Flygon",      level:53, ability:"Levitate",      held:"—",            moves:["Flamethrower","Boomburst","Dragon Pulse","Screech"]},
        {species:"Salamence",   level:55, ability:"Intimidate",    held:"—",            moves:["Dragon Rush","Zen Headbutt","Crunch","Thunder Fang"]},
      ]},
    ]},
  { name:"Steven", title:"Champion", badge:"—", location:"Pokémon League", type:"Steel",
    recommend:["Fire","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Skarmory",    level:57, ability:"Sturdy",        held:"—",            moves:["Toxic","Aerial Ace","Spikes","Steel Wing"]},
        {species:"Claydol",     level:57, ability:"Levitate",      held:"—",            moves:["Reflect","Light Screen","Extrasensory","Earth Power"]},
        {species:"Aggron",      level:57, ability:"Sturdy",        held:"—",            moves:["Stone Edge","Earthquake","Iron Tail","Dragon Claw"]},
        {species:"Cradily",     level:57, ability:"Suction Cups",  held:"—",            moves:["Giga Drain","Ancient Power","Sludge Bomb","Confuse Ray"]},
        {species:"Armaldo",     level:57, ability:"Battle Armor",  held:"—",            moves:["X-Scissor","Rock Blast","Metal Claw","Crush Claw"]},
        {species:"Metagross",   level:59, ability:"Clear Body",    held:"Metagrossite", moves:["Bullet Punch","Zen Headbutt","Meteor Mash","Giga Impact"]},
      ]},
    ]},
],

});

GYM_DATA["Pokémon Y"]              = GYM_DATA["Pokémon X"];
GYM_DATA["Pokémon Alpha Sapphire"] = GYM_DATA["Pokémon Omega Ruby"];
