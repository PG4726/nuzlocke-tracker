// gymdata-gen3.js — Ruby, Sapphire, Emerald, FireRed, LeafGreen
//
// Teams, levels, held items and moves: the trainer tables of the pret decompilations (github.com/pret/pokeruby,
// pokeemerald, pokefirered). Every Pokémon on these teams has custom moves in those tables.
// Abilities: a Gen 3 trainer's personality value is always even (CreateNPCTrainerParty in battle_main.c), so each
// Pokémon has the first ability of its species. "recommend" is the site's own advice. Check: tools/bosses/gen3_verify.js
// FireRed and LeafGreen here replace the older entries in gymdata-gen1.js, which loads first.
Object.assign(GYM_DATA, {

"Pokémon Ruby": [
  { name:"Roxanne", title:"Gym Leader 1", badge:"Stone Badge", location:"Rustboro City", type:"Rock",
    recommend:["Water","Grass","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Geodude",    level:14, ability:"Rock Head",      held:"—",             moves:["Tackle","Defense Curl","Rock Throw","Rock Tomb"]},
        {species:"Nosepass",   level:15, ability:"Sturdy",         held:"—",             moves:["Tackle","Harden","Rock Throw","Rock Tomb"]},
      ]},
    ]},
  { name:"Brawly", title:"Gym Leader 2", badge:"Knuckle Badge", location:"Dewford Town", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Machop",     level:17, ability:"Guts",           held:"—",             moves:["Leer","Karate Chop","Seismic Toss","Bulk Up"]},
        {species:"Makuhita",   level:18, ability:"Thick Fat",      held:"—",             moves:["Arm Thrust","Knock Off","Sand Attack","Bulk Up"]},
      ]},
    ]},
  { name:"Wattson", title:"Gym Leader 3", badge:"Dynamo Badge", location:"Mauville City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Magnemite",  level:22, ability:"Magnet Pull",    held:"—",             moves:["Supersonic","Sonicboom","Thundershock","Thunder Wave"]},
        {species:"Voltorb",    level:20, ability:"Soundproof",     held:"—",             moves:["Rollout","Self-Destruct","Spark","Sonicboom"]},
        {species:"Magneton",   level:23, ability:"Magnet Pull",    held:"—",             moves:["Supersonic","Sonicboom","Shock Wave","Thunder Wave"]},
      ]},
    ]},
  { name:"Flannery", title:"Gym Leader 4", badge:"Heat Badge", location:"Lavaridge Town", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Slugma",     level:26, ability:"Magma Armor",    held:"—",             moves:["Overheat","Smog","Light Screen","Sunny Day"]},
        {species:"Slugma",     level:26, ability:"Magma Armor",    held:"—",             moves:["Flamethrower","Rock Slide","Light Screen","Sunny Day"]},
        {species:"Torkoal",    level:28, ability:"White Smoke",    held:"—",             moves:["Overheat","Body Slam","Flail","Attract"]},
      ]},
    ]},
  { name:"Norman", title:"Gym Leader 5", badge:"Balance Badge", location:"Petalburg City", type:"Normal",
    recommend:["Fighting","Ghost"],
    teams:[
      {team:[
        {species:"Slaking",    level:28, ability:"Truant",         held:"—",             moves:["Encore","Facade","Yawn","Faint Attack"]},
        {species:"Vigoroth",   level:30, ability:"Vital Spirit",   held:"—",             moves:["Slash","Faint Attack","Facade","Encore"]},
        {species:"Slaking",    level:31, ability:"Truant",         held:"—",             moves:["Focus Punch","Slack Off","Facade","Faint Attack"]},
      ]},
    ]},
  { name:"Winona", title:"Gym Leader 6", badge:"Feather Badge", location:"Fortree City", type:"Flying",
    recommend:["Electric","Ice","Rock"],
    teams:[
      {team:[
        {species:"Swellow",    level:31, ability:"Guts",           held:"—",             moves:["Quick Attack","Aerial Ace","Double Team","Endeavor"]},
        {species:"Pelipper",   level:30, ability:"Keen Eye",       held:"—",             moves:["Water Gun","Supersonic","Protect","Aerial Ace"]},
        {species:"Skarmory",   level:32, ability:"Keen Eye",       held:"—",             moves:["Sand Attack","Fury Attack","Steel Wing","Aerial Ace"]},
        {species:"Altaria",    level:33, ability:"Natural Cure",   held:"—",             moves:["Earthquake","Dragon Breath","Dragon Dance","Aerial Ace"]},
      ]},
    ]},
  { name:"Tate & Liza", title:"Gym Leader 7", badge:"Mind Badge", location:"Mossdeep City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {format:"Double", team:[
        {species:"Lunatone",   level:42, ability:"Levitate",       held:"—",             moves:["Light Screen","Psychic","Hypnosis","Calm Mind"]},
        {species:"Solrock",    level:42, ability:"Levitate",       held:"—",             moves:["Sunny Day","Solarbeam","Psychic","Flamethrower"]},
      ]},
    ]},
  { name:"Wallace", title:"Gym Leader 8", badge:"Rain Badge", location:"Sootopolis City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Luvdisc",    level:40, ability:"Swift Swim",     held:"—",             moves:["Water Pulse","Attract","Sweet Kiss","Flail"]},
        {species:"Whiscash",   level:42, ability:"Oblivious",      held:"—",             moves:["Rain Dance","Water Pulse","Amnesia","Earthquake"]},
        {species:"Sealeo",     level:40, ability:"Thick Fat",      held:"—",             moves:["Encore","Body Slam","Aurora Beam","Water Pulse"]},
        {species:"Seaking",    level:42, ability:"Swift Swim",     held:"—",             moves:["Water Pulse","Rain Dance","Fury Attack","Horn Drill"]},
        {species:"Milotic",    level:43, ability:"Marvel Scale",   held:"—",             moves:["Water Pulse","Twister","Recover","Ice Beam"]},
      ]},
    ]},
  { name:"Sidney", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Dark",
    recommend:["Fighting","Bug","Fairy"],
    teams:[
      {team:[
        {species:"Mightyena",  level:46, ability:"Intimidate",     held:"—",             moves:["Roar","Take Down","Sand Attack","Crunch"]},
        {species:"Shiftry",    level:48, ability:"Chlorophyll",    held:"—",             moves:["Fake Out","Double Team","Swagger","Extrasensory"]},
        {species:"Cacturne",   level:46, ability:"Sand Veil",      held:"—",             moves:["Leech Seed","Faint Attack","Needle Arm","Cotton Spore"]},
        {species:"Sharpedo",   level:48, ability:"Rough Skin",     held:"—",             moves:["Crunch","Swagger","Surf","Slash"]},
        {species:"Absol",      level:49, ability:"Pressure",       held:"Sitrus Berry",  moves:["Aerial Ace","Snatch","Swords Dance","Slash"]},
      ]},
    ]},
  { name:"Phoebe", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Ghost","Dark"],
    teams:[
      {team:[
        {species:"Dusclops",   level:48, ability:"Pressure",       held:"—",             moves:["Shadow Punch","Confuse Ray","Curse","Future Sight"]},
        {species:"Banette",    level:49, ability:"Insomnia",       held:"—",             moves:["Shadow Ball","Spite","Will-O-Wisp","Faint Attack"]},
        {species:"Sableye",    level:50, ability:"Keen Eye",       held:"—",             moves:["Shadow Ball","Psychic","Attract","Faint Attack"]},
        {species:"Banette",    level:49, ability:"Insomnia",       held:"—",             moves:["Shadow Ball","Psychic","Toxic","Skill Swap"]},
        {species:"Dusclops",   level:51, ability:"Pressure",       held:"Sitrus Berry",  moves:["Shadow Ball","Ice Beam","Confuse Ray","Earthquake"]},
      ]},
    ]},
  { name:"Glacia", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Glalie",     level:50, ability:"Inner Focus",    held:"—",             moves:["Light Screen","Crunch","Hail","Ice Beam"]},
        {species:"Sealeo",     level:50, ability:"Thick Fat",      held:"—",             moves:["Surf","Body Slam","Hail","Ice Ball"]},
        {species:"Sealeo",     level:52, ability:"Thick Fat",      held:"—",             moves:["Attract","Dive","Hail","Blizzard"]},
        {species:"Glalie",     level:52, ability:"Inner Focus",    held:"—",             moves:["Shadow Ball","Crunch","Hail","Ice Beam"]},
        {species:"Walrein",    level:53, ability:"Thick Fat",      held:"Sitrus Berry",  moves:["Surf","Body Slam","Blizzard","Sheer Cold"]},
      ]},
    ]},
  { name:"Drake", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Shelgon",    level:52, ability:"Rock Head",      held:"—",             moves:["Rock Tomb","Dragon Claw","Protect","Crunch"]},
        {species:"Altaria",    level:54, ability:"Natural Cure",   held:"—",             moves:["Take Down","Dragon Breath","Dragon Dance","Refresh"]},
        {species:"Flygon",     level:53, ability:"Levitate",       held:"—",             moves:["Dig","Dragon Breath","Fly","Sandstorm"]},
        {species:"Flygon",     level:53, ability:"Levitate",       held:"—",             moves:["Flamethrower","Crunch","Dragon Breath","Sand Attack"]},
        {species:"Salamence",  level:55, ability:"Intimidate",     held:"Sitrus Berry",  moves:["Flamethrower","Dragon Claw","Fly","Crunch"]},
      ]},
    ]},
  { name:"Steven", title:"Champion", badge:"—", location:"Pokémon League", type:"Steel",
    recommend:["Fire","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Skarmory",   level:57, ability:"Keen Eye",       held:"—",             moves:["Toxic","Aerial Ace","Spikes","Steel Wing"]},
        {species:"Claydol",    level:55, ability:"Levitate",       held:"—",             moves:["Reflect","Light Screen","AncientPower","Earthquake"]},
        {species:"Aggron",     level:56, ability:"Sturdy",         held:"—",             moves:["Thunder","Earthquake","Solarbeam","Dragon Claw"]},
        {species:"Cradily",    level:56, ability:"Suction Cups",   held:"—",             moves:["Giga Drain","AncientPower","Sludge Bomb","Confuse Ray"]},
        {species:"Armaldo",    level:56, ability:"Battle Armor",   held:"—",             moves:["Water Pulse","AncientPower","Aerial Ace","Slash"]},
        {species:"Metagross",  level:58, ability:"Clear Body",     held:"Sitrus Berry",  moves:["Earthquake","Psychic","Meteor Mash","Hyper Beam"]},
      ]},
    ]},
],

