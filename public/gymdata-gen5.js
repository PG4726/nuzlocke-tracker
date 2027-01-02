// gymdata-gen5.js — Black, White, Black 2, White 2
Object.assign(GYM_DATA, {

"Pokémon Black": [
  // Levels, species, moves and abilities: the game's own trainer data (backups/bw.js in
  // github.com/hzla/Dynamic-Calc-decomps) and serebii.net/blackwhite. Check: tools/bosses/bw_verify.js
  { name:"Cilan / Chili / Cress", title:"Gym Leader 1", badge:"Trio Badge", location:"Striaton City", type:"varies",
    recommend:["Whichever type beats your starter's weakness"],
    teams:[
      {starter:"Snivy", team:[
        {species:"Lillipup",    level:12, ability:"Vital Spirit", held:"—", moves:["Bite","Work Up","Odor Sleuth","Helping Hand"]},
        {species:"Pansear",     level:14, ability:"Gluttony",     held:"—", moves:["Incinerate","Work Up","Lick","Fury Swipes"]},
      ]},
      {starter:"Tepig", team:[
        {species:"Lillipup",    level:12, ability:"Vital Spirit", held:"—", moves:["Bite","Work Up","Odor Sleuth","Helping Hand"]},
        {species:"Panpour",     level:14, ability:"Gluttony",     held:"—", moves:["Water Gun","Work Up","Lick","Fury Swipes"]},
      ]},
      {starter:"Oshawott", team:[
        {species:"Lillipup",    level:12, ability:"Vital Spirit", held:"—", moves:["Bite","Work Up","Odor Sleuth","Helping Hand"]},
        {species:"Pansage",     level:14, ability:"Gluttony",     held:"—", moves:["Vine Whip","Work Up","Lick","Fury Swipes"]},
      ]},
    ]},
  { name:"Lenora", title:"Gym Leader 2", badge:"Basic Badge", location:"Nacrene City", type:"Normal",
    recommend:["Fighting"],
    teams:[{team:[
      {species:"Herdier",     level:18, ability:"Intimidate",   held:"—", moves:["Take Down","Bite","Retaliate","Leer"]},
      {species:"Watchog",     level:20, ability:"Illuminate",   held:"—", moves:["Leer","Crunch","Retaliate","Hypnosis"]},
    ]}]},
  { name:"Burgh", title:"Gym Leader 3", badge:"Insect Badge", location:"Castelia City", type:"Bug",
    recommend:["Fire","Flying","Rock"],
    teams:[{team:[
      {species:"Whirlipede",  level:21, ability:"Poison Point", held:"—", moves:["Poison Tail","Struggle Bug","Pursuit","Screech"]},
      {species:"Dwebble",     level:21, ability:"Sturdy",       held:"—", moves:["Smack Down","Struggle Bug","Feint Attack","Sand Attack"]},
      {species:"Leavanny",    level:23, ability:"Swarm",        held:"—", moves:["Razor Leaf","Struggle Bug","String Shot","Protect"]},
    ]}]},
  { name:"Elesa", title:"Gym Leader 4", badge:"Bolt Badge", location:"Nimbasa City", type:"Electric",
    recommend:["Ground"],
    teams:[{team:[
      {species:"Emolga",      level:25, ability:"Static",       held:"—", moves:["Pursuit","Quick Attack","Volt Switch","Aerial Ace"]},
      {species:"Emolga",      level:25, ability:"Static",       held:"—", moves:["Pursuit","Quick Attack","Volt Switch","Aerial Ace"]},
      {species:"Zebstrika",   level:27, ability:"Lightning Rod", held:"—", moves:["Quick Attack","Spark","Volt Switch","Flame Charge"]},
    ]}]},
  { name:"Clay", title:"Gym Leader 5", badge:"Quake Badge", location:"Driftveil City", type:"Ground",
    recommend:["Water","Grass","Ice"],
    teams:[{team:[
      {species:"Krokorok",    level:29, ability:"Moxie",        held:"—", moves:["Crunch","Swagger","Bulldoze","Torment"]},
      {species:"Palpitoad",   level:29, held:"—", moves:["Muddy Water","Aqua Ring","Bulldoze","Bubble Beam"]},
      {species:"Excadrill",   level:31, ability:"Sand Rush",    held:"—", moves:["Slash","Rock Slide","Bulldoze","Hone Claws"]},
    ]}]},
  { name:"Skyla", title:"Gym Leader 6", badge:"Jet Badge", location:"Mistralton City", type:"Flying",
    recommend:["Electric","Ice","Rock"],
    teams:[{team:[
      {species:"Swoobat",     level:33, ability:"Unaware",      held:"—", moves:["Heart Stamp","Amnesia","Acrobatics","Assurance"]},
      {species:"Unfezant",    level:33, ability:"Big Pecks",    held:"—", moves:["Quick Attack","Air Slash","Leer","Razor Wind"]},
      {species:"Swanna",      level:35, ability:"Big Pecks",    held:"—", moves:["Aqua Ring","Aerial Ace","Air Slash","Bubble Beam"]},
    ]}]},
  { name:"Brycen", title:"Gym Leader 7", badge:"Freeze Badge", location:"Icirrus City", type:"Ice",
    recommend:["Fire","Fighting","Rock","Steel"],
    teams:[{team:[
      {species:"Vanillish",   level:37, ability:"Ice Body",     held:"—", moves:["Mirror Shot","Acid Armor","Frost Breath","Astonish"]},
      {species:"Cryogonal",   level:37, ability:"Levitate",     held:"—", moves:["Reflect","Aurora Beam","Frost Breath","Rapid Spin"]},
      {species:"Beartic",     level:39, ability:"Snow Cloak",   held:"—", moves:["Slash","Brine","Icicle Crash","Swagger"]},
    ]}]},
  { name:"Drayden", title:"Gym Leader 8", badge:"Legend Badge", location:"Opelucid City", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[{team:[
      {species:"Fraxure",     level:41, ability:"Rivalry",      held:"—", moves:["Dragon Dance","Dragon Rage","Dragon Tail","Assurance"]},
      {species:"Druddigon",   level:41, ability:"Rough Skin",   held:"—", moves:["Chip Away","Revenge","Dragon Tail","Night Slash"]},
      {species:"Haxorus",     level:43, ability:"Rivalry",      held:"—", moves:["Dragon Dance","Slash","Dragon Tail","Assurance"]},
    ]}]},
  { name:"Shauntal", title:"Elite Four 1", badge:"—", location:"Pokémon League", type:"Ghost",
    recommend:["Ghost","Dark"],
    teams:[{team:[
      {species:"Cofagrigus",  level:48, ability:"Mummy",        held:"—", moves:["Will-O-Wisp","Grass Knot","Psychic","Shadow Ball"]},
      {species:"Jellicent",   level:48, ability:"Cursed Body",  held:"—", moves:["Energy Ball","Brine","Surf","Shadow Ball"]},
      {species:"Golurk",      level:48, ability:"Iron Fist",    held:"—", moves:["Curse","Earthquake","Brick Break","Shadow Punch"]},
      {species:"Chandelure",  level:50, ability:"Flame Body",   held:"—", moves:["Payback","Fire Blast","Psychic","Shadow Ball"]},
    ]}]},
  { name:"Marshal", title:"Elite Four 2", badge:"—", location:"Pokémon League", type:"Fighting",
    recommend:["Psychic","Flying","Fairy"],
    teams:[{team:[
      {species:"Throh",       level:48, ability:"Guts",         held:"—", moves:["Storm Throw","Bulldoze","Stone Edge","Payback"]},
      {species:"Sawk",        level:48, ability:"Sturdy",       held:"—", moves:["Karate Chop","Grass Knot","Stone Edge","Retaliate"]},
      {species:"Conkeldurr",  level:48, ability:"Sheer Force",  held:"—", moves:["Hammer Arm","Grass Knot","Stone Edge","Retaliate"]},
      {species:"Mienshao",    level:50, ability:"Inner Focus",  held:"—", moves:["Jump Kick","U-turn","Rock Slide","Retaliate"]},
    ]}]},
  { name:"Grimsley", title:"Elite Four 3", badge:"—", location:"Pokémon League", type:"Dark",
    recommend:["Fighting","Bug","Fairy"],
    teams:[{team:[
      {species:"Scrafty",     level:48, ability:"Moxie",        held:"—", moves:["Crunch","Brick Break","Poison Jab","Sand Attack"]},
      {species:"Liepard",     level:48, ability:"Limber",       held:"—", moves:["Night Slash","Fake Out","Aerial Ace","Attract"]},
      {species:"Krookodile",  level:48, ability:"Intimidate",   held:"—", moves:["Crunch","Dragon Claw","Earthquake","Foul Play"]},
      {species:"Bisharp",     level:50, ability:"Defiant",      held:"—", moves:["Night Slash","X-Scissor","Metal Claw","Aerial Ace"]},
    ]}]},
  { name:"Caitlin", title:"Elite Four 4", badge:"—", location:"Pokémon League", type:"Psychic",
    recommend:["Bug","Ghost","Dark"],
    teams:[{team:[
      {species:"Reuniclus",   level:48, ability:"Magic Guard",  held:"—", moves:["Psychic","Energy Ball","Focus Blast","Thunder"]},
      {species:"Musharna",    level:48, ability:"Synchronize",  held:"—", moves:["Psychic","Shadow Ball","Charge Beam","Reflect"]},
      {species:"Sigilyph",    level:48, ability:"Wonder Skin",  held:"—", moves:["Psychic","Shadow Ball","Ice Beam","Air Slash"]},
      {species:"Gothitelle",  level:50, ability:"Frisk",        held:"—", moves:["Psychic","Shadow Ball","Thunderbolt","Calm Mind"]},
    ]}]},
  { name:"N", title:"Team Plasma", badge:"—", location:"N's Castle", type:"Mixed", major:true,
    recommend:["No weakness — check individual Pokémon"],
    teams:[{team:[
      {species:"Zekrom",      level:52, ability:"Teravolt",     held:"—", moves:["Zen Headbutt","Giga Impact","Light Screen","Fusion Bolt"]},
      {species:"Carracosta",  level:50, ability:"Sturdy",       held:"—", moves:["Aqua Jet","Waterfall","Stone Edge","Crunch"]},
      {species:"Vanilluxe",   level:50, ability:"Ice Body",     held:"—", moves:["Frost Breath","Blizzard","Hail","Flash Cannon"]},
      {species:"Archeops",    level:50, ability:"Defeatist",    held:"—", moves:["Dragon Claw","Acrobatics","Stone Edge","Crunch"]},
      {species:"Zoroark",     level:50, ability:"Illusion",     held:"—", moves:["Night Slash","Flamethrower","Focus Blast","Retaliate"]},
      {species:"Klinklang",   level:50, held:"—", moves:["Thunderbolt","Flash Cannon","Hyper Beam","Metal Sound"]},
    ]}]},
  { name:"Ghetsis", title:"Team Plasma", badge:"—", location:"N's Castle", type:"Mixed", major:true,
    recommend:["No weakness — check individual Pokémon"],
    teams:[{team:[
      {species:"Cofagrigus",  level:52, ability:"Mummy",        held:"—", moves:["Protect","Shadow Ball","Psychic","Toxic"]},
      {species:"Bouffalant",  level:52, ability:"Reckless",     held:"—", moves:["Head Charge","Wild Charge","Earthquake","Poison Jab"]},
      {species:"Seismitoad",  level:52, held:"—", moves:["Muddy Water","Sludge Wave","Earthquake","Rain Dance"]},
      {species:"Bisharp",     level:52, held:"—", moves:["Night Slash","X-Scissor","Stone Edge","Metal Burst"]},
      {species:"Eelektross",  level:52, ability:"Levitate",     held:"—", moves:["Crunch","Wild Charge","Flamethrower","Acrobatics"]},
      {species:"Hydreigon",   level:54, ability:"Levitate",     held:"—", moves:["Dragon Pulse","Surf","Fire Blast","Focus Blast"]},
    ]}]},
  { name:"Alder", title:"Champion", badge:"—", location:"Pokémon League", type:"Mixed", postgame:true,
    recommend:["No weakness — check individual Pokémon"],
    teams:[{team:[
      {species:"Accelgor",    level:75, ability:"Sticky Hold",  held:"—", moves:["Focus Blast","Bug Buzz","Me First","Energy Ball"]},
      {species:"Bouffalant",  level:75, ability:"Sap Sipper",   held:"—", moves:["Head Charge","Megahorn","Earthquake","Stone Edge"]},
      {species:"Druddigon",   level:75, ability:"Rough Skin",   held:"—", moves:["Outrage","Superpower","Night Slash","Payback"]},
      {species:"Vanilluxe",   level:75, ability:"Ice Body",     held:"—", moves:["Blizzard","Flash Cannon","Light Screen","Acid Armor"]},
      {species:"Escavalier",  level:75, ability:"Shell Armor",  held:"—", moves:["X-Scissor","Iron Head","Aerial Ace","Giga Impact"]},
      {species:"Volcarona",   level:77, ability:"Flame Body",   held:"—", moves:["Overheat","Quiver Dance","Bug Buzz","Hyper Beam"]},
    ]}]},
],

});

