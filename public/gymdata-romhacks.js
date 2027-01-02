// gymdata-romhacks.js: Blaze Black / Volt White and Sacred Gold / Storm Silver bosses (Drayano)
// Each marked block is written by its script in tools/bosses/. Change the script, not the block.

// >>> Blaze Black / Volt White (tools/bosses/bb_build.py)
// GENERATED. Teams from the game's trainer data (hzla bb.js), checked against Drayano's "Important Trainer Rosters".
// Full (Complete) version.
Object.assign(GYM_DATA, {

  // >>> FireRed Omega (tools/bosses/)
  //  ROM hack of FireRed by Drayano. Placeholder skeleton only; not audited.
  "FireRed Omega": [
    { "name": "Rival", "title": "Rival", "badge": "—", "location": "Pewter City", "type": "Mixed", "optional": true, "notes": ["Placeholder only. Boss teams not audited."], "teams": [
      { "team": [
        { "species": "Pidgey", "level": 5, "moves": ["Tackle", "Quick Attack"] },
        { "species": "Rattata", "level": 5, "moves": ["Tackle", "Tail Whip"] }
      ] }
    ] }
  ],

"Blaze Black": [
  { "name": "Bianca", "title": "Rival", "badge": "—", "location": "Nuvema Town", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Oshawott", "level": 5, "ability": "Vital Spirit", "held": "—", "moves": ["Tail Whip", "Tackle"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Snivy", "level": 5, "ability": "Contrary", "held": "—", "moves": ["Leer", "Tackle"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Tepig", "level": 5, "ability": "Adaptability", "held": "—", "moves": ["Tail Whip", "Tackle"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Nuvema Town", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Tepig", "level": 5, "ability": "Adaptability", "held": "—", "moves": ["Tail Whip", "Tackle"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Oshawott", "level": 5, "ability": "Vital Spirit", "held": "—", "moves": ["Tail Whip", "Tackle"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Snivy", "level": 5, "ability": "Contrary", "held": "—", "moves": ["Leer", "Tackle"]},
    ]},
  ]},
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "Accumula Town", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Nincada", "level": 6, "ability": "Compound Eyes", "held": "—", "moves": ["Leech Life", "Bug Bite", "Harden", "Scratch"]},
      {"species": "Purrloin", "level": 6, "ability": "Limber", "held": "—", "moves": ["Assist", "Growl", "Scratch"]},
      {"species": "Mankey", "level": 6, "ability": "Defiant", "held": "—", "moves": ["Focus Energy", "Leer", "Low Kick", "Scratch"]},
    ]},
  ]},
  { "name": "Bianca", "title": "Rival", "badge": "—", "location": "Route 2", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Meowth", "level": 9, "ability": "Technician", "held": "—", "moves": ["Fake Out", "Bite", "Growl", "Scratch"]},
      {"species": "Oshawott", "level": 10, "ability": "Vital Spirit", "held": "—", "moves": ["Water Gun", "Tail Whip", "Tackle"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Meowth", "level": 9, "ability": "Technician", "held": "—", "moves": ["Fake Out", "Bite", "Growl", "Scratch"]},
      {"species": "Snivy", "level": 10, "ability": "Contrary", "held": "—", "moves": ["Wrap", "Vine Whip", "Leer", "Tackle"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Meowth", "level": 9, "ability": "Technician", "held": "—", "moves": ["Fake Out", "Bite", "Growl", "Scratch"]},
      {"species": "Tepig", "level": 10, "ability": "Adaptability", "held": "—", "moves": ["Odor Sleuth", "Ember", "Tail Whip", "Tackle"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Striaton City", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Starly", "level": 11, "ability": "Keen Eye", "held": "—", "moves": ["Wing Attack", "Quick Attack", "Growl", "Tackle"]},
      {"species": "Tepig", "level": 12, "ability": "Adaptability", "held": "Oran Berry", "moves": ["Odor Sleuth", "Ember", "Tail Whip", "Tackle"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Starly", "level": 11, "ability": "Keen Eye", "held": "—", "moves": ["Wing Attack", "Quick Attack", "Growl", "Tackle"]},
      {"species": "Oshawott", "level": 12, "ability": "Vital Spirit", "held": "Oran Berry", "moves": ["Water Sport", "Water Gun", "Tail Whip", "Tackle"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Starly", "level": 11, "ability": "Keen Eye", "held": "—", "moves": ["Wing Attack", "Quick Attack", "Growl", "Tackle"]},
      {"species": "Snivy", "level": 12, "ability": "Contrary", "held": "Oran Berry", "moves": ["Wrap", "Vine Whip", "Leer", "Tackle"]},
    ]},
  ]},
  { "name": "Cilan / Chili / Cress", "title": "Gym Leader 1", "badge": "Trio Badge", "location": "Striaton City", "type": "varies", "recommend": ["Whichever type beats your starter's weakness"], "teams": [
    { "starter": "Snivy", "format": "Rotation", "reward": "TM83 Work Up", "team": [
      {"species": "Tepig", "level": 12, "ability": "Blaze", "held": "—", "moves": ["Tackle", "Yawn", "Ember", "Magnitude"]},
      {"species": "Charmander", "level": 12, "ability": "Blaze", "held": "—", "moves": ["Scratch", "Dragon Dance", "Ember", "Smokescreen"]},
      {"species": "Cyndaquil", "level": 12, "ability": "Blaze", "held": "—", "moves": ["Quick Attack", "Nature Power", "Smokescreen", "Flame Burst"]},
      {"species": "Torchic", "level": 12, "ability": "Blaze", "held": "—", "moves": ["Low Kick", "Focus Energy", "Ember", "Featherdance"]},
      {"species": "Chimchar", "level": 12, "ability": "Blaze", "held": "—", "moves": ["Assist", "Fake Out", "Torment"], "note": "Move unconfirmed: game file has Embargo, Drayano's roster Ember."},
      {"species": "Pansear", "level": 14, "ability": "Gluttony", "held": "Oran Berry", "moves": ["Nasty Plot", "Bite", "Incinerate", "Protect"]},
    ]},
    { "starter": "Tepig", "format": "Rotation", "reward": "TM83 Work Up", "team": [
      {"species": "Oshawott", "level": 12, "ability": "Torrent", "held": "—", "moves": ["Tackle", "Screech", "Brine", "Air Slash"]},
      {"species": "Squirtle", "level": 12, "ability": "Torrent", "held": "—", "moves": ["Tackle", "Iron Defense", "Aqua Jet", "Fake Out"]},
      {"species": "Totodile", "level": 12, "ability": "Torrent", "held": "—", "moves": ["Scratch", "Dragon Dance", "Aqua Jet", "Bite"]},
      {"species": "Mudkip", "level": 12, "ability": "Torrent", "held": "—", "moves": ["Tackle", "Ice Ball", "Mud Bomb", "Water Gun"]},
      {"species": "Piplup", "level": 12, "ability": "Torrent", "held": "—", "moves": ["Pound", "Icy Wind", "Bubble Beam", "Pluck"]},
      {"species": "Panpour", "level": 14, "ability": "Gluttony", "held": "Oran Berry", "moves": ["Nasty Plot", "Bite", "Water Gun", "Protect"]},
    ]},
    { "starter": "Oshawott", "format": "Rotation", "reward": "TM83 Work Up", "team": [
      {"species": "Snivy", "level": 12, "ability": "Overgrow", "held": "—", "moves": ["Tackle", "Growth", "Magical Leaf", "Twister"]},
      {"species": "Bulbasaur", "level": 12, "ability": "Overgrow", "held": "—", "moves": ["Secret Power", "Sleep Powder", "Leech Seed", "Vine Whip"]},
      {"species": "Chikorita", "level": 12, "ability": "Overgrow", "held": "—", "moves": ["Wring Out", "Synthesis", "Razor Leaf", "Poison Powder"]},
      {"species": "Treecko", "level": 12, "ability": "Overgrow", "held": "—", "moves": ["Grass Whistle", "Leech Seed", "Absorb", "Quick Attack"]},
      {"species": "Turtwig", "level": 12, "ability": "Overgrow", "held": "—", "moves": ["Tackle", "Tickle", "Razor Leaf", "Stealth Rock"]},
      {"species": "Pansage", "level": 14, "ability": "Gluttony", "held": "Oran Berry", "moves": ["Work Up", "Bite", "Magical Leaf", "Protect"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Route 3", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Staravia", "level": 14, "ability": "Reckless", "held": "—", "moves": ["Double Team", "Wing Attack", "Quick Attack", "Quick Attack"]},
      {"species": "Roggenrola", "level": 14, "ability": "Sturdy", "held": "—", "moves": ["Rock Blast", "Magnitude", "Headbutt", "Sand Attack"]},
      {"species": "Pansage", "level": 14, "ability": "Overgrow", "held": "—", "moves": ["Magical Leaf", "Acrobatics", "Hone Claws", "Vine Whip"]},
      {"species": "Tepig", "level": 16, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Flame Charge", "Defense Curl", "Odor Sleuth", "Ember"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Staravia", "level": 14, "ability": "Reckless", "held": "—", "moves": ["Double Team", "Wing Attack", "Quick Attack", "Quick Attack"]},
      {"species": "Roggenrola", "level": 14, "ability": "Sturdy", "held": "—", "moves": ["Rock Blast", "Magnitude", "Headbutt", "Sand Attack"]},
      {"species": "Pansear", "level": 14, "ability": "Blaze", "held": "—", "moves": ["Flame Burst", "Acrobatics", "Hone Claws", "Incinerate"]},
      {"species": "Oshawott", "level": 16, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Focus Energy", "Water Sport", "Water Gun", "Tail Whip"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Staravia", "level": 14, "ability": "Reckless", "held": "—", "moves": ["Double Team", "Wing Attack", "Quick Attack", "Quick Attack"]},
      {"species": "Roggenrola", "level": 14, "ability": "Sturdy", "held": "—", "moves": ["Rock Blast", "Magnitude", "Headbutt", "Sand Attack"]},
      {"species": "Panpour", "level": 14, "ability": "Torrent", "held": "—", "moves": ["Water Pulse", "Acrobatics", "Hone Claws", "Water Gun"]},
      {"species": "Snivy", "level": 16, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Leaf Tornado", "Growth", "Wrap", "Vine Whip"]},
    ]},
  ]},
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "Nacrene City", "type": "Mixed", "teams": [
    { "format": "Double", "team": [
      {"species": "Drilbur", "level": 19, "ability": "Mold Breaker", "held": "—", "moves": ["Dig", "Metal Claw", "Fury Swipes", "Mud-Slap"]},
      {"species": "Bronzor", "level": 19, "ability": "Levitate", "held": "—", "moves": ["Extrasensory", "Rollout", "Confuse Ray", "Imprison"]},
      {"species": "Tympole", "level": 19, "ability": "Water Absorb", "held": "—", "moves": ["Mud Shot", "Bubble Beam", "Round", "Supersonic"]},
      {"species": "Vulpix", "level": 19, "ability": "Drought", "held": "—", "moves": ["Confuse Ray", "Flame Burst", "Quick Attack", "Roar"]},
      {"species": "Zorua", "level": 19, "held": "—", "moves": ["Feint Attack", "Fury Swipes", "Fake Tears", "Pursuit"]},
    ]},
  ]},
  { "name": "Lenora", "title": "Gym Leader 2", "badge": "Basic Badge", "location": "Nacrene City", "type": "Normal", "recommend": ["Fighting"], "teams": [
    { "format": "Double", "reward": "TM67 Retaliate", "team": [
      {"species": "Stantler", "level": 18, "ability": "Intimidate", "held": "—", "moves": ["Retaliate", "Hypnosis", "Disable", "Extrasensory"]},
      {"species": "Herdier", "level": 18, "ability": "Intimidate", "held": "—", "moves": ["Retaliate", "Bite", "Helping Hand", "Charm"]},
      {"species": "Furret", "level": 18, "ability": "Keen Eye", "held": "—", "moves": ["Retaliate", "Follow Me", "Thunderbolt", "Reversal"]},
      {"species": "Bibarel", "level": 18, "ability": "Moody", "held": "—", "moves": ["Retaliate", "Curse", "Aqua Tail", "Amnesia"]},
      {"species": "Watchog", "level": 20, "ability": "Analytic", "held": "Sitrus Berry", "moves": ["Retaliate", "Hypnosis", "Super Fang", "Crunch"]},
      {"species": "Bouffalant", "level": 20, "ability": "Sap Sipper", "held": "Sitrus Berry", "moves": ["Retaliate", "Aerial Ace", "Rock Tomb", "Revenge"]},
    ]},
  ]},
  { "name": "Burgh", "title": "Gym Leader 3", "badge": "Insect Badge", "location": "Castelia City", "type": "Bug", "recommend": ["Fire", "Flying", "Rock"], "teams": [
    { "format": "Double", "reward": "TM89 U-turn", "team": [
      {"species": "Masquerain", "level": 28, "ability": "Levitate", "held": "—", "moves": ["Scald", "Silver Wind", "Stun Spore", "Icy Wind"]},
      {"species": "Vespiquen", "level": 28, "ability": "Intimidate", "held": "—", "moves": ["Acrobatics", "Toxic", "Heal Order", "U-turn"]},
      {"species": "Heracross", "level": 28, "ability": "Guts", "held": "Flame Orb", "moves": ["Brick Break", "Aerial Ace", "Bug Bite", "Night Slash"]},
      {"species": "Yanmega", "level": 28, "ability": "Speed Boost", "held": "—", "moves": ["Protect", "U-turn", "Air Slash", "Signal Beam"]},
      {"species": "Scolipede", "level": 30, "ability": "Poison Touch", "held": "Sitrus Berry", "moves": ["Toxic", "Rock Climb", "Megahorn", "Rock Slide"]},
      {"species": "Leavanny", "level": 30, "ability": "Swarm", "held": "Sitrus Berry", "moves": ["Protect", "Leaf Blade", "X-Scissor", "Grass Whistle"]},
    ]},
  ]},
  { "name": "Bianca", "title": "Rival", "badge": "—", "location": "Route 4", "type": "Mixed", "teams": [
    { "starter": "Snivy", "format": "Double", "team": [
      {"species": "Munna", "level": 29, "ability": "Analytic", "held": "—", "moves": ["Nightmare", "Psyshock", "Synchronoise", "Zen Headbutt"]},
      {"species": "Simisear", "level": 29, "ability": "Unburden", "held": "—", "moves": ["Flame Burst", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Persian", "level": 31, "ability": "Technician", "held": "—", "moves": ["Foul Play", "Taunt", "Feint Attack", "Secret Power"]},
      {"species": "Dewott", "level": 31, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Revenge", "Water Pulse", "Fury Cutter", "Karate Chop"]},
    ]},
    { "starter": "Tepig", "format": "Double", "team": [
      {"species": "Munna", "level": 29, "ability": "Analytic", "held": "—", "moves": ["Nightmare", "Psyshock", "Synchronoise", "Zen Headbutt"]},
      {"species": "Simipour", "level": 29, "ability": "Unburden", "held": "—", "moves": ["Scald", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Persian", "level": 31, "ability": "Technician", "held": "—", "moves": ["Foul Play", "Taunt", "Feint Attack", "Secret Power"]},
      {"species": "Servine", "level": 31, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Slam", "Zen Headbutt", "Leech Seed", "Twister"]},
    ]},
    { "starter": "Oshawott", "format": "Double", "team": [
      {"species": "Munna", "level": 29, "ability": "Analytic", "held": "—", "moves": ["Nightmare", "Psyshock", "Synchronoise", "Zen Headbutt"]},
      {"species": "Simisage", "level": 29, "ability": "Unburden", "held": "—", "moves": ["Seed Bomb", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Persian", "level": 31, "ability": "Technician", "held": "—", "moves": ["Foul Play", "Taunt", "Feint Attack", "Secret Power"]},
      {"species": "Pignite", "level": 31, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Heat Crash", "Sucker Punch", "Rollout", "Arm Thrust"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Route 4", "type": "Mixed", "teams": [
    { "starter": "Snivy", "format": "Rotation", "team": [
      {"species": "Staravia", "level": 31, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Aerial Ace", "Whirlwind", "Endeavor", "Double Team"]},
      {"species": "Boldore", "level": 31, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Rock Slide", "Power Gem", "Smack Down", "Iron Defense"]},
      {"species": "Kadabra", "level": 31, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Reflect", "Psybeam", "Ally Switch", "Miracle Eye"]},
      {"species": "Simisage", "level": 31, "ability": "Overgrow", "held": "Expert Belt", "moves": ["Seed Bomb", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Pignite", "level": 33, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Heat Crash", "Sucker Punch", "Rollout", "Arm Thrust"]},
    ]},
    { "starter": "Tepig", "format": "Rotation", "team": [
      {"species": "Staravia", "level": 31, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Aerial Ace", "Whirlwind", "Endeavor", "Double Team"]},
      {"species": "Boldore", "level": 31, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Rock Slide", "Power Gem", "Smack Down", "Iron Defense"]},
      {"species": "Kadabra", "level": 31, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Reflect", "Psybeam", "Ally Switch", "Miracle Eye"]},
      {"species": "Simisear", "level": 31, "ability": "Blaze", "held": "Expert Belt", "moves": ["Flame Burst", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Dewott", "level": 33, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Aqua Jet", "Revenge", "Water Pulse", "Fury Cutter"]},
    ]},
    { "starter": "Oshawott", "format": "Rotation", "team": [
      {"species": "Staravia", "level": 31, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Aerial Ace", "Whirlwind", "Endeavor", "Double Team"]},
      {"species": "Boldore", "level": 31, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Rock Slide", "Power Gem", "Smack Down", "Iron Defense"]},
      {"species": "Kadabra", "level": 31, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Reflect", "Psybeam", "Ally Switch", "Miracle Eye"]},
      {"species": "Simipour", "level": 31, "ability": "Torrent", "held": "Expert Belt", "moves": ["Scald", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Servine", "level": 33, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Leaf Blade", "Slam", "Zen Headbutt", "Leech Seed"]},
    ]},
  ]},
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "Nimbasa City", "type": "Mixed", "teams": [
    { "format": "Double", "team": [
      {"species": "Hippopotas", "level": 33, "ability": "Sand Stream", "held": "—", "moves": ["Crunch", "Sand Tomb", "Dig", "Take Down"]},
      {"species": "Maractus", "level": 33, "ability": "Water Absorb", "held": "—", "moves": ["Ingrain", "Acupressure", "Giga Drain", "Spikes"]},
      {"species": "Gligar", "level": 33, "ability": "Hyper Cutter", "held": "—", "moves": ["Screech", "Acrobatics", "Feint Attack", "Fury Cutter"]},
      {"species": "Larvesta", "level": 33, "ability": "Flame Body", "held": "—", "moves": ["Flame Charge", "Take Down", "Leech Life", "String Shot"]},
      {"species": "Golett", "level": 33, "ability": "Iron Fist", "held": "—", "moves": ["Dynamic Punch", "Magnitude", "Mega Punch", "Iron Defense"]},
      {"species": "Sigilyph", "level": 33, "ability": "Tinted Lens", "held": "—", "moves": ["Synchronoise", "Reflect", "Roost", "Light Screen"]},
    ]},
  ]},
  { "name": "Elesa", "title": "Gym Leader 4", "badge": "Bolt Badge", "location": "Nimbasa City", "type": "Electric", "recommend": ["Ground"], "teams": [
    { "reward": "TM93 Wild Charge", "team": [
      {"species": "Emolga", "level": 36, "ability": "Static", "held": "—", "moves": ["Wild Charge", "U-turn", "Acrobatics", "Roost"]},
      {"species": "Manectric", "level": 36, "ability": "Static", "held": "—", "moves": ["Thunderbolt", "Volt Switch", "Flamethrower", "Attract"]},
      {"species": "Ampharos", "level": 36, "ability": "Static", "held": "—", "moves": ["Thunderbolt", "Charge", "Focus Blast", "Cotton Guard"]},
      {"species": "Raichu", "level": 36, "ability": "Static", "held": "—", "moves": ["Wild Charge", "Volt Switch", "Grass Knot", "Focus Blast"]},
      {"species": "Galvantula", "level": 36, "ability": "Compound Eyes", "held": "—", "moves": ["Thunder", "Volt Switch", "Signal Beam", "Energy Ball"]},
      {"species": "Zebstrika", "level": 38, "ability": "Sap Sipper", "held": "Sitrus Berry", "moves": ["Wild Charge", "Volt Switch", "Flame Charge", "Double Kick"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Route 5", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Staraptor", "level": 36, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Close Combat", "Take Down", "Aerial Ace", "Whirlwind"]},
      {"species": "Gigalith", "level": 36, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stealth Rock", "Rock Slide", "Power Gem", "Smack Down"]},
      {"species": "Alakazam", "level": 36, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Recover", "Telekinesis", "Gravity", "Reflect"]},
      {"species": "Simisage", "level": 36, "ability": "Overgrow", "held": "Expert Belt", "moves": ["Seed Bomb", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Emboar", "level": 38, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Assurance", "Bulldoze", "Heat Crash", "Sucker Punch"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Staraptor", "level": 36, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Close Combat", "Take Down", "Aerial Ace", "Whirlwind"]},
      {"species": "Gigalith", "level": 36, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stealth Rock", "Rock Slide", "Power Gem", "Smack Down"]},
      {"species": "Alakazam", "level": 36, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Recover", "Telekinesis", "Gravity", "Reflect"]},
      {"species": "Simisear", "level": 36, "ability": "Blaze", "held": "Expert Belt", "moves": ["Flame Burst", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Samurott", "level": 38, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Encore", "Sacred Sword", "Slash", "Aqua Jet"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Staraptor", "level": 36, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Close Combat", "Take Down", "Aerial Ace", "Whirlwind"]},
      {"species": "Gigalith", "level": 36, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stealth Rock", "Rock Slide", "Power Gem", "Smack Down"]},
      {"species": "Alakazam", "level": 36, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Recover", "Telekinesis", "Gravity", "Reflect"]},
      {"species": "Simipour", "level": 36, "ability": "Torrent", "held": "Expert Belt", "moves": ["Scald", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Serperior", "level": 38, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Coil", "Dragon Breath", "Leaf Blade", "Slam"]},
    ]},
  ]},
  { "name": "Clay", "title": "Gym Leader 5", "badge": "Quake Badge", "location": "Driftveil City", "type": "Ground", "recommend": ["Water", "Grass", "Ice"], "teams": [
    { "reward": "TM78 Bulldoze", "team": [
      {"species": "Hippowdon", "level": 42, "ability": "Sand Stream", "held": "—", "moves": ["Bulldoze", "Slack Off", "Stealth Rock", "Stone Edge"]},
      {"species": "Seismitoad", "level": 42, "ability": "Water Absorb", "held": "Chesto Berry", "moves": ["Earth Power", "Muddy Water", "Sludge Wave", "Rest"]},
      {"species": "Steelix", "level": 42, "ability": "Sturdy", "held": "Passho Berry", "moves": ["Earthquake", "Fire Fang", "Gyro Ball", "Coil"]},
      {"species": "Marowak", "level": 42, "ability": "Mold Breaker", "held": "Thick Club", "moves": ["Earthquake", "Stone Edge", "Low Kick", "Perish Song"]},
      {"species": "Krookodile", "level": 42, "ability": "Intimidate", "held": "Persim Berry", "moves": ["Earthquake", "Crunch", "Thrash", "Torment"]},
      {"species": "Excadrill", "level": 44, "ability": "Sand Rush", "held": "Sitrus Berry", "moves": ["Earthquake", "Rock Slide", "X-Scissor", "Swords Dance"]},
    ]},
  ]},
  { "name": "Bianca", "title": "Rival", "badge": "—", "location": "Driftveil City", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Mienfoo", "level": 41, "ability": "Reckless", "held": "—", "moves": ["U-turn", "Jump Kick", "Drain Punch", "Force Palm"]},
      {"species": "Musharna", "level": 41, "ability": "Analytic", "held": "—", "moves": ["Psychic", "Hypnosis", "Psybeam", "Lucky Chant"]},
      {"species": "Persian", "level": 41, "ability": "Technician", "held": "—", "moves": ["Slash", "Power Gem", "Foul Play", "Taunt"]},
      {"species": "Simisear", "level": 41, "ability": "Unburden", "held": "—", "moves": ["Flame Burst", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Samurott", "level": 43, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Encore", "Sacred Sword", "Slash", "Aqua Jet"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Mienfoo", "level": 41, "ability": "Reckless", "held": "—", "moves": ["U-turn", "Jump Kick", "Drain Punch", "Force Palm"]},
      {"species": "Musharna", "level": 41, "ability": "Analytic", "held": "—", "moves": ["Psychic", "Hypnosis", "Psybeam", "Lucky Chant"]},
      {"species": "Persian", "level": 41, "ability": "Technician", "held": "—", "moves": ["Slash", "Power Gem", "Foul Play", "Taunt"]},
      {"species": "Simipour", "level": 41, "ability": "Unburden", "held": "—", "moves": ["Scald", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Serperior", "level": 43, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Coil", "Dragon Breath", "Leaf Blade", "Slam"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Mienfoo", "level": 41, "ability": "Reckless", "held": "—", "moves": ["U-turn", "Jump Kick", "Drain Punch", "Force Palm"]},
      {"species": "Musharna", "level": 41, "ability": "Analytic", "held": "—", "moves": ["Psychic", "Hypnosis", "Psybeam", "Lucky Chant"]},
      {"species": "Persian", "level": 41, "ability": "Technician", "held": "—", "moves": ["Slash", "Power Gem", "Foul Play", "Taunt"]},
      {"species": "Simisage", "level": 41, "ability": "Unburden", "held": "—", "moves": ["Seed Bomb", "Fury Swipes", "Lick", "Leer"]},
      {"species": "Emboar", "level": 43, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Flamethrower", "Assurance", "Bulldoze", "Heat Crash"]},
    ]},
  ]},
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "Chargestone Cave", "type": "Electric", "teams": [
    { "team": [
      {"species": "Rotom", "level": 47, "ability": "Levitate", "held": "—", "moves": ["Discharge", "Shadow Ball", "Will-O-Wisp", "Substitute"]},
      {"species": "Rotom-Heat", "level": 47, "ability": "Levitate", "held": "—", "moves": ["Thunderbolt", "Lava Plume", "Shadow Ball", "Thunder Wave"]},
      {"species": "Rotom-Wash", "level": 47, "ability": "Levitate", "held": "—", "moves": ["Thunder", "Rain Dance", "Scald", "Shadow Ball"]},
      {"species": "Rotom-Frost", "level": 47, "ability": "Levitate", "held": "—", "moves": ["Thunderbolt", "Glaciate", "Shadow Ball", "Thunder Wave"]},
      {"species": "Rotom-Fan", "level": 47, "ability": "Speed Boost", "held": "—", "moves": ["Thunder", "Hurricane", "Shadow Ball", "Substitute"]},
      {"species": "Rotom-Mow", "level": 47, "ability": "Levitate", "held": "—", "moves": ["Thunderbolt", "Leaf Storm", "Energy Ball", "Confuse Ray"]},
    ]},
  ]},
  { "name": "Skyla", "title": "Gym Leader 6", "badge": "Jet Badge", "location": "Mistralton City", "type": "Flying", "recommend": ["Electric", "Ice", "Rock"], "teams": [
    { "format": "Triple", "reward": "TM62 Acrobatics", "team": [
      {"species": "Mandibuzz", "level": 54, "ability": "Big Pecks", "held": "Chesto Berry", "moves": ["Brave Bird", "Torment", "Tailwind", "Rest"]},
      {"species": "Skarmory", "level": 54, "ability": "Sturdy", "held": "Occa Berry", "moves": ["Brave Bird", "Spikes", "Steel Wing", "Roost"]},
      {"species": "Braviary", "level": 54, "ability": "Defiant", "held": "Sitrus Berry", "moves": ["Brave Bird", "Rock Slide", "Crush Claw", "Bulk Up"]},
      {"species": "Archeops", "level": 56, "ability": "Defeatist", "held": "Flying Gem", "moves": ["Acrobatics", "Stone Edge", "Earthquake", "Dragon Claw"]},
      {"species": "Gliscor", "level": 56, "ability": "Poison Heal", "held": "Toxic Orb", "moves": ["Acrobatics", "Fling", "Earthquake", "Thunder Fang"]},
      {"species": "Swanna", "level": 56, "ability": "Big Pecks", "held": "Sitrus Berry", "moves": ["Hurricane", "Brine", "Ice Beam", "Tailwind"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Twist Mountain", "type": "Mixed", "teams": [
    { "starter": "Snivy", "format": "Rotation", "team": [
      {"species": "Staraptor", "level": 53, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "Retaliate", "U-turn"]},
      {"species": "Gigalith", "level": 53, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 53, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Charge Beam"]},
      {"species": "Gyarados", "level": 53, "ability": "Moxie", "held": "Lum Berry", "moves": ["Aqua Tail", "Ice Fang", "Dragon Dance", "Earthquake"]},
      {"species": "Simisage", "level": 53, "ability": "Overgrow", "held": "Iron Ball", "moves": ["Seed Bomb", "Acrobatics", "Fling", "Frenzy Plant"]},
      {"species": "Emboar", "level": 55, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Heat Crash", "Bulk Up", "Wild Charge", "Earthquake"]},
    ]},
    { "starter": "Tepig", "format": "Rotation", "team": [
      {"species": "Staraptor", "level": 53, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "U-turn", "Retaliate"]},
      {"species": "Gigalith", "level": 53, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 53, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Charge Beam"]},
      {"species": "Whimsicott", "level": 53, "ability": "Prankster", "held": "Lum Berry", "moves": ["Energy Ball", "Hurricane", "Tailwind", "Cotton Guard"]},
      {"species": "Simisear", "level": 53, "ability": "Blaze", "held": "Iron Ball", "moves": ["Flame Burst", "Acrobatics", "Fling", "Blast Burn"]},
      {"species": "Samurott", "level": 55, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Scald", "Swords Dance", "Megahorn", "Sacred Sword"]},
    ]},
    { "starter": "Oshawott", "format": "Rotation", "team": [
      {"species": "Staraptor", "level": 53, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "Retaliate", "U-turn"]},
      {"species": "Gigalith", "level": 53, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 53, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Charge Beam"]},
      {"species": "Houndoom", "level": 53, "ability": "Intimidate", "held": "Lum Berry", "moves": ["Flamethrower", "Dark Pulse", "Nasty Plot", "Will-O-Wisp"]},
      {"species": "Simipour", "level": 53, "ability": "Torrent", "held": "Iron Ball", "moves": ["Scald", "Acrobatics", "Fling", "Hydro Cannon"]},
      {"species": "Serperior", "level": 55, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Leaf Blade", "Leech Seed", "Glare", "Dragon Pulse"]},
    ]},
  ]},
  { "name": "Brycen", "title": "Gym Leader 7", "badge": "Freeze Badge", "location": "Icirrus City", "type": "Ice", "recommend": ["Fire", "Fighting", "Rock", "Steel"], "teams": [
    { "format": "Double", "reward": "TM13 Ice Beam", "team": [
      {"species": "Abomasnow", "level": 61, "ability": "Snow Warning", "held": "Expert Belt", "moves": ["Blizzard", "Wood Hammer", "Focus Blast", "Ice Shard"]},
      {"species": "Glaceon", "level": 61, "ability": "Serene Grace", "held": "Choice Scarf", "moves": ["Blizzard", "Earth Power", "Shadow Ball", "Baton Pass"]},
      {"species": "Froslass", "level": 61, "ability": "Levitate", "held": "Life Orb", "moves": ["Blizzard", "Thunderbolt", "Shadow Ball", "Disable"]},
      {"species": "Vanilluxe", "level": 63, "ability": "Weak Armor", "held": "Never-Melt Ice", "moves": ["Blizzard", "Flash Cannon", "Energy Ball", "Autotomize"]},
      {"species": "Cryogonal", "level": 61, "ability": "Levitate", "held": "Focus Sash", "moves": ["Blizzard", "Reflect", "Hidden Power", "Protect"]},
      {"species": "Beartic", "level": 63, "ability": "Sheer Force", "held": "White Herb", "moves": ["Icicle Crash", "Close Combat", "Waterfall", "Rock Slide"]},
    ]},
  ]},
  { "name": "Bianca", "title": "Rival", "badge": "—", "location": "Route 8", "type": "Mixed", "teams": [
    { "starter": "Snivy", "format": "Triple", "team": [
      {"species": "Persian", "level": 61, "ability": "Technician", "held": "Chople Berry", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Musharna", "level": 59, "ability": "Analytic", "held": "Kasib Berry", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 61, "ability": "Reckless", "held": "Coba Berry", "moves": ["High Jump Kick", "U-turn", "Stone Edge", "Poison Jab"]},
      {"species": "Lilligant", "level": 63, "ability": "Own Tempo", "held": "Sitrus Berry", "moves": ["Petal Dance", "Hidden Power", "Sleep Powder", "Focus Blast"]},
      {"species": "Simisear", "level": 63, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Fire Blast"]},
      {"species": "Samurott", "level": 65, "ability": "Vital Spirit", "held": "Leftovers", "moves": ["Scald", "Swords Dance", "Megahorn", "Sacred Sword"]},
    ]},
    { "starter": "Tepig", "format": "Triple", "team": [
      {"species": "Persian", "level": 61, "ability": "Technician", "held": "Chople Berry", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Musharna", "level": 59, "ability": "Analytic", "held": "Kasib Berry", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 61, "ability": "Reckless", "held": "Coba Berry", "moves": ["High Jump Kick", "U-turn", "Stone Edge", "Poison Jab"]},
      {"species": "Chandelure", "level": 63, "ability": "Levitate", "held": "Sitrus Berry", "moves": ["Flamethrower", "Shadow Ball", "Will-O-Wisp", "Psychic"]},
      {"species": "Simipour", "level": 63, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Water Spout"]},
      {"species": "Serperior", "level": 65, "ability": "Contrary", "held": "Leftovers", "moves": ["Leaf Blade", "Leech Seed", "Glare", "Dragon Pulse"]},
    ]},
    { "starter": "Oshawott", "format": "Triple", "team": [
      {"species": "Persian", "level": 61, "ability": "Technician", "held": "Chople Berry", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Musharna", "level": 59, "ability": "Analytic", "held": "Kasib Berry", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 61, "ability": "Reckless", "held": "Coba Berry", "moves": ["High Jump Kick", "U-turn", "Stone Edge", "Poison Jab"]},
      {"species": "Milotic", "level": 63, "ability": "Multiscale", "held": "Sitrus Berry", "moves": ["Surf", "Ice Beam", "Hypnosis", "Dragon Tail"]},
      {"species": "Simisage", "level": 63, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Power Whip"]},
      {"species": "Emboar", "level": 65, "ability": "Adaptability", "held": "Leftovers", "moves": ["Heat Crash", "Bulk Up", "Wild Charge", "Earthquake"]},
    ]},
  ]},
  { "name": "Drayden", "title": "Gym Leader 8", "badge": "Legend Badge", "location": "Opelucid City", "type": "Dragon", "recommend": ["Ice", "Dragon", "Fairy"], "teams": [
    { "format": "Rotation", "reward": "TM82 Dragon Tail", "team": [
      {"species": "Druddigon", "level": 64, "ability": "Rough Skin", "held": "Rocky Helmet", "moves": ["Outrage", "Revenge", "Earthquake", "Dragon Tail"]},
      {"species": "Charizard", "level": 64, "ability": "Blaze", "held": "Salac Berry", "moves": ["Belly Drum", "Fire Punch", "Substitute", "Earthquake"]},
      {"species": "Flygon", "level": 64, "ability": "Levitate", "held": "Yache Berry", "moves": ["Quiver Dance", "Dragon Pulse", "Earth Power", "Fire Blast"]},
      {"species": "Salamence", "level": 64, "ability": "Moxie", "held": "Life Orb", "moves": ["Outrage", "Hydro Pump", "Brick Break", "Fire Blast"]},
      {"species": "Kingdra", "level": 64, "ability": "Sniper", "held": "White Herb", "moves": ["Draco Meteor", "Waterfall", "Outrage", "Frost Breath"]},
      {"species": "Haxorus", "level": 66, "ability": "Mold Breaker", "held": "Sitrus Berry", "moves": ["Dragon Dance", "Outrage", "Earthquake", "Dragon Tail"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival", "badge": "—", "location": "Route 10", "type": "Mixed", "teams": [
    { "starter": "Snivy", "team": [
      {"species": "Staraptor", "level": 66, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 66, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 66, "ability": "Magic Guard", "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball"], "note": "Move unconfirmed: game file has Focus Blast, Drayano's roster Aura Sphere."},
      {"species": "Gyarados", "level": 66, "ability": "Moxie", "held": "Lum Berry", "moves": ["Aqua Tail", "Bounce", "Dragon Dance", "Earthquake"]},
      {"species": "Simisage", "level": 66, "ability": "Overgrow", "held": "Flying Gem", "moves": ["Acrobatics", "Focus Blast", "Power Whip", "Work Up"]},
      {"species": "Emboar", "level": 68, "ability": "Adaptability", "held": "Sitrus Berry", "moves": ["Flare Blitz", "Bulk Up", "Wild Charge", "Earthquake"]},
    ]},
    { "starter": "Tepig", "team": [
      {"species": "Staraptor", "level": 66, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 66, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 66, "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Aura Sphere"], "note": "Ability unconfirmed: game file has Synchronize, Drayano's roster Magic Guard."},
      {"species": "Whimsicott", "level": 66, "ability": "Prankster", "held": "Lum Berry", "moves": ["Leech Seed", "Hurricane", "Substitute", "Cotton Guard"]},
      {"species": "Simisear", "level": 66, "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Fire Blast"], "note": "Ability unconfirmed: game file has Unburden, Drayano's roster Blaze."},
      {"species": "Samurott", "level": 68, "ability": "Vital Spirit", "held": "Sitrus Berry", "moves": ["Hydro Pump", "Swords Dance", "Megahorn", "Secret Sword"]},
    ]},
    { "starter": "Oshawott", "team": [
      {"species": "Staraptor", "level": 66, "ability": "Reckless", "held": "Sharp Beak", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 66, "ability": "Sturdy", "held": "Hard Stone", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 66, "held": "Twisted Spoon", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Aura Sphere"], "note": "Ability unconfirmed: game file has Synchronize, Drayano's roster Magic Guard."},
      {"species": "Houndoom", "level": 66, "ability": "Intimidate", "held": "Lum Berry", "moves": ["Flamethrower", "Dark Pulse", "Nasty Plot", "Will-O-Wisp"]},
      {"species": "Simipour", "level": 66, "ability": "Torrent", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Water Spout"]},
      {"species": "Serperior", "level": 68, "ability": "Contrary", "held": "Sitrus Berry", "moves": ["Leaf Blade", "Leech Seed", "Glare", "Draco Meteor"]},
    ]},
  ]},
  { "name": "Shauntal", "title": "Elite Four 1", "badge": "—", "location": "Pokémon League", "type": "Ghost", "recommend": ["Ghost", "Dark"], "teams": [
    { "format": "Double", "team": [
      {"species": "Drifblim", "level": 71, "ability": "Flare Boost", "held": "Flame Orb", "moves": ["Tailwind", "Shadow Ball", "Thunderbolt", "Hurricane"]},
      {"species": "Golurk", "level": 71, "ability": "Iron Fist", "held": "Soft Sand", "moves": ["Earthquake", "Shadow Punch", "Hammer Arm", "Rock Polish"]},
      {"species": "Mismagius", "level": 71, "ability": "Levitate", "held": "Spell Tag", "moves": ["Shadow Ball", "Nasty Plot", "Thunderbolt", "Will-O-Wisp"]},
      {"species": "Froslass", "level": 71, "ability": "Levitate", "held": "Never-Melt Ice", "moves": ["Shadow Ball", "Blizzard", "Thunderbolt", "Will-O-Wisp"]},
      {"species": "Jellicent", "level": 73, "ability": "Cursed Body", "held": "Mystic Water", "moves": ["Shadow Ball", "Hydro Pump", "Will-O-Wisp", "Recover"]},
      {"species": "Chandelure", "level": 73, "ability": "Levitate", "held": "Charcoal", "moves": ["Shadow Ball", "Fire Blast", "Energy Ball", "Psychic"]},
    ]},
  ]},
  { "name": "Grimsley", "title": "Elite Four 2", "badge": "—", "location": "Pokémon League", "type": "Dark", "recommend": ["Fighting", "Bug", "Fairy"], "teams": [
    { "format": "Double", "team": [
      {"species": "Sharpedo", "level": 71, "ability": "Speed Boost", "held": "Rocky Helmet", "moves": ["Protect", "Crunch", "Aqua Jet", "Hydro Pump"]},
      {"species": "Liepard", "level": 71, "ability": "Prankster", "held": "Liechi Berry", "moves": ["Thunder Wave", "Sucker Punch", "Charm", "Wild Charge"]},
      {"species": "Honchkrow", "level": 71, "ability": "Moxie", "held": "Scope Lens", "moves": ["Thunder Wave", "Brave Bird", "Sucker Punch", "Heat Wave"]},
      {"species": "Absol", "level": 71, "ability": "Super Luck", "held": "Scope Lens", "moves": ["Megahorn", "Night Slash", "Psycho Cut", "Perish Song"]},
      {"species": "Houndoom", "level": 73, "ability": "Intimidate", "held": "Focus Sash", "moves": ["Dark Pulse", "Fire Blast", "Sucker Punch", "Hidden Power"]},
      {"species": "Bisharp", "level": 73, "ability": "Defiant", "held": "Black Glasses", "moves": ["Sucker Punch", "X-Scissor", "Leaf Blade", "Stone Edge"]},
    ]},
  ]},
  { "name": "Marshal", "title": "Elite Four 3", "badge": "—", "location": "Pokémon League", "type": "Fighting", "recommend": ["Psychic", "Flying", "Fairy"], "teams": [
    { "format": "Double", "team": [
      {"species": "Throh", "level": 71, "ability": "Guts", "held": "Flame Orb", "moves": ["Superpower", "Facade", "Fling", "Rock Slide"]},
      {"species": "Sawk", "level": 71, "ability": "Sturdy", "held": "Salac Berry", "moves": ["Close Combat", "Stone Edge", "Payback", "Return"]},
      {"species": "Breloom", "level": 71, "ability": "Technician", "held": "Focus Sash", "moves": ["Spore", "Bullet Seed", "Drain Punch", "Mach Punch"]},
      {"species": "Poliwrath", "level": 71, "ability": "Water Absorb", "held": "Wacan Berry", "moves": ["Waterfall", "Brick Break", "Icy Wind", "Vacuum Wave"]},
      {"species": "Mienshao", "level": 73, "ability": "Reckless", "held": "Flying Gem", "moves": ["Acrobatics", "High Jump Kick", "U-turn", "Stone Edge"]},
      {"species": "Conkeldurr", "level": 73, "ability": "Iron Fist", "held": "Chesto Berry", "moves": ["Mach Punch", "Drain Punch", "Stone Edge", "Rest"]},
    ]},
  ]},
  { "name": "Caitlin", "title": "Elite Four 4", "badge": "—", "location": "Pokémon League", "type": "Psychic", "recommend": ["Bug", "Ghost", "Dark"], "teams": [
    { "format": "Double", "team": [
      {"species": "Musharna", "level": 71, "ability": "Telepathy", "held": "Light Clay", "moves": ["Trick Room", "Psyshock", "Reflect", "Light Screen"]},
      {"species": "Sigilyph", "level": 71, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Protect", "Hurricane", "Psychic", "Ice Beam"]},
      {"species": "Beheeyem", "level": 71, "ability": "Analytic", "held": "Wise Glasses", "moves": ["Trick Room", "Thunderbolt", "Psychic", "Energy Ball"]},
      {"species": "Bronzong", "level": 71, "ability": "Levitate", "held": "Chesto Berry", "moves": ["Trick Room", "Rest", "Earthquake", "Gyro Ball"]},
      {"species": "Gothitelle", "level": 73, "ability": "Magic Bounce", "held": "Sitrus Berry", "moves": ["Trick Room", "Focus Blast", "Psychic", "Thunderbolt"]},
      {"species": "Reuniclus", "level": 73, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Trick Room", "Thunder", "Psychic", "Energy Ball"]},
    ]},
  ]},
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "N's Castle", "type": "Mixed", "major": true, "teams": [
    { "team": [
      {"species": "Zoroark", "level": 73, "ability": "Illusion", "held": "Dark Gem", "moves": ["Night Daze", "Focus Blast", "Flamethrower", "Grass Knot"]},
      {"species": "Magmortar", "level": 73, "ability": "Flame Body", "held": "Fire Gem", "moves": ["Thunderbolt", "Focus Blast", "Nasty Plot", "Magma Storm"]},
      {"species": "Slowbro", "level": 73, "ability": "Regenerator", "held": "Water Gem", "moves": ["Surf", "Psychic", "Flamethrower", "Slack Off"]},
      {"species": "Aerodactyl", "level": 73, "ability": "Rock Head", "held": "Rock Gem", "moves": ["Earthquake", "Thunder Fang", "Head Smash", "Dragon Dance"]},
      {"species": "Porygon-Z", "level": 73, "ability": "Adaptability", "held": "Normal Gem", "moves": ["Tri Attack", "Ice Beam", "Dark Pulse", "Thunderbolt"]},
      {"species": "Zekrom", "level": 75, "ability": "Teravolt", "held": "Life Orb", "moves": ["Dragon Claw", "Bolt Strike", "Light Screen", "Hone Claws"]},
    ]},
  ]},
  { "name": "Ghetsis", "title": "Team Plasma", "badge": "—", "location": "N's Castle", "type": "Mixed", "major": true, "teams": [
    { "team": [
      {"species": "Drapion", "level": 75, "ability": "Sniper", "held": "Scope Lens", "moves": ["Night Slash", "Cross Poison", "Storm Throw", "Toxic Spikes"]},
      {"species": "Dusknoir", "level": 75, "ability": "Cursed Body", "held": "Sitrus Berry", "moves": ["Payback", "Will-O-Wisp", "Pain Split", "Earthquake"]},
      {"species": "Eelektross", "level": 75, "ability": "Levitate", "held": "Flying Gem", "moves": ["Acrobatics", "Thunder", "Flamethrower", "Rock Slide"]},
      {"species": "Gyarados", "level": 75, "ability": "Moxie", "held": "Life Orb", "moves": ["Aqua Tail", "Dragon Dance", "Thunder Wave", "Earthquake"]},
      {"species": "Genesect", "level": 75, "ability": "Download", "held": "Focus Sash", "moves": ["Bug Buzz", "Ice Beam", "Thunderbolt", "Rock Polish"]},
      {"species": "Hydreigon", "level": 77, "ability": "Levitate", "held": "White Herb", "moves": ["Draco Meteor", "Fire Blast", "Focus Blast", "Dark Pulse"]},
    ]},
  ]},
  { "name": "Cheren", "title": "Rival, final battle", "badge": "—", "location": "Victory Road", "type": "Mixed", "postgame": true, "teams": [
    { "starter": "Snivy", "format": "Triple", "team": [
      {"species": "Staraptor", "level": 88, "ability": "Reckless", "held": "Life Orb", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 88, "held": "Custap Berry", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"], "note": "Ability unconfirmed: game file has Sand Force, Drayano's roster Sturdy."},
      {"species": "Alakazam", "level": 88, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Psychic", "Shadow Ball", "Energy Ball"], "note": "Move unconfirmed: game file has Aura Sphere, Drayano's roster Focus Blast."},
      {"species": "Gyarados", "level": 88, "ability": "Moxie", "held": "Leftovers", "moves": ["Aqua Tail", "Bounce", "Dragon Dance", "Earthquake"]},
      {"species": "Simisage", "level": 88, "ability": "Overgrow", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Power Whip"]},
      {"species": "Emboar", "level": 90, "ability": "Adaptability", "held": "Life Orb", "moves": ["Flare Blitz", "Bulk Up", "Wild Charge", "Earthquake"]},
    ]},
    { "starter": "Tepig", "format": "Triple", "team": [
      {"species": "Staraptor", "level": 88, "ability": "Reckless", "held": "Life Orb", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 88, "ability": "Sturdy", "held": "Custap Berry", "moves": ["Stone Edge", "Stealth Rock", "Earthquake", "Explosion"]},
      {"species": "Alakazam", "level": 88, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Psychic", "Energy Ball", "Shadow Ball"], "note": "Move unconfirmed: game file has Aura Sphere, Drayano's roster Focus Blast."},
      {"species": "Whimsicott", "level": 88, "ability": "Prankster", "held": "Leftovers", "moves": ["Leech Seed", "Hurricane", "Substitute", "Cotton Guard"]},
      {"species": "Simisear", "level": 88, "ability": "Blaze", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Fire Blast"]},
      {"species": "Samurott", "level": 90, "ability": "Vital Spirit", "held": "Life Orb", "moves": ["Hydro Pump", "Shell Smash", "Megahorn", "Secret Sword"]},
    ]},
    { "starter": "Oshawott", "format": "Triple", "team": [
      {"species": "Staraptor", "level": 88, "ability": "Reckless", "held": "Life Orb", "moves": ["Brave Bird", "Close Combat", "Double-Edge", "U-turn"]},
      {"species": "Gigalith", "level": 88, "ability": "Sturdy", "held": "Custap Berry", "moves": ["Explosion", "Earthquake", "Stone Edge", "Stealth Rock"]},
      {"species": "Alakazam", "level": 88, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Psychic", "Energy Ball", "Shadow Ball"], "note": "Move unconfirmed: game file has Aura Sphere, Drayano's roster Focus Blast."},
      {"species": "Houndoom", "level": 88, "ability": "Intimidate", "held": "Leftovers", "moves": ["Flamethrower", "Dark Pulse", "Nasty Plot", "Will-O-Wisp"]},
      {"species": "Simipour", "level": 88, "ability": "Torrent", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast", "Water Spout"]},
      {"species": "Serperior", "level": 90, "ability": "Contrary", "held": "Life Orb", "moves": ["Leaf Storm", "Leech Seed", "Glare", "Draco Meteor"]},
    ]},
  ]},
  { "name": "Bianca", "title": "Rival, final battle", "badge": "—", "location": "Nuvema Town", "type": "Mixed", "postgame": true, "teams": [
    { "starter": "Snivy", "format": "Rotation", "team": [
      {"species": "Persian", "level": 88, "ability": "Technician", "held": "Normal Gem", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Simisear", "level": 88, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast"], "note": "Move unconfirmed: game file has Fire Blast, Drayano's roster Overheat."},
      {"species": "Musharna", "level": 88, "ability": "Analytic", "held": "Psychic Gem", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 88, "ability": "Reckless", "held": "Flying Gem", "moves": ["High Jump Kick", "Stone Edge", "U-turn", "Acrobatics"]},
      {"species": "Lilligant", "level": 88, "ability": "Own Tempo", "held": "Sitrus Berry", "moves": ["Petal Dance", "Focus Blast", "Sleep Powder"], "note": "Move unconfirmed: game file has Psychic, Drayano's roster Aromatherapy."},
      {"species": "Samurott", "level": 90, "ability": "Vital Spirit", "held": "Life Orb", "moves": ["Hydro Pump", "Shell Smash", "Megahorn"], "note": "Move unconfirmed: game file has Secret Sword, Drayano's roster Ice Beam."},
    ]},
    { "starter": "Tepig", "format": "Rotation", "team": [
      {"species": "Persian", "level": 88, "ability": "Technician", "held": "Normal Gem", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Simipour", "level": 88, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast"], "note": "Move unconfirmed: game file has Water Spout, Drayano's roster Overheat."},
      {"species": "Musharna", "level": 88, "ability": "Analytic", "held": "Psychic Gem", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 88, "ability": "Reckless", "held": "Flying Gem", "moves": ["High Jump Kick", "U-turn", "Stone Edge", "Acrobatics"]},
      {"species": "Chandelure", "level": 88, "ability": "Levitate", "held": "Sitrus Berry", "moves": ["Flamethrower", "Shadow Ball", "Will-O-Wisp", "Psychic"]},
      {"species": "Serperior", "level": 90, "ability": "Contrary", "held": "Life Orb", "moves": ["Leaf Storm", "Leech Seed", "Glare"], "note": "Move unconfirmed: game file has Draco Meteor, Drayano's roster Reflect."},
    ]},
    { "starter": "Oshawott", "format": "Rotation", "team": [
      {"species": "Persian", "level": 88, "ability": "Technician", "held": "Normal Gem", "moves": ["Nasty Plot", "Hypnosis", "Swift", "Fake Out"]},
      {"species": "Simisage", "level": 88, "ability": "Unburden", "held": "Flying Gem", "moves": ["Work Up", "Acrobatics", "Focus Blast"], "note": "Move unconfirmed: game file has Power Whip, Drayano's roster Overheat."},
      {"species": "Musharna", "level": 88, "ability": "Analytic", "held": "Psychic Gem", "moves": ["Hypnosis", "Psychic", "Energy Ball", "Reflect"]},
      {"species": "Mienshao", "level": 88, "ability": "Reckless", "held": "Flying Gem", "moves": ["High Jump Kick", "U-turn", "Stone Edge", "Acrobatics"]},
      {"species": "Milotic", "level": 88, "ability": "Multiscale", "held": "Sitrus Berry", "moves": ["Surf", "Ice Beam", "Hypnosis", "Dragon Tail"]},
      {"species": "Emboar", "level": 90, "ability": "Adaptability", "held": "Life Orb", "moves": ["Fire Blast", "Bulk Up", "Wild Charge"], "note": "Move unconfirmed: game file has Earthquake, Drayano's roster Hammer Arm."},
    ]},
  ]},
  { "name": "Cilan", "title": "Gym Leader rematch", "badge": "—", "location": "Route 11", "type": "Grass", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Serperior", "level": 86, "ability": "Contrary", "held": "Yache Berry", "moves": ["Leaf Storm", "Light Screen", "Reflect", "Sunny Day"]},
      {"species": "Venusaur", "level": 86, "ability": "Chlorophyll", "held": "Payapa Berry", "moves": ["Growth", "Earthquake", "Power Whip", "Sludge Bomb"]},
      {"species": "Meganium", "level": 86, "ability": "Natural Cure", "held": "Kebia Berry", "moves": ["Aromatherapy", "Petal Dance", "Toxic", "Leech Seed"]},
      {"species": "Sceptile", "level": 86, "ability": "Adaptability", "held": "Tanga Berry", "moves": ["Energy Ball", "Focus Blast", "Dragon Pulse", "Leaf Storm"]},
      {"species": "Torterra", "level": 86, "ability": "Sturdy", "held": "Occa Berry", "moves": ["Earthquake", "Crunch", "Wood Hammer", "Stone Edge"]},
      {"species": "Simisage", "level": 88, "ability": "Unburden", "held": "Liechi Berry", "moves": ["Leaf Storm", "Rock Slide", "Shadow Claw", "Low Kick"]},
    ]},
  ]},
  { "name": "Cress", "title": "Gym Leader rematch", "badge": "—", "location": "Route 11", "type": "Water", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Samurott", "level": 86, "ability": "Vital Spirit", "held": "Wacan Berry", "moves": ["Shell Smash", "Aqua Jet", "Megahorn", "Razor Shell"]},
      {"species": "Blastoise", "level": 86, "ability": "Sturdy", "held": "Rindo Berry", "moves": ["Shell Smash", "Hydro Pump", "Blizzard", "Focus Blast"]},
      {"species": "Feraligatr", "level": 86, "ability": "Sheer Force", "held": "Wacan Berry", "moves": ["Dragon Dance", "Waterfall", "Crunch", "Earthquake"]},
      {"species": "Swampert", "level": 86, "ability": "Mold Breaker", "held": "Rindo Berry", "moves": ["Earthquake", "Waterfall", "Avalanche", "Hammer Arm"]},
      {"species": "Empoleon", "level": 86, "ability": "Defiant", "held": "Shuca Berry", "moves": ["Hydro Pump", "Flash Cannon", "Grass Knot", "Aqua Jet"]},
      {"species": "Simipour", "level": 88, "ability": "Unburden", "held": "Petaya Berry", "moves": ["Hydro Pump", "Ice Beam", "Grass Knot", "Focus Blast"]},
    ]},
  ]},
  { "name": "Chili", "title": "Gym Leader rematch", "badge": "—", "location": "Abundant Shrine", "type": "Fire", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Emboar", "level": 86, "ability": "Adaptability", "held": "Passho Berry", "moves": ["Flare Blitz", "Earthquake", "Hammer Arm", "Scald"]},
      {"species": "Charizard", "level": 86, "ability": "Solar Power", "held": "Charti Berry", "moves": ["Fire Blast", "Air Slash", "Outrage", "Earthquake"]},
      {"species": "Typhlosion", "level": 86, "ability": "Flash Fire", "held": "Shuca Berry", "moves": ["Eruption", "Focus Blast", "Solar Beam", "Thunder Punch"]},
      {"species": "Blaziken", "level": 86, "ability": "Speed Boost", "held": "Payapa Berry", "moves": ["Flare Blitz", "High Jump Kick", "Stone Edge", "Thunder Punch"]},
      {"species": "Infernape", "level": 86, "ability": "Iron Fist", "held": "Coba Berry", "moves": ["Overheat", "Close Combat", "Grass Knot", "Thunder Punch"]},
      {"species": "Simisear", "level": 88, "ability": "Unburden", "held": "Petaya Berry", "moves": ["Fire Blast", "Focus Blast", "Grass Knot", "Will-O-Wisp"]},
    ]},
  ]},
  { "name": "Lenora", "title": "Gym Leader rematch", "badge": "—", "location": "Village Bridge", "type": "Normal", "optional": true, "postgame": true, "teams": [
    { "team": [
      {"species": "Stoutland", "level": 87, "ability": "Intimidate", "held": "Air Balloon", "moves": ["Return", "Crunch", "Fire Fang", "Wild Charge"]},
      {"species": "Granbull", "level": 87, "ability": "Intimidate", "held": "Chople Berry", "moves": ["Thunder Wave", "Return", "Earthquake", "Crunch"]},
      {"species": "Kangaskhan", "level": 87, "ability": "Scrappy", "held": "Expert Belt", "moves": ["Outrage", "Return", "Earthquake", "Sucker Punch"]},
      {"species": "Ambipom", "level": 87, "ability": "Technician", "held": "Scope Lens", "moves": ["Double Hit", "Fake Out", "Low Kick", "U-turn"]},
      {"species": "Watchog", "level": 87, "ability": "Analytic", "held": "Air Balloon", "moves": ["Super Fang", "Crunch", "Low Kick", "Thunder Wave"]},
      {"species": "Bouffalant", "level": 89, "ability": "Reckless", "held": "Sitrus Berry", "moves": ["Head Charge", "Wild Charge", "Stone Edge", "Earthquake"]},
    ]},
  ]},
  { "name": "Burgh", "title": "Gym Leader rematch", "badge": "—", "location": "Route 13", "type": "Bug", "optional": true, "postgame": true, "teams": [
    { "team": [
      {"species": "Yanmega", "level": 87, "ability": "Speed Boost", "held": "Occa Berry", "moves": ["Bug Buzz", "Air Slash", "Psychic", "Shadow Ball"]},
      {"species": "Crustle", "level": 87, "ability": "Sturdy", "held": "White Herb", "moves": ["Shell Smash", "Stone Edge", "X-Scissor", "Earthquake"]},
      {"species": "Scizor", "level": 87, "ability": "Technician", "held": "Life Orb", "moves": ["Bullet Punch", "Bug Bite", "Superpower", "Pursuit"]},
      {"species": "Venomoth", "level": 87, "ability": "Tinted Lens", "held": "Starf Berry", "moves": ["Quiver Dance", "Bug Buzz", "Sludge Bomb", "Sleep Powder"]},
      {"species": "Scolipede", "level": 87, "ability": "Swarm", "held": "Liechi Berry", "moves": ["Megahorn", "Toxic Spikes", "Spikes", "Rock Slide"]},
      {"species": "Leavanny", "level": 89, "ability": "Swarm", "held": "Focus Sash", "moves": ["X-Scissor", "Leaf Blade", "Agility", "Shadow Claw"]},
    ]},
  ]},
  { "name": "Elesa", "title": "Gym Leader rematch", "badge": "—", "location": "Route 13", "type": "Electric", "optional": true, "postgame": true, "teams": [
    { "team": [
      {"species": "Emolga", "level": 88, "ability": "Static", "held": "Starf Berry", "moves": ["Baton Pass", "Agility", "Thunder", "Light Screen"]},
      {"species": "Electivire", "level": 88, "ability": "Motor Drive", "held": "Sitrus Berry", "moves": ["Volt Tackle", "Cross Chop", "Ice Punch", "Earthquake"]},
      {"species": "Jolteon", "level": 88, "ability": "Lightning Rod", "held": "Starf Berry", "moves": ["Thunder", "Shadow Ball", "Baton Pass", "Thunder Wave"]},
      {"species": "Eelektross", "level": 88, "ability": "Levitate", "held": "Flying Gem", "moves": ["Acrobatics", "Thunder", "Rock Slide", "Flamethrower"]},
      {"species": "Galvantula", "level": 88, "ability": "Compound Eyes", "held": "Wide Lens", "moves": ["Thunder", "Bug Buzz", "Energy Ball", "Thunder Wave"]},
      {"species": "Zebstrika", "level": 90, "ability": "Sap Sipper", "held": "Life Orb", "moves": ["Volt Tackle", "Flame Charge", "Quick Attack", "Return"]},
    ]},
  ]},
  { "name": "Clay", "title": "Gym Leader rematch", "badge": "—", "location": "Route 14", "type": "Ground", "optional": true, "postgame": true, "teams": [
    { "team": [
      {"species": "Hippowdon", "level": 88, "ability": "Sand Stream", "held": "Passho Berry", "moves": ["Earthquake", "Slack Off", "Stone Edge", "Crunch"]},
      {"species": "Seismitoad", "level": 88, "ability": "Water Absorb", "held": "Rindo Berry", "moves": ["Earthquake", "Muddy Water", "Grass Knot", "Drain Punch"]},
      {"species": "Rhyperior", "level": 88, "ability": "Solid Rock", "held": "Life Orb", "moves": ["Earthquake", "Stone Edge", "Megahorn", "Superpower"]},
      {"species": "Donphan", "level": 88, "ability": "Sturdy", "held": "Custap Berry", "moves": ["Earthquake", "Ice Shard", "Endeavor", "Stone Edge"]},
      {"species": "Krookodile", "level": 88, "ability": "Intimidate", "held": "Chople Berry", "moves": ["Earthquake", "Crunch", "Stone Edge", "Outrage"]},
      {"species": "Excadrill", "level": 90, "ability": "Sand Rush", "held": "Air Balloon", "moves": ["Earthquake", "Rock Slide", "X-Scissor", "Horn Drill"]},
    ]},
  ]},
  { "name": "Skyla", "title": "Gym Leader rematch", "badge": "—", "location": "Route 14", "type": "Flying", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Swoobat", "level": 88, "ability": "Simple", "held": "Focus Sash", "moves": ["Psychic", "Stored Power", "Air Slash", "Calm Mind"]},
      {"species": "Braviary", "level": 88, "ability": "Defiant", "held": "White Herb", "moves": ["Crush Claw", "Extreme Speed", "Brave Bird", "Rock Slide"]},
      {"species": "Tropius", "level": 88, "ability": "Chlorophyll", "held": "Power Herb", "moves": ["Leaf Blade", "Earthquake", "Fly", "Roost"]},
      {"species": "Skarmory", "level": 90, "ability": "Sturdy", "held": "Sitrus Berry", "moves": ["Brave Bird", "Steel Wing", "Roost", "X-Scissor"]},
      {"species": "Gliscor", "level": 90, "ability": "Poison Heal", "held": "Toxic Orb", "moves": ["Earthquake", "Fling", "Stone Edge", "Acrobatics"]},
      {"species": "Swanna", "level": 90, "ability": "Big Pecks", "held": "Life Orb", "moves": ["Surf", "Ice Beam", "Brave Bird", "Tailwind"]},
    ]},
  ]},
  { "name": "Brycen", "title": "Gym Leader rematch", "badge": "—", "location": "Route 14", "type": "Ice", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Abomasnow", "level": 88, "ability": "Snow Warning", "held": "Expert Belt", "moves": ["Blizzard", "Wood Hammer", "Focus Blast", "Earthquake"]},
      {"species": "Lapras", "level": 88, "ability": "Shell Armor", "held": "Chople Berry", "moves": ["Blizzard", "Hydro Pump", "Sing", "Perish Song"]},
      {"species": "Glalie", "level": 88, "ability": "Levitate", "held": "Occa Berry", "moves": ["Blizzard", "Earthquake", "Ice Shard", "Stone Edge"]},
      {"species": "Cryogonal", "level": 90, "ability": "Levitate", "held": "Focus Sash", "moves": ["Blizzard", "Flash Cannon", "Reflect", "Sheer Cold"], "note": "Game file has Lv.90, Drayano's roster Lv.88."},
      {"species": "Vanilluxe", "level": 90, "ability": "Weak Armor", "held": "Life Orb", "moves": ["Blizzard", "Flash Cannon", "Water Pulse", "Energy Ball"]},
      {"species": "Beartic", "level": 90, "ability": "Sheer Force", "held": "Life Orb", "moves": ["Icicle Crash", "Stone Edge", "Dive", "Close Combat"]},
    ]},
  ]},
  { "name": "Drayden", "title": "Gym Leader rematch", "badge": "—", "location": "Challenger's Cave", "type": "Dragon", "optional": true, "postgame": true, "teams": [
    { "format": "Rotation", "team": [
      {"species": "Salamence", "level": 93, "ability": "Moxie", "held": "White Herb", "moves": ["Draco Meteor", "Earthquake", "Dragon Claw", "Fly"]},
      {"species": "Charizard", "level": 93, "ability": "Solar Power", "held": "Life Orb", "moves": ["Sunny Day", "Fire Blast", "Solar Beam"], "note": "Move unconfirmed: game file has Dark Pulse, Drayano's roster Dragon Pulse."},
      {"species": "Druddigon", "level": 93, "held": "Life Orb", "moves": ["Glare", "Dragon Claw", "Superpower", "Rock Slide"], "note": "Ability unconfirmed: game file has Rough Skin, Drayano's roster Sheer Force."},
      {"species": "Haxorus", "level": 93, "ability": "Mold Breaker", "held": "Life Orb", "moves": ["Dragon Claw", "Earthquake", "Dragon Dance", "Outrage"]},
      {"species": "Kingdra", "level": 93, "ability": "Sniper", "held": "White Herb", "moves": ["Frost Breath", "Draco Meteor", "Waterfall", "Outrage"]},
      {"species": "Hydreigon", "level": 95, "ability": "Levitate", "held": "White Herb", "moves": ["Earth Power", "Fire Blast", "Dark Pulse", "Focus Blast"]},
    ]},
  ]},
  { "name": "Iris", "title": "Gym Leader rematch", "badge": "—", "location": "Route 15", "type": "Dragon", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Kingdra", "level": 87, "ability": "Swift Swim", "held": "Damp Rock", "moves": ["Rain Dance", "Hydro Pump", "Blizzard", "Dragon Pulse"]},
      {"species": "Druddigon", "level": 87, "ability": "Rough Skin", "held": "Rocky Helmet", "moves": ["Outrage", "Superpower", "Rock Slide", "Substitute"]},
      {"species": "Altaria", "level": 87, "ability": "Natural Cure", "held": "Sitrus Berry", "moves": ["Outrage", "Roost", "Cotton Guard"], "note": "Move unconfirmed: game file has Ice Ball, Drayano's roster Ice Beam."},
      {"species": "Garchomp", "level": 89, "ability": "Rough Skin", "held": "Yache Berry", "moves": ["Outrage", "Earthquake", "Stone Edge", "Draco Meteor"]},
      {"species": "Dragonite", "level": 89, "ability": "Multiscale", "held": "Sitrus Berry", "moves": ["Outrage", "Hurricane", "Thunder", "Roost"]},
      {"species": "Haxorus", "level": 89, "ability": "Mold Breaker", "held": "Choice Band", "moves": ["Outrage", "Dual Chop", "Earthquake", "Brick Break"]},
    ]},
  ]},
  { "name": "Shauntal", "title": "Elite Four, rematch", "badge": "—", "location": "Pokémon League", "type": "Ghost", "postgame": true, "teams": [
    { "team": [
      {"species": "Cofagrigus", "level": 91, "ability": "Mummy", "held": "Eject Button", "moves": ["Will-O-Wisp", "Shadow Ball", "Psychic", "Disable"]},
      {"species": "Gengar", "level": 91, "ability": "Levitate", "held": "Focus Sash", "moves": ["Focus Blast", "Shadow Ball", "Thunder", "Sludge Bomb"]},
      {"species": "Sableye", "level": 91, "ability": "Prankster", "held": "Sitrus Berry", "moves": ["Recover", "Shadow Claw", "Foul Play", "Will-O-Wisp"]},
      {"species": "Golurk", "level": 91, "ability": "No Guard", "held": "Expert Belt", "moves": ["Dynamic Punch", "Shadow Punch", "Earthquake", "Substitute"]},
      {"species": "Jellicent", "level": 91, "ability": "Cursed Body", "held": "Leftovers", "moves": ["Hydro Pump", "Shadow Ball", "Recover", "Will-O-Wisp"]},
      {"species": "Chandelure", "level": 93, "ability": "Levitate", "held": "Life Orb", "moves": ["Shadow Ball", "Fire Blast", "Calm Mind"], "note": "Move unconfirmed: game file has Psychic, Drayano's roster Hidden Power."},
    ]},
  ]},
  { "name": "Grimsley", "title": "Elite Four, rematch", "badge": "—", "location": "Pokémon League", "type": "Dark", "postgame": true, "teams": [
    { "team": [
      {"species": "Honchkrow", "level": 91, "ability": "Moxie", "held": "Flying Gem", "moves": ["Brave Bird", "Sucker Punch", "Superpower", "Heat Wave"]},
      {"species": "Sharpedo", "level": 91, "ability": "Speed Boost", "held": "Focus Sash", "moves": ["Protect", "Hydro Pump", "Crunch", "Aqua Jet"]},
      {"species": "Weavile", "level": 91, "held": "Expert Belt", "moves": ["Rock Smash", "Ice Shard", "Night Slash", "X-Scissor"], "note": "Ability unconfirmed: game file has Pickpocket, Drayano's roster Technician."},
      {"species": "Houndoom", "level": 91, "ability": "Intimidate", "held": "Power Herb", "moves": ["Nasty Plot", "Fire Blast", "Dark Pulse", "Solar Beam"]},
      {"species": "Bisharp", "level": 91, "ability": "Defiant", "held": "Air Balloon", "moves": ["Sucker Punch", "Swords Dance", "Thunder Wave", "Swagger"]},
      {"species": "Zoroark", "level": 93, "ability": "Illusion", "held": "Life Orb", "moves": ["Night Daze", "Flamethrower", "Focus Blast", "Grass Knot"]},
    ]},
  ]},
  { "name": "Marshal", "title": "Elite Four, rematch", "badge": "—", "location": "Pokémon League", "type": "Fighting", "postgame": true, "teams": [
    { "team": [
      {"species": "Mienshao", "level": 91, "ability": "Reckless", "held": "Life Orb", "moves": ["High Jump Kick", "Stone Edge", "Grass Knot", "Hidden Power"]},
      {"species": "Breloom", "level": 91, "ability": "Poison Heal", "held": "Toxic Orb", "moves": ["Protect", "Leech Seed", "Drain Punch", "Seed Bomb"]},
      {"species": "Scrafty", "level": 91, "ability": "Moxie", "held": "Sitrus Berry", "moves": ["Sucker Punch", "High Jump Kick", "Light Screen", "Head Smash"]},
      {"species": "Lucario", "level": 91, "ability": "Justified", "held": "Air Balloon", "moves": ["High Jump Kick", "Dragon Pulse", "Ice Punch", "Bullet Punch"]},
      {"species": "Blaziken", "level": 91, "ability": "Speed Boost", "held": "Liechi Berry", "moves": ["Protect", "Blaze Kick", "High Jump Kick", "Baton Pass"]},
      {"species": "Conkeldurr", "level": 93, "ability": "Iron Fist", "held": "Sitrus Berry", "moves": ["Mach Punch", "Stone Edge", "Payback", "Drain Punch"]},
    ]},
  ]},
  { "name": "Caitlin", "title": "Elite Four, rematch", "badge": "—", "location": "Pokémon League", "type": "Psychic", "postgame": true, "teams": [
    { "team": [
      {"species": "Musharna", "level": 91, "ability": "Analytic", "held": "Chesto Berry", "moves": ["Yawn", "Psyshock", "Rest", "Shadow Ball"]},
      {"species": "Gardevoir", "level": 91, "ability": "Trace", "held": "Psychic Gem", "moves": ["Psychic", "Focus Blast", "Will-O-Wisp", "Reflect"]},
      {"species": "Sigilyph", "level": 91, "ability": "Tinted Lens", "held": "Life Orb", "moves": ["Psychic", "Ice Beam", "Energy Ball", "Hurricane"]},
      {"species": "Gothitelle", "level": 91, "ability": "Shadow Tag", "held": "Dark Gem", "moves": ["Dark Pulse", "Psychic", "Charm", "Thunder Wave"]},
      {"species": "Reuniclus", "level": 91, "ability": "Magic Guard", "held": "Life Orb", "moves": ["Psychic", "Focus Blast", "Thunder", "Recover"]},
      {"species": "Metagross", "level": 93, "ability": "Analytic", "held": "Expert Belt", "moves": ["Meteor Mash", "Zen Headbutt", "Earthquake", "Ice Punch"]},
    ]},
  ]},
  { "name": "Alder", "title": "Champion", "badge": "—", "location": "Pokémon League", "type": "Mixed", "postgame": true, "teams": [
    { "team": [
      {"species": "Bouffalant", "level": 95, "ability": "Reckless", "held": "Choice Band", "moves": ["Head Charge", "Earthquake", "Payback"], "note": "Move unconfirmed: game file has none, Drayano's roster Return."},
      {"species": "Braviary", "level": 95, "ability": "Defiant", "held": "Flying Gem", "moves": ["Brave Bird", "Rock Slide", "Superpower", "Extreme Speed"]},
      {"species": "Espeon", "level": 95, "ability": "Magic Bounce", "held": "Focus Sash", "moves": ["Morning Sun", "Psyshock", "Grass Knot", "Aura Sphere"]},
      {"species": "Flygon", "level": 95, "ability": "Levitate", "held": "Yache Berry", "moves": ["Draco Meteor", "Earthquake", "Dragon Claw", "Fire Punch"]},
      {"species": "Vanilluxe", "level": 95, "ability": "Weak Armor", "held": "Red Card", "moves": ["Frost Breath", "Weather Ball", "Ice Shard", "Energy Ball"]},
      {"species": "Volcarona", "level": 100, "ability": "Drought", "held": "Life Orb", "moves": ["Fiery Dance", "Bug Buzz", "Quiver Dance", "Thunderbolt"]},
    ]},
  ]},
  { "name": "Cynthia", "title": "Sinnoh Champion", "badge": "—", "location": "Undella Town", "type": "Mixed", "optional": true, "postgame": true, "teams": [
    { "team": [
      {"species": "Spiritomb", "level": 95, "ability": "Pressure", "held": "Lax Incense", "moves": ["Nasty Plot", "Dark Pulse", "Will-O-Wisp", "Pain Split"]},
      {"species": "Roserade", "level": 95, "ability": "Technician", "held": "Rose Incense", "moves": ["Sleep Powder", "Sludge Bomb", "Magical Leaf", "Quiver Dance"]},
      {"species": "Milotic", "level": 95, "ability": "Multiscale", "held": "Sea Incense", "moves": ["Hydro Pump", "Blizzard", "Recover", "Toxic"]},
      {"species": "Togekiss", "level": 95, "ability": "Serene Grace", "held": "Scope Lens", "moves": ["Thunder Wave", "Air Slash", "Tri Attack", "Aura Sphere"]},
      {"species": "Lucario", "level": 95, "ability": "Justified", "held": "Life Orb", "moves": ["Nasty Plot", "Aura Sphere", "Dragon Pulse", "Ice Punch"]},
      {"species": "Garchomp", "level": 100, "ability": "Rough Skin", "held": "Life Orb", "moves": ["Outrage", "Earthquake", "Stone Edge", "Extreme Speed"]},
    ]},
  ]},
  { "name": "Morimoto", "title": "GAME FREAK", "badge": "—", "location": "Castelia City", "type": "Mixed", "optional": true, "postgame": true, "teams": [
    { "format": "Triple", "team": [
      {"species": "Victini", "level": 95, "ability": "Victory Star", "held": "White Herb", "moves": ["V-create", "Fusion Bolt", "Psychic", "Grass Knot"]},
      {"species": "Celebi", "level": 95, "ability": "Natural Cure", "held": "Lum Berry", "moves": ["Nasty Plot", "Grass Knot", "Psyshock", "Shadow Ball"]},
      {"species": "Jirachi", "level": 95, "ability": "Serene Grace", "held": "Lum Berry", "moves": ["Thunder Wave", "Iron Head", "Water Pulse", "Thunder"]},
      {"species": "Manaphy", "level": 95, "ability": "Hydration", "held": "Damp Rock", "moves": ["Rain Dance", "Rest", "Hydro Pump", "Tail Glow"]},
      {"species": "Shaymin", "level": 95, "ability": "Natural Cure", "held": "Lum Berry", "moves": ["Seed Flare", "Air Slash", "Psychic", "Earth Power"]},
      {"species": "Mew", "level": 100, "ability": "Synchronize", "held": "Expert Belt", "moves": ["Psychic", "Fire Blast", "Earth Power", "Dragon Pulse"]},
    ]},
  ]},
]});

// Volt White differs in two fights: Iris leads the Opelucid Gym, and N's last team uses Reshiram.
GYM_DATA["Volt White"] = GYM_DATA["Blaze Black"].map(boss => {
  const theirs = {
"Drayden":
  { "name": "Iris", "title": "Gym Leader 8", "badge": "Legend Badge", "location": "Opelucid City", "type": "Dragon", "recommend": ["Ice", "Dragon", "Fairy"], "teams": [
    { "format": "Triple", "reward": "TM82 Dragon Tail", "team": [
      {"species": "Druddigon", "level": 63, "ability": "Rough Skin", "held": "Rocky Helmet", "moves": ["Outrage", "Revenge", "Earthquake", "Dragon Tail"]},
      {"species": "Gyarados", "level": 63, "ability": "Moxie", "held": "Wacan Berry", "moves": ["Dragon Dance", "Aqua Tail", "Ice Fang", "Earthquake"]},
      {"species": "Altaria", "level": 63, "ability": "Natural Cure", "held": "Yache Berry", "moves": ["Cotton Guard", "Dragon Pulse", "Ice Beam", "Fire Blast"]},
      {"species": "Dragonite", "level": 65, "ability": "Multiscale", "held": "Sitrus Berry", "moves": ["Stone Edge", "Dragon Claw", "Hurricane", "Thunder"]},
      {"species": "Kingdra", "level": 65, "ability": "Swift Swim", "moves": ["Rain Dance", "Hydro Pump", "Dragon Pulse", "Blizzard"], "note": "Item unconfirmed: game file has none, Drayano's roster Damp Rock."},
      {"species": "Haxorus", "level": 65, "ability": "Mold Breaker", "held": "Dragon Gem", "moves": ["Dragon Dance", "Outrage", "Earthquake", "Dragon Tail"]},
    ]},
  ]},
"N":
  { "name": "N", "title": "Team Plasma", "badge": "—", "location": "N's Castle", "type": "Mixed", "major": true, "teams": [
    { "team": [
      {"species": "Zoroark", "level": 73, "ability": "Illusion", "held": "Dark Gem", "moves": ["Night Daze", "Focus Blast", "Flamethrower", "Grass Knot"]},
      {"species": "Electivire", "level": 73, "ability": "Vital Spirit", "held": "Electric Gem", "moves": ["Earthquake", "Close Combat", "Volt Tackle", "Ice Punch"]},
      {"species": "Slowking", "level": 73, "ability": "Regenerator", "held": "Water Gem", "moves": ["Surf", "Psychic", "Aura Sphere", "Slack Off"]},
      {"species": "Aerodactyl", "level": 73, "ability": "Rock Head", "held": "Rock Gem", "moves": ["Earthquake", "Thunder Fang", "Head Smash", "Dragon Dance"]},
      {"species": "Porygon-Z", "level": 73, "ability": "Adaptability", "held": "Normal Gem", "moves": ["Tri Attack", "Ice Beam", "Dark Pulse", "Thunderbolt"]},
      {"species": "Reshiram", "level": 75, "ability": "Turboblaze", "held": "White Herb", "moves": ["Dragon Pulse", "Blue Flare", "Reflect", "Draco Meteor"]},
    ]},
  ]},
  };
  const swapped = boss.name === "Drayden" && !boss.postgame || boss.name === "N" && boss.location === "N's Castle";
  return swapped ? theirs[boss.name] : boss;
});
// <<< Blaze Black / Volt White

// >>> Sacred Gold / Storm Silver (tools/bosses/sg_build.py)
// GENERATED. Teams from the game's trainer data (hzla sgss.js), checked against a player-made list of
// Sacred Gold's trainers (@JD48096761, v1.05). Full (Complete) version.
Object.assign(GYM_DATA, {
"Sacred Gold": [
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Cherrygrove City", "type": "Mixed", "teams": [
    { "starter": "Totodile", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Chikorita", "level": 5, "ability": "Overgrow", "held": "—", "nature": "Impish", "moves": ["Tackle", "Growl"]},
    ]},
    { "starter": "Chikorita", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Cyndaquil", "level": 5, "ability": "Blaze", "held": "—", "nature": "Naughty", "moves": ["Tackle", "Leer"]},
    ]},
    { "starter": "Cyndaquil", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Totodile", "level": 5, "ability": "Torrent", "held": "—", "nature": "Mild", "moves": ["Scratch", "Leer"]},
    ]},
  ]},
  { "name": "Falkner", "title": "Gym Leader 1", "badge": "Zephyr Badge", "location": "Violet City", "type": "Flying", "recommend": ["Electric", "Ice", "Rock"], "teams": [
    { "team": [
      {"species": "Doduo", "level": 12, "ability": "Early Bird", "held": "—", "nature": "Naughty", "moves": ["Aerial Ace", "Roost", "Quick Attack", "Growl"]},
      {"species": "Farfetch'd", "level": 12, "ability": "Inner Focus", "held": "—", "nature": "Calm", "moves": ["Aerial Ace", "Roost", "Fury Attack", "Poison Jab"]},
      {"species": "Chatot", "level": 12, "ability": "Tangled Feet", "held": "—", "nature": "Relaxed", "moves": ["Uproar", "Chatter", "Agility", "Roost"]},
      {"species": "Swablu", "level": 14, "held": "Power Herb", "nature": "Relaxed", "moves": ["Roost", "Mirror Move", "Aerial Ace", "Solar Beam"], "ability": "Natural Cure"},
      {"species": "Murkrow", "level": 14, "ability": "Super Luck", "nature": "Hasty", "moves": ["Haze", "Aerial Ace", "Roost", "Feint Attack"], "note": "Item unconfirmed: game file has none, the trainer list Oran Berry."},
      {"species": "Pidgeotto", "level": 15, "ability": "Tangled Feet", "held": "Oran Berry", "nature": "Brave", "moves": ["Roost", "Aerial Ace", "Tackle", "Mud-Slap"]},
    ]},
  ]},
  { "name": "Proton", "title": "Team Rocket Executive", "badge": "—", "location": "Slowpoke Well", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Voltorb", "level": 17, "ability": "Aftermath", "held": "—", "nature": "Hasty", "moves": ["Spark", "Screech", "Self-Destruct", "Toxic"]},
      {"species": "Zubat", "level": 17, "ability": "Inner Focus", "held": "—", "nature": "Mild", "moves": ["Wing Attack", "Giga Drain", "Supersonic", "Toxic"]},
      {"species": "Cacnea", "level": 17, "ability": "Sand Veil", "held": "—", "nature": "Lonely", "moves": ["Needle Arm", "Sucker Punch", "Leer", "Toxic"]},
      {"species": "Koffing", "level": 18, "ability": "Levitate", "held": "—", "nature": "Timid", "moves": ["Sludge Bomb", "Self-Destruct", "Flamethrower", "Toxic"]},
    ]},
  ]},
  { "name": "Bugsy", "title": "Gym Leader 2", "badge": "Hive Badge", "location": "Azalea Town", "type": "Bug", "recommend": ["Fire", "Flying", "Rock"], "teams": [
    { "team": [
      {"species": "Butterfree", "level": 18, "ability": "Compound Eyes", "held": "Damp Rock", "nature": "Hardy", "moves": ["U-turn", "Rain Dance", "Confusion", "Air Cutter"]},
      {"species": "Beedrill", "level": 18, "ability": "Swarm", "held": "—", "nature": "Gentle", "moves": ["U-turn", "Twineedle", "Sludge Bomb", "Cut"]},
      {"species": "Pinsir", "level": 19, "ability": "Mold Breaker", "held": "—", "nature": "Gentle", "moves": ["Vital Throw", "Fury Cutter", "Knock Off", "Bind"]},
      {"species": "Yanma", "level": 18, "ability": "Compound Eyes", "held": "—", "nature": "Gentle", "moves": ["U-turn", "Detect", "Air Cutter", "Ancient Power"]},
      {"species": "Heracross", "level": 19, "ability": "Guts", "held": "Damp Rock", "nature": "Quiet", "moves": ["Aerial Ace", "Counter", "Bug Bite", "Rain Dance"]},
      {"species": "Scyther", "level": 21, "ability": "Technician", "held": "Sitrus Berry", "nature": "Bold", "moves": ["U-turn", "Quick Attack", "Wing Attack", "Swords Dance"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Azalea Town", "type": "Mixed", "teams": [
    { "starter": "Totodile", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Murkrow", "level": 19, "ability": "Insomnia", "held": "—", "nature": "Brave", "moves": ["Astonish", "Pursuit", "Haze", "Wing Attack"]},
      {"species": "Gastly", "level": 18, "ability": "Levitate", "held": "—", "nature": "Mild", "moves": ["Spite", "Mean Look", "Curse", "Ominous Wind"]},
      {"species": "Kadabra", "level": 19, "ability": "Synchronize", "held": "—", "nature": "Jolly", "moves": ["Teleport", "Kinesis", "Confusion", "Disable"]},
      {"species": "Bayleef", "level": 21, "ability": "Overgrow", "held": "—", "nature": "Quirky", "moves": ["Synthesis", "Grass Whistle", "Nature Power", "Reflect"]},
    ]},
    { "starter": "Chikorita", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Murkrow", "level": 19, "ability": "Insomnia", "held": "—", "nature": "Naive", "moves": ["Astonish", "Pursuit", "Haze", "Wing Attack"]},
      {"species": "Gastly", "level": 18, "ability": "Levitate", "held": "—", "nature": "Rash", "moves": ["Spite", "Mean Look", "Curse", "Ominous Wind"]},
      {"species": "Kadabra", "level": 19, "ability": "Synchronize", "held": "—", "nature": "Mild", "moves": ["Teleport", "Kinesis", "Confusion", "Disable"]},
      {"species": "Quilava", "level": 21, "ability": "Blaze", "held": "—", "nature": "Careful", "moves": ["SmokeScreen", "Ember", "Quick Attack", "Flame Wheel"]},
    ]},
    { "starter": "Cyndaquil", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Murkrow", "level": 19, "ability": "Insomnia", "held": "—", "nature": "Mild", "moves": ["Astonish", "Pursuit", "Haze", "Wing Attack"]},
      {"species": "Gastly", "level": 18, "ability": "Levitate", "held": "—", "nature": "Gentle", "moves": ["Spite", "Mean Look", "Curse", "Ominous Wind"]},
      {"species": "Kadabra", "level": 19, "ability": "Synchronize", "held": "—", "nature": "Bashful", "moves": ["Teleport", "Kinesis", "Confusion", "Disable"]},
      {"species": "Croconaw", "level": 21, "ability": "Torrent", "held": "—", "nature": "Brave", "moves": ["Rage", "Bite", "Scary Face", "Ice Fang"]},
    ]},
  ]},
  { "name": "Lyra / Ethan", "title": "Pokémon Trainer", "badge": "—", "location": "Goldenrod Tunnel", "type": "Mixed", "teams": [
    { "rival": "Lyra", "team": [
      {"species": "Nidorina", "level": 21, "ability": "Poison Point", "held": "—", "nature": "Relaxed", "moves": ["Double Kick", "Blizzard", "Aerial Ace", "Thunder"]},
      {"species": "Marill", "level": 21, "ability": "Thick Fat", "held": "—", "nature": "Quirky", "moves": ["Bubble Beam", "Double Team", "Blizzard", "Focus Punch"]},
      {"species": "Roselia", "level": 21, "ability": "Natural Cure", "held": "—", "nature": "Mild", "moves": ["Magical Leaf", "Leech Seed", "Grass Knot", "Stun Spore"]},
      {"species": "Ninetales", "level": 23, "ability": "Flash Fire", "held": "Sitrus Berry", "nature": "Relaxed", "moves": ["Flamethrower", "Safeguard", "Confuse Ray", "Ominous Wind"]},
    ]},
    { "rival": "Ethan", "team": [
      {"species": "Nidorino", "level": 21, "ability": "Poison Point", "held": "—", "nature": "Naughty", "moves": ["Double Kick", "Thunder", "Blizzard", "Peck"]},
      {"species": "Marill", "level": 21, "ability": "Thick Fat", "held": "—", "nature": "Naughty", "moves": ["Bubble Beam", "Double Team", "Focus Punch", "Blizzard"]},
      {"species": "Tangela", "level": 21, "ability": "Chlorophyll", "held": "—", "nature": "Modest", "moves": ["Growth", "Grass Knot", "Solar Beam", "Sleep Powder"]},
      {"species": "Arcanine", "level": 23, "ability": "Intimidate", "held": "Sitrus Berry", "nature": "Sassy", "moves": ["Heat Wave", "Roar", "Rock Smash", "Iron Head"]},
    ]},
  ]},
  { "name": "Whitney", "title": "Gym Leader 3", "badge": "Plain Badge", "location": "Goldenrod City", "type": "Normal", "recommend": ["Fighting"], "teams": [
    { "team": [
      {"species": "Lickitung", "level": 21, "ability": "Own Tempo", "held": "—", "nature": "Relaxed", "moves": ["Power Whip", "Disable", "Body Slam", "Attract"]},
      {"species": "Lopunny", "level": 21, "ability": "Limber", "held": "—", "nature": "Brave", "moves": ["Attract", "Jump Kick", "Agility", "Dizzy Punch"]},
      {"species": "Wigglytuff", "level": 22, "ability": "Cute Charm", "held": "—", "nature": "Mild", "moves": ["Attract", "Ice Beam", "Wish", "Psychic"]},
      {"species": "Stantler", "level": 21, "ability": "Intimidate", "held": "—", "nature": "Lax", "moves": ["Hypnosis", "Attract", "Zen Headbutt", "Stomp"]},
      {"species": "Clefable", "level": 22, "ability": "Magic Guard", "held": "Sitrus Berry", "nature": "Naughty", "moves": ["Water Pulse", "Attract", "Reflect", "Charge Beam"]},
      {"species": "Miltank", "level": 24, "ability": "Scrappy", "held": "Lum Berry", "nature": "Bold", "moves": ["Milk Drink", "Attract", "Body Slam", "Rollout"], "note": "Game file has Lv.24, the trainer list Lv.22."},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Burned Tower", "type": "Mixed", "teams": [
    { "starter": "Totodile", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Murkrow", "level": 25, "ability": "Insomnia", "held": "—", "nature": "Mild", "moves": ["Haze", "Wing Attack", "Night Shade", "Assurance"]},
      {"species": "Magby", "level": 24, "ability": "Flame Body", "held": "—", "nature": "Adamant", "moves": ["Ember", "SmokeScreen", "Feint Attack", "Fire Spin"]},
      {"species": "Haunter", "level": 25, "ability": "Levitate", "held": "—", "nature": "Serious", "moves": ["Ominous Wind", "Confuse Ray", "Sucker Punch", "Shadow Punch"]},
      {"species": "Kadabra", "level": 26, "ability": "Synchronize", "held": "—", "nature": "Naughty", "moves": ["Confusion", "Disable", "Miracle Eye", "Psybeam"]},
      {"species": "Bayleef", "level": 27, "ability": "Overgrow", "held": "—", "nature": "Careful", "moves": ["Nature Power", "Reflect", "Magical Leaf", "Natural Gift"]},
    ]},
    { "starter": "Chikorita", "notes": ["The trainer list has Elekid where the game file has Horsea; this is the game file's team."], "team": [
      {"species": "Murkrow", "level": 25, "ability": "Insomnia", "held": "—", "nature": "Naughty", "moves": ["Haze", "Wing Attack", "Night Shade", "Assurance"]},
      {"species": "Horsea", "level": 24, "ability": "Swift Swim", "held": "—", "nature": "Naughty", "moves": ["Water Gun", "Focus Energy", "Bubble Beam", "Agility"]},
      {"species": "Haunter", "level": 25, "ability": "Levitate", "held": "—", "nature": "Hardy", "moves": ["Ominous Wind", "Confuse Ray", "Sucker Punch", "Shadow Punch"]},
      {"species": "Kadabra", "level": 26, "ability": "Synchronize", "held": "—", "nature": "Hasty", "moves": ["Confusion", "Disable", "Miracle Eye", "Psybeam"]},
      {"species": "Quilava", "level": 27, "ability": "Blaze", "held": "—", "nature": "Jolly", "moves": ["Ember", "Quick Attack", "Flame Wheel", "Defense Curl"]},
    ]},
    { "starter": "Cyndaquil", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Murkrow", "level": 25, "ability": "Insomnia", "held": "—", "nature": "Mild", "moves": ["Haze", "Wing Attack", "Night Shade", "Assurance"]},
      {"species": "Elekid", "level": 24, "ability": "Static", "held": "—", "nature": "Relaxed", "moves": ["Thunder Shock", "Low Kick", "Swift", "Shock Wave"]},
      {"species": "Haunter", "level": 25, "ability": "Levitate", "held": "—", "nature": "Gentle", "moves": ["Ominous Wind", "Confuse Ray", "Sucker Punch", "Shadow Punch"]},
      {"species": "Kadabra", "level": 26, "ability": "Synchronize", "held": "—", "nature": "Jolly", "moves": ["Confusion", "Disable", "Miracle Eye", "Psybeam"]},
      {"species": "Croconaw", "level": 27, "ability": "Torrent", "held": "—", "nature": "Quiet", "moves": ["Bite", "Scary Face", "Ice Fang", "Flail"]},
    ]},
  ]},
  { "name": "Morty", "title": "Gym Leader 4", "badge": "Fog Badge", "location": "Ecruteak City", "type": "Ghost", "recommend": ["Dark", "Ghost"], "teams": [
    { "team": [
      {"species": "Duskull", "level": 27, "ability": "Levitate", "held": "—", "nature": "Serious", "moves": ["Shadow Ball", "Confuse Ray", "Will-O-Wisp", "Shadow Sneak"]},
      {"species": "Shuppet", "level": 27, "ability": "Insomnia", "held": "—", "nature": "Careful", "moves": ["Shadow Ball", "Swagger", "Icy Wind", "Embargo"]},
      {"species": "Haunter", "level": 28, "ability": "Levitate", "held": "—", "nature": "Adamant", "moves": ["Hypnosis", "Shadow Ball", "Dream Eater", "Mean Look"]},
      {"species": "Misdreavus", "level": 28, "ability": "Levitate", "held": "—", "nature": "Relaxed", "moves": ["Shadow Ball", "Mean Look", "Power Gem", "Will-O-Wisp"]},
      {"species": "Sableye", "level": 28, "ability": "Steadfast", "held": "—", "nature": "Rash", "moves": ["Recover", "Shadow Claw", "Torment", "Aerial Ace"]},
      {"species": "Gengar", "level": 29, "ability": "Levitate", "held": "Sitrus Berry", "nature": "Quiet", "moves": ["Hypnosis", "Shadow Ball", "Thunderbolt", "Giga Drain"]},
    ]},
  ]},
  { "name": "Eusine", "title": "Mystery Man", "badge": "—", "location": "Cianwood City", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Hypno", "level": 34, "ability": "Insomnia", "held": "—", "nature": "Relaxed", "moves": ["Psychic", "Hypnosis", "Focus Blast", "Nasty Plot"]},
      {"species": "Rotom", "level": 34, "ability": "Levitate", "held": "—", "nature": "Relaxed", "moves": ["Thunderbolt", "Shadow Ball", "Will-O-Wisp", "Double Team"]},
      {"species": "Electrode", "level": 34, "ability": "Aftermath", "held": "—", "nature": "Rash", "moves": ["Screech", "Sonic Boom", "Thunder", "Explosion"]},
      {"species": "Jumpluff", "level": 34, "ability": "Chlorophyll", "held": "—", "nature": "Docile", "moves": ["Leech Seed", "Cotton Spore", "Reflect", "Aerial Ace"]},
    ]},
  ]},
  { "name": "Chuck", "title": "Gym Leader 5", "badge": "Storm Badge", "location": "Cianwood City", "type": "Fighting", "recommend": ["Psychic", "Flying"], "teams": [
    { "team": [
      {"species": "Primeape", "level": 34, "ability": "Anger Point", "held": "—", "nature": "Calm", "moves": ["Substitute", "Thunder Punch", "Focus Punch", "Rock Slide"]},
      {"species": "Breloom", "level": 33, "ability": "Poison Heal", "held": "—", "nature": "Brave", "moves": ["Spore", "Bullet Seed", "Mach Punch", "Focus Punch"]},
      {"species": "Hitmonlee", "level": 34, "ability": "Reckless", "held": "—", "nature": "Lax", "moves": ["High Jump Kick", "Rock Slide", "Bounce", "Fake Out"]},
      {"species": "Hitmonchan", "level": 34, "ability": "Iron Fist", "held": "—", "nature": "Relaxed", "moves": ["Ice Punch", "Fire Punch", "Focus Punch", "Substitute"]},
      {"species": "Hariyama", "level": 33, "ability": "Thick Fat", "held": "—", "nature": "Relaxed", "moves": ["Fake Out", "Whirlwind", "Cross Chop", "Earthquake"]},
      {"species": "Poliwrath", "level": 35, "ability": "Water Absorb", "held": "Sitrus Berry", "nature": "Timid", "moves": ["Hypnosis", "Focus Punch", "Surf", "Ice Punch"]},
    ]},
  ]},
  { "name": "Ariana", "title": "Team Rocket Executive", "badge": "—", "location": "Route 47", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Arbok", "level": 37, "ability": "Intimidate", "held": "—", "nature": "Adamant", "moves": ["Gunk Shot", "Seed Bomb", "Earthquake", "Crunch"]},
      {"species": "Vileplume", "level": 37, "ability": "Chlorophyll", "held": "—", "nature": "Relaxed", "moves": ["Petal Dance", "Sludge Bomb", "Drain Punch", "Sleep Powder"]},
      {"species": "Jynx", "level": 37, "ability": "Dry Skin", "held": "—", "nature": "Hardy", "moves": ["Lovely Kiss", "Blizzard", "Psychic", "Fake Tears"]},
      {"species": "Honchkrow", "level": 38, "ability": "Insomnia", "held": "—", "nature": "Careful", "moves": ["Brave Bird", "Dark Pulse", "Swagger", "Icy Wind"]},
    ]},
  ]},
  { "name": "Petrel", "title": "Team Rocket Executive", "badge": "—", "location": "Cliff Cave", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Raticate", "level": 36, "ability": "Hustle", "held": "—", "nature": "Calm", "moves": ["Hyper Fang", "Super Fang", "Crunch", "Flame Wheel"]},
      {"species": "Golbat", "level": 36, "ability": "Inner Focus", "held": "—", "nature": "Docile", "moves": ["Wing Attack", "Poison Fang", "Super Fang", "Hypnosis"]},
      {"species": "Weezing", "level": 37, "ability": "Levitate", "held": "—", "nature": "Docile", "moves": ["Sludge Bomb", "Pain Split", "Fire Blast", "Thunder"]},
      {"species": "Skuntank", "level": 36, "ability": "Stench", "held": "—", "nature": "Lax", "moves": ["Poison Jab", "Flamethrower", "Night Slash", "Double-Edge"]},
    ]},
  ]},
  { "name": "Archer", "title": "Team Rocket Executive", "badge": "—", "location": "Safari Zone Gate", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Zangoose", "level": 38, "ability": "Immunity", "held": "—", "nature": "Timid", "moves": ["Crush Claw", "Close Combat", "X-Scissor", "Detect"]},
      {"species": "Gyarados", "level": 38, "ability": "Intimidate", "held": "—", "nature": "Quirky", "moves": ["Waterfall", "Bounce", "Ice Fang", "Dragon Dance"]},
      {"species": "Houndoom", "level": 39, "ability": "Intimidate", "held": "—", "nature": "Impish", "moves": ["Fire Blast", "Feint Attack", "Will-O-Wisp", "Thunder Fang"]},
    ]},
  ]},
  { "name": "Jasmine", "title": "Gym Leader 6", "badge": "Mineral Badge", "location": "Olivine City", "type": "Steel", "recommend": ["Fire", "Fighting", "Ground"], "teams": [
    { "team": [
      {"species": "Metang", "level": 37, "ability": "Clear Body", "held": "—", "nature": "Careful", "moves": ["Earthquake", "Metal Claw", "Psychic", "Bullet Punch"]},
      {"species": "Magneton", "level": 39, "ability": "Magnet Pull", "held": "—", "nature": "Timid", "moves": ["Thunderbolt", "Magnet Rise", "Flash Cannon", "Thunder Wave"]},
      {"species": "Forretress", "level": 38, "ability": "Sturdy", "held": "—", "nature": "Adamant", "moves": ["Gyro Ball", "Payback", "Explosion", "Bug Bite"]},
      {"species": "Skarmory", "level": 39, "ability": "Rock Head", "held": "—", "nature": "Sassy", "moves": ["Steel Wing", "Fly", "Toxic", "Protect"]},
      {"species": "Bronzong", "level": 38, "ability": "Heatproof", "held": "Damp Rock", "nature": "Calm", "moves": ["Hypnosis", "Rain Dance", "Psychic", "Gyro Ball"]},
      {"species": "Steelix", "level": 40, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Hasty", "moves": ["Earthquake", "Stone Edge", "Iron Tail", "Screech"]},
    ]},
  ]},
  { "name": "Petrel", "title": "Team Rocket Executive", "badge": "—", "location": "Team Rocket HQ", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Skuntank", "level": 41, "ability": "Stench", "held": "—", "nature": "Lax", "moves": ["Poison Jab", "Flamethrower", "Dig", "Protect"]},
      {"species": "Crobat", "level": 41, "ability": "Inner Focus", "held": "—", "nature": "Quirky", "moves": ["U-turn", "Sludge Bomb", "Attract", "Aerial Ace"]},
      {"species": "Raticate", "level": 41, "ability": "Hustle", "held": "—", "nature": "Naive", "moves": ["Super Fang", "Double-Edge", "Crunch", "Quick Attack"]},
      {"species": "Toxicroak", "level": 41, "ability": "Anticipation", "held": "—", "nature": "Sassy", "moves": ["Cross Chop", "Sucker Punch", "X-Scissor", "Stone Edge"]},
      {"species": "Weezing", "level": 43, "ability": "Levitate", "held": "—", "nature": "Calm", "moves": ["Sludge Bomb", "Fire Blast", "Thunder", "Dark Pulse"]},
    ]},
  ]},
  { "name": "Ariana", "title": "Team Rocket Executive", "badge": "—", "location": "Team Rocket HQ", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Arbok", "level": 42, "ability": "Intimidate", "held": "—", "nature": "Brave", "moves": ["Earthquake", "Fire Fang", "Crunch", "Thunder Fang"]},
      {"species": "Vileplume", "level": 42, "ability": "Chlorophyll", "held": "—", "nature": "Hardy", "moves": ["Giga Drain", "Growth", "Sleep Powder", "Sludge Bomb"]},
      {"species": "Honchkrow", "level": 43, "ability": "Insomnia", "held": "—", "nature": "Mild", "moves": ["Brave Bird", "Thunder Wave", "Dark Pulse", "Night Shade"]},
    ]},
  ]},
  { "name": "Pryce", "title": "Gym Leader 7", "badge": "Glacier Badge", "location": "Mahogany Town", "type": "Ice", "recommend": ["Fire", "Fighting", "Rock", "Steel"], "teams": [
    { "team": [
      {"species": "Abomasnow", "level": 42, "ability": "Snow Warning", "held": "—", "nature": "Mild", "moves": ["Blizzard", "Seed Bomb", "Focus Blast", "Ice Shard"]},
      {"species": "Dewgong", "level": 43, "ability": "Thick Fat", "held": "Chesto Berry", "nature": "Quirky", "moves": ["Sleep Talk", "Blizzard", "Surf", "Rest"]},
      {"species": "Lapras", "level": 43, "ability": "Water Absorb", "held": "Sitrus Berry", "nature": "Careful", "moves": ["Perish Song", "Blizzard", "Thunderbolt", "Whirlpool"]},
      {"species": "Froslass", "level": 42, "ability": "Levitate", "held": "—", "nature": "Calm", "moves": ["Shadow Ball", "Thunderbolt", "Blizzard", "Ice Shard"]},
      {"species": "Glalie", "level": 42, "ability": "Levitate", "held": "—", "nature": "Sassy", "moves": ["Spikes", "Explosion", "Ice Shard", "Blizzard"]},
      {"species": "Mamoswine", "level": 44, "ability": "Snow Cloak", "held": "White Herb", "nature": "Quirky", "moves": ["Earthquake", "Ice Shard", "Stone Edge", "Superpower"], "note": "Game file has Lv.44, the trainer list Lv.43."},
    ]},
  ]},
  { "name": "Petrel", "title": "Team Rocket Executive", "badge": "—", "location": "Radio Tower", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Raticate", "level": 44, "ability": "Hustle", "held": "—", "nature": "Careful", "moves": ["Double-Edge", "Flame Wheel", "Crunch", "Toxic"]},
      {"species": "Skuntank", "level": 44, "ability": "Stench", "held": "—", "nature": "Adamant", "moves": ["Toxic", "Explosion", "Crunch", "Protect"]},
      {"species": "Tangrowth", "level": 44, "ability": "Chlorophyll", "held": "—", "nature": "Naughty", "moves": ["Toxic", "Protect", "Power Whip", "Earthquake"]},
      {"species": "Toxicroak", "level": 44, "ability": "Anticipation", "held": "—", "nature": "Docile", "moves": ["Cross Chop", "Toxic", "Protect", "Stone Edge"]},
      {"species": "Hypno", "level": 44, "ability": "Insomnia", "held": "—", "nature": "Naughty", "moves": ["Disable", "Toxic", "Protect", "Psychic"]},
      {"species": "Weezing", "level": 45, "ability": "Levitate", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Sludge Bomb", "Protect", "Destiny Bond", "Toxic"]},
    ]},
  ]},
  { "name": "Proton", "title": "Team Rocket Executive", "badge": "—", "location": "Radio Tower", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Electrode", "level": 45, "ability": "Aftermath", "held": "—", "nature": "Gentle", "moves": ["Rain Dance", "Thunder", "Explosion", "Protect"]},
      {"species": "Weezing", "level": 45, "ability": "Levitate", "held": "—", "nature": "Naughty", "moves": ["Thunder", "Sludge Bomb", "Psybeam", "Will-O-Wisp"]},
      {"species": "Cacturne", "level": 45, "ability": "Sand Veil", "held": "—", "nature": "Hasty", "moves": ["Needle Arm", "Sucker Punch", "Focus Blast", "Thunder Punch"]},
      {"species": "Tauros", "level": 45, "ability": "Intimidate", "held": "—", "nature": "Lonely", "moves": ["Take Down", "Zen Headbutt", "Earthquake", "Payback"]},
      {"species": "Camerupt", "level": 45, "ability": "Anger Point", "held": "—", "nature": "Adamant", "moves": ["Earth Power", "Fire Blast", "Protect", "Stone Edge"]},
      {"species": "Crobat", "level": 46, "ability": "Inner Focus", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Cross Poison", "Brave Bird", "Heat Wave", "X-Scissor"]},
    ]},
  ]},
  { "name": "Ariana", "title": "Team Rocket Executive", "badge": "—", "location": "Radio Tower", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Jynx", "level": 45, "ability": "Dry Skin", "held": "—", "nature": "Adamant", "moves": ["Ice Beam", "Psychic", "Lovely Kiss", "Shadow Ball"]},
      {"species": "Vileplume", "level": 45, "ability": "Chlorophyll", "held": "Big Root", "nature": "Timid", "moves": ["Giga Drain", "Sleep Powder", "Drain Punch", "Sludge Bomb"]},
      {"species": "Arbok", "level": 45, "ability": "Intimidate", "held": "—", "nature": "Modest", "moves": ["Earthquake", "Gunk Shot", "Thunder Fang", "Ice Fang"]},
      {"species": "Purugly", "level": 45, "ability": "Thick Fat", "held": "—", "nature": "Docile", "moves": ["Body Slam", "Protect", "Aerial Ace", "Hypnosis"]},
      {"species": "Milotic", "level": 45, "ability": "Marvel Scale", "held": "—", "nature": "Naive", "moves": ["Surf", "Sleep Talk", "Toxic", "Rest"]},
      {"species": "Honchkrow", "level": 47, "ability": "Insomnia", "held": "Sitrus Berry", "nature": "Docile", "moves": ["Sucker Punch", "Roost", "Brave Bird", "Thunder Wave"]},
    ]},
  ]},
  { "name": "Archer", "title": "Team Rocket Executive", "badge": "—", "location": "Radio Tower", "type": "Mixed", "teams": [
    { "team": [
      {"species": "Zangoose", "level": 46, "ability": "Immunity", "held": "—", "nature": "Quiet", "moves": ["Close Combat", "Disable", "Shadow Claw", "Crush Claw"]},
      {"species": "Gyarados", "level": 46, "ability": "Intimidate", "held": "—", "nature": "Sassy", "moves": ["Waterfall", "Bounce", "Ice Fang", "Earthquake"]},
      {"species": "Drapion", "level": 46, "ability": "Battle Armor", "held": "Sitrus Berry", "nature": "Timid", "moves": ["Earthquake", "Crunch", "Cross Poison", "Aqua Tail"]},
      {"species": "Scizor", "level": 46, "ability": "Swarm", "held": "—", "nature": "Docile", "moves": ["X-Scissor", "Swords Dance", "Bullet Punch", "Superpower"]},
      {"species": "Machamp", "level": 46, "ability": "Guts", "held": "—", "nature": "Rash", "moves": ["Cross Chop", "Earthquake", "Stone Edge", "Payback"]},
      {"species": "Houndoom", "level": 48, "ability": "Intimidate", "held": "Focus Sash", "nature": "Naughty", "moves": ["Fire Blast", "Dark Pulse", "Sunny Day", "Solar Beam"]},
    ]},
  ]},
  { "name": "Giovanni", "title": "Team Rocket Boss", "badge": "—", "location": "Radio Tower", "type": "Mixed", "major": true, "teams": [
    { "team": [
      {"species": "Persian", "level": 48, "ability": "Limber", "held": "—", "nature": "Naughty", "moves": ["Hypnosis", "Fake Out", "Slash", "Night Slash"]},
      {"species": "Kangaskhan", "level": 48, "ability": "Early Bird", "held": "—", "nature": "Sassy", "moves": ["Double-Edge", "Low Kick", "Sucker Punch", "Earthquake"]},
      {"species": "Nidoking", "level": 50, "ability": "Poison Point", "held": "—", "nature": "Quiet", "moves": ["Earthquake", "Ice Beam", "Thunderbolt", "Superpower"]},
      {"species": "Nidoqueen", "level": 49, "ability": "Poison Point", "held": "—", "nature": "Docile", "moves": ["Earth Power", "Toxic", "Ice Beam", "Protect"]},
      {"species": "Rhyperior", "level": 50, "ability": "Reckless", "held": "Sitrus Berry", "nature": "Serious", "moves": ["Earthquake", "Megahorn", "Stone Edge", "Hammer Arm"]},
      {"species": "Tauros", "level": 48, "ability": "Intimidate", "held": "—", "nature": "Careful", "moves": ["Earthquake", "Double-Edge", "Stone Edge", "Payback"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Goldenrod City", "type": "Mixed", "teams": [
    { "starter": "Totodile", "team": [
      {"species": "Honchkrow", "level": 45, "ability": "Insomnia", "held": "—", "nature": "Adamant", "moves": ["Drill Peck", "Toxic", "Protect", "Roost"]},
      {"species": "Magmar", "level": 44, "ability": "Flame Body", "held": "—", "nature": "Impish", "moves": ["Flamethrower", "Will-O-Wisp", "Psychic", "Focus Blast"]},
      {"species": "Seadra", "level": 44, "ability": "Poison Point", "held": "—", "nature": "Brave", "moves": ["Surf", "Focus Energy", "Ice Beam", "Dragon Breath"]},
      {"species": "Gengar", "level": 45, "ability": "Levitate", "held": "—", "nature": "Careful", "moves": ["Shadow Ball", "Giga Drain", "Thunder", "Hypnosis"]},
      {"species": "Alakazam", "level": 45, "ability": "Synchronize", "held": "—", "nature": "Naughty", "moves": ["Psychic", "Shock Wave", "Energy Ball", "Thunder Wave"]},
      {"species": "Meganium", "level": 46, "ability": "Overgrow", "held": "—", "nature": "Relaxed", "moves": ["Seed Bomb", "Swords Dance", "Reflect", "Body Slam"]},
    ]},
    { "starter": "Chikorita", "team": [
      {"species": "Honchkrow", "level": 45, "ability": "Insomnia", "held": "—", "nature": "Naive", "moves": ["Drill Peck", "Toxic", "Protect", "Roost"]},
      {"species": "Electabuzz", "level": 44, "ability": "Static", "held": "—", "nature": "Impish", "moves": ["Thunderbolt", "Thunder Wave", "Psychic", "Focus Blast"]},
      {"species": "Seadra", "level": 44, "ability": "Poison Point", "held": "—", "nature": "Jolly", "moves": ["Surf", "Focus Energy", "Ice Beam", "Dragon Breath"]},
      {"species": "Gengar", "level": 45, "ability": "Levitate", "held": "—", "nature": "Adamant", "moves": ["Shadow Ball", "Giga Drain", "Thunder", "Hypnosis"]},
      {"species": "Alakazam", "level": 45, "ability": "Synchronize", "held": "—", "nature": "Lax", "moves": ["Psychic", "Shock Wave", "Energy Ball", "Thunder Wave"]},
      {"species": "Typhlosion", "level": 46, "ability": "Blaze", "held": "—", "nature": "Hasty", "moves": ["Flamethrower", "Focus Blast", "Rock Slide", "Shadow Claw"]},
    ]},
    { "starter": "Cyndaquil", "team": [
      {"species": "Honchkrow", "level": 45, "ability": "Insomnia", "held": "—", "nature": "Impish", "moves": ["Drill Peck", "Toxic", "Protect", "Roost"]},
      {"species": "Magmar", "level": 44, "ability": "Flame Body", "held": "—", "nature": "Relaxed", "moves": ["Flamethrower", "Will-O-Wisp", "Psychic", "Focus Blast"]},
      {"species": "Electabuzz", "level": 44, "ability": "Static", "held": "—", "nature": "Brave", "moves": ["Thunderbolt", "Thunder Wave", "Psychic", "Focus Blast"]},
      {"species": "Gengar", "level": 45, "ability": "Levitate", "held": "—", "nature": "Docile", "moves": ["Shadow Ball", "Giga Drain", "Thunder", "Hypnosis"]},
      {"species": "Alakazam", "level": 45, "ability": "Synchronize", "held": "—", "nature": "Serious", "moves": ["Psychic", "Shock Wave", "Energy Ball", "Thunder Wave"]},
      {"species": "Feraligatr", "level": 46, "ability": "Torrent", "held": "—", "nature": "Mild", "moves": ["Waterfall", "Swords Dance", "Crunch", "Ice Fang"]},
    ]},
  ]},
  { "name": "Clair", "title": "Gym Leader 8", "badge": "Rising Badge", "location": "Blackthorn City", "type": "Dragon", "recommend": ["Ice", "Dragon"], "teams": [
    { "team": [
      {"species": "Dragonair", "level": 48, "ability": "Shed Skin", "held": "—", "nature": "Brave", "moves": ["Thunder Wave", "Surf", "Fire Blast", "Dragon Pulse"]},
      {"species": "Gyarados", "level": 48, "ability": "Intimidate", "held": "—", "nature": "Calm", "moves": ["Dragon Dance", "Outrage", "Waterfall", "Earthquake"]},
      {"species": "Dragonair", "level": 48, "ability": "Shed Skin", "held": "—", "nature": "Brave", "moves": ["Extreme Speed", "Aqua Tail", "Outrage", "Dragon Pulse"]},
      {"species": "Salamence", "level": 50, "ability": "Intimidate", "held": "White Herb", "nature": "Gentle", "moves": ["Fire Blast", "Hydro Pump", "Draco Meteor", "Dragon Pulse"]},
      {"species": "Altaria", "level": 48, "ability": "Natural Cure", "held": "—", "nature": "Mild", "moves": ["Roost", "Ice Beam", "Flamethrower", "Dragon Pulse"]},
      {"species": "Kingdra", "level": 50, "ability": "Sniper", "held": "Sitrus Berry", "nature": "Sassy", "moves": ["Hydro Pump", "Dragon Pulse", "Blizzard", "Swagger"]},
    ]},
  ]},
  { "name": "Kimono Girls", "title": "Kimono Girls", "badge": "—", "location": "Ecruteak City", "type": "Mixed", "teams": [
    { "notes": ["Seven fights, one Pokémon each."], "team": [
      {"species": "Umbreon", "level": 50, "ability": "Synchronize", "held": "—", "nature": "Bold", "moves": ["Toxic", "Protect", "Confuse Ray", "Dark Pulse"]},
      {"species": "Espeon", "level": 50, "ability": "Synchronize", "held": "—", "nature": "Naughty", "moves": ["Morning Sun", "Psychic", "Shadow Ball", "Grass Knot"]},
      {"species": "Leafeon", "level": 50, "ability": "Leaf Guard", "held": "—", "nature": "Naughty", "moves": ["Leaf Blade", "X-Scissor", "Swords Dance", "Synthesis"]},
      {"species": "Glaceon", "level": 50, "ability": "Snow Cloak", "held": "—", "nature": "Lax", "moves": ["Blizzard", "Shadow Ball", "Ice Shard", "Water Pulse"]},
      {"species": "Flareon", "level": 50, "ability": "Flash Fire", "held": "—", "nature": "Naive", "moves": ["Sunny Day", "Fire Blast", "Quick Attack", "Bite"]},
      {"species": "Jolteon", "level": 50, "ability": "Volt Absorb", "held": "—", "nature": "Calm", "moves": ["Thunder", "Shadow Ball", "Double Team", "Thunder Wave"]},
      {"species": "Vaporeon", "level": 50, "ability": "Water Absorb", "held": "—", "nature": "Jolly", "moves": ["Hydro Pump", "Ice Beam", "Quick Attack", "Acid Armor"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Victory Road", "type": "Mixed", "teams": [
    { "starter": "Totodile", "team": [
      {"species": "Honchkrow", "level": 50, "ability": "Insomnia", "held": "—", "nature": "Lonely", "moves": ["Drill Peck", "Dark Pulse", "Nasty Plot", "Heat Wave"]},
      {"species": "Alakazam", "level": 50, "ability": "Synchronize", "held": "—", "nature": "Gentle", "moves": ["Psychic", "Recover", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 49, "ability": "Levitate", "held": "—", "nature": "Naughty", "moves": ["Shadow Ball", "Thunderbolt", "Energy Ball", "Destiny Bond"]},
      {"species": "Kingdra", "level": 51, "ability": "Swift Swim", "held": "—", "nature": "Docile", "moves": ["Yawn", "Hydro Pump", "Ice Beam", "Dragon Pulse"]},
      {"species": "Magmortar", "level": 51, "ability": "Flame Body", "held": "—", "nature": "Hasty", "moves": ["Thunderbolt"], "note": "Move unconfirmed: game file has Flamethrower, Psychic, Will-O-Wisp, the trainer list Fire Blast, Swagger, Focus Blast."},
      {"species": "Meganium", "level": 53, "ability": "Overgrow", "held": "—", "nature": "Serious", "moves": ["Swords Dance", "Reflect", "Seed Bomb", "Earthquake"]},
    ]},
    { "starter": "Chikorita", "team": [
      {"species": "Honchkrow", "level": 50, "ability": "Insomnia", "held": "—", "nature": "Quirky", "moves": ["Drill Peck", "Dark Pulse", "Nasty Plot", "Heat Wave"]},
      {"species": "Alakazam", "level": 50, "ability": "Synchronize", "held": "—", "nature": "Adamant", "moves": ["Psychic", "Recover", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 49, "ability": "Levitate", "held": "—", "nature": "Quiet", "moves": ["Shadow Ball", "Thunderbolt", "Energy Ball", "Destiny Bond"]},
      {"species": "Electivire", "level": 51, "ability": "Motor Drive", "held": "—", "nature": "Jolly", "moves": ["Thunder", "Ice Punch", "Earthquake", "Light Screen"]},
      {"species": "Kingdra", "level": 51, "ability": "Swift Swim", "held": "—", "nature": "Jolly", "moves": ["Hydro Pump", "Yawn", "Dragon Pulse", "Ice Beam"]},
      {"species": "Typhlosion", "level": 53, "ability": "Blaze", "held": "—", "nature": "Gentle", "moves": ["Fire Blast", "Focus Blast", "Thunder Punch", "Low Kick"]},
    ]},
    { "starter": "Cyndaquil", "team": [
      {"species": "Honchkrow", "level": 50, "ability": "Insomnia", "held": "—", "nature": "Serious", "moves": ["Drill Peck", "Dark Pulse", "Nasty Plot", "Heat Wave"]},
      {"species": "Alakazam", "level": 50, "ability": "Synchronize", "held": "—", "nature": "Mild", "moves": ["Psychic", "Recover", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 49, "ability": "Levitate", "held": "—", "nature": "Modest", "moves": ["Shadow Ball", "Thunderbolt", "Energy Ball", "Destiny Bond"]},
      {"species": "Electivire", "level": 51, "ability": "Motor Drive", "held": "—", "nature": "Calm", "moves": ["Thunder", "Ice Punch", "Earthquake", "Light Screen"]},
      {"species": "Magmortar", "level": 51, "ability": "Flame Body", "held": "—", "nature": "Docile", "moves": ["Fire Blast", "Swagger", "Thunderbolt", "Focus Blast"]},
      {"species": "Feraligatr", "level": 53, "ability": "Torrent", "held": "—", "nature": "Bold", "moves": ["Waterfall", "Ice Fang", "Earthquake", "Crunch"]},
    ]},
  ]},
  { "name": "Will", "title": "Elite Four 1", "badge": "—", "location": "Pokémon League", "type": "Psychic", "recommend": ["Bug", "Ghost", "Dark"], "teams": [
    { "team": [
      {"species": "Jynx", "level": 53, "ability": "Dry Skin", "held": "—", "nature": "Naive", "moves": ["Ice Beam", "Psychic", "Focus Blast", "Lovely Kiss"]},
      {"species": "Lunatone", "level": 52, "ability": "Levitate", "held": "—", "nature": "Bold", "moves": ["Psychic", "Ice Beam", "Earth Power", "Charge Beam"]},
      {"species": "Gardevoir", "level": 55, "ability": "Synchronize", "held": "—", "nature": "Quirky", "moves": ["Reflect", "Hypnosis", "Psychic", "Thunderbolt"]},
      {"species": "Slowbro", "level": 54, "ability": "Oblivious", "held": "—", "nature": "Bold", "moves": ["Amnesia", "Surf", "Flamethrower", "Psychic"]},
      {"species": "Solrock", "level": 52, "ability": "Levitate", "held": "—", "nature": "Jolly", "moves": ["Zen Headbutt", "Stone Edge", "Earthquake", "Embargo"]},
      {"species": "Xatu", "level": 55, "ability": "Synchronize", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Heat Wave", "Air Cutter", "Psychic", "Thunder Wave"]},
    ]},
  ]},
  { "name": "Koga", "title": "Elite Four 2", "badge": "—", "location": "Pokémon League", "type": "Poison", "recommend": ["Ground", "Psychic"], "teams": [
    { "team": [
      {"species": "Venomoth", "level": 53, "ability": "Poison Heal", "held": "—", "nature": "Bashful", "moves": ["Bug Buzz", "Psychic", "Sleep Powder", "Giga Drain"]},
      {"species": "Weezing", "level": 52, "ability": "Levitate", "held": "—", "nature": "Timid", "moves": ["Fire Blast", "Protect", "Toxic", "Thunder"]},
      {"species": "Muk", "level": 55, "ability": "Stench", "held": "—", "nature": "Hasty", "moves": ["Substitute", "Focus Punch", "Gunk Shot", "Rock Slide"]},
      {"species": "Tentacruel", "level": 54, "ability": "Clear Body", "held": "—", "nature": "Careful", "moves": ["Swords Dance", "Poison Jab", "Waterfall", "Protect"]},
      {"species": "Toxicroak", "level": 52, "ability": "Anticipation", "held": "—", "nature": "Quiet", "moves": ["Cross Chop", "Poison Jab", "Earthquake", "Sucker Punch"]},
      {"species": "Crobat", "level": 55, "ability": "Inner Focus", "held": "Sitrus Berry", "nature": "Lonely", "moves": ["Double Team", "Brave Bird", "Heat Wave", "X-Scissor"]},
    ]},
  ]},
  { "name": "Bruno", "title": "Elite Four 3", "badge": "—", "location": "Pokémon League", "type": "Fighting", "recommend": ["Psychic", "Flying"], "teams": [
    { "team": [
      {"species": "Hitmontop", "level": 53, "ability": "Intimidate", "held": "—", "nature": "Relaxed", "moves": ["Counter", "Fake Out", "High Jump Kick", "Sucker Punch"]},
      {"species": "Hitmonlee", "level": 52, "ability": "Limber", "held": "—", "nature": "Timid", "moves": ["High Jump Kick", "Stone Edge", "Earthquake", "Blaze Kick"]},
      {"species": "Hariyama", "level": 55, "ability": "Thick Fat", "held": "—", "nature": "Modest", "moves": ["Substitute", "Focus Punch", "Thunder Punch", "Payback"]},
      {"species": "Lucario", "level": 54, "ability": "Steadfast", "held": "—", "nature": "Careful", "moves": ["Aura Sphere", "Dark Pulse", "Psychic", "Extreme Speed"]},
      {"species": "Hitmonchan", "level": 52, "ability": "Keen Eye", "held": "—", "nature": "Adamant", "moves": ["Fire Punch", "Thunder Punch", "Ice Punch", "High Jump Kick"]},
      {"species": "Machamp", "level": 55, "ability": "Guts", "held": "Sitrus Berry", "nature": "Docile", "moves": ["Dynamic Punch", "Stone Edge", "Thunder Punch", "Bullet Punch"]},
    ]},
  ]},
  { "name": "Karen", "title": "Elite Four 4", "badge": "—", "location": "Pokémon League", "type": "Dark", "recommend": ["Fighting", "Bug"], "teams": [
    { "team": [
      {"species": "Mightyena", "level": 53, "ability": "Intimidate", "held": "—", "nature": "Impish", "moves": ["Attract", "Super Fang", "Sucker Punch", "Fire Fang"]},
      {"species": "Spiritomb", "level": 52, "ability": "Pressure", "held": "—", "nature": "Gentle", "moves": ["Embargo", "Dark Pulse", "Nasty Plot", "Silver Wind"]},
      {"species": "Honchkrow", "level": 55, "ability": "Insomnia", "held": "—", "nature": "Adamant", "moves": ["Swagger", "Thunder Wave", "Sucker Punch", "Brave Bird"]},
      {"species": "Umbreon", "level": 54, "ability": "Synchronize", "held": "—", "nature": "Quiet", "moves": ["Dark Pulse", "Double Team", "Protect", "Toxic"]},
      {"species": "Absol", "level": 52, "ability": "Pressure", "held": "—", "nature": "Naughty", "moves": ["Sucker Punch", "Psycho Cut", "Megahorn", "Thunder Wave"]},
      {"species": "Houndoom", "level": 55, "ability": "Intimidate", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Heat Wave", "Dark Pulse", "Nasty Plot", "Will-O-Wisp"]},
    ]},
  ]},
  { "name": "Lance", "title": "Champion", "badge": "—", "location": "Pokémon League", "type": "Dragon", "recommend": ["Ice", "Dragon"], "teams": [
    { "team": [
      {"species": "Gyarados", "level": 56, "ability": "Intimidate", "held": "—", "nature": "Naughty", "moves": ["Aqua Tail", "Earthquake", "Stone Edge", "Payback"]},
      {"species": "Garchomp", "level": 54, "ability": "Sand Veil", "held": "—", "nature": "Impish", "moves": ["Earthquake", "Dragon Claw", "Fire Fang", "Aerial Ace"]},
      {"species": "Aerodactyl", "level": 54, "ability": "Rock Head", "held": "—", "nature": "Quiet", "moves": ["Stone Edge", "Tailwind", "Aerial Ace", "Torment"]},
      {"species": "Dragonite", "level": 56, "ability": "Inner Focus", "held": "—", "nature": "Jolly", "moves": ["Draco Meteor", "Surf", "Fire Blast", "Blizzard"]},
      {"species": "Charizard", "level": 57, "ability": "Blaze", "held": "—", "nature": "Sassy", "moves": ["Swords Dance", "Flare Blitz", "Aerial Ace", "Focus Blast"]},
      {"species": "Dragonite", "level": 60, "ability": "Inner Focus", "held": "Sitrus Berry", "nature": "Naive", "moves": ["Outrage", "Wing Attack", "Earthquake", "Roost"]},
    ]},
  ]},
  { "name": "Brock", "title": "Gym Leader 9", "badge": "Boulder Badge", "location": "Pewter City", "type": "Rock", "postgame": true, "teams": [
    { "team": [
      {"species": "Omastar", "level": 58, "ability": "Shell Armor", "held": "—", "nature": "Lax", "moves": ["Blizzard", "Muddy Water", "Toxic", "Earth Power"]},
      {"species": "Relicanth", "level": 57, "ability": "Rock Head", "held": "—", "nature": "Impish", "moves": ["Head Smash", "Aqua Tail", "Earthquake", "Double-Edge"]},
      {"species": "Kabutops", "level": 58, "ability": "Battle Armor", "held": "—", "nature": "Careful", "moves": ["Swords Dance", "Aqua Tail", "Stone Edge", "Aqua Jet"]},
      {"species": "Golem", "level": 59, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Calm", "moves": ["Earthquake", "Stone Edge", "Sucker Punch", "Explosion"]},
      {"species": "Sudowoodo", "level": 59, "ability": "Rock Head", "held": "—", "nature": "Lax", "moves": ["Stone Edge", "Wood Hammer", "Low Kick", "Explosion"]},
      {"species": "Onix", "level": 61, "ability": "Sturdy", "held": "Focus Sash", "nature": "Lonely", "moves": ["Torment", "Earthquake", "Stone Edge", "Explosion"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Mt. Moon", "type": "Mixed", "postgame": true, "teams": [
    { "starter": "Totodile", "team": [
      {"species": "Honchkrow", "level": 57, "ability": "Insomnia", "held": "—", "nature": "Hardy", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Double Team"]},
      {"species": "Alakazam", "level": 56, "ability": "Synchronize", "held": "—", "nature": "Quirky", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 56, "ability": "Levitate", "held": "—", "nature": "Bashful", "moves": ["Shadow Ball", "Thunderbolt", "Sludge Bomb", "Focus Blast"]},
      {"species": "Kingdra", "level": 58, "ability": "Swift Swim", "held": "—", "nature": "Naive", "moves": ["Surf", "Ice Beam", "Dragon Pulse", "Double Team"]},
      {"species": "Magmortar", "level": 58, "ability": "Flame Body", "held": "—", "nature": "Rash", "moves": ["Flamethrower", "Thunderbolt", "Psychic", "Focus Blast"]},
      {"species": "Meganium", "level": 60, "ability": "Overgrow", "held": "—", "nature": "Calm", "moves": ["Swords Dance", "Reflect", "Seed Bomb", "Earthquake"]},
    ]},
    { "starter": "Chikorita", "team": [
      {"species": "Honchkrow", "level": 57, "ability": "Insomnia", "held": "—", "nature": "Hasty", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Double Team"]},
      {"species": "Alakazam", "level": 56, "ability": "Synchronize", "held": "—", "nature": "Naughty", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 56, "ability": "Levitate", "held": "—", "nature": "Careful", "moves": ["Shadow Ball", "Thunderbolt", "Sludge Bomb", "Focus Blast"]},
      {"species": "Kingdra", "level": 58, "ability": "Swift Swim", "held": "—", "nature": "Rash", "moves": ["Surf", "Ice Beam", "Dragon Pulse", "Double Team"]},
      {"species": "Electivire", "level": 58, "ability": "Motor Drive", "held": "—", "nature": "Rash", "moves": ["Thunder Punch", "Ice Punch", "Earthquake", "Brick Break"]},
      {"species": "Typhlosion", "level": 60, "ability": "Blaze", "held": "—", "nature": "Impish", "moves": ["Eruption", "Fire Blast", "Focus Blast", "Earthquake"]},
    ]},
    { "starter": "Cyndaquil", "team": [
      {"species": "Honchkrow", "level": 57, "ability": "Insomnia", "held": "—", "nature": "Mild", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Double Team"]},
      {"species": "Alakazam", "level": 56, "ability": "Synchronize", "held": "—", "nature": "Modest", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 56, "ability": "Levitate", "held": "—", "nature": "Lax", "moves": ["Shadow Ball", "Thunderbolt", "Sludge Bomb", "Focus Blast"]},
      {"species": "Magmortar", "level": 58, "ability": "Flame Body", "held": "—", "nature": "Mild", "moves": ["Flamethrower", "Thunderbolt", "Psychic", "Focus Blast"]},
      {"species": "Electivire", "level": 58, "ability": "Motor Drive", "held": "—", "nature": "Bold", "moves": ["Thunder Punch", "Ice Punch", "Earthquake", "Brick Break"]},
      {"species": "Feraligatr", "level": 60, "ability": "Torrent", "held": "—", "nature": "Modest", "moves": ["Aqua Tail", "Rock Slide", "Ice Fang", "Earthquake"]},
    ]},
  ]},
  { "name": "Misty", "title": "Gym Leader 10", "badge": "Cascade Badge", "location": "Cerulean City", "type": "Water", "postgame": true, "teams": [
    { "team": [
      {"species": "Politoed", "level": 60, "ability": "Drizzle", "held": "—", "nature": "Lax", "moves": ["Hydro Pump", "Hyper Voice", "Encore", "Ice Beam"]},
      {"species": "Lapras", "level": 59, "ability": "Shell Armor", "held": "—", "nature": "Quiet", "moves": ["Ice Beam", "Hydro Pump", "Thunder", "Rain Dance"]},
      {"species": "Lanturn", "level": 59, "ability": "Volt Absorb", "held": "—", "nature": "Hardy", "moves": ["Rain Dance", "Thunder", "Surf", "Signal Beam"]},
      {"species": "Golduck", "level": 60, "ability": "Damp", "held": "—", "nature": "Careful", "moves": ["Water Pulse", "Psychic", "Toxic", "Ice Beam"]},
      {"species": "Vaporeon", "level": 59, "ability": "Water Absorb", "held": "—", "nature": "Rash", "moves": ["Acid Armor", "Baton Pass", "Attract", "Surf"]},
      {"species": "Starmie", "level": 62, "ability": "Natural Cure", "held": "Sitrus Berry", "nature": "Bashful", "moves": ["Hydro Pump", "Thunderbolt", "Ice Beam", "Psychic"]},
    ]},
  ]},
  { "name": "Lt. Surge", "title": "Gym Leader 11", "badge": "Thunder Badge", "location": "Vermilion City", "type": "Electric", "postgame": true, "teams": [
    { "team": [
      {"species": "Magnezone", "level": 61, "ability": "Magnet Pull", "held": "—", "nature": "Gentle", "moves": ["Thunderbolt", "Flash Cannon", "Mirror Coat", "Zap Cannon"]},
      {"species": "Electrode", "level": 61, "ability": "Static", "held": "—", "nature": "Mild", "moves": ["Double Team", "Thunder Wave", "Thunderbolt", "Hidden Power"]},
      {"species": "Ampharos", "level": 59, "held": "—", "nature": "Calm", "moves": ["Thunderbolt", "Focus Blast", "Fire Punch", "Signal Beam"], "ability": "Static"},
      {"species": "Electivire", "level": 61, "ability": "Vital Spirit", "held": "—", "nature": "Relaxed", "moves": ["Thunder Punch", "Ice Punch", "Earthquake", "Cross Chop"]},
      {"species": "Jolteon", "level": 60, "ability": "Quick Feet", "held": "—", "nature": "Relaxed", "moves": ["Thunderbolt", "Shadow Ball", "Thunder Wave", "Swagger"]},
      {"species": "Raichu", "level": 63, "ability": "Lightning Rod", "held": "Sitrus Berry", "nature": "Calm", "moves": ["Thunderbolt", "Surf", "Focus Blast", "Nasty Plot"]},
    ]},
  ]},
  { "name": "Janine", "title": "Gym Leader 12", "badge": "Soul Badge", "location": "Fuchsia City", "type": "Poison", "postgame": true, "teams": [
    { "team": [
      {"species": "Ariados", "level": 58, "ability": "Sniper", "held": "—", "nature": "Quiet", "moves": ["Bug Bite", "Agility", "Spider Web", "Baton Pass"]},
      {"species": "Weezing", "level": 60, "ability": "Levitate", "held": "—", "nature": "Jolly", "moves": ["Flamethrower", "Thunderbolt", "Will-O-Wisp", "Pain Split"]},
      {"species": "Toxicroak", "level": 58, "ability": "Dry Skin", "held": "—", "nature": "Modest", "moves": ["Cross Chop", "Poison Jab", "Stone Edge", "Sucker Punch"]},
      {"species": "Qwilfish", "level": 60, "ability": "Intimidate", "held": "—", "nature": "Bold", "moves": ["Surf", "Poison Jab", "Thunder Wave", "Aqua Jet"]},
      {"species": "Drapion", "level": 58, "ability": "Sniper", "held": "Sitrus Berry", "nature": "Relaxed", "moves": ["Cross Poison", "Earthquake", "Crunch", "Aqua Tail"]},
      {"species": "Venomoth", "level": 64, "ability": "Tinted Lens", "held": "Sitrus Berry", "nature": "Naive", "moves": ["Psychic", "Bug Buzz", "Sleep Powder", "Giga Drain"]},
    ]},
  ]},
  { "name": "Erika", "title": "Gym Leader 13", "badge": "Rainbow Badge", "location": "Celadon City", "type": "Grass", "postgame": true, "teams": [
    { "team": [
      {"species": "Jumpluff", "level": 62, "ability": "Chlorophyll", "held": "Heat Rock", "nature": "Quiet", "moves": ["U-turn", "Leech Seed", "Sunny Day", "Giga Drain"]},
      {"species": "Meganium", "level": 60, "ability": "Overgrow", "held": "Power Herb", "nature": "Relaxed", "moves": ["Reflect", "Light Screen", "Solar Beam", "Toxic"]},
      {"species": "Victreebel", "level": 63, "ability": "Chlorophyll", "held": "—", "nature": "Lonely", "moves": ["Leaf Blade", "Synthesis", "Sludge Bomb", "Weather Ball"]},
      {"species": "Bellossom", "level": 63, "ability": "Chlorophyll", "held": "Sitrus Berry", "nature": "Docile", "moves": ["Petal Dance", "Synthesis", "Teeter Dance", "Flash"]},
      {"species": "Leafeon", "level": 60, "ability": "Leaf Guard", "held": "—", "nature": "Gentle", "moves": ["Seed Bomb", "Swords Dance", "X-Scissor", "Aerial Ace"]},
      {"species": "Tangrowth", "level": 65, "ability": "Chlorophyll", "held": "—", "nature": "Gentle", "moves": ["Power Whip", "Earthquake", "Focus Blast", "Sleep Powder"]},
    ]},
  ]},
  { "name": "Sabrina", "title": "Gym Leader 14", "badge": "Marsh Badge", "location": "Saffron City", "type": "Psychic", "postgame": true, "teams": [
    { "team": [
      {"species": "Gallade", "level": 63, "ability": "Steadfast", "held": "—", "nature": "Modest", "moves": ["Close Combat", "Leaf Blade", "Psycho Cut", "Skill Swap"]},
      {"species": "Medicham", "level": 62, "ability": "Pure Power", "held": "—", "nature": "Rash", "moves": ["High Jump Kick", "Zen Headbutt", "Fake Out", "Bullet Punch"]},
      {"species": "Mr. Mime", "level": 63, "ability": "Filter", "held": "—", "nature": "Relaxed", "moves": ["Nasty Plot", "Psychic", "Thunderbolt", "Focus Blast"]},
      {"species": "Hypno", "level": 61, "ability": "Insomnia", "held": "—", "nature": "Relaxed", "moves": ["Nasty Plot", "Psychic", "Grass Knot", "Baton Pass"]},
      {"species": "Wobbuffet", "level": 63, "ability": "Shadow Tag", "held": "—", "nature": "Impish", "moves": ["Encore", "Counter", "Mirror Coat", "Safeguard"]},
      {"species": "Alakazam", "level": 66, "ability": "Magic Guard", "held": "Sitrus Berry", "nature": "Hardy", "moves": ["Psychic", "Calm Mind", "Focus Blast", "Signal Beam"]},
    ]},
  ]},
  { "name": "Blaine", "title": "Gym Leader 15", "badge": "Volcano Badge", "location": "Seafoam Islands", "type": "Fire", "postgame": true, "teams": [
    { "team": [
      {"species": "Rapidash", "level": 66, "ability": "Flash Fire", "held": "White Herb", "nature": "Calm", "moves": ["Sunny Day", "Solar Beam", "Overheat", "Megahorn"]},
      {"species": "Ninetales", "level": 65, "ability": "Drought", "held": "White Herb", "nature": "Hardy", "moves": ["Solar Beam", "Overheat", "Confuse Ray", "Dark Pulse"]},
      {"species": "Magcargo", "level": 66, "ability": "Flame Body", "held": "White Herb", "nature": "Rash", "moves": ["Earth Power", "Recover", "Solar Beam", "Overheat"]},
      {"species": "Camerupt", "level": 65, "ability": "Solid Rock", "held": "White Herb", "nature": "Rash", "moves": ["Overheat", "Earthquake", "Solar Beam", "Stone Edge"]},
      {"species": "Arcanine", "level": 66, "ability": "Intimidate", "held": "White Herb", "nature": "Bashful", "moves": ["Flare Blitz", "Thunder Fang", "Overheat", "Protect"]},
      {"species": "Magmortar", "level": 68, "ability": "Flame Body", "held": "White Herb", "nature": "Modest", "moves": ["Lava Plume", "Overheat", "Thunderbolt", "Solar Beam"]},
    ]},
  ]},
  { "name": "Blue", "title": "Gym Leader 16", "badge": "Earth Badge", "location": "Viridian City", "type": "Mixed", "postgame": true, "teams": [
    { "team": [
      {"species": "Nidoqueen", "level": 68, "ability": "Poison Point", "held": "—", "nature": "Hardy", "moves": ["Earthquake", "Roar", "Crunch", "Toxic Spikes"]},
      {"species": "Gyarados", "level": 66, "ability": "Intimidate", "held": "—", "nature": "Relaxed", "moves": ["Earthquake", "Aqua Tail", "Dragon Dance", "Bounce"]},
      {"species": "Rhyperior", "level": 68, "ability": "Solid Rock", "held": "—", "nature": "Serious", "moves": ["Megahorn", "Stone Edge", "Thunder Fang", "Earthquake"]},
      {"species": "Exeggutor", "level": 66, "held": "—", "nature": "Naughty", "moves": ["Leaf Storm", "Trick Room", "Psychic", "Sleep Powder"], "ability": "Chlorophyll"},
      {"species": "Machamp", "level": 68, "ability": "No Guard", "held": "—", "nature": "Relaxed", "moves": ["Dynamic Punch", "Ice Punch", "Stone Edge", "Fire Punch"]},
      {"species": "Tyranitar", "level": 70, "ability": "Sand Stream", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Stone Edge", "Crunch", "Earthquake", "Thunder"]},
    ]},
  ]},
  { "name": "Red", "title": "Pokémon Trainer", "badge": "—", "location": "Mt. Silver", "type": "Mixed", "postgame": true, "teams": [
    { "team": [
      {"species": "Pikachu", "level": 94, "ability": "Static", "held": "Light Ball", "nature": "Hardy", "moves": ["Endure", "Endeavor", "Thunder", "Grass Knot"]},
      {"species": "Venusaur", "level": 90, "ability": "Overgrow", "held": "Occa Berry", "nature": "Adamant", "moves": ["Swords Dance", "Power Whip", "Earthquake", "Sleep Powder"]},
      {"species": "Charizard", "level": 90, "ability": "Blaze", "held": "Passho Berry", "nature": "Rash", "moves": ["Fire Blast", "Focus Blast", "Air Slash", "Dragon Pulse"]},
      {"species": "Blastoise", "level": 90, "ability": "Torrent", "held": "Rindo Berry", "nature": "Calm", "moves": ["Signal Beam", "Hydro Pump", "Blizzard", "Fake Out"]},
      {"species": "Espeon", "level": 88, "ability": "Synchronize", "held": "Light Clay", "nature": "Relaxed", "moves": ["Psychic", "Grass Knot", "Reflect", "Shadow Ball"]},
      {"species": "Snorlax", "level": 88, "ability": "Immunity", "held": "Chesto Berry", "nature": "Docile", "moves": ["Rest", "Sleep Talk", "Body Slam", "Crunch"]},
    ]},
  ]},
  { "name": "Will", "title": "Elite Four 1, round 2", "badge": "—", "location": "Pokémon League", "type": "Psychic", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Exeggutor", "level": 78, "ability": "Chlorophyll", "held": "White Herb", "nature": "Jolly", "moves": ["Sleep Powder", "Psychic", "Trick Room", "Leaf Storm"]},
      {"species": "Bronzong", "level": 78, "ability": "Levitate", "held": "Light Clay", "nature": "Bold", "moves": ["Psychic", "Earthquake", "Light Screen", "Reflect"]},
      {"species": "Gardevoir", "level": 80, "ability": "Trace", "held": "—", "nature": "Serious", "moves": ["Focus Blast", "Will-O-Wisp", "Psychic", "Thunderbolt"]},
      {"species": "Slowbro", "level": 80, "ability": "Own Tempo", "held": "—", "nature": "Lonely", "moves": ["Trick Room", "Surf", "Flamethrower", "Psychic"]},
      {"species": "Jynx", "level": 78, "ability": "Filter", "held": "—", "nature": "Hasty", "moves": ["Lovely Kiss", "Ice Beam", "Psychic", "Focus Blast"]},
      {"species": "Xatu", "level": 81, "ability": "Early Bird", "held": "Sitrus Berry", "nature": "Careful", "moves": ["Heat Wave", "Air Cutter", "Psychic", "Thunder Wave"]},
    ]},
  ]},
  { "name": "Koga", "title": "Elite Four 2, round 2", "badge": "—", "location": "Pokémon League", "type": "Poison", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Toxicroak", "level": 78, "ability": "Anticipation", "held": "—", "nature": "Hardy", "moves": ["Cross Chop", "Poison Jab", "Ice Punch", "Sucker Punch"]},
      {"species": "Skuntank", "level": 78, "ability": "Aftermath", "held": "—", "nature": "Careful", "moves": ["Explosion", "Sucker Punch", "Poison Jab", "Frustration"]},
      {"species": "Muk", "level": 80, "ability": "Sticky Hold", "held": "Black Sludge", "nature": "Mild", "moves": ["Pain Split", "Payback", "Gunk Shot", "Ice Punch"]},
      {"species": "Swalot", "level": 80, "ability": "Sticky Hold", "held": "Leftovers", "nature": "Lonely", "moves": ["Rest", "Sleep Talk", "Sludge Bomb", "Earthquake"]},
      {"species": "Venomoth", "level": 78, "ability": "Tinted Lens", "held": "—", "nature": "Careful", "moves": ["Bug Buzz", "Psychic", "U-turn", "Sleep Powder"]},
      {"species": "Crobat", "level": 81, "ability": "Anticipation", "held": "Sitrus Berry", "nature": "Relaxed", "moves": ["Brave Bird", "Cross Poison", "U-turn", "Heat Wave"]},
    ]},
  ]},
  { "name": "Bruno", "title": "Elite Four 3, round 2", "badge": "—", "location": "Pokémon League", "type": "Fighting", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Hitmontop", "level": 78, "ability": "Technician", "held": "—", "nature": "Lonely", "moves": ["Fake Out", "Close Combat", "Mach Punch", "Stone Edge"]},
      {"species": "Hitmonlee", "level": 78, "ability": "Reckless", "held": "—", "nature": "Sassy", "moves": ["High Jump Kick", "Stone Edge", "Blaze Kick", "Mach Punch"]},
      {"species": "Infernape", "level": 80, "ability": "Iron Fist", "held": "White Herb", "nature": "Lax", "moves": ["Close Combat", "Grass Knot", "Stone Edge", "Overheat"]},
      {"species": "Lucario", "level": 80, "ability": "Inner Focus", "held": "—", "nature": "Naughty", "moves": ["Close Combat", "Crunch", "Ice Punch", "Extreme Speed"]},
      {"species": "Hitmonchan", "level": 78, "ability": "Iron Fist", "held": "—", "nature": "Docile", "moves": ["Close Combat", "Ice Punch", "Mach Punch", "Thunder Punch"]},
      {"species": "Machamp", "level": 81, "ability": "No Guard", "held": "Sitrus Berry", "nature": "Lax", "moves": ["Dynamic Punch", "Payback", "Stone Edge", "Bullet Punch"]},
    ]},
  ]},
  { "name": "Karen", "title": "Elite Four 4, round 2", "badge": "—", "location": "Pokémon League", "type": "Dark", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Weavile", "level": 78, "ability": "Pressure", "held": "Focus Sash", "nature": "Hardy", "moves": ["Ice Punch", "Fake Out", "Low Kick", "Night Slash"]},
      {"species": "Shiftry", "level": 78, "ability": "Early Bird", "held": "—", "nature": "Rash", "moves": ["Sucker Punch", "Seed Bomb", "Low Kick", "Explosion"]},
      {"species": "Honchkrow", "level": 80, "ability": "Super Luck", "held": "White Herb", "nature": "Naughty", "moves": ["Brave Bird", "Thunder Wave", "Superpower", "Sucker Punch"]},
      {"species": "Umbreon", "level": 80, "ability": "Magic Guard", "held": "Sitrus Berry", "nature": "Brave", "moves": ["Payback", "Yawn", "Curse", "Wish"]},
      {"species": "Absol", "level": 78, "ability": "Super Luck", "held": "—", "nature": "Calm", "moves": ["Sucker Punch", "Psycho Cut", "Stone Edge", "Thunder Wave"]},
      {"species": "Houndoom", "level": 81, "ability": "Flash Fire", "held": "Sitrus Berry", "nature": "Quirky", "moves": ["Nasty Plot", "Fire Blast", "Dark Pulse", "Hidden Power"]},
    ]},
  ]},
  { "name": "Lance", "title": "Champion, round 2", "badge": "—", "location": "Pokémon League", "type": "Dragon", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Gyarados", "level": 84, "ability": "Intimidate", "held": "Life Orb", "nature": "Hardy", "moves": ["Aqua Tail", "Earthquake", "Stone Edge", "Bounce"]},
      {"species": "Garchomp", "level": 80, "ability": "Sand Veil", "held": "—", "nature": "Quirky", "moves": ["Earthquake", "Dragon Claw", "Fire Blast", "Stone Edge"]},
      {"species": "Tyranitar", "level": 82, "ability": "Sand Stream", "held": "White Herb", "nature": "Mild", "moves": ["Stone Edge", "Crunch", "Fire Blast", "Superpower"]},
      {"species": "Flygon", "level": 84, "ability": "Levitate", "held": "Yache Berry", "nature": "Mild", "moves": ["Outrage", "Earthquake", "U-turn", "Thunder Punch"]},
      {"species": "Charizard", "level": 84, "ability": "Blaze", "held": "White Herb", "nature": "Calm", "moves": ["Sunny Day", "Overheat", "Air Slash", "Focus Blast"]},
      {"species": "Dragonite", "level": 88, "ability": "Inner Focus", "held": "Sitrus Berry", "nature": "Timid", "moves": ["Agility", "Outrage", "Earthquake", "Fire Blast"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Pokémon League", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "starter": "Totodile", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Honchkrow", "level": 77, "ability": "Insomnia", "held": "—", "nature": "Lonely", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Superpower"]},
      {"species": "Alakazam", "level": 76, "ability": "Synchronize", "held": "—", "nature": "Mild", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 76, "ability": "Levitate", "held": "—", "nature": "Timid", "moves": ["Shadow Ball", "Thunderbolt", "Hypnosis", "Focus Blast"]},
      {"species": "Kingdra", "level": 77, "ability": "Swift Swim", "held": "—", "nature": "Timid", "moves": ["Hydro Pump", "Blizzard", "Dragon Pulse", "Yawn"]},
      {"species": "Magmortar", "level": 77, "ability": "Flame Body", "held": "—", "nature": "Docile", "moves": ["Fire Blast", "Thunderbolt", "Psychic", "Focus Blast"]},
      {"species": "Meganium", "level": 78, "ability": "Overgrow", "held": "—", "nature": "Gentle", "moves": ["Seed Bomb", "Reflect", "Toxic", "Synthesis"]},
    ]},
    { "starter": "Chikorita", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Honchkrow", "level": 77, "ability": "Insomnia", "held": "—", "nature": "Serious", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Superpower"]},
      {"species": "Alakazam", "level": 76, "ability": "Synchronize", "held": "—", "nature": "Brave", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 76, "ability": "Levitate", "held": "—", "nature": "Gentle", "moves": ["Shadow Ball", "Thunderbolt", "Hypnosis", "Focus Blast"]},
      {"species": "Kingdra", "level": 77, "ability": "Swift Swim", "held": "—", "nature": "Docile", "moves": ["Hydro Pump", "Blizzard", "Dragon Pulse", "Yawn"]},
      {"species": "Electivire", "level": 77, "ability": "Motor Drive", "held": "—", "nature": "Docile", "moves": ["Thunder", "Ice Punch", "Flamethrower", "Brick Break"]},
      {"species": "Typhlosion", "level": 78, "ability": "Blaze", "held": "—", "nature": "Lax", "moves": ["Eruption", "Focus Blast", "Earthquake", "Fire Blast"]},
    ]},
    { "starter": "Cyndaquil", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Honchkrow", "level": 77, "ability": "Insomnia", "held": "—", "nature": "Careful", "moves": ["Drill Peck", "Sucker Punch", "Thunder Wave", "Superpower"]},
      {"species": "Alakazam", "level": 76, "ability": "Synchronize", "held": "—", "nature": "Relaxed", "moves": ["Psychic", "Shadow Ball", "Energy Ball", "Focus Blast"]},
      {"species": "Gengar", "level": 76, "ability": "Levitate", "held": "—", "nature": "Lonely", "moves": ["Shadow Ball", "Thunderbolt", "Hypnosis", "Focus Blast"]},
      {"species": "Magmortar", "level": 77, "ability": "Flame Body", "held": "—", "nature": "Sassy", "moves": ["Fire Blast", "Thunderbolt", "Psychic", "Focus Blast"]},
      {"species": "Electivire", "level": 77, "ability": "Motor Drive", "held": "—", "nature": "Quiet", "moves": ["Thunder", "Ice Punch", "Flamethrower", "Brick Break"]},
      {"species": "Feraligatr", "level": 78, "ability": "Torrent", "held": "—", "nature": "Mild", "moves": ["Aqua Tail", "Ice Fang", "Crunch", "Swords Dance"]},
    ]},
  ]},
  { "name": "Clair", "title": "Dragon's Den", "badge": "—", "location": "Dragon's Den", "type": "Dragon", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Gyarados", "level": 76, "ability": "Intimidate", "held": "—", "nature": "Relaxed", "moves": ["Dragon Dance", "Stone Edge", "Earthquake", "Waterfall"]},
      {"species": "Salamence", "level": 76, "ability": "Intimidate", "held": "—", "nature": "Hasty", "moves": ["Outrage", "Hydro Pump", "Draco Meteor", "Dragon Pulse"]},
      {"species": "Kingdra", "level": 78, "ability": "Sniper", "held": "—", "nature": "Adamant", "moves": ["Dragon Dance", "Waterfall", "Outrage", "Draco Meteor"]},
    ]},
  ]},
  { "name": "Lance", "title": "Dragon's Den", "badge": "—", "location": "Dragon's Den", "type": "Dragon", "postgame": true, "optional": true, "teams": [
    { "team": [
      {"species": "Charizard", "level": 84, "ability": "Blaze", "held": "—", "nature": "Quiet", "moves": ["Sunny Day", "Fire Blast", "Air Slash", "Overheat"]},
      {"species": "Flygon", "level": 84, "ability": "Levitate", "held": "—", "nature": "Jolly", "moves": ["Outrage", "Earthquake", "U-turn", "Thunder Punch"]},
      {"species": "Dragonite", "level": 88, "ability": "Inner Focus", "held": "—", "nature": "Mild", "moves": ["Agility", "Outrage", "Earthquake", "Fire Blast"]},
    ]},
  ]},
  { "name": "Silver", "title": "Rival", "badge": "—", "location": "Dragon's Den", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "starter": "Totodile", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Meganium", "level": 78, "ability": "Overgrow", "held": "—", "nature": "Relaxed", "moves": ["Seed Bomb", "Reflect", "Toxic", "Synthesis"]},
      {"species": "Kingdra", "level": 77, "ability": "Swift Swim", "held": "—", "nature": "Serious", "moves": ["Hydro Pump", "Blizzard", "Dragon Pulse", "Yawn"]},
      {"species": "Magmortar", "level": 77, "ability": "Flame Body", "held": "—", "nature": "Quiet", "moves": ["Fire Blast", "Thunderbolt", "Psychic", "Focus Blast"]},
    ]},
    { "starter": "Chikorita", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Typhlosion", "level": 78, "ability": "Blaze", "held": "—", "nature": "Calm", "moves": ["Eruption", "Focus Blast", "Earthquake", "Fire Blast"]},
      {"species": "Kingdra", "level": 77, "ability": "Swift Swim", "held": "—", "nature": "Quiet", "moves": ["Hydro Pump", "Blizzard", "Dragon Pulse", "Yawn"]},
      {"species": "Electivire", "level": 77, "ability": "Motor Drive", "held": "—", "nature": "Quirky", "moves": ["Thunder", "Ice Punch", "Flamethrower", "Brick Break"]},
    ]},
    { "starter": "Cyndaquil", "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Feraligatr", "level": 78, "ability": "Torrent", "held": "—", "nature": "Bashful", "moves": ["Aqua Tail", "Ice Fang", "Crunch", "Swords Dance"]},
      {"species": "Electivire", "level": 77, "ability": "Motor Drive", "held": "—", "nature": "Adamant", "moves": ["Thunder", "Ice Punch", "Flamethrower", "Brick Break"]},
      {"species": "Magmortar", "level": 77, "ability": "Flame Body", "held": "—", "nature": "Bold", "moves": ["Fire Blast", "Thunderbolt", "Psychic", "Focus Blast"]},
    ]},
  ]},
  { "name": "???", "title": "Post-game challenge", "badge": "—", "location": "Cerulean Cave", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Lugia", "level": 100, "ability": "Pressure", "held": "Life Orb", "nature": "Serious", "moves": ["Aeroblast", "Roost", "Reflect", "Toxic"]},
      {"species": "Ho-Oh", "level": 100, "ability": "Pressure", "held": "Life Orb", "nature": "Careful", "moves": ["Sacred Fire", "Earthquake", "Brave Bird", "Roost"]},
      {"species": "Mewtwo", "level": 100, "ability": "Pressure", "held": "Life Orb", "nature": "Serious", "moves": ["Aura Sphere", "Ice Beam", "Recover", "Psychic"]},
    ]},
  ]},
  { "name": "Falkner", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Flying", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Fearow", "level": 68, "ability": "Keen Eye", "held": "—", "nature": "Naive", "moves": ["Drill Peck", "Frustration", "Mirror Move", "U-turn"]},
      {"species": "Pelipper", "level": 64, "ability": "Keen Eye", "held": "—", "nature": "Lonely", "moves": ["Hydro Pump", "Shock Wave", "Ice Beam", "Roost"]},
      {"species": "Swellow", "level": 68, "ability": "Guts", "held": "Flame Orb", "nature": "Jolly", "moves": ["Protect", "Facade", "Brave Bird", "U-turn"]},
      {"species": "Noctowl", "level": 66, "ability": "Insomnia", "held": "—", "nature": "Lax", "moves": ["Hypnosis", "Air Slash", "Extrasensory", "Roost"]},
      {"species": "Staraptor", "level": 70, "ability": "Intimidate", "held": "—", "nature": "Serious", "moves": ["Close Combat", "U-turn", "Frustration", "Brave Bird"]},
      {"species": "Pidgeot", "level": 72, "ability": "Keen Eye", "held": "Sitrus Berry", "nature": "Naive", "moves": ["Brave Bird", "Frustration", "Feather Dance", "Heat Wave"]},
    ]},
  ]},
  { "name": "Bugsy", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Bug", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Yanmega", "level": 70, "ability": "Tinted Lens", "held": "—", "nature": "Lax", "moves": ["Bug Buzz", "Air Slash", "Psychic", "Protect"]},
      {"species": "Scizor", "level": 72, "ability": "Technician", "held": "Sitrus Berry", "nature": "Jolly", "moves": ["Bullet Punch", "Bug Bite", "Swords Dance", "Superpower"]},
      {"species": "Heracross", "level": 68, "ability": "Guts", "held": "Damp Rock", "nature": "Brave", "moves": ["Close Combat", "Megahorn", "Stone Edge", "Rain Dance"]},
      {"species": "Masquerain", "level": 70, "ability": "Levitate", "held": "—", "nature": "Hasty", "moves": ["Hydro Pump", "Ice Beam", "Air Slash", "Bug Buzz"]},
      {"species": "Vespiquen", "level": 68, "held": "—", "nature": "Quiet", "moves": ["Attack Order", "Defend Order", "Heal Order", "Swagger"]},
      {"species": "Pinsir", "level": 69, "ability": "Mold Breaker", "held": "—", "nature": "Mild", "moves": ["Close Combat", "X-Scissor", "Swords Dance", "Earthquake"]},
    ]},
  ]},
  { "name": "Whitney", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Normal", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Stantler", "level": 71, "ability": "Intimidate", "held": "—", "nature": "Lax", "moves": ["Thrash", "Earthquake", "Sucker Punch", "Megahorn"]},
      {"species": "Lopunny", "level": 69, "ability": "Limber", "held": "—", "nature": "Brave", "moves": ["Attract", "Baton Pass", "Agility", "Substitute"]},
      {"species": "Blissey", "level": 69, "ability": "Natural Cure", "held": "—", "nature": "Relaxed", "moves": ["Soft-Boiled", "Ice Beam", "Flamethrower", "Thunder Wave"]},
      {"species": "Togekiss", "level": 70, "ability": "Hustle", "held": "—", "nature": "Quiet", "moves": ["Aura Sphere", "Flamethrower", "Air Slash", "Psychic"]},
      {"species": "Clefable", "level": 72, "ability": "Magic Guard", "held": "Life Orb", "nature": "Calm", "moves": ["Gravity", "Blizzard", "Thunder", "Fire Blast"]},
      {"species": "Miltank", "level": 73, "ability": "Scrappy", "held": "Lum Berry", "nature": "Gentle", "moves": ["Milk Drink", "Attract", "Body Slam", "Earthquake"]},
    ]},
  ]},
  { "name": "Morty", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Ghost", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Drifblim", "level": 72, "ability": "Unburden", "held": "Sitrus Berry", "nature": "Quirky", "moves": ["Shadow Ball", "Air Cutter", "Thunderbolt", "Pain Split"]},
      {"species": "Banette", "level": 70, "ability": "Frisk", "held": "—", "nature": "Quirky", "moves": ["Shadow Claw", "Trick Room", "Destiny Bond", "Thunder"]},
      {"species": "Dusknoir", "level": 68, "held": "—", "nature": "Timid", "moves": ["Earthquake", "Will-O-Wisp", "Shadow Punch", "Pain Split"]},
      {"species": "Mismagius", "level": 72, "held": "—", "nature": "Quiet", "moves": ["Nasty Plot", "Shadow Ball", "Thunderbolt", "Psychic"]},
      {"species": "Spiritomb", "level": 70, "held": "—", "nature": "Timid", "moves": ["Pain Split", "Toxic", "Protect", "Torment"]},
      {"species": "Gengar", "level": 74, "held": "Sitrus Berry", "nature": "Sassy", "moves": ["Hypnosis", "Shadow Ball", "Thunder", "Focus Blast"]},
    ]},
  ]},
  { "name": "Chuck", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Fighting", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Hariyama", "level": 73, "ability": "Thick Fat", "held": "—", "nature": "Naughty", "moves": ["Fake Out", "Stone Edge", "Cross Chop", "Bullet Punch"]},
      {"species": "Primeape", "level": 73, "ability": "Anger Point", "held": "—", "nature": "Rash", "moves": ["Cross Chop", "Thunder Punch", "Aerial Ace", "Stone Edge"]},
      {"species": "Breloom", "level": 70, "ability": "Poison Heal", "held": "Toxic Orb", "nature": "Brave", "moves": ["Spore", "Seed Bomb", "Mach Punch", "Sky Uppercut"]},
      {"species": "Medicham", "level": 70, "held": "—", "nature": "Quiet", "moves": ["High Jump Kick", "Fake Out", "Zen Headbutt", "Power Trick"]},
      {"species": "Blaziken", "level": 72, "ability": "Speed Boost", "held": "Sitrus Berry", "nature": "Adamant", "moves": ["Flare Blitz", "Low Kick", "Thunder Punch", "Stone Edge"]},
      {"species": "Poliwrath", "level": 75, "ability": "Damp", "held": "Payapa Berry", "nature": "Impish", "moves": ["Hypnosis", "Focus Punch", "Surf", "Ice Punch"]},
    ]},
  ]},
  { "name": "Jasmine", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Steel", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Metagross", "level": 72, "ability": "Clear Body", "held": "—", "nature": "Naive", "moves": ["Earthquake", "Meteor Mash", "Zen Headbutt", "Thunder Punch"]},
      {"species": "Magnezone", "level": 74, "ability": "Magnet Pull", "held": "Damp Rock", "nature": "Sassy", "moves": ["Thunder", "Magnet Rise", "Flash Cannon", "Rain Dance"]},
      {"species": "Empoleon", "level": 68, "ability": "Torrent", "held": "Damp Rock", "nature": "Serious", "moves": ["Hydro Pump", "Grass Knot", "Rain Dance", "Ice Beam"]},
      {"species": "Skarmory", "level": 70, "ability": "Keen Eye", "held": "—", "nature": "Naughty", "moves": ["X-Scissor", "Brave Bird", "Spikes", "Roost"]},
      {"species": "Aggron", "level": 68, "ability": "Rock Head", "held": "Focus Sash", "nature": "Gentle", "moves": ["Head Smash", "Earthquake", "Metal Burst", "Dragon Claw"]},
      {"species": "Steelix", "level": 78, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Gentle", "moves": ["Earthquake", "Stone Edge", "Iron Tail", "Screech"]},
    ]},
  ]},
  { "name": "Pryce", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Ice", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Abomasnow", "level": 72, "ability": "Snow Warning", "held": "—", "nature": "Impish", "moves": ["Blizzard", "Wood Hammer", "Focus Blast", "Ice Shard"]},
      {"species": "Dewgong", "level": 74, "ability": "Thick Fat", "held": "Chesto Berry", "nature": "Mild", "moves": ["Sleep Talk", "Blizzard", "Surf", "Rest"]},
      {"species": "Lapras", "level": 74, "ability": "Water Absorb", "held": "Sitrus Berry", "nature": "Modest", "moves": ["Perish Song", "Blizzard", "Thunderbolt", "Surf"]},
      {"species": "Walrein", "level": 70, "ability": "Ice Body", "held": "—", "nature": "Naive", "moves": ["Rock Slide", "Earthquake", "Curse", "Ice Shard"]},
      {"species": "Cloyster", "level": 72, "ability": "Skill Link", "held": "—", "nature": "Naive", "moves": ["Toxic Spikes", "Clamp", "Icicle Spear", "Rock Blast"]},
      {"species": "Mamoswine", "level": 76, "ability": "Snow Cloak", "held": "White Herb", "nature": "Jolly", "moves": ["Earthquake", "Ice Shard", "Stone Edge", "Superpower"]},
    ]},
  ]},
  { "name": "Clair", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Dragon", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Dragonair", "level": 72, "ability": "Shed Skin", "held": "—", "nature": "Jolly", "moves": ["Thunder Wave", "Extreme Speed", "Outrage", "Swagger"]},
      {"species": "Gyarados", "level": 76, "ability": "Intimidate", "held": "Wacan Berry", "nature": "Rash", "moves": ["Dragon Dance", "Stone Edge", "Waterfall", "Earthquake"]},
      {"species": "Aerodactyl", "level": 72, "ability": "Pressure", "held": "—", "nature": "Hasty", "moves": ["Stone Edge", "Earthquake", "Roost", "Torment"]},
      {"species": "Salamence", "level": 76, "held": "Sitrus Berry", "nature": "Brave", "moves": ["Outrage", "Hydro Pump", "Draco Meteor", "Dragon Pulse"]},
      {"species": "Altaria", "level": 74, "ability": "Cloud Nine", "held": "—", "nature": "Sassy", "moves": ["Dragon Dance", "Roost", "Outrage", "Earthquake"]},
      {"species": "Kingdra", "level": 78, "ability": "Sniper", "held": "White Herb", "nature": "Quirky", "moves": ["Dragon Dance", "Waterfall", "Outrage", "Draco Meteor"]},
    ]},
  ]},
  { "name": "Brock", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Rock", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Rampardos", "level": 69, "ability": "Mold Breaker", "held": "—", "nature": "Modest", "moves": ["Head Smash", "Zen Headbutt", "Avalanche", "Earthquake"]},
      {"species": "Sudowoodo", "level": 71, "ability": "Rock Head", "held": "—", "nature": "Jolly", "moves": ["Hammer Arm", "Wood Hammer", "Stone Edge", "Explosion"]},
      {"species": "Probopass", "level": 66, "ability": "Magnet Pull", "held": "—", "nature": "Rash", "moves": ["Stone Edge", "Magnet Rise", "Thunderbolt", "Earth Power"]},
      {"species": "Omastar", "level": 71, "ability": "Shell Armor", "held": "—", "nature": "Careful", "moves": ["Tickle", "Hydro Pump", "Ice Beam", "Protect"]},
      {"species": "Kabutops", "level": 71, "ability": "Battle Armor", "held": "—", "nature": "Serious", "moves": ["Swords Dance", "Waterfall", "Stone Edge", "Aqua Jet"]},
      {"species": "Steelix", "level": 73, "ability": "Sturdy", "held": "Sitrus Berry", "nature": "Adamant", "moves": ["Stone Edge", "Earthquake", "Swagger", "Toxic"]},
    ]},
  ]},
  { "name": "Misty", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Water", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Politoed", "level": 68, "ability": "Drizzle", "held": "—", "nature": "Hasty", "moves": ["Rain Dance", "Hydro Pump", "Blizzard", "Psychic"]},
      {"species": "Milotic", "level": 72, "ability": "Cute Charm", "held": "—", "nature": "Hasty", "moves": ["Surf", "Ice Beam", "Rest", "Sleep Talk"]},
      {"species": "Gorebyss", "level": 68, "held": "—", "nature": "Rash", "moves": ["Hydro Pump", "Ice Beam", "Psychic", "Earth Power"]},
      {"species": "Lanturn", "level": 68, "ability": "Volt Absorb", "held": "—", "nature": "Quirky", "moves": ["Surf", "Thunder", "Thunder Wave", "Ice Beam"]},
      {"species": "Quagsire", "level": 68, "ability": "Water Absorb", "held": "Rindo Berry", "nature": "Lonely", "moves": ["Curse", "Earthquake", "Waterfall", "Recover"]},
      {"species": "Starmie", "level": 72, "ability": "Natural Cure", "held": "Sitrus Berry", "nature": "Calm", "moves": ["Hydro Pump", "Blizzard", "Thunder", "Psychic"]},
    ]},
  ]},
  { "name": "Lt. Surge", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Electric", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Electrode", "level": 72, "ability": "Static", "held": "—", "nature": "Bashful", "moves": ["Double Team", "Thunder Wave", "Thunderbolt", "Hidden Power"]},
      {"species": "Magnezone", "level": 72, "ability": "Sturdy", "held": "—", "nature": "Relaxed", "moves": ["Thunderbolt", "Flash Cannon", "Mirror Coat", "Hidden Power"]},
      {"species": "Manectric", "level": 70, "ability": "Lightning Rod", "held": "—", "nature": "Brave", "moves": ["Thunderbolt", "Flamethrower", "Magnet Rise", "Signal Beam"]},
      {"species": "Electivire", "level": 72, "ability": "Vital Spirit", "held": "—", "nature": "Modest", "moves": ["Thunder Punch", "Ice Punch", "Earthquake", "Cross Chop"]},
      {"species": "Luxray", "level": 70, "ability": "Intimidate", "held": "—", "nature": "Calm", "moves": ["Thunder", "Crunch", "Fire Fang", "Ice Fang"]},
      {"species": "Raichu", "level": 74, "ability": "Lightning Rod", "held": "Sitrus Berry", "nature": "Adamant", "moves": ["Thunderbolt", "Surf", "Focus Blast", "Grass Knot"]},
    ]},
  ]},
  { "name": "Erika", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Grass", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Jumpluff", "level": 73, "ability": "Chlorophyll", "held": "Heat Rock", "nature": "Lax", "moves": ["U-turn", "Leech Seed", "Sunny Day", "Giga Drain"]},
      {"species": "Roserade", "level": 72, "ability": "Technician", "held": "Power Herb", "nature": "Relaxed", "moves": ["Shadow Ball", "Extrasensory", "Solar Beam", "Sludge Bomb"]},
      {"species": "Victreebel", "level": 75, "ability": "Gluttony", "held": "—", "nature": "Quiet", "moves": ["Leaf Blade", "Synthesis", "Sludge Bomb", "Weather Ball"]},
      {"species": "Bellossom", "level": 75, "ability": "Own Tempo", "held": "Sitrus Berry", "nature": "Sassy", "moves": ["Petal Dance", "Synthesis", "Teeter Dance", "Sleep Powder"]},
      {"species": "Tropius", "level": 73, "ability": "Solar Power", "held": "—", "nature": "Modest", "moves": ["Seed Bomb", "Dragon Dance", "Earthquake", "Aerial Ace"]},
      {"species": "Tangrowth", "level": 76, "ability": "Leaf Guard", "held": "—", "nature": "Calm", "moves": ["Power Whip", "Synthesis", "Focus Blast", "Sleep Powder"]},
    ]},
  ]},
  { "name": "Janine", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Poison", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Toxicroak", "level": 68, "ability": "Dry Skin", "held": "—", "nature": "Quiet", "moves": ["Cross Chop", "Poison Jab", "Stone Edge", "Sucker Punch"]},
      {"species": "Nidoqueen", "level": 66, "ability": "Rivalry", "held": "—", "nature": "Sassy", "moves": ["Earthquake", "Blizzard", "Thunder", "Toxic Spikes"]},
      {"species": "Ariados", "level": 70, "ability": "Insomnia", "held": "—", "nature": "Adamant", "moves": ["Bug Bite", "Agility", "Spider Web", "Baton Pass"]},
      {"species": "Tentacruel", "level": 68, "ability": "Liquid Ooze", "held": "Chesto Berry", "nature": "Adamant", "moves": ["Hydro Pump", "Sludge Bomb", "Toxic Spikes", "Rest"]},
      {"species": "Drapion", "level": 70, "ability": "Sniper", "held": "Sitrus Berry", "nature": "Quiet", "moves": ["Cross Poison", "Earthquake", "Crunch", "Aqua Tail"]},
      {"species": "Venomoth", "level": 72, "ability": "Tinted Lens", "held": "Payapa Berry", "nature": "Gentle", "moves": ["Psychic", "Bug Buzz", "Sleep Powder", "Hidden Power"]},
    ]},
  ]},
  { "name": "Sabrina", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Psychic", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Wobbuffet", "level": 72, "ability": "Shadow Tag", "held": "Custap Berry", "nature": "Quiet", "moves": ["Encore", "Counter", "Mirror Coat", "Destiny Bond"]},
      {"species": "Gallade", "level": 72, "ability": "Steadfast", "held": "—", "nature": "Gentle", "moves": ["Close Combat", "Leaf Blade", "Psycho Cut", "Ice Punch"]},
      {"species": "Espeon", "level": 70, "ability": "Magic Guard", "held": "Sitrus Berry", "nature": "Modest", "moves": ["Psychic", "Grass Knot", "Signal Beam", "Reflect"]},
      {"species": "Mr. Mime", "level": 74, "ability": "Filter", "held": "—", "nature": "Gentle", "moves": ["Nasty Plot", "Psychic", "Thunderbolt", "Focus Blast"]},
      {"species": "Jynx", "level": 70, "ability": "Filter", "held": "—", "nature": "Sassy", "moves": ["Nasty Plot", "Psychic", "Lovely Kiss", "Blizzard"]},
      {"species": "Alakazam", "level": 76, "ability": "Magic Guard", "held": "Tanga Berry", "nature": "Modest", "moves": ["Psychic", "Calm Mind", "Focus Blast", "Signal Beam"]},
    ]},
  ]},
  { "name": "Blaine", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Fire", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Ninetales", "level": 74, "ability": "Drought", "held": "White Herb", "nature": "Careful", "moves": ["Solar Beam", "Overheat", "Confuse Ray", "Dark Pulse"]},
      {"species": "Rapidash", "level": 76, "ability": "Flash Fire", "held": "White Herb", "nature": "Brave", "moves": ["Sunny Day", "Solar Beam", "Overheat", "Megahorn"]},
      {"species": "Torkoal", "level": 72, "held": "White Herb", "nature": "Impish", "moves": ["Earthquake", "Overheat", "Body Slam", "Curse"]},
      {"species": "Camerupt", "level": 72, "ability": "Solid Rock", "held": "White Herb", "nature": "Bold", "moves": ["Overheat", "Earthquake", "Solar Beam", "Stone Edge"]},
      {"species": "Typhlosion", "level": 76, "ability": "Flash Fire", "held": "Sitrus Berry", "nature": "Gentle", "moves": ["Eruption", "Fire Blast", "Focus Blast", "Extrasensory"]},
      {"species": "Magmortar", "level": 78, "ability": "Vital Spirit", "held": "Passho Berry", "nature": "Quiet", "moves": ["Fire Blast", "Psychic", "Thunderbolt", "Solar Beam"]},
    ]},
  ]},
  { "name": "Blue", "title": "Gym Leader rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Gyarados", "level": 78, "ability": "Intimidate", "held": "—", "nature": "Quiet", "moves": ["Earthquake", "Aqua Tail", "Stone Edge", "Ice Fang"]},
      {"species": "Arcanine", "level": 82, "ability": "Intimidate", "held": "Shuca Berry", "nature": "Careful", "moves": ["Flare Blitz", "Extreme Speed", "Will-O-Wisp", "Thunder Fang"]},
      {"species": "Rhyperior", "level": 80, "ability": "Solid Rock", "held": "—", "nature": "Relaxed", "moves": ["Megahorn", "Stone Edge", "Hammer Arm", "Earthquake"]},
      {"species": "Exeggutor", "level": 80, "held": "Sitrus Berry", "nature": "Naive", "moves": ["Explosion", "Sleep Powder", "Psychic", "Wood Hammer"]},
      {"species": "Alakazam", "level": 78, "ability": "Magic Guard", "held": "—", "nature": "Quirky", "moves": ["Psychic", "Thunder Wave", "Focus Blast", "Grass Knot"]},
      {"species": "Tyranitar", "level": 80, "ability": "Battle Armor", "held": "Sitrus Berry", "nature": "Naive", "moves": ["Stone Edge", "Crunch", "Earthquake", "Fire Punch"]},
    ]},
  ]},
  { "name": "Proton", "title": "Team Rocket rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Electrode", "level": 71, "ability": "Aftermath", "held": "—", "nature": "Quiet", "moves": ["Magnet Rise", "Thunder", "Explosion", "Protect"]},
      {"species": "Weezing", "level": 71, "ability": "Levitate", "held": "—", "nature": "Docile", "moves": ["Thunder", "Sludge Bomb", "Fire Blast", "Will-O-Wisp"]},
      {"species": "Cacturne", "level": 68, "ability": "Sand Veil", "held": "—", "nature": "Adamant", "moves": ["Seed Bomb", "Sucker Punch", "Focus Blast", "Thunder Punch"]},
      {"species": "Tauros", "level": 68, "ability": "Intimidate", "held": "—", "nature": "Bashful", "moves": ["Double-Edge", "Zen Headbutt", "Earthquake", "Stone Edge"]},
      {"species": "Camerupt", "level": 68, "ability": "Anger Point", "held": "—", "nature": "Naive", "moves": ["Earth Power", "Fire Blast", "Yawn", "Protect"]},
      {"species": "Crobat", "level": 73, "ability": "Inner Focus", "held": "Sitrus Berry", "nature": "Bold", "moves": ["Toxic", "Protect", "Fly", "Heat Wave"]},
    ]},
  ]},
  { "name": "Petrel", "title": "Team Rocket rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Raticate", "level": 72, "ability": "Hustle", "held": "—", "nature": "Impish", "moves": ["Double-Edge", "Super Fang", "Crunch", "Double Team"]},
      {"species": "Skuntank", "level": 70, "ability": "Stench", "held": "—", "nature": "Rash", "moves": ["Sucker Punch", "Explosion", "Poison Jab", "Frustration"]},
      {"species": "Tangrowth", "level": 68, "ability": "Chlorophyll", "held": "—", "nature": "Quiet", "moves": ["Shock Wave", "Sleep Powder", "Power Whip", "Earthquake"]},
      {"species": "Toxicroak", "level": 72, "ability": "Anticipation", "held": "—", "nature": "Mild", "moves": ["Cross Chop", "Poison Jab", "Aerial Ace", "Stone Edge"]},
      {"species": "Hypno", "level": 73, "ability": "Insomnia", "held": "—", "nature": "Lax", "moves": ["Disable", "Toxic", "Protect", "Psychic"]},
      {"species": "Weezing", "level": 75, "ability": "Levitate", "held": "Sitrus Berry", "nature": "Rash", "moves": ["Flamethrower", "Protect", "Destiny Bond", "Toxic"]},
    ]},
  ]},
  { "name": "Ariana", "title": "Team Rocket rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Jynx", "level": 72, "ability": "Dry Skin", "held": "—", "nature": "Mild", "moves": ["Ice Beam", "Psychic", "Lovely Kiss", "Focus Blast"]},
      {"species": "Vileplume", "level": 74, "ability": "Chlorophyll", "held": "Big Root", "nature": "Impish", "moves": ["Petal Dance", "Sleep Powder", "Drain Punch", "Sludge Bomb"]},
      {"species": "Arbok", "level": 74, "ability": "Intimidate", "held": "Sitrus Berry", "nature": "Jolly", "moves": ["Earthquake", "Gunk Shot", "Thunder Fang", "Ice Fang"]},
      {"species": "Purugly", "level": 72, "ability": "Thick Fat", "held": "—", "nature": "Rash", "moves": ["Body Slam", "Fake Out", "Aerial Ace", "Hypnosis"]},
      {"species": "Milotic", "level": 70, "ability": "Marvel Scale", "held": "—", "nature": "Quiet", "moves": ["Surf", "Mirror Coat", "Blizzard", "Dragon Pulse"]},
      {"species": "Honchkrow", "level": 76, "ability": "Insomnia", "held": "White Herb", "nature": "Careful", "moves": ["Sucker Punch", "Superpower", "Brave Bird", "Heat Wave"]},
    ]},
  ]},
  { "name": "Archer", "title": "Team Rocket rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Zangoose", "level": 77, "ability": "Immunity", "held": "—", "nature": "Docile", "moves": ["Close Combat", "Disable", "Shadow Claw", "Crush Claw"]},
      {"species": "Gyarados", "level": 73, "ability": "Intimidate", "held": "—", "nature": "Timid", "moves": ["Aqua Tail", "Bounce", "Stone Edge", "Earthquake"]},
      {"species": "Drapion", "level": 73, "ability": "Battle Armor", "held": "Sitrus Berry", "nature": "Naughty", "moves": ["Earthquake", "Crunch", "Cross Poison", "Aqua Tail"]},
      {"species": "Scizor", "level": 75, "ability": "Swarm", "held": "—", "nature": "Brave", "moves": ["Bug Bite", "Swords Dance", "Bullet Punch", "Superpower"]},
      {"species": "Machamp", "level": 75, "ability": "Guts", "held": "—", "nature": "Docile", "moves": ["Dynamic Punch", "Earthquake", "Stone Edge", "Payback"]},
      {"species": "Houndoom", "level": 78, "ability": "Intimidate", "held": "Focus Sash", "nature": "Quirky", "moves": ["Fire Blast", "Dark Pulse", "Hidden Power", "Solar Beam"]},
    ]},
  ]},
  { "name": "Giovanni", "title": "Team Rocket rematch", "badge": "—", "location": "Saffron City", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["The trainer list gives species and levels for this fight. Everything else is from the game file alone."], "team": [
      {"species": "Persian", "level": 82, "ability": "Limber", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Hypnosis", "Fake Out", "Slash", "Night Slash"]},
      {"species": "Kangaskhan", "level": 76, "ability": "Early Bird", "held": "—", "nature": "Gentle", "moves": ["Double-Edge", "Low Kick", "Sucker Punch", "Earthquake"]},
      {"species": "Nidoking", "level": 80, "ability": "Poison Point", "held": "—", "nature": "Lax", "moves": ["Earthquake", "Blizzard", "Thunder", "Megahorn"]},
      {"species": "Nidoqueen", "level": 80, "ability": "Poison Point", "held": "—", "nature": "Relaxed", "moves": ["Earthquake", "Avalanche", "Stone Edge", "Shadow Claw"]},
      {"species": "Rhyperior", "level": 76, "ability": "Reckless", "held": "Passho Berry", "nature": "Bashful", "moves": ["Earthquake", "Megahorn", "Stone Edge", "Avalanche"]},
      {"species": "Tyranitar", "level": 80, "ability": "Sand Stream", "held": "—", "nature": "Quirky", "moves": ["Crunch", "Thunderbolt", "Substitute", "Focus Punch"]},
    ]},
  ]},
  { "name": "Steven", "title": "Champion (post-game)", "badge": "—", "location": "Place not documented", "type": "Steel", "postgame": true, "optional": true, "teams": [
    { "notes": ["From the game file alone: the trainer list does not have this fight."], "team": [
      {"species": "Skarmory", "level": 84, "ability": "Keen Eye", "held": "Sharp Beak", "nature": "Bold", "moves": ["X-Scissor", "Brave Bird", "Toxic", "Roost"]},
      {"species": "Bastiodon", "level": 82, "ability": "Sturdy", "held": "Focus Sash", "nature": "Sassy", "moves": ["Metal Burst", "Earthquake", "Protect"]},
      {"species": "Claydol", "level": 80, "ability": "Levitate", "held": "Light Clay", "nature": "Bold", "moves": ["Reflect", "Light Screen", "Earthquake", "Trick Room"]},
      {"species": "Empoleon", "level": 84, "ability": "Torrent", "held": "Petaya Berry", "nature": "Docile", "moves": ["Agility", "Surf", "Substitute", "Ice Beam"]},
      {"species": "Aggron", "level": 84, "ability": "Rock Head", "held": "Chople Berry", "nature": "Hasty", "moves": ["Head Smash", "Low Kick", "Aqua Tail", "Ice Punch"]},
      {"species": "Metagross", "level": 88, "ability": "Iron Fist", "held": "Sitrus Berry", "nature": "Naive", "moves": ["Agility", "Meteor Mash", "Earthquake", "Thunder Punch"]},
    ]},
  ]},
  { "name": "Cynthia", "title": "Champion (post-game)", "badge": "—", "location": "Place not documented", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["From the game file alone: the trainer list does not have this fight."], "team": [
      {"species": "Spiritomb", "level": 84, "ability": "Pressure", "held": "—", "nature": "Relaxed", "moves": ["Nasty Plot", "Dark Pulse", "Psychic", "Silver Wind"]},
      {"species": "Ampharos", "level": 80, "ability": "Static", "held": "Shuca Berry", "nature": "Docile", "moves": ["Discharge", "Focus Blast", "Signal Beam", "Magnet Rise"]},
      {"species": "Milotic", "level": 82, "ability": "Marvel Scale", "held": "—", "nature": "Lax", "moves": ["Recover", "Ice Beam", "Toxic", "Surf"]},
      {"species": "Lucario", "level": 84, "ability": "Inner Focus", "held": "—", "nature": "Jolly", "moves": ["Swords Dance", "Close Combat", "Earthquake", "Ice Punch"]},
      {"species": "Togekiss", "level": 84, "ability": "Serene Grace", "held": "—", "nature": "Bashful", "moves": ["Air Slash", "Aura Sphere", "Nasty Plot", "Thunder Wave"]},
      {"species": "Garchomp", "level": 88, "held": "Sitrus Berry", "nature": "Quirky", "moves": ["Outrage", "Earthquake", "Swords Dance", "Fire Fang"]},
    ]},
  ]},
  { "name": "Eusine", "title": "Mystery Man", "badge": "—", "location": "Place not documented", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "notes": ["From the game file alone: the trainer list does not have this fight."], "team": [
      {"species": "Jumpluff", "level": 71, "ability": "Chlorophyll", "held": "—", "nature": "Careful", "moves": ["Sleep Powder", "Aerial Ace", "Leech Seed", "Substitute"]},
      {"species": "Rotom-Heat", "level": 70, "ability": "Levitate", "held": "—", "nature": "Modest", "moves": ["Thunder", "Shadow Ball", "Overheat", "Will-O-Wisp"]},
      {"species": "Electrode", "level": 71, "ability": "Aftermath", "held": "—", "nature": "Hasty", "moves": ["Screech", "Magnet Rise", "Thunder", "Explosion"]},
      {"species": "Hypno", "level": 70, "ability": "Insomnia", "held": "—", "nature": "Gentle", "moves": ["Reflect", "Light Screen", "Psychic", "Focus Blast"]},
      {"species": "Alakazam", "level": 71, "ability": "Synchronize", "held": "—", "nature": "Lax", "moves": ["Thunder Wave", "Shock Wave", "Psychic", "Energy Ball"]},
      {"species": "Gengar", "level": 73, "ability": "Levitate", "held": "Sitrus Berry", "nature": "Gentle", "moves": ["Shadow Ball", "Focus Blast", "Sludge Bomb", "Thunder"]},
    ]},
  ]},
  { "name": "Lyra / Ethan", "title": "Pokémon Trainer", "badge": "—", "location": "Place not documented", "type": "Mixed", "postgame": true, "optional": true, "teams": [
    { "rival": "Lyra", "notes": ["From the game file alone: the trainer list does not have this fight."], "team": [
      {"species": "Nidoqueen", "level": 69, "ability": "Poison Point", "held": "—", "nature": "Docile", "moves": ["Toxic Spikes", "Earthquake", "Fire Blast", "Super Fang"]},
      {"species": "Ampharos", "level": 69, "ability": "Static", "held": "—", "nature": "Impish", "moves": ["Discharge", "Focus Blast", "Light Screen", "Reflect"]},
      {"species": "Roserade", "level": 70, "ability": "Natural Cure", "held": "White Herb", "nature": "Calm", "moves": ["Leaf Storm", "Hidden Power", "Sleep Powder", "Sludge Bomb"]},
      {"species": "Ninetales", "level": 68, "ability": "Flash Fire", "held": "White Herb", "nature": "Careful", "moves": ["Overheat", "Energy Ball", "Nasty Plot", "Will-O-Wisp"]},
      {"species": "Froslass", "level": 70, "ability": "Levitate", "held": "—", "nature": "Mild", "moves": ["Ice Beam", "Thunderbolt", "Shadow Ball", "Sing"]},
      {"species": "Azumarill", "level": 72, "ability": "Thick Fat", "held": "Sitrus Berry", "nature": "Mild", "moves": ["Aqua Tail", "Aqua Jet", "Double-Edge", "Ice Punch"]},
    ]},
    { "rival": "Ethan", "notes": ["From the game file alone: the trainer list does not have this fight."], "team": [
      {"species": "Nidoking", "level": 69, "ability": "Poison Point", "held": "White Herb", "nature": "Calm", "moves": ["Earthquake", "Ice Beam", "Thunderbolt", "Superpower"]},
      {"species": "Magnezone", "level": 69, "ability": "Magnet Pull", "held": "—", "nature": "Jolly", "moves": ["Discharge", "Flash Cannon", "Light Screen", "Reflect"]},
      {"species": "Tangrowth", "level": 70, "ability": "Chlorophyll", "held": "White Herb", "nature": "Serious", "moves": ["Leaf Storm", "Synthesis", "Sleep Powder", "Earthquake"]},
      {"species": "Arcanine", "level": 68, "ability": "Intimidate", "held": "—", "nature": "Naive", "moves": ["Flare Blitz", "Extreme Speed", "Morning Sun", "Will-O-Wisp"]},
      {"species": "Mamoswine", "level": 70, "ability": "Thick Fat", "held": "White Herb", "nature": "Timid", "moves": ["Earthquake", "Ice Shard", "Stone Edge", "Superpower"]},
      {"species": "Azumarill", "level": 72, "ability": "Thick Fat", "held": "Sitrus Berry", "nature": "Jolly", "moves": ["Aqua Tail", "Aqua Jet", "Double-Edge", "Ice Punch"]},
    ]},
  ]},
]});
GYM_DATA["Storm Silver"] = GYM_DATA["Sacred Gold"];
// <<< Sacred Gold / Storm Silver