"Pokémon Emerald": [
  { name:"Roxanne", title:"Gym Leader 1", badge:"Stone Badge", location:"Rustboro City", type:"Rock",
    recommend:["Water","Grass","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Geodude",    level:12, ability:"Rock Head",      held:"—",             moves:["Tackle","Defense Curl","Rock Throw","Rock Tomb"]},
        {species:"Geodude",    level:12, ability:"Rock Head",      held:"—",             moves:["Tackle","Defense Curl","Rock Throw","Rock Tomb"]},
        {species:"Nosepass",   level:15, ability:"Sturdy",         held:"Oran Berry",    moves:["Block","Harden","Tackle","Rock Tomb"]},
      ]},
    ]},
  { name:"Brawly", title:"Gym Leader 2", badge:"Knuckle Badge", location:"Dewford Town", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Machop",     level:16, ability:"Guts",           held:"—",             moves:["Karate Chop","Low Kick","Seismic Toss","Bulk Up"]},
        {species:"Meditite",   level:16, ability:"Pure Power",     held:"—",             moves:["Focus Punch","Light Screen","Reflect","Bulk Up"]},
        {species:"Makuhita",   level:19, ability:"Thick Fat",      held:"Sitrus Berry",  moves:["Arm Thrust","Vital Throw","Reversal","Bulk Up"]},
      ]},
    ]},
  { name:"Wattson", title:"Gym Leader 3", badge:"Dynamo Badge", location:"Mauville City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Voltorb",    level:20, ability:"Soundproof",     held:"—",             moves:["Rollout","Spark","Self-Destruct","Shock Wave"]},
        {species:"Electrike",  level:20, ability:"Static",         held:"—",             moves:["Shock Wave","Leer","Quick Attack","Howl"]},
        {species:"Magneton",   level:22, ability:"Magnet Pull",    held:"—",             moves:["Supersonic","Shock Wave","Thunder Wave","Sonicboom"]},
        {species:"Manectric",  level:24, ability:"Static",         held:"Sitrus Berry",  moves:["Quick Attack","Thunder Wave","Shock Wave","Howl"]},
      ]},
    ]},
  { name:"Flannery", title:"Gym Leader 4", badge:"Heat Badge", location:"Lavaridge Town", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Numel",      level:24, ability:"Oblivious",      held:"—",             moves:["Overheat","Take Down","Magnitude","Sunny Day"]},
        {species:"Slugma",     level:24, ability:"Magma Armor",    held:"—",             moves:["Overheat","Smog","Light Screen","Sunny Day"]},
        {species:"Camerupt",   level:26, ability:"Magma Armor",    held:"—",             moves:["Overheat","Tackle","Sunny Day","Attract"]},
        {species:"Torkoal",    level:29, ability:"White Smoke",    held:"White Herb",    moves:["Overheat","Sunny Day","Body Slam","Attract"]},
      ]},
    ]},
  { name:"Norman", title:"Gym Leader 5", badge:"Balance Badge", location:"Petalburg City", type:"Normal",
    recommend:["Fighting","Ghost"],
    teams:[
      {team:[
        {species:"Spinda",     level:27, ability:"Own Tempo",      held:"—",             moves:["Teeter Dance","Psybeam","Facade","Encore"]},
        {species:"Vigoroth",   level:27, ability:"Vital Spirit",   held:"—",             moves:["Slash","Facade","Encore","Faint Attack"]},
        {species:"Linoone",    level:29, ability:"Pickup",         held:"—",             moves:["Slash","Belly Drum","Facade","Headbutt"]},
        {species:"Slaking",    level:31, ability:"Truant",         held:"Sitrus Berry",  moves:["Counter","Yawn","Facade","Faint Attack"]},
      ]},
    ]},
  { name:"Winona", title:"Gym Leader 6", badge:"Feather Badge", location:"Fortree City", type:"Flying",
    recommend:["Electric","Ice","Rock"],
    teams:[
      {team:[
        {species:"Swablu",     level:29, ability:"Natural Cure",   held:"—",             moves:["Perish Song","Mirror Move","Safeguard","Aerial Ace"]},
        {species:"Tropius",    level:29, ability:"Chlorophyll",    held:"—",             moves:["Sunny Day","Aerial Ace","Solarbeam","Synthesis"]},
        {species:"Pelipper",   level:30, ability:"Keen Eye",       held:"—",             moves:["Water Gun","Supersonic","Protect","Aerial Ace"]},
        {species:"Skarmory",   level:31, ability:"Keen Eye",       held:"—",             moves:["Sand Attack","Fury Attack","Steel Wing","Aerial Ace"]},
        {species:"Altaria",    level:33, ability:"Natural Cure",   held:"Oran Berry",    moves:["Earthquake","Dragon Breath","Dragon Dance","Aerial Ace"]},
      ]},
    ]},
  { name:"Tate & Liza", title:"Gym Leader 7", badge:"Mind Badge", location:"Mossdeep City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {format:"Double", team:[
        {species:"Claydol",    level:41, ability:"Levitate",       held:"—",             moves:["Earthquake","AncientPower","Psychic","Light Screen"]},
        {species:"Xatu",       level:41, ability:"Synchronize",    held:"—",             moves:["Psychic","Sunny Day","Confuse Ray","Calm Mind"]},
        {species:"Lunatone",   level:42, ability:"Levitate",       held:"Sitrus Berry",  moves:["Light Screen","Psychic","Hypnosis","Calm Mind"]},
        {species:"Solrock",    level:42, ability:"Levitate",       held:"Sitrus Berry",  moves:["Sunny Day","Solarbeam","Psychic","Flamethrower"]},
      ]},
    ]},
  { name:"Juan", title:"Gym Leader 8", badge:"Rain Badge", location:"Sootopolis City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Luvdisc",    level:41, ability:"Swift Swim",     held:"—",             moves:["Water Pulse","Attract","Sweet Kiss","Flail"]},
        {species:"Whiscash",   level:41, ability:"Oblivious",      held:"—",             moves:["Rain Dance","Water Pulse","Amnesia","Earthquake"]},
        {species:"Sealeo",     level:43, ability:"Thick Fat",      held:"—",             moves:["Encore","Body Slam","Aurora Beam","Water Pulse"]},
        {species:"Crawdaunt",  level:43, ability:"Hyper Cutter",   held:"—",             moves:["Water Pulse","Crabhammer","Taunt","Leer"]},
        {species:"Kingdra",    level:46, ability:"Swift Swim",     held:"Chesto Berry",  moves:["Water Pulse","Double Team","Ice Beam","Rest"]},
      ]},
    ]},
  { name:"Sidney", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Dark",
    recommend:["Fighting","Bug","Fairy"],
    teams:[
      {team:[
        {species:"Mightyena",  level:46, ability:"Intimidate",     held:"—",             moves:["Roar","Double-Edge","Sand Attack","Crunch"]},
        {species:"Shiftry",    level:48, ability:"Chlorophyll",    held:"—",             moves:["Torment","Double Team","Swagger","Extrasensory"]},
        {species:"Cacturne",   level:46, ability:"Sand Veil",      held:"—",             moves:["Leech Seed","Faint Attack","Needle Arm","Cotton Spore"]},
        {species:"Crawdaunt",  level:48, ability:"Hyper Cutter",   held:"—",             moves:["Surf","Swords Dance","Strength","Facade"]},
        {species:"Absol",      level:49, ability:"Pressure",       held:"Sitrus Berry",  moves:["Aerial Ace","Rock Slide","Swords Dance","Slash"]},
      ]},
    ]},
  { name:"Phoebe", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Ghost","Dark"],
    teams:[
      {team:[
        {species:"Dusclops",   level:48, ability:"Pressure",       held:"—",             moves:["Shadow Punch","Confuse Ray","Curse","Protect"]},
        {species:"Banette",    level:49, ability:"Insomnia",       held:"—",             moves:["Shadow Ball","Grudge","Will-O-Wisp","Faint Attack"]},
        {species:"Sableye",    level:50, ability:"Keen Eye",       held:"—",             moves:["Shadow Ball","Double Team","Night Shade","Faint Attack"]},
        {species:"Banette",    level:49, ability:"Insomnia",       held:"—",             moves:["Shadow Ball","Psychic","Thunderbolt","Facade"]},
        {species:"Dusclops",   level:51, ability:"Pressure",       held:"Sitrus Berry",  moves:["Shadow Ball","Ice Beam","Rock Slide","Earthquake"]},
      ]},
    ]},
  { name:"Glacia", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Sealeo",     level:50, ability:"Thick Fat",      held:"—",             moves:["Encore","Body Slam","Hail","Ice Ball"]},
        {species:"Glalie",     level:50, ability:"Inner Focus",    held:"—",             moves:["Light Screen","Crunch","Icy Wind","Ice Beam"]},
        {species:"Sealeo",     level:52, ability:"Thick Fat",      held:"—",             moves:["Attract","Double-Edge","Hail","Blizzard"]},
        {species:"Glalie",     level:52, ability:"Inner Focus",    held:"—",             moves:["Shadow Ball","Explosion","Hail","Ice Beam"]},
        {species:"Walrein",    level:53, ability:"Thick Fat",      held:"Sitrus Berry",  moves:["Surf","Body Slam","Ice Beam","Sheer Cold"]},
      ]},
    ]},
  { name:"Drake", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Shelgon",    level:52, ability:"Rock Head",      held:"—",             moves:["Rock Tomb","Dragon Claw","Protect","Double-Edge"]},
        {species:"Altaria",    level:54, ability:"Natural Cure",   held:"—",             moves:["Double-Edge","Dragon Breath","Dragon Dance","Aerial Ace"]},
        {species:"Kingdra",    level:53, ability:"Swift Swim",     held:"—",             moves:["Smokescreen","Dragon Dance","Surf","Body Slam"]},
        {species:"Flygon",     level:53, ability:"Levitate",       held:"—",             moves:["Flamethrower","Crunch","Dragon Breath","Earthquake"]},
        {species:"Salamence",  level:55, ability:"Intimidate",     held:"Sitrus Berry",  moves:["Flamethrower","Dragon Claw","Rock Slide","Crunch"]},
      ]},
    ]},
  { name:"Wallace", title:"Champion", badge:"—", location:"Pokémon League", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Wailord",    level:57, ability:"Water Veil",     held:"—",             moves:["Rain Dance","Water Spout","Double-Edge","Blizzard"]},
        {species:"Tentacruel", level:55, ability:"Clear Body",     held:"—",             moves:["Toxic","Hydro Pump","Sludge Bomb","Ice Beam"]},
        {species:"Ludicolo",   level:56, ability:"Swift Swim",     held:"—",             moves:["Giga Drain","Surf","Leech Seed","Double Team"]},
        {species:"Whiscash",   level:56, ability:"Oblivious",      held:"—",             moves:["Earthquake","Surf","Amnesia","Hyper Beam"]},
        {species:"Gyarados",   level:56, ability:"Intimidate",     held:"—",             moves:["Dragon Dance","Earthquake","Hyper Beam","Surf"]},
        {species:"Milotic",    level:58, ability:"Marvel Scale",   held:"Sitrus Berry",  moves:["Recover","Surf","Ice Beam","Toxic"]},
      ]},
    ]},
],

