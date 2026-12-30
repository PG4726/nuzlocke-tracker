#!/usr/bin/env python3
"""Rewrites the Black 2 / White 2 block of public/gymdata-gen5.js with all three difficulties.

    python3 -I tools/bosses/bw2_build.py Dynamic-Calc-decomps/backups/bw2.js

Rosters, moves, items, abilities and natures are the game's own trainer data (that file, from
github.com/hzla/Dynamic-Calc-decomps, read as JSON and never run). The game raises or lowers the
levels for Challenge and Easy Mode, which the file does not hold: those steps are in BOSSES below,
taken from Bulbapedia's Gym, Elite Four and Champion pages, and CHECK holds levels from the same pages.
"""
import json, re, sys, pathlib

# name, title, badge, location, type, recommend, trainer in the file, Challenge suffix, Challenge +, Easy -
E4 = 'Pokémon League'
BOSSES = [
    ('Cheren', 'Gym Leader 1', 'Basic Badge', 'Aspertia City', 'Normal', ['Fighting'], 'Leader Cheren', '2', 1, 1),
    ('Roxie', 'Gym Leader 2', 'Toxic Badge', 'Virbank City', 'Poison', ['Ground', 'Psychic'], 'Leader Roxie', '2', 1, 1),
    ('Burgh', 'Gym Leader 3', 'Insect Badge', 'Castelia City', 'Bug', ['Fire', 'Flying', 'Rock'], 'Leader Burgh', '2', 2, 2),
    ('Elesa', 'Gym Leader 4', 'Bolt Badge', 'Nimbasa City', 'Electric', ['Ground'], 'Leader Elesa', '2', 2, 2),
    ('Clay', 'Gym Leader 5', 'Quake Badge', 'Driftveil City', 'Ground', ['Water', 'Grass', 'Ice'], 'Leader Clay', '2', 3, 3),
    ('Skyla', 'Gym Leader 6', 'Jet Badge', 'Mistralton City', 'Flying', ['Electric', 'Ice', 'Rock'], 'Leader Skyla', '2', 3, 3),
    ('Drayden', 'Gym Leader 7', 'Legend Badge', 'Opelucid City', 'Dragon', ['Ice', 'Dragon', 'Fairy'], 'Leader Drayden', '2', 4, 4),
    ('Marlon', 'Gym Leader 8', 'Wave Badge', 'Humilau City', 'Water', ['Electric', 'Grass'], 'Leader Marlon', '2', 4, 4),
    ('Shauntal', 'Elite Four 1', '—', E4, 'Ghost', ['Ghost', 'Dark'], 'Elite Four Shauntal', '3', 4, 4),
    ('Grimsley', 'Elite Four 2', '—', E4, 'Dark', ['Fighting', 'Bug', 'Fairy'], 'Elite Four Grimsley', '3', 4, 4),
    ('Caitlin', 'Elite Four 3', '—', E4, 'Psychic', ['Bug', 'Ghost', 'Dark'], 'Elite Four Caitlin', '3', 4, 4),
    ('Marshal', 'Elite Four 4', '—', E4, 'Fighting', ['Psychic', 'Flying', 'Fairy'], 'Elite Four Marshal', '3', 4, 4),
    ('Iris', 'Champion', '—', E4, 'Dragon', ['Ice', 'Dragon', 'Fairy'], 'Champion Iris', '3', 4, 4),
]
# Challenge and Easy levels as Bulbapedia lists them, lowest first
CHECK = {
    'Cheren': ([12, 12, 14], [10, 12]), 'Roxie': ([17, 17, 19], [15, 17]), 'Burgh': ([24, 24, 24, 26], [20, 20, 22]),
    'Elesa': ([30, 30, 30, 32], [26, 26, 28]), 'Clay': ([34, 34, 34, 36], [28, 28, 30]), 'Skyla': ([40, 40, 40, 42], [34, 34, 36]),
    'Drayden': ([50, 50, 50, 52], [42, 42, 44]), 'Marlon': ([53, 53, 53, 55], [45, 45, 47]),
    'Iris': ([61] * 5 + [63], [53] * 5 + [55]),
    **{n: ([60] * 4 + [62], [52] * 3 + [54]) for n in ('Shauntal', 'Grimsley', 'Caitlin', 'Marshal')},
}
# the file leaves these abilities blank; as Bulbapedia lists them
ONLY = {'Koffing': 'Levitate', 'Emolga': 'Static', 'Flaaffy': 'Static', 'Sandslash': 'Sand Veil', 'Metagross': 'Clear Body', 'Hydreigon': 'Levitate'}

text = pathlib.Path(sys.argv[1]).read_text()
data = json.loads(text[text.index('{'):text.rindex('}') + 1])
sets = {}
for species, by_name in data['formatted_sets'].items():
    for key, s in by_name.items():
        sets.setdefault(re.sub(r'^Lvl \d+ ', '', key).strip(), []).append((s['sub_index'], species, s))

def mon(species, s, level):
    ability = s['ability'].strip() or ONLY[species]
    return {'species': species, 'level': level, 'ability': ability,
            'held': '—' if s['item'] in ('-', 'None', '') else s['item'], 'nature': s['nature'],
            'moves': [m for m in s['moves'] if m.strip('-')]}

out = []
for name, title, badge, place, kind, rec, trainer, suffix, up, down in BOSSES:
    teams = []
    for who, modes, step in ((trainer, ['easy', 'normal'], 0), (trainer + suffix, ['challenge'], up)):
        found = sorted(sets[who], key=lambda x: x[0])
        assert len({s['tr_id'] for _, _, s in found}) == 1, (who, 'mixes trainers')
        team = {'modes': modes, 'team': [mon(sp, s, s['level'] + step) for _, sp, s in found]}
        if step == 0: team['shift'] = {'easy': -down}
        teams.append(team)
    got = (sorted(m['level'] for m in teams[1]['team']), sorted(m['level'] - down for m in teams[0]['team']))
    assert got == CHECK[name], (name, got, CHECK[name])
    out.append({'name': name, 'title': title, 'badge': badge, 'location': place, 'type': kind, 'recommend': rec, 'teams': teams})

path = pathlib.Path(__file__).resolve().parents[2] / 'public/gymdata-gen5.js'
js = path.read_text()
start = js.index('GYM_DATA["Pokémon Black 2"] = [')
end = js.index('GYM_DATA["Pokémon White 2"]', start)
block = ('GYM_DATA["Pokémon Black 2"] = [\n  // Written by tools/bosses/bw2_build.py. Do not edit this block by hand.\n'
         + ''.join('  ' + json.dumps(b, ensure_ascii=False) + ',\n' for b in out) + '];\n')
path.write_text(js[:start] + block + js[end:])
for b in out:
    print(b['name'], ' | '.join(', '.join(f"{m['species']} {m['level']}" for m in t['team']) for t in b['teams']))