// White differs in two fights: Iris leads the Opelucid Gym, and N uses Reshiram.
GYM_DATA["Pokémon White"] = GYM_DATA["Pokémon Black"].map(boss => ({
"Drayden":
  { name:"Iris", title:"Gym Leader 8", badge:"Legend Badge", location:"Opelucid City", type:"Dragon",
    recommend:["Ice","Dragon","Fairy"],
    teams:[{team:[
      {species:"Fraxure",     level:41, ability:"Rivalry",      held:"—", moves:["Dragon Dance","Dragon Rage","Dragon Tail","Assurance"]},
      {species:"Druddigon",   level:41, ability:"Sheer Force",  held:"—", moves:["Chip Away","Revenge","Dragon Tail","Night Slash"]},
      {species:"Haxorus",     level:43, ability:"Mold Breaker", held:"—", moves:["Dragon Dance","Slash","Dragon Tail","Assurance"]},
    ]}]},
"N":
  { name:"N", title:"Team Plasma", badge:"—", location:"N's Castle", type:"Mixed", major:true,
    recommend:["No weakness — check individual Pokémon"],
    teams:[{team:[
      {species:"Reshiram",    level:52, ability:"Turboblaze",   held:"—", moves:["Extrasensory","Hyper Beam","Reflect","Fusion Flare"]},
      {species:"Carracosta",  level:50, ability:"Sturdy",       held:"—", moves:["Aqua Jet","Waterfall","Stone Edge","Crunch"]},
      {species:"Vanilluxe",   level:50, ability:"Ice Body",     held:"—", moves:["Frost Breath","Blizzard","Hail","Flash Cannon"]},
      {species:"Archeops",    level:50, ability:"Defeatist",    held:"—", moves:["Dragon Claw","Acrobatics","Stone Edge","Crunch"]},
      {species:"Zoroark",     level:50, ability:"Illusion",     held:"—", moves:["Night Slash","Flamethrower","Focus Blast","Retaliate"]},
      {species:"Klinklang",   level:50, held:"—", moves:["Thunderbolt","Flash Cannon","Hyper Beam","Metal Sound"]},
    ]}]},
}[boss.name] || boss));
GYM_DATA["Pokémon White 2"] = GYM_DATA["Pokémon Black 2"];