"Pokémon FireRed": [
  { name:"Brock", title:"Gym Leader 1", badge:"Boulder Badge", location:"Pewter City", type:"Rock",
    recommend:["Water","Grass"],
    teams:[
      {team:[
        {species:"Geodude",    level:12, ability:"Rock Head",      held:"—",             moves:["Tackle","Defense Curl"]},
        {species:"Onix",       level:14, ability:"Rock Head",      held:"—",             moves:["Tackle","Bind","Rock Tomb"]},
      ]},
    ]},
  { name:"Misty", title:"Gym Leader 2", badge:"Cascade Badge", location:"Cerulean City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Staryu",     level:18, ability:"Illuminate",     held:"—",             moves:["Tackle","Harden","Recover","Water Pulse"]},
        {species:"Starmie",    level:21, ability:"Illuminate",     held:"—",             moves:["Swift","Recover","Rapid Spin","Water Pulse"]},
      ]},
    ]},
  { name:"Lt. Surge", title:"Gym Leader 3", badge:"Thunder Badge", location:"Vermilion City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Voltorb",    level:21, ability:"Soundproof",     held:"—",             moves:["Sonicboom","Tackle","Screech","Shock Wave"]},
        {species:"Pikachu",    level:18, ability:"Static",         held:"—",             moves:["Quick Attack","Thunder Wave","Double Team","Shock Wave"]},
        {species:"Raichu",     level:24, ability:"Static",         held:"—",             moves:["Quick Attack","Thunder Wave","Double Team","Shock Wave"]},
      ]},
    ]},
  { name:"Erika", title:"Gym Leader 4", badge:"Rainbow Badge", location:"Celadon City", type:"Grass",
    recommend:["Fire","Flying","Ice","Poison"],
    teams:[
      {team:[
        {species:"Victreebel", level:29, ability:"Chlorophyll",    held:"—",             moves:["Stun Spore","Acid","Poisonpowder","Giga Drain"]},
        {species:"Tangela",    level:24, ability:"Chlorophyll",    held:"—",             moves:["Poisonpowder","Constrict","Ingrain","Giga Drain"]},
        {species:"Vileplume",  level:29, ability:"Chlorophyll",    held:"—",             moves:["Sleep Powder","Acid","Stun Spore","Giga Drain"]},
      ]},
    ]},
  { name:"Koga", title:"Gym Leader 5", badge:"Soul Badge", location:"Fuchsia City", type:"Poison",
    recommend:["Ground","Psychic"],
    teams:[
      {team:[
        {species:"Koffing",    level:37, ability:"Levitate",       held:"—",             moves:["Self-Destruct","Sludge","Smokescreen","Toxic"]},
        {species:"Muk",        level:39, ability:"Stench",         held:"—",             moves:["Minimize","Sludge","Acid Armor","Toxic"]},
        {species:"Koffing",    level:37, ability:"Levitate",       held:"—",             moves:["Self-Destruct","Sludge","Smokescreen","Toxic"]},
        {species:"Weezing",    level:43, ability:"Levitate",       held:"—",             moves:["Tackle","Sludge","Smokescreen","Toxic"]},
      ]},
    ]},
  { name:"Sabrina", title:"Gym Leader 6", badge:"Marsh Badge", location:"Saffron City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Kadabra",    level:38, ability:"Synchronize",    held:"—",             moves:["Psybeam","Reflect","Future Sight","Calm Mind"]},
        {species:"Mr. Mime",   level:37, ability:"Soundproof",     held:"—",             moves:["Barrier","Psybeam","Baton Pass","Calm Mind"]},
        {species:"Venomoth",   level:38, ability:"Shield Dust",    held:"—",             moves:["Psybeam","Gust","Leech Life","Supersonic"]},
        {species:"Alakazam",   level:43, ability:"Synchronize",    held:"—",             moves:["Psychic","Recover","Future Sight","Calm Mind"]},
      ]},
    ]},
  { name:"Blaine", title:"Gym Leader 7", badge:"Volcano Badge", location:"Cinnabar Island", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Growlithe",  level:42, ability:"Intimidate",     held:"—",             moves:["Bite","Roar","Take Down","Fire Blast"]},
        {species:"Ponyta",     level:40, ability:"Run Away",       held:"—",             moves:["Stomp","Bounce","Fire Spin","Fire Blast"]},
        {species:"Rapidash",   level:42, ability:"Run Away",       held:"—",             moves:["Stomp","Bounce","Fire Spin","Fire Blast"]},
        {species:"Arcanine",   level:47, ability:"Intimidate",     held:"—",             moves:["Bite","Roar","Take Down","Fire Blast"]},
      ]},
    ]},
  { name:"Giovanni", title:"Gym Leader 8", badge:"Earth Badge", location:"Viridian City", type:"Ground",
    recommend:["Water","Grass","Ice"],
    teams:[
      {team:[
        {species:"Rhyhorn",    level:45, ability:"Lightning Rod",  held:"—",             moves:["Take Down","Rock Blast","Scary Face","Earthquake"]},
        {species:"Dugtrio",    level:42, ability:"Sand Veil",      held:"—",             moves:["Slash","Sand Tomb","Mud-Slap","Earthquake"]},
        {species:"Nidoqueen",  level:44, ability:"Poison Point",   held:"—",             moves:["Body Slam","Double Kick","Poison Sting","Earthquake"]},
        {species:"Nidoking",   level:45, ability:"Poison Point",   held:"—",             moves:["Thrash","Double Kick","Poison Sting","Earthquake"]},
        {species:"Rhyhorn",    level:50, ability:"Lightning Rod",  held:"—",             moves:["Take Down","Rock Blast","Scary Face","Earthquake"]},
      ]},
    ]},
  { name:"Lorelei", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Electric","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Dewgong",    level:52, ability:"Thick Fat",      held:"—",             moves:["Ice Beam","Surf","Hail","Safeguard"]},
        {species:"Cloyster",   level:51, ability:"Shell Armor",    held:"—",             moves:["Spikes","Protect","Hail","Dive"]},
        {species:"Slowbro",    level:52, ability:"Oblivious",      held:"—",             moves:["Ice Beam","Surf","Amnesia","Yawn"]},
        {species:"Jynx",       level:54, ability:"Oblivious",      held:"—",             moves:["Ice Punch","Doubleslap","Lovely Kiss","Attract"]},
        {species:"Lapras",     level:54, ability:"Water Absorb",   held:"Sitrus Berry",  moves:["Confuse Ray","Ice Beam","Surf","Body Slam"]},
      ]},
    ]},
  { name:"Bruno", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Onix",       level:51, ability:"Rock Head",      held:"—",             moves:["Earthquake","Rock Tomb","Iron Tail","Roar"]},
        {species:"Hitmonchan", level:53, ability:"Keen Eye",       held:"—",             moves:["Sky Uppercut","Mach Punch","Rock Tomb","Counter"]},
        {species:"Hitmonlee",  level:53, ability:"Limber",         held:"—",             moves:["Mega Kick","Foresight","Brick Break","Facade"]},
        {species:"Onix",       level:54, ability:"Rock Head",      held:"—",             moves:["Double-Edge","Earthquake","Iron Tail","Sand Tomb"]},
        {species:"Machamp",    level:56, ability:"Guts",           held:"Sitrus Berry",  moves:["Cross Chop","Bulk Up","Scary Face","Rock Tomb"]},
      ]},
    ]},
  { name:"Agatha", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Psychic","Dark","Ground"],
    teams:[
      {team:[
        {species:"Gengar",     level:54, ability:"Levitate",       held:"—",             moves:["Shadow Punch","Confuse Ray","Toxic","Double Team"]},
        {species:"Golbat",     level:54, ability:"Inner Focus",    held:"—",             moves:["Confuse Ray","Poison Fang","Air Cutter","Bite"]},
        {species:"Haunter",    level:53, ability:"Levitate",       held:"—",             moves:["Hypnosis","Dream Eater","Curse","Mean Look"]},
        {species:"Arbok",      level:56, ability:"Intimidate",     held:"—",             moves:["Sludge Bomb","Screech","Iron Tail","Bite"]},
        {species:"Gengar",     level:58, ability:"Levitate",       held:"Sitrus Berry",  moves:["Shadow Ball","Sludge Bomb","Hypnosis","Nightmare"]},
      ]},
    ]},
  { name:"Lance", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Gyarados",   level:56, ability:"Intimidate",     held:"—",             moves:["Hyper Beam","Dragon Rage","Twister","Bite"]},
        {species:"Dragonair",  level:54, ability:"Shed Skin",      held:"—",             moves:["Hyper Beam","Safeguard","Dragon Rage","Outrage"]},
        {species:"Dragonair",  level:54, ability:"Shed Skin",      held:"—",             moves:["Hyper Beam","Safeguard","Thunder Wave","Outrage"]},
        {species:"Aerodactyl", level:58, ability:"Rock Head",      held:"—",             moves:["Hyper Beam","AncientPower","Wing Attack","Scary Face"]},
        {species:"Dragonite",  level:60, ability:"Inner Focus",    held:"Sitrus Berry",  moves:["Hyper Beam","Safeguard","Outrage","Wing Attack"]},
      ]},
    ]},
  { name:"Blue", title:"Champion", badge:"—", location:"Pokémon League", type:"Mixed",
    recommend:["Strong coverage — he adapts"],
    teams:[
      {starter:"Bulbasaur", team:[
        {species:"Pidgeot",    level:59, ability:"Keen Eye",       held:"—",             moves:["Aerial Ace","Feather Dance","Sand Attack","Whirlwind"]},
        {species:"Alakazam",   level:57, ability:"Synchronize",    held:"—",             moves:["Psychic","Future Sight","Recover","Reflect"]},
        {species:"Rhydon",     level:59, ability:"Lightning Rod",  held:"—",             moves:["Take Down","Earthquake","Rock Tomb","Scary Face"]},
        {species:"Arcanine",   level:59, ability:"Intimidate",     held:"—",             moves:["Extremespeed","Flamethrower","Roar","Bite"]},
        {species:"Exeggutor",  level:61, ability:"Chlorophyll",    held:"—",             moves:["Giga Drain","Egg Bomb","Sleep Powder","Light Screen"]},
        {species:"Blastoise",  level:63, ability:"Torrent",        held:"Sitrus Berry",  moves:["Hydro Pump","Rain Dance","Skull Bash","Bite"]},
      ]},
      {starter:"Charmander", team:[
        {species:"Pidgeot",    level:59, ability:"Keen Eye",       held:"—",             moves:["Aerial Ace","Feather Dance","Sand Attack","Whirlwind"]},
        {species:"Alakazam",   level:57, ability:"Synchronize",    held:"—",             moves:["Psychic","Future Sight","Recover","Reflect"]},
        {species:"Rhydon",     level:59, ability:"Lightning Rod",  held:"—",             moves:["Take Down","Earthquake","Rock Tomb","Scary Face"]},
        {species:"Gyarados",   level:59, ability:"Intimidate",     held:"—",             moves:["Hydro Pump","Dragon Rage","Bite","Thrash"]},
        {species:"Arcanine",   level:61, ability:"Intimidate",     held:"—",             moves:["Extremespeed","Flamethrower","Roar","Bite"]},
        {species:"Venusaur",   level:63, ability:"Overgrow",       held:"Sitrus Berry",  moves:["Solarbeam","Synthesis","Sunny Day","Growth"]},
      ]},
      {starter:"Squirtle", team:[
        {species:"Pidgeot",    level:59, ability:"Keen Eye",       held:"—",             moves:["Aerial Ace","Feather Dance","Sand Attack","Whirlwind"]},
        {species:"Alakazam",   level:57, ability:"Synchronize",    held:"—",             moves:["Psychic","Future Sight","Recover","Reflect"]},
        {species:"Rhydon",     level:59, ability:"Lightning Rod",  held:"—",             moves:["Take Down","Earthquake","Rock Tomb","Scary Face"]},
        {species:"Exeggutor",  level:59, ability:"Chlorophyll",    held:"—",             moves:["Giga Drain","Egg Bomb","Sleep Powder","Light Screen"]},
        {species:"Gyarados",   level:61, ability:"Intimidate",     held:"—",             moves:["Hydro Pump","Dragon Rage","Bite","Thrash"]},
        {species:"Charizard",  level:63, ability:"Blaze",          held:"Sitrus Berry",  moves:["Fire Blast","Aerial Ace","Slash","Fire Spin"]},
      ]},
    ]},
],

});

GYM_DATA["Pokémon Sapphire"]      = GYM_DATA["Pokémon Ruby"];
GYM_DATA["Pokémon LeafGreen"]     = GYM_DATA["Pokémon FireRed"];
