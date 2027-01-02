// gymdata-gen1.js — Red, Blue, Yellow
//
// Levels, species and special moves: the trainer tables of the pret decompilations (github.com/pret/pokered,
// pokeyellow: data/trainers/parties.asm and special_moves.asm). All other moves are the level-up moves each species
// has at that level, worked out from its starting moves and learnset the way the game does it (WriteMonMoves).
// Gen 1 has no abilities or held items. "recommend" is the site's own advice. Check: tools/bosses/gen12_verify.js
// FireRed and LeafGreen are in gymdata-gen3.js.
Object.assign(GYM_DATA, {

"Pokémon Red": [
  { name:"Brock", title:"Gym Leader 1", badge:"Boulder Badge", location:"Pewter City", type:"Rock",
    recommend:["Water","Grass"],
    teams:[
      {team:[
        {species:"Geodude",     level:12, moves:["Tackle","Defense Curl"]},
        {species:"Onix",        level:14, moves:["Tackle","Screech","Bide"]},
      ]},
    ]},
  { name:"Misty", title:"Gym Leader 2", badge:"Cascade Badge", location:"Cerulean City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Staryu",      level:18, moves:["Tackle","Water Gun"]},
        {species:"Starmie",     level:21, moves:["Tackle","Water Gun","Bubble Beam"]},
      ]},
    ]},
  { name:"Lt. Surge", title:"Gym Leader 3", badge:"Thunder Badge", location:"Vermilion City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Voltorb",     level:21, moves:["Tackle","Screech","Sonicboom"]},
        {species:"Pikachu",     level:18, moves:["Thundershock","Growl","Thunder Wave","Quick Attack"]},
        {species:"Raichu",      level:24, moves:["Thundershock","Growl","Thunderbolt"]},
      ]},
    ]},
  { name:"Erika", title:"Gym Leader 4", badge:"Rainbow Badge", location:"Celadon City", type:"Grass",
    recommend:["Fire","Flying","Ice","Poison"],
    teams:[
      {team:[
        {species:"Victreebel",  level:29, moves:["Razor Leaf","Wrap","Poisonpowder","Sleep Powder"]},
        {species:"Tangela",     level:24, moves:["Constrict","Bind"]},
        {species:"Vileplume",   level:29, moves:["Petal Dance","Poisonpowder","Mega Drain","Sleep Powder"]},
      ]},
    ]},
  { name:"Koga", title:"Gym Leader 5", badge:"Soul Badge", location:"Fuchsia City", type:"Poison",
    recommend:["Ground","Psychic"],
    teams:[
      {team:[
        {species:"Koffing",     level:37, moves:["Tackle","Smog","Sludge","Smokescreen"]},
        {species:"Muk",         level:39, moves:["Disable","Poison Gas","Minimize","Sludge"]},
        {species:"Koffing",     level:37, moves:["Tackle","Smog","Sludge","Smokescreen"]},
        {species:"Weezing",     level:43, moves:["Smog","Sludge","Toxic","Self-Destruct"]},
      ]},
    ]},
  { name:"Sabrina", title:"Gym Leader 6", badge:"Marsh Badge", location:"Saffron City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Kadabra",     level:38, moves:["Disable","Psybeam","Recover","Psychic"]},
        {species:"Mr. Mime",    level:37, moves:["Confusion","Barrier","Light Screen","Doubleslap"]},
        {species:"Venomoth",    level:38, moves:["Poisonpowder","Leech Life","Stun Spore","Psybeam"]},
        {species:"Alakazam",    level:43, moves:["Psybeam","Recover","Psywave","Reflect"]},
      ]},
    ]},
  { name:"Blaine", title:"Gym Leader 7", badge:"Volcano Badge", location:"Cinnabar Island", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Growlithe",   level:42, moves:["Ember","Leer","Take Down","Agility"]},
        {species:"Ponyta",      level:40, moves:["Tail Whip","Stomp","Growl","Fire Spin"]},
        {species:"Rapidash",    level:42, moves:["Tail Whip","Stomp","Growl","Fire Spin"]},
        {species:"Arcanine",    level:47, moves:["Roar","Ember","Fire Blast","Take Down"]},
      ]},
    ]},
  { name:"Giovanni", title:"Gym Leader 8", badge:"Earth Badge", location:"Viridian City", type:"Ground",
    recommend:["Water","Grass","Ice"],
    teams:[
      {team:[
        {species:"Rhyhorn",     level:45, moves:["Stomp","Tail Whip","Fury Attack","Horn Drill"]},
        {species:"Dugtrio",     level:42, moves:["Growl","Dig","Sand Attack","Slash"]},
        {species:"Nidoqueen",   level:44, moves:["Scratch","Tail Whip","Body Slam","Poison Sting"]},
        {species:"Nidoking",    level:45, moves:["Tackle","Horn Attack","Poison Sting","Thrash"]},
        {species:"Rhydon",      level:50, moves:["Stomp","Tail Whip","Fissure","Horn Drill"]},
      ]},
    ]},
  { name:"Lorelei", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Electric","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Dewgong",     level:54, moves:["Growl","Aurora Beam","Rest","Take Down"]},
        {species:"Cloyster",    level:53, moves:["Supersonic","Clamp","Aurora Beam","Spike Cannon"]},
        {species:"Slowbro",     level:54, moves:["Growl","Water Gun","Withdraw","Amnesia"]},
        {species:"Jynx",        level:56, moves:["Doubleslap","Ice Punch","Body Slam","Thrash"]},
        {species:"Lapras",      level:56, moves:["Body Slam","Confuse Ray","Blizzard","Hydro Pump"]},
      ]},
    ]},
  { name:"Bruno", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Onix",        level:53, moves:["Rock Throw","Rage","Slam","Harden"]},
        {species:"Hitmonchan",  level:55, moves:["Ice Punch","Thunder Punch","Mega Punch","Counter"]},
        {species:"Hitmonlee",   level:55, moves:["Jump Kick","Focus Energy","Hi Jump Kick","Mega Kick"]},
        {species:"Onix",        level:56, moves:["Rock Throw","Rage","Slam","Harden"]},
        {species:"Machamp",     level:58, moves:["Leer","Focus Energy","Fissure","Submission"]},
      ]},
    ]},
  { name:"Agatha", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Psychic","Dark","Ground"],
    teams:[
      {team:[
        {species:"Gengar",      level:56, moves:["Confuse Ray","Night Shade","Hypnosis","Dream Eater"]},
        {species:"Golbat",      level:56, moves:["Supersonic","Confuse Ray","Wing Attack","Haze"]},
        {species:"Haunter",     level:55, moves:["Confuse Ray","Night Shade","Hypnosis","Dream Eater"]},
        {species:"Arbok",       level:58, moves:["Bite","Glare","Screech","Acid"]},
        {species:"Gengar",      level:60, moves:["Confuse Ray","Night Shade","Toxic","Dream Eater"]},
      ]},
    ]},
  { name:"Lance", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Gyarados",    level:58, moves:["Dragon Rage","Leer","Hydro Pump","Hyper Beam"]},
        {species:"Dragonair",   level:56, moves:["Agility","Slam","Dragon Rage","Hyper Beam"]},
        {species:"Dragonair",   level:56, moves:["Agility","Slam","Dragon Rage","Hyper Beam"]},
        {species:"Aerodactyl",  level:60, moves:["Supersonic","Bite","Take Down","Hyper Beam"]},
        {species:"Dragonite",   level:62, moves:["Agility","Slam","Barrier","Hyper Beam"]},
      ]},
    ]},
  { name:"Blue", title:"Champion", badge:"—", location:"Pokémon League", type:"Mixed",
    recommend:["varies — bring balanced coverage"],
    teams:[
      {starter:"Bulbasaur", team:[
        {species:"Pidgeot",     level:61, moves:["Whirlwind","Wing Attack","Sky Attack","Mirror Move"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Reflect"]},
        {species:"Rhydon",      level:61, moves:["Tail Whip","Fury Attack","Horn Drill","Leer"]},
        {species:"Exeggutor",   level:61, moves:["Barrage","Hypnosis","Stomp"]},
        {species:"Gyarados",    level:63, moves:["Dragon Rage","Leer","Hydro Pump","Hyper Beam"]},
        {species:"Charizard",   level:65, moves:["Rage","Slash","Fire Blast","Fire Spin"]},
      ]},
      {starter:"Charmander", team:[
        {species:"Pidgeot",     level:61, moves:["Whirlwind","Wing Attack","Sky Attack","Mirror Move"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Reflect"]},
        {species:"Rhydon",      level:61, moves:["Tail Whip","Fury Attack","Horn Drill","Leer"]},
        {species:"Arcanine",    level:61, moves:["Roar","Ember","Leer","Take Down"]},
        {species:"Exeggutor",   level:63, moves:["Barrage","Hypnosis","Stomp"]},
        {species:"Blastoise",   level:65, moves:["Bite","Withdraw","Blizzard","Hydro Pump"]},
      ]},
      {starter:"Squirtle", team:[
        {species:"Pidgeot",     level:61, moves:["Whirlwind","Wing Attack","Sky Attack","Mirror Move"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Reflect"]},
        {species:"Rhydon",      level:61, moves:["Tail Whip","Fury Attack","Horn Drill","Leer"]},
        {species:"Gyarados",    level:61, moves:["Dragon Rage","Leer","Hydro Pump","Hyper Beam"]},
        {species:"Arcanine",    level:63, moves:["Roar","Ember","Leer","Take Down"]},
        {species:"Venusaur",    level:65, moves:["Razor Leaf","Growth","Mega Drain","Solarbeam"]},
      ]},
    ]},
],

"Pokémon Yellow": [
  { name:"Brock", title:"Gym Leader 1", badge:"Boulder Badge", location:"Pewter City", type:"Rock",
    recommend:["Water","Grass"],
    teams:[
      {team:[
        {species:"Geodude",     level:10, moves:["Tackle"]},
        {species:"Onix",        level:12, moves:["Tackle","Screech","Bind","Bide"]},
      ]},
    ]},
  { name:"Misty", title:"Gym Leader 2", badge:"Cascade Badge", location:"Cerulean City", type:"Water",
    recommend:["Electric","Grass"],
    teams:[
      {team:[
        {species:"Staryu",      level:18, moves:["Tackle","Water Gun"]},
        {species:"Starmie",     level:21, moves:["Tackle","Water Gun","Harden","Bubble Beam"]},
      ]},
    ]},
  { name:"Lt. Surge", title:"Gym Leader 3", badge:"Thunder Badge", location:"Vermilion City", type:"Electric",
    recommend:["Ground"],
    teams:[
      {team:[
        {species:"Raichu",      level:28, moves:["Thunderbolt","Mega Punch","Mega Kick","Growl"]},
      ]},
    ]},
  { name:"Erika", title:"Gym Leader 4", badge:"Rainbow Badge", location:"Celadon City", type:"Grass",
    recommend:["Fire","Flying","Ice","Poison"],
    teams:[
      {team:[
        {species:"Tangela",     level:30, moves:["Constrict","Bind","Mega Drain","Vine Whip"]},
        {species:"Weepinbell",  level:32, moves:["Razor Leaf","Sleep Powder","Stun Spore","Acid"]},
        {species:"Gloom",       level:32, moves:["Petal Dance","Stun Spore","Sleep Powder","Acid"]},
      ]},
    ]},
  { name:"Koga", title:"Gym Leader 5", badge:"Soul Badge", location:"Fuchsia City", type:"Poison",
    recommend:["Ground","Psychic"],
    teams:[
      {team:[
        {species:"Venonat",     level:44, moves:["Toxic","Tackle","Sleep Powder","Psychic"]},
        {species:"Venonat",     level:46, moves:["Toxic","Psybeam","Supersonic","Psychic"]},
        {species:"Venonat",     level:48, moves:["Toxic","Double-Edge","Sleep Powder","Psychic"]},
        {species:"Venomoth",    level:50, moves:["Leech Life","Double Team","Psychic","Toxic"]},
      ]},
    ]},
  { name:"Sabrina", title:"Gym Leader 6", badge:"Marsh Badge", location:"Saffron City", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[
      {team:[
        {species:"Abra",        level:50, moves:["Flash"]},
        {species:"Kadabra",     level:50, moves:["Kinesis","Recover","Psychic","Psywave"]},
        {species:"Alakazam",    level:50, moves:["Psywave","Recover","Psychic","Reflect"]},
      ]},
    ]},
  { name:"Blaine", title:"Gym Leader 7", badge:"Volcano Badge", location:"Cinnabar Island", type:"Fire",
    recommend:["Water","Ground","Rock"],
    teams:[
      {team:[
        {species:"Ninetales",   level:48, moves:["Flamethrower","Tail Whip","Quick Attack","Confuse Ray"]},
        {species:"Rapidash",    level:50, moves:["Stomp","Growl","Fire Spin","Take Down"]},
        {species:"Arcanine",    level:54, moves:["Flamethrower","Fire Blast","Reflect","Take Down"]},
      ]},
    ]},
  { name:"Giovanni", title:"Gym Leader 8", badge:"Earth Badge", location:"Viridian City", type:"Ground",
    recommend:["Water","Grass","Ice"],
    teams:[
      {team:[
        {species:"Dugtrio",     level:50, moves:["Dig","Sand Attack","Fissure","Earthquake"]},
        {species:"Persian",     level:53, moves:["Screech","Double Team","Fury Swipes","Slash"]},
        {species:"Nidoqueen",   level:53, moves:["Earthquake","Tail Whip","Thunder","Double Kick"]},
        {species:"Nidoking",    level:55, moves:["Earthquake","Leer","Thunder","Double Kick"]},
        {species:"Rhydon",      level:55, moves:["Rock Slide","Fury Attack","Horn Drill","Earthquake"]},
      ]},
    ]},
  { name:"Lorelei", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Ice",
    recommend:["Electric","Fighting","Rock","Steel"],
    teams:[
      {team:[
        {species:"Dewgong",     level:54, moves:["Bubble Beam","Aurora Beam","Rest","Take Down"]},
        {species:"Cloyster",    level:53, moves:["Supersonic","Clamp","Ice Beam","Spike Cannon"]},
        {species:"Slowbro",     level:54, moves:["Psychic","Surf","Withdraw","Amnesia"]},
        {species:"Jynx",        level:56, moves:["Doubleslap","Ice Punch","Lovely Kiss","Thrash"]},
        {species:"Lapras",      level:56, moves:["Body Slam","Confuse Ray","Blizzard","Hydro Pump"]},
      ]},
    ]},
  { name:"Bruno", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[
      {team:[
        {species:"Onix",        level:53, moves:["Rock Slide","Screech","Slam","Dig"]},
        {species:"Hitmonchan",  level:55, moves:["Ice Punch","Thunder Punch","Fire Punch","Double Team"]},
        {species:"Hitmonlee",   level:55, moves:["Double Kick","Mega Kick","Hi Jump Kick","Double Team"]},
        {species:"Onix",        level:56, moves:["Rock Slide","Screech","Slam","Earthquake"]},
        {species:"Machamp",     level:58, moves:["Leer","Karate Chop","Strength","Submission"]},
      ]},
    ]},
  { name:"Agatha", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Psychic","Dark","Ground"],
    teams:[
      {team:[
        {species:"Gengar",      level:56, moves:["Confuse Ray","Substitute","Lick","Mega Drain"]},
        {species:"Golbat",      level:56, moves:["Supersonic","Toxic","Wing Attack","Leech Life"]},
        {species:"Haunter",     level:55, moves:["Confuse Ray","Lick","Hypnosis","Dream Eater"]},
        {species:"Arbok",       level:58, moves:["Wrap","Glare","Screech","Acid"]},
        {species:"Gengar",      level:60, moves:["Confuse Ray","Psychic","Hypnosis","Dream Eater"]},
      ]},
    ]},
  { name:"Lance", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[
      {team:[
        {species:"Gyarados",    level:58, moves:["Dragon Rage","Leer","Hydro Pump","Hyper Beam"]},
        {species:"Dragonair",   level:56, moves:["Thunder Wave","Slam","Thunderbolt","Hyper Beam"]},
        {species:"Dragonair",   level:56, moves:["Bubble Beam","Wrap","Ice Beam","Hyper Beam"]},
        {species:"Aerodactyl",  level:60, moves:["Wing Attack","Swift","Fly","Hyper Beam"]},
        {species:"Dragonite",   level:62, moves:["Blizzard","Fire Blast","Thunder","Hyper Beam"]},
      ]},
    ]},
  { name:"Blue", title:"Champion", badge:"—", location:"Pokémon League", type:"Mixed",
    recommend:["varies — bring balanced coverage"],
    teams:[
      {label:"Rival has Jolteon", notes:["You won the lab battle and the first Route 22 battle."], team:[
        {species:"Sandslash",   level:61, moves:["Slash","Poison Sting","Earthquake","Fury Swipes"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Kinesis"]},
        {species:"Exeggutor",   level:61, moves:["Barrage","Hypnosis","Stomp","Leech Seed"]},
        {species:"Cloyster",    level:61, moves:["Ice Beam","Clamp","Aurora Beam","Spike Cannon"]},
        {species:"Ninetales",   level:63, moves:["Confuse Ray","Tail Whip","Quick Attack","Fire Spin"]},
        {species:"Jolteon",     level:65, moves:["Pin Missile","Thunder Wave","Quick Attack","Thunder"]},
      ]},
      {label:"Rival has Flareon", notes:["You won the lab battle, then lost or skipped the first Route 22 battle."], team:[
        {species:"Sandslash",   level:61, moves:["Slash","Poison Sting","Earthquake","Fury Swipes"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Kinesis"]},
        {species:"Exeggutor",   level:61, moves:["Barrage","Hypnosis","Stomp","Leech Seed"]},
        {species:"Magneton",    level:61, moves:["Thunderbolt","Thunder Wave","Swift","Screech"]},
        {species:"Cloyster",    level:63, moves:["Ice Beam","Clamp","Aurora Beam","Spike Cannon"]},
        {species:"Flareon",     level:65, moves:["Fire Spin","Reflect","Quick Attack","Flamethrower"]},
      ]},
      {label:"Rival has Vaporeon", notes:["You lost the lab battle."], team:[
        {species:"Sandslash",   level:61, moves:["Slash","Poison Sting","Earthquake","Fury Swipes"]},
        {species:"Alakazam",    level:59, moves:["Psybeam","Recover","Psychic","Kinesis"]},
        {species:"Exeggutor",   level:61, moves:["Barrage","Hypnosis","Stomp","Leech Seed"]},
        {species:"Ninetales",   level:61, moves:["Confuse Ray","Tail Whip","Quick Attack","Fire Spin"]},
        {species:"Magneton",    level:63, moves:["Thunderbolt","Thunder Wave","Swift","Screech"]},
        {species:"Vaporeon",    level:65, moves:["Aurora Beam","Mist","Quick Attack","Hydro Pump"]},
      ]},
    ]},
],

});

// Blue has Red's teams
GYM_DATA["Pokémon Blue"] = GYM_DATA["Pokémon Red"];