// B2W2 has completely different gym leaders from BW1 — do NOT alias Black
GYM_DATA["Pokémon Black 2"] = [
  // Written by tools/bosses/bw2_build.py. Do not edit this block by hand.
  {"name": "Cheren", "title": "Gym Leader 1", "badge": "Basic Badge", "location": "Aspertia City", "type": "Normal", "recommend": ["Fighting"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Patrat", "level": 11, "ability": "Keen Eye", "held": "—", "nature": "Serious", "moves": ["Work Up", "Bite", "Tackle"]}, {"species": "Lillipup", "level": 13, "ability": "Vital Spirit", "held": "—", "nature": "Docile", "moves": ["Work Up", "Bite", "Tackle"]}], "shift": {"easy": -1}}, {"modes": ["challenge"], "team": [{"species": "Patrat", "level": 12, "ability": "Keen Eye", "held": "—", "nature": "Bold", "moves": ["Work Up", "Bite", "Tackle"]}, {"species": "Pidove", "level": 12, "ability": "Super Luck", "held": "—", "nature": "Mild", "moves": ["Work Up", "Quick Attack", "Leer"]}, {"species": "Lillipup", "level": 14, "ability": "Vital Spirit", "held": "Oran Berry", "nature": "Lax", "moves": ["Work Up", "Bite", "Tackle"]}]}]},
  {"name": "Roxie", "title": "Gym Leader 2", "badge": "Toxic Badge", "location": "Virbank City", "type": "Poison", "recommend": ["Ground", "Psychic"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Koffing", "level": 16, "ability": "Levitate", "held": "—", "nature": "Jolly", "moves": ["Smog", "Assurance", "Tackle"]}, {"species": "Whirlipede", "level": 18, "ability": "Poison Point", "held": "—", "nature": "Hasty", "moves": ["Venoshock", "Poison Sting", "Protect", "Pursuit"]}], "shift": {"easy": -1}}, {"modes": ["challenge"], "team": [{"species": "Koffing", "level": 17, "ability": "Levitate", "held": "Oran Berry", "nature": "Lonely", "moves": ["Venoshock", "Assurance", "Tackle", "Smog"]}, {"species": "Grimer", "level": 17, "ability": "Stench", "held": "—", "nature": "Careful", "moves": ["Venoshock", "Mud-Slap", "Disable", "Poison Gas"]}, {"species": "Whirlipede", "level": 19, "ability": "Poison Point", "held": "Sitrus Berry", "nature": "Hardy", "moves": ["Venoshock", "Poison Sting", "Protect", "Rollout"]}]}]},
  {"name": "Burgh", "title": "Gym Leader 3", "badge": "Insect Badge", "location": "Castelia City", "type": "Bug", "recommend": ["Fire", "Flying", "Rock"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Swadloon", "level": 22, "ability": "Chlorophyll", "held": "—", "nature": "Quirky", "moves": ["Struggle Bug", "Razor Leaf", "String Shot"]}, {"species": "Dwebble", "level": 22, "ability": "Sturdy", "held": "—", "nature": "Bold", "moves": ["Struggle Bug", "Smack Down", "Feint Attack", "Rock Polish"]}, {"species": "Leavanny", "level": 24, "ability": "Swarm", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Struggle Bug", "Razor Leaf", "Cut", "String Shot"]}], "shift": {"easy": -2}}, {"modes": ["challenge"], "team": [{"species": "Dwebble", "level": 24, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Struggle Bug", "Rock Blast", "Feint Attack", "Rock Polish"]}, {"species": "Shelmet", "level": 24, "ability": "Shell Armor", "held": "—", "nature": "Adamant", "moves": ["Struggle Bug", "Mega Drain", "Acid", "Curse"]}, {"species": "Karrablast", "level": 24, "ability": "Shed Skin", "held": "—", "nature": "Serious", "moves": ["Struggle Bug", "Headbutt", "Aerial Ace", "Endure"]}, {"species": "Leavanny", "level": 26, "ability": "Swarm", "held": "Sitrus Berry", "nature": "Hardy", "moves": ["Struggle Bug", "Razor Leaf", "Aerial Ace", "Grass Whistle"]}]}]},
  {"name": "Elesa", "title": "Gym Leader 4", "badge": "Bolt Badge", "location": "Nimbasa City", "type": "Electric", "recommend": ["Ground"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Emolga", "level": 28, "ability": "Static", "held": "—", "nature": "Naughty", "moves": ["Volt Switch", "Quick Attack", "Pursuit"]}, {"species": "Flaaffy", "level": 28, "ability": "Static", "held": "—", "nature": "Lax", "moves": ["Volt Switch", "Take Down", "Thunder Wave"]}, {"species": "Zebstrika", "level": 30, "ability": "Motor Drive", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Volt Switch", "Flame Charge", "Quick Attack", "Pursuit"]}], "shift": {"easy": -2}}, {"modes": ["challenge"], "team": [{"species": "Emolga", "level": 30, "ability": "Static", "held": "Sitrus Berry", "nature": "Careful", "moves": ["Volt Switch", "Quick Attack", "Pursuit", "Aerial Ace"]}, {"species": "Flaaffy", "level": 30, "ability": "Static", "held": "—", "nature": "Brave", "moves": ["Volt Switch", "Take Down", "Thunder Wave", "Confuse Ray"]}, {"species": "Joltik", "level": 30, "ability": "Unnerve", "held": "—", "nature": "Quiet", "moves": ["Volt Switch", "X-Scissor", "Thunder Wave", "Energy Ball"]}, {"species": "Zebstrika", "level": 32, "ability": "Motor Drive", "held": "Sitrus Berry", "nature": "Timid", "moves": ["Volt Switch", "Flame Charge", "Stomp", "Pursuit"]}]}]},
  {"name": "Clay", "title": "Gym Leader 5", "badge": "Quake Badge", "location": "Driftveil City", "type": "Ground", "recommend": ["Water", "Grass", "Ice"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Krokorok", "level": 31, "ability": "Intimidate", "held": "—", "nature": "Relaxed", "moves": ["Bulldoze", "Crunch", "Sand Tomb", "Torment"]}, {"species": "Sandslash", "level": 31, "ability": "Sand Veil", "held": "—", "nature": "Serious", "moves": ["Bulldoze", "Crush Claw", "Rollout", "Fury Cutter"]}, {"species": "Excadrill", "level": 33, "ability": "Sand Force", "held": "Sitrus Berry", "nature": "Rash", "moves": ["Bulldoze", "Metal Claw", "Slash", "Rock Slide"]}], "shift": {"easy": -3}}, {"modes": ["challenge"], "team": [{"species": "Krokorok", "level": 34, "ability": "Intimidate", "held": "Sitrus Berry", "nature": "Hasty", "moves": ["Bulldoze", "Crunch", "Sandstorm", "Torment"]}, {"species": "Sandslash", "level": 34, "ability": "Sand Veil", "held": "—", "nature": "Mild", "moves": ["Bulldoze", "Crush Claw", "Rock Slide", "Hone Claws"]}, {"species": "Onix", "level": 34, "ability": "Sturdy", "held": "—", "nature": "Quiet", "moves": ["Bulldoze", "Rock Slide", "Explosion", "Rock Polish"]}, {"species": "Excadrill", "level": 36, "ability": "Sand Force", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Bulldoze", "Metal Claw", "Slash", "Rock Slide"]}]}]},
  {"name": "Skyla", "title": "Gym Leader 6", "badge": "Jet Badge", "location": "Mistralton City", "type": "Flying", "recommend": ["Electric", "Ice", "Rock"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Swoobat", "level": 37, "ability": "Unaware", "held": "—", "nature": "Adamant", "moves": ["Acrobatics", "Heart Stamp", "Assurance", "Attract"]}, {"species": "Skarmory", "level": 37, "ability": "Sturdy", "held": "—", "nature": "Bashful", "moves": ["Air Cutter", "Steel Wing", "Fury Attack", "Agility"]}, {"species": "Swanna", "level": 39, "ability": "Big Pecks", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Air Slash", "Bubble Beam", "Roost", "Feather Dance"]}], "shift": {"easy": -3}}, {"modes": ["challenge"], "team": [{"species": "Swoobat", "level": 40, "ability": "Unaware", "held": "—", "nature": "Docile", "moves": ["Acrobatics", "Psychic", "Energy Ball", "Attract"]}, {"species": "Skarmory", "level": 40, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Gentle", "moves": ["Aerial Ace", "Steel Wing", "X-Scissor", "Agility"]}, {"species": "Sigilyph", "level": 40, "ability": "Magic Guard", "held": "—", "nature": "Docile", "moves": ["Air Cutter", "Psychic", "Flash Cannon", "Hypnosis"]}, {"species": "Swanna", "level": 42, "ability": "Big Pecks", "held": "Sitrus Berry", "nature": "Hasty", "moves": ["Air Slash", "Surf", "Roost", "Feather Dance"]}]}]},
  {"name": "Drayden", "title": "Gym Leader 7", "badge": "Legend Badge", "location": "Opelucid City", "type": "Dragon", "recommend": ["Ice", "Dragon", "Fairy"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Druddigon", "level": 46, "ability": "Sheer Force", "held": "—", "nature": "Modest", "moves": ["Dragon Tail", "Revenge", "Slash", "Crunch"]}, {"species": "Flygon", "level": 46, "ability": "Levitate", "held": "—", "nature": "Lax", "moves": ["Dragon Tail", "Crunch", "Earth Power", "Rock Slide"]}, {"species": "Haxorus", "level": 48, "ability": "Mold Breaker", "held": "Sitrus Berry", "nature": "Lonely", "moves": ["Dragon Tail", "Slash", "Assurance", "Dragon Dance"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Druddigon", "level": 50, "ability": "Sheer Force", "held": "Sitrus Berry", "nature": "Gentle", "moves": ["Dragon Tail", "Revenge", "Rock Slide", "Crunch"]}, {"species": "Flygon", "level": 50, "ability": "Levitate", "held": "—", "nature": "Modest", "moves": ["Dragon Tail", "Crunch", "Earth Power", "Rock Slide"]}, {"species": "Altaria", "level": 50, "ability": "Natural Cure", "held": "—", "nature": "Jolly", "moves": ["Dragon Pulse", "Cotton Guard", "Sing", "Fire Blast"]}, {"species": "Haxorus", "level": 52, "ability": "Mold Breaker", "held": "Sitrus Berry", "nature": "Naughty", "moves": ["Dragon Tail", "Shadow Claw", "X-Scissor", "Dragon Dance"]}]}]},
  {"name": "Marlon", "title": "Gym Leader 8", "badge": "Wave Badge", "location": "Humilau City", "type": "Water", "recommend": ["Electric", "Grass"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Carracosta", "level": 49, "ability": "Sturdy", "held": "—", "nature": "Quiet", "moves": ["Scald", "Smack Down", "Crunch", "Shell Smash"]}, {"species": "Wailord", "level": 49, "ability": "Water Veil", "held": "—", "nature": "Quiet", "moves": ["Scald", "Rollout", "Bounce", "Amnesia"]}, {"species": "Jellicent", "level": 51, "ability": "Cursed Body", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Scald", "Ominous Wind", "Brine", "Recover"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Wailord", "level": 53, "ability": "Water Veil", "held": "—", "nature": "Rash", "moves": ["Scald", "Rain Dance", "Ice Beam", "Earthquake"]}, {"species": "Carracosta", "level": 53, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Calm", "moves": ["Scald", "Rock Slide", "Crunch", "Shell Smash"]}, {"species": "Mantine", "level": 53, "ability": "Swift Swim", "held": "—", "nature": "Sassy", "moves": ["Scald", "Air Slash", "Ice Beam", "Confuse Ray"]}, {"species": "Jellicent", "level": 55, "ability": "Cursed Body", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Scald", "Shadow Ball", "Energy Ball", "Recover"]}]}]},
  {"name": "Shauntal", "title": "Elite Four 1", "badge": "—", "location": "Pokémon League", "type": "Ghost", "recommend": ["Ghost", "Dark"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Cofagrigus", "level": 56, "ability": "Mummy", "held": "—", "nature": "Naive", "moves": ["Will-O-Wisp", "Grass Knot", "Psychic", "Shadow Ball"]}, {"species": "Drifblim", "level": 56, "ability": "Aftermath", "held": "—", "nature": "Mild", "moves": ["Psychic", "Thunderbolt", "Acrobatics", "Shadow Ball"]}, {"species": "Golurk", "level": 56, "ability": "Iron Fist", "held": "—", "nature": "Bold", "moves": ["Heavy Slam", "Earthquake", "Brick Break", "Shadow Punch"]}, {"species": "Chandelure", "level": 58, "ability": "Flame Body", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Energy Ball", "Fire Blast", "Psychic", "Shadow Ball"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Cofagrigus", "level": 60, "ability": "Mummy", "held": "Leftovers", "nature": "Gentle", "moves": ["Will-O-Wisp", "Grass Knot", "Psychic", "Shadow Ball"]}, {"species": "Drifblim", "level": 60, "ability": "Unburden", "held": "Flying Gem", "nature": "Serious", "moves": ["Psychic", "Thunderbolt", "Acrobatics", "Shadow Ball"]}, {"species": "Golurk", "level": 60, "ability": "Iron Fist", "held": "Expert Belt", "nature": "Lonely", "moves": ["Heavy Slam", "Earthquake", "Brick Break", "Shadow Punch"]}, {"species": "Banette", "level": 60, "ability": "Insomnia", "held": "Muscle Band", "nature": "Naive", "moves": ["Shadow Claw", "Will-O-Wisp", "Psychic", "Sucker Punch"]}, {"species": "Chandelure", "level": 62, "ability": "Flame Body", "held": "Choice Scarf", "nature": "Rash", "moves": ["Energy Ball", "Fire Blast", "Psychic", "Shadow Ball"]}]}]},
  {"name": "Grimsley", "title": "Elite Four 2", "badge": "—", "location": "Pokémon League", "type": "Dark", "recommend": ["Fighting", "Bug", "Fairy"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Liepard", "level": 56, "ability": "Limber", "held": "—", "nature": "Docile", "moves": ["Night Slash", "Fake Out", "Aerial Ace", "Attract"]}, {"species": "Scrafty", "level": 56, "ability": "Moxie", "held": "—", "nature": "Brave", "moves": ["Crunch", "Brick Break", "Poison Jab", "Rock Tomb"]}, {"species": "Krookodile", "level": 56, "ability": "Intimidate", "held": "—", "nature": "Hasty", "moves": ["Crunch", "Dragon Claw", "Earthquake", "Rock Tomb"]}, {"species": "Bisharp", "level": 58, "ability": "Defiant", "held": "Sitrus Berry", "nature": "Sassy", "moves": ["Night Slash", "X-Scissor", "Metal Claw", "Aerial Ace"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Liepard", "level": 60, "ability": "Unburden", "held": "Normal Gem", "nature": "Lonely", "moves": ["Night Slash", "Fake Out", "Aerial Ace", "Attract"]}, {"species": "Scrafty", "level": 60, "ability": "Moxie", "held": "Leftovers", "nature": "Hasty", "moves": ["Crunch", "Brick Break", "Poison Jab", "Rock Tomb"]}, {"species": "Krookodile", "level": 60, "ability": "Intimidate", "held": "Expert Belt", "nature": "Docile", "moves": ["Crunch", "Dragon Claw", "Earthquake", "Rock Tomb"]}, {"species": "Absol", "level": 60, "ability": "Super Luck", "held": "Muscle Band", "nature": "Quirky", "moves": ["Night Slash", "Psycho Cut", "X-Scissor", "Swords Dance"]}, {"species": "Bisharp", "level": 62, "ability": "Defiant", "held": "Quick Claw", "nature": "Hasty", "moves": ["Night Slash", "X-Scissor", "Metal Claw", "Aerial Ace"]}]}]},
  {"name": "Caitlin", "title": "Elite Four 3", "badge": "—", "location": "Pokémon League", "type": "Psychic", "recommend": ["Bug", "Ghost", "Dark"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Musharna", "level": 56, "ability": "Synchronize", "held": "—", "nature": "Sassy", "moves": ["Charge Beam", "Dream Eater", "Yawn", "Reflect"]}, {"species": "Reuniclus", "level": 56, "ability": "Magic Guard", "held": "—", "nature": "Sassy", "moves": ["Psychic", "Energy Ball", "Focus Blast", "Recover"]}, {"species": "Sigilyph", "level": 56, "ability": "Wonder Skin", "held": "—", "nature": "Sassy", "moves": ["Psychic", "Shadow Ball", "Ice Beam", "Air Slash"]}, {"species": "Gothitelle", "level": 58, "ability": "Frisk", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Psychic", "Shadow Ball", "Thunderbolt", "Calm Mind"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Musharna", "level": 60, "ability": "Synchronize", "held": "Zoom Lens", "nature": "Quirky", "moves": ["Charge Beam", "Dream Eater", "Hypnosis", "Reflect"]}, {"species": "Reuniclus", "level": 60, "ability": "Magic Guard", "held": "Leftovers", "nature": "Quirky", "moves": ["Psychic", "Energy Ball", "Focus Blast", "Recover"]}, {"species": "Sigilyph", "level": 60, "ability": "Wonder Skin", "held": "Expert Belt", "nature": "Quirky", "moves": ["Psychic", "Shadow Ball", "Ice Beam", "Air Slash"]}, {"species": "Gothitelle", "level": 60, "ability": "Frisk", "held": "Wise Glasses", "nature": "Timid", "moves": ["Psychic", "Shadow Ball", "Thunderbolt", "Calm Mind"]}, {"species": "Metagross", "level": 62, "ability": "Clear Body", "held": "Life Orb", "nature": "Lonely", "moves": ["Zen Headbutt", "Bullet Punch", "Hammer Arm", "Shadow Ball"]}]}]},
  {"name": "Marshal", "title": "Elite Four 4", "badge": "—", "location": "Pokémon League", "type": "Fighting", "recommend": ["Psychic", "Flying", "Fairy"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Throh", "level": 56, "ability": "Guts", "held": "—", "nature": "Quirky", "moves": ["Storm Throw", "Bulldoze", "Rock Tomb", "Payback"]}, {"species": "Sawk", "level": 56, "ability": "Sturdy", "held": "—", "nature": "Lonely", "moves": ["Brick Break", "Retaliate", "Rock Slide", "Payback"]}, {"species": "Mienshao", "level": 56, "ability": "Regenerator", "held": "—", "nature": "Brave", "moves": ["High Jump Kick", "U-turn", "Bounce", "Retaliate"]}, {"species": "Conkeldurr", "level": 58, "ability": "Guts", "held": "Sitrus Berry", "nature": "Hardy", "moves": ["Hammer Arm", "Bulk Up", "Stone Edge", "Retaliate"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Throh", "level": 60, "ability": "Guts", "held": "Leftovers", "nature": "Bold", "moves": ["Storm Throw", "Bulldoze", "Rock Tomb", "Payback"]}, {"species": "Sawk", "level": 60, "ability": "Sturdy", "held": "Muscle Band", "nature": "Relaxed", "moves": ["Brick Break", "Retaliate", "Rock Slide", "Payback"]}, {"species": "Mienshao", "level": 60, "ability": "Regenerator", "held": "Expert Belt", "nature": "Impish", "moves": ["High Jump Kick", "U-turn", "Bounce", "Retaliate"]}, {"species": "Lucario", "level": 60, "ability": "Inner Focus", "held": "Wise Glasses", "nature": "Brave", "moves": ["Aura Sphere", "Shadow Ball", "Psychic", "Calm Mind"]}, {"species": "Conkeldurr", "level": 62, "ability": "Guts", "held": "Flame Orb", "nature": "Modest", "moves": ["Hammer Arm", "Bulk Up", "Stone Edge", "Earthquake"]}]}]},
  {"name": "Iris", "title": "Champion", "badge": "—", "location": "Pokémon League", "type": "Dragon", "recommend": ["Ice", "Dragon", "Fairy"], "teams": [{"modes": ["easy", "normal"], "team": [{"species": "Hydreigon", "level": 57, "ability": "Levitate", "held": "—", "nature": "Adamant", "moves": ["Flamethrower", "Charge Beam", "Dragon Pulse", "Surf"]}, {"species": "Druddigon", "level": 57, "ability": "Sheer Force", "held": "Life Orb", "nature": "Docile", "moves": ["Rock Slide", "Flamethrower", "Dragon Tail", "Focus Blast"]}, {"species": "Archeops", "level": 57, "ability": "Defeatist", "held": "—", "nature": "Naughty", "moves": ["Acrobatics", "Rock Slide", "Dragon Claw", "Endeavor"]}, {"species": "Aggron", "level": 57, "ability": "Rock Head", "held": "—", "nature": "Hardy", "moves": ["Earthquake", "Double-Edge", "Rock Slide", "Autotomize"]}, {"species": "Lapras", "level": 57, "ability": "Water Absorb", "held": "—", "nature": "Lonely", "moves": ["Surf", "Ice Beam", "Thunderbolt", "Sing"]}, {"species": "Haxorus", "level": 59, "ability": "Mold Breaker", "held": "Focus Sash", "nature": "Impish", "moves": ["Earthquake", "X-Scissor", "Dual Chop", "Dragon Dance"]}], "shift": {"easy": -4}}, {"modes": ["challenge"], "team": [{"species": "Hydreigon", "level": 61, "ability": "Levitate", "held": "Wise Glasses", "nature": "Lonely", "moves": ["Fire Blast", "Focus Blast", "Dragon Pulse", "Surf"]}, {"species": "Druddigon", "level": 61, "ability": "Sheer Force", "held": "Life Orb", "nature": "Naughty", "moves": ["Fire Punch", "Thunder Punch", "Outrage", "Focus Blast"]}, {"species": "Archeops", "level": 61, "ability": "Defeatist", "held": "Flying Gem", "nature": "Brave", "moves": ["Acrobatics", "Stone Edge", "Dragon Claw", "Endeavor"]}, {"species": "Aggron", "level": 61, "ability": "Rock Head", "held": "Muscle Band", "nature": "Careful", "moves": ["Earthquake", "Double-Edge", "Head Smash", "Autotomize"]}, {"species": "Lapras", "level": 61, "ability": "Water Absorb", "held": "Wide Lens", "nature": "Hasty", "moves": ["Hydro Pump", "Blizzard", "Thunder", "Sing"]}, {"species": "Haxorus", "level": 63, "ability": "Mold Breaker", "held": "Focus Sash", "nature": "Docile", "moves": ["Earthquake", "X-Scissor", "Outrage", "Dragon Dance"]}]}]},
];
GYM_DATA["Pokémon White 2"] = GYM_DATA["Pokémon Black 2"];
