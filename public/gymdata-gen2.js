// gymdata-gen2.js — Gold, Silver, Crystal (HeartGold and SoulSilver are in gymdata-gen4.js)
//
// Gold, Silver and Crystal: levels, species and moves from the trainer tables of the pret decompilations
// (github.com/pret/pokegold, pokecrystal: data/trainers/parties.asm). Every Pokémon on these teams has custom
// moves in those tables and none holds an item. Gen 2 has no abilities. "recommend" is the site's own advice.
// Kanto gyms are numbered in the order of the badge list (badgedata.js), as HeartGold and SoulSilver are;
// the game lets most of them be taken in another order. Check: tools/bosses/gen12_verify.js
Object.assign(GYM_DATA, {

"Pokémon Gold": [
  { name:"Falkner", title:"Gym Leader 1", badge:"Zephyr Badge", location:"Violet City", type:"Flying",
    recommend:["Electric","Rock","Ice"],
    teams:[
      {team:[
        {species:"Pidgey",      level:7, moves:["Tackle","Mud-Slap"]},
        {species:"Pidgeotto",   level:9, moves:["Tackle","Mud-Slap","Gust"]},
      ]},
    ]},
  { name:"Bugsy", title:"Gym Leader 2", badge:"Hive Badge", location:"Azalea Town", type:"Bug",
    recommend:["Fire","Flying","Rock"],
    teams:[
      {team:[
        {species:"Metapod",     level:14, moves:["Tackle","String Shot","Harden"]},
        {species:"Kakuna",      level:14, moves:["Poison Sting","String Shot","Harden"]},
        {species:"Scyther",     level:16, moves:["Quick Attack","Leer","Fury Cutter"]},
      ]},
    ]},
  { name:"Whitney", title:"Gym Leader 3", badge:"Plain Badge", location:"Goldenrod City", type:"Normal",
    recommend:["Fighting","Ghost"],
    teams:[
      {team:[
        {species:"Clefairy",    level:18, moves:["Doubleslap","Mimic","Encore","Metronome"]},
        {species:"Miltank",     level:20, moves:["Rollout","Attract","Stomp","Milk Drink"]},
      ]},
    ]},
  { name:"Morty", title:"Gym Leader 4", badge:"Fog Badge", location:"Ecruteak City", type:"Ghost",
    recommend:["Dark","Ghost"],
    teams:[
      {team:[
        {species:"Gastly",      level:21, moves:["Lick","Spite","Mean Look","Curse"]},
        {species:"Haunter",     level:21, moves:["Hypnosis","Mimic","Curse","Night Shade"]},
        {species:"Gengar",      level:25, moves:["Hypnosis","Shadow Ball","Mean Look","Dream Eater"]},
        {species:"Haunter",     level:23, moves:["Spite","Mean Look","Mimic","Night Shade"]},
      ]},
    ]},
  { name:"Chuck", title:"Gym Leader 5", badge:"Storm Badge", location:"Cianwood City", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Primeape",    level:27, moves:["Leer","Rage","Karate Chop","Fury Swipes"]},
        {species:"Poliwrath",   level:30, moves:["Hypnosis","Mind Reader","Surf","Dynamic Punch"]},
      ]},
    ]},
  { name:"Jasmine", title:"Gym Leader 6", badge:"Mineral Badge", location:"Olivine City", type:"Steel",
    recommend:["Fire","Fighting","Ground"],
    teams:[
      {team:[
        {species:"Magnemite",   level:30, moves:["Thunderbolt","Supersonic","Sonicboom","Thunder Wave"]},
        {species:"Magnemite",   level:30, moves:["Thunderbolt","Supersonic","Sonicboom","Thunder Wave"]},
        {species:"Steelix",     level:35, moves:["Screech","Sunny Day","Rock Throw","Iron Tail"]},
      ]},
    ]},
  { name:"Pryce", title:"Gym Leader 7", badge:"Glacier Badge", location:"Mahogany Town", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Seel",        level:27, moves:["Headbutt","Icy Wind","Aurora Beam","Rest"]},
        {species:"Dewgong",     level:29, moves:["Headbutt","Icy Wind","Aurora Beam","Rest"]},
        {species:"Piloswine",   level:31, moves:["Icy Wind","Fury Attack","Mist","Blizzard"]},
      ]},
    ]},
  { name:"Clair", title:"Gym Leader 8", badge:"Rising Badge", location:"Blackthorn City", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Dragonair",   level:37, moves:["Thunder Wave","Surf","Slam","Dragon Breath"]},
        {species:"Dragonair",   level:37, moves:["Thunder Wave","Thunderbolt","Slam","Dragon Breath"]},
        {species:"Dragonair",   level:37, moves:["Thunder Wave","Ice Beam","Slam","Dragon Breath"]},
        {species:"Kingdra",     level:40, moves:["Smokescreen","Surf","Hyper Beam","Dragon Breath"]},
      ]},
    ]},
  { name:"Will", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Xatu",        level:40, moves:["Quick Attack","Future Sight","Confuse Ray","Psychic"]},
        {species:"Jynx",        level:41, moves:["Doubleslap","Lovely Kiss","Ice Punch","Psychic"]},
        {species:"Exeggutor",   level:41, moves:["Reflect","Leech Seed","Egg Bomb","Psychic"]},
        {species:"Slowbro",     level:41, moves:["Curse","Amnesia","Body Slam","Psychic"]},
        {species:"Xatu",        level:42, moves:["Quick Attack","Future Sight","Confuse Ray","Psychic"]},
      ]},
    ]},
  { name:"Koga", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Poison",
    recommend:["Ground","Psychic"],
    teams:[
      {team:[
        {species:"Ariados",     level:40, moves:["Double Team","Spider Web","Baton Pass","Giga Drain"]},
        {species:"Venomoth",    level:41, moves:["Supersonic","Gust","Psychic","Toxic"]},
        {species:"Forretress",  level:43, moves:["Protect","Swift","Explosion","Spikes"]},
        {species:"Muk",         level:42, moves:["Minimize","Acid Armor","Sludge Bomb","Toxic"]},
        {species:"Crobat",      level:44, moves:["Double Team","Quick Attack","Wing Attack","Toxic"]},
      ]},
    ]},
  { name:"Bruno", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Hitmontop",   level:42, moves:["Pursuit","Quick Attack","Dig","Detect"]},
        {species:"Hitmonlee",   level:42, moves:["Swagger","Double Kick","Hi Jump Kick","Foresight"]},
        {species:"Hitmonchan",  level:42, moves:["Thunder Punch","Ice Punch","Fire Punch","Mach Punch"]},
        {species:"Onix",        level:43, moves:["Bind","Earthquake","Sandstorm","Rock Slide"]},
        {species:"Machamp",     level:46, moves:["Rock Slide","Foresight","Vital Throw","Cross Chop"]},
      ]},
    ]},
  { name:"Karen", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dark",
    recommend:["Fighting","Bug","Fairy"],
    teams:[
      {team:[
        {species:"Umbreon",     level:42, moves:["Sand Attack","Confuse Ray","Faint Attack","Mean Look"]},
        {species:"Vileplume",   level:42, moves:["Stun Spore","Acid","Moonlight","Petal Dance"]},
        {species:"Gengar",      level:45, moves:["Lick","Spite","Curse","Destiny Bond"]},
        {species:"Murkrow",     level:44, moves:["Quick Attack","Whirlwind","Pursuit","Faint Attack"]},
        {species:"Houndoom",    level:47, moves:["Roar","Pursuit","Flamethrower","Crunch"]},
      ]},
    ]},
  { name:"Lance", title:"Champion", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Gyarados",    level:44, moves:["Flail","Rain Dance","Surf","Hyper Beam"]},
        {species:"Dragonite",   level:47, moves:["Thunder Wave","Twister","Thunder","Hyper Beam"]},
        {species:"Dragonite",   level:47, moves:["Thunder Wave","Twister","Blizzard","Hyper Beam"]},
        {species:"Aerodactyl",  level:46, moves:["Wing Attack","AncientPower","Rock Slide","Hyper Beam"]},
        {species:"Charizard",   level:46, moves:["Flamethrower","Wing Attack","Slash","Hyper Beam"]},
        {species:"Dragonite",   level:50, moves:["Fire Blast","Safeguard","Outrage","Hyper Beam"]},
      ]},
    ]},
  { name:"Brock", title:"Gym Leader 9", badge:"Boulder Badge", location:"Pewter City", type:"Rock",
    recommend:["Water","Grass"],
    teams:[
      {team:[
        {species:"Graveler",    level:41, moves:["Defense Curl","Rock Slide","Rollout","Earthquake"]},
        {species:"Rhyhorn",     level:41, moves:["Fury Attack","Scary Face","Earthquake","Horn Drill"]},
        {species:"Omastar",     level:42, moves:["Bite","Surf","Protect","Spike Cannon"]},
        {species:"Onix",        level:44, moves:["Bind","Rock Slide","Bide","Sandstorm"]},
        {species:"Kabutops",    level:42, moves:["Slash","Surf","Endure","Giga Drain"]},
      ]},
    ]},
  { name:"Misty", title:"Gym Leader 10", badge:"Cascade Badge", location:"Cerulean City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Golduck",     level:42, moves:["Surf","Disable","Psych Up","Psychic"]},
        {species:"Quagsire",    level:42, moves:["Surf","Amnesia","Earthquake","Rain Dance"]},
        {species:"Lapras",      level:44, moves:["Surf","Perish Song","Blizzard","Rain Dance"]},
        {species:"Starmie",     level:47, moves:["Surf","Confuse Ray","Recover","Ice Beam"]},
      ]},
    ]},
  { name:"Lt. Surge", title:"Gym Leader 11", badge:"Thunder Badge", location:"Vermilion City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Raichu",      level:44, moves:["Thunder Wave","Quick Attack","Thunderbolt","Thunder"]},
        {species:"Electrode",   level:40, moves:["Screech","Double Team","Swift","Explosion"]},
        {species:"Magneton",    level:40, moves:["Lock On","Double Team","Swift","Zap Cannon"]},
        {species:"Electrode",   level:40, moves:["Screech","Double Team","Swift","Explosion"]},
        {species:"Electabuzz",  level:46, moves:["Quick Attack","Thunder Punch","Light Screen","Thunder"]},
      ]},
    ]},
  { name:"Erika", title:"Gym Leader 12", badge:"Rainbow Badge", location:"Celadon City", type:"Grass",
    recommend:["Fire","Flying","Ice","Poison"],
    teams:[
      {team:[
        {species:"Tangela",     level:42, moves:["Vine Whip","Bind","Giga Drain","Sleep Powder"]},
        {species:"Jumpluff",    level:41, moves:["Mega Drain","Leech Seed","Cotton Spore","Giga Drain"]},
        {species:"Victreebel",  level:46, moves:["Sunny Day","Synthesis","Acid","Razor Leaf"]},
        {species:"Bellossom",   level:46, moves:["Sunny Day","Synthesis","Petal Dance","Solarbeam"]},
      ]},
    ]},
  { name:"Janine", title:"Gym Leader 13", badge:"Soul Badge", location:"Fuchsia City", type:"Poison",
    recommend:["Ground","Psychic"],
    teams:[
      {team:[
        {species:"Crobat",      level:36, moves:["Screech","Supersonic","Confuse Ray","Wing Attack"]},
        {species:"Weezing",     level:36, moves:["Smog","Sludge Bomb","Toxic","Explosion"]},
        {species:"Weezing",     level:36, moves:["Smog","Sludge Bomb","Toxic","Explosion"]},
        {species:"Ariados",     level:33, moves:["Scary Face","Giga Drain","String Shot","Night Shade"]},
        {species:"Venomoth",    level:39, moves:["Foresight","Double Team","Gust","Psychic"]},
      ]},
    ]},
  { name:"Sabrina", title:"Gym Leader 14", badge:"Marsh Badge", location:"Saffron City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Espeon",      level:46, moves:["Sand Attack","Quick Attack","Swift","Psychic"]},
        {species:"Mr. Mime",    level:46, moves:["Barrier","Reflect","Baton Pass","Psychic"]},
        {species:"Alakazam",    level:48, moves:["Recover","Future Sight","Psychic","Reflect"]},
      ]},
    ]},
  { name:"Blaine", title:"Gym Leader 15", badge:"Volcano Badge", location:"Seafoam Islands", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Magcargo",    level:45, moves:["Curse","Smog","Flamethrower","Rock Slide"]},
        {species:"Magmar",      level:45, moves:["Thunder Punch","Fire Punch","Sunny Day","Confuse Ray"]},
        {species:"Rapidash",    level:50, moves:["Quick Attack","Fire Spin","Fury Attack","Fire Blast"]},
      ]},
    ]},
  { name:"Blue", title:"Gym Leader 16", badge:"Earth Badge", location:"Viridian City", type:"Mixed",
    recommend:["varies — bring balanced coverage"],
    teams:[
      {team:[
        {species:"Pidgeot",     level:56, moves:["Quick Attack","Whirlwind","Wing Attack","Mirror Move"]},
        {species:"Alakazam",    level:54, moves:["Disable","Recover","Psychic","Reflect"]},
        {species:"Rhydon",      level:56, moves:["Fury Attack","Sandstorm","Rock Slide","Earthquake"]},
        {species:"Gyarados",    level:58, moves:["Twister","Hydro Pump","Rain Dance","Hyper Beam"]},
        {species:"Exeggutor",   level:58, moves:["Sunny Day","Leech Seed","Egg Bomb","Solarbeam"]},
        {species:"Arcanine",    level:58, moves:["Roar","Swift","Flamethrower","Extremespeed"]},
      ]},
    ]},
  { name:"Red", title:"Final battle", badge:"—", location:"Mt. Silver", type:"Mixed", major:true,
    recommend:["varies — bring balanced coverage"],
    teams:[
      {team:[
        {species:"Pikachu",     level:81, moves:["Charm","Quick Attack","Thunderbolt","Thunder"]},
        {species:"Espeon",      level:73, moves:["Mud-Slap","Reflect","Swift","Psychic"]},
        {species:"Snorlax",     level:75, moves:["Amnesia","Snore","Rest","Body Slam"]},
        {species:"Venusaur",    level:77, moves:["Sunny Day","Giga Drain","Synthesis","Solarbeam"]},
        {species:"Charizard",   level:77, moves:["Flamethrower","Wing Attack","Slash","Fire Spin"]},
        {species:"Blastoise",   level:77, moves:["Rain Dance","Surf","Blizzard","Whirlpool"]},
      ]},
    ]},
],

});

// Silver has Gold's teams, and Crystal's are the same
GYM_DATA["Pokémon Silver"]  = GYM_DATA["Pokémon Gold"];
GYM_DATA["Pokémon Crystal"] = GYM_DATA["Pokémon Gold"];
