"""Writes public/gymdata-redux.js, public/gymdata-renplat.js, public/gamedata-renplat.js and
public/typechanges.js from Drayano's own documents.

    python3 build.py <redux documentation folder> <renegade platinum documentation folder>
"""
import json, os, re, sys
from collections import OrderedDict
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import redux_parse, renplat_parse
PUBLIC = os.path.join(HERE, '..', '..', 'public')
RX, RP = sys.argv[1:3]
DIFF = json.load(open(os.path.join(HERE, 'game-differences.json'), encoding='utf8'))


def js(v):
    return json.dumps(v, ensure_ascii=False)


def mon_js(m, note):
    d = OrderedDict(species=m['species'], level=m['level'])
    if m.get('ability'): d['ability'] = m['ability']
    if m.get('held'): d['held'] = m['held']
    if m.get('nature'): d['nature'] = m['nature']
    if m.get('moves'): d['moves'] = m['moves']
    if m.get('side'): d['side'] = m['side']
    if note: d['note'] = note
    return js(d)


def write(name, header, games, tail=''):
    out = [header, 'Object.assign(GYM_DATA, {\n']
    for game, bosses in games.items():
        out.append(f'{js(game)}: [')
        for b in bosses:
            head = {k: v for k, v in b.items() if k != 'teams' and v not in (None, [], False)}
            out.append('  { ' + js(head)[1:-1] + ', "teams": [')
            for t in b['teams']:
                h = js({k: v for k, v in t.items() if k != 'team' and v})[1:-1]
                out.append('    { ' + (h + ', ' if h else '') + '"team": [')
                out += [f'      {m},' for m in t['team']]
                out.append('    ]},')
            out.append('  ]},')
        out.append('],\n')
    out.append('});\n' + tail)
    open(os.path.join(PUBLIC, name), 'w', encoding='utf8').write('\n'.join(out))


# ───────────────────────── Redux ─────────────────────────
# The document contradicts itself in three places. In each, its own Challenge level list and
# the game file agree with each other, so that value is used and the note says what the roster prints.
FIX = {}
FIX[317] = (9, "The document prints Lv.19 here, a typo: the game file has Lv.9.")
for ln in (1013, 1014, 1016, 1017):
    FIX[ln] = (33, None)
HUGH6 = 1401      # Route 6: the roster already prints the Challenge levels
NOTES = {
    1011: ["The document's roster prints Lv.31, but its level-cap list says Lv.33, and the game file agrees with 33."],
    1401: ["The document prints the Challenge levels for this fight. Easy and Normal are worked out from its -3/+3 rule, and match the game file."],
    1019: ["Unconfirmed levels: the game file has these two levels lower than the document."],
    1840: ["Unconfirmed levels: the game file has Lv.48 where the document says Lv.52."],
    748: ["The document's level-cap list says Lv.29 for Wattson, but its roster stops at Lv.28."],
    2488: ["The document's level-cap list says Lv.60 for Drayden, but its roster and the game file both have Lv.61."],
    3027: ["Unconfirmed: this fight is not in the game file I checked against."],
    3030: ["Unconfirmed: this fight is not in the game file I checked against."],
    3289: ["On Easy this fight is optional."],
    3297: ["On Easy this fight is optional."],
    3305: ["Optional on Normal, never fought on Easy."],
    3313: ["Optional on Normal, never fought on Easy."],
    687: ["Only before Burgh is beaten. After that he blocks the lighthouse until the postgame."],
    1964: ["On all difficulties she uses this team when she partners you inside Reversal Mountain."],
    1840 + 11: [],
}
# name in document → (name shown, title, type, badge)
WHO = [
    ('LEADER CHEREN', 'Cheren', 'Gym Leader 1', 'Normal', 'Basic Badge'),
    ('LEADER ROXIE', 'Roxie', 'Gym Leader 2', 'Poison', 'Toxic Badge'),
    ('LEADER BURGH', 'Burgh', 'Gym Leader 3', 'Bug', 'Insect Badge'),
    ('LEADER ELESA', 'Elesa', 'Gym Leader 4', 'Electric', 'Bolt Badge'),
    ('LEADER CLAY', 'Clay', 'Gym Leader 5', 'Ground', 'Quake Badge'),
    ('LEADER SKYLA', 'Skyla', 'Gym Leader 6', 'Flying', 'Jet Badge'),
    ('LEADER DRAYDEN', 'Drayden', 'Gym Leader 7', 'Dragon', 'Legend Badge'),
    ('LEADER MARLON', 'Marlon', 'Gym Leader 8', 'Water', 'Wave Badge'),
    ('ROXANNE', 'Roxanne', 'Hoenn Leader', 'Rock', None), ('BRAWLY', 'Brawly', 'Hoenn Leader', 'Fighting', None),
    ('WATTSON', 'Wattson', 'Hoenn Leader', 'Electric', None), ('FLANNERY', 'Flannery', 'Hoenn Leader', 'Fire', None),
    ('NORMAN', 'Norman', 'Hoenn Leader', 'Normal', None), ('JUAN', 'Juan', 'Hoenn Leader', 'Water', None),
    ('WINONA', 'Winona', 'Hoenn Leader', 'Flying', None), ('TATE AND LIZA', 'Tate and Liza', 'Hoenn Leaders', 'Psychic', None),
    ('SHAUNTAL', 'Shauntal', 'Elite Four', 'Ghost', None), ('GRIMSLEY', 'Grimsley', 'Elite Four', 'Dark', None),
    ('CAITLIN', 'Caitlin', 'Elite Four', 'Psychic', None), ('MARSHAL', 'Marshal', 'Elite Four', 'Fighting', None),
    ('CHAMPION IRIS', 'Iris', 'Champion', 'Dragon', None),
    ('BRYCEN', 'Brycen', 'New in Redux', 'Ice', None), ('BENGA', 'Benga', 'New in Redux', 'Mixed', None),
    ('LENORA', 'Lenora', 'New in Redux', 'Normal', None), ('BIANCA', 'Bianca', 'New in Redux', 'Mixed', None),
    ('LANCE', 'Lance', 'New in Redux', 'Dragon', None), ('SUBWAY BOSSES', 'Ingo and Emmet', 'Subway Bosses', 'Mixed', None),
    ('HUGH', 'Hugh', 'Rival', 'Mixed', None), ('COLRESS', 'Colress', 'Team Plasma', 'Mixed', None),
    ('ZINZOLIN', 'Zinzolin', 'Team Plasma', 'Ice', None), ('GHETSIS', 'Ghetsis', 'Team Plasma', 'Mixed', None),
    ('ROOD', 'Rood', 'Former Plasma sage', 'Mixed', None), ('CHARLES', 'Charles', 'Motorcyclist', 'Mixed', None),
    ('Heartbreaker Charles', 'Charles', 'Rematch', 'Mixed', None),
    ('Victini Guardian', "Victini's Guardian", 'New in Redux', 'Mixed', None),
    ('Shadow Triad', 'Shadow Triad', 'Team Plasma', 'Mixed', None),
    ('Black Kyurem', 'Black Kyurem', 'Team Plasma', 'Dragon', None), ('White Kyurem', 'White Kyurem', 'Team Plasma', 'Dragon', None),
    ('Hail Trainer', 'Caroll', 'Hail Trainer', 'Ice', None), ('Sun Trainer', 'Elmer', 'Sun Trainer', 'Fire', None),
    ('Rain Trainer', 'Porta', 'Rain Trainer', 'Water', None), ('Sand Trainer', 'Sterling', 'Sand Trainer', 'Ground', None),
]
FMT = {'2x': 'Double', '3x': 'Triple', 'Rot': 'Rotation', 'Tag': 'Tag'}


def place(b):
    a, s = b['area'], b['sub']
    if a.startswith('Giant Chasm - '): return s if s.startswith('Giant Chasm') else 'Plasma Frigate, ' + s
    if a.startswith('Route 21 - '): return 'Plasma Frigate, ' + s
    a = {'Route 4 - Post-Burgh': 'Route 4', 'Twist Mountain - Mistralton Side': 'Twist Mountain'}.get(a, a)
    if b['line'] in (1234, 1241): a = 'Nimbasa City'       # the document files her gym under Amusement Park
    if a == 'The Pokémon League': a = 'Pokémon League'
    if s and 'Defeated' not in s and a != 'Pokémon League' and not s.startswith('Connecting') and s != 'Weather Trainers and Lance':
        s = {'Entrance': None}.get(s, s)
        if s: a = f'{a}, {s}'
    return a


def redux():
    src = redux_parse.parse(os.path.join(RX, 'Trainer Changes.txt'))
    raw = open(os.path.join(RX, 'Trainer Changes.txt'), encoding='utf8').read().split('\n')
    out = []
    for b in src:
        h = b['head']
        key = next(w for w in WHO if w[0] in h)
        low = h.lower()
        modes = ['easy', 'normal'] if '[easy and normal mode]' in low else ['challenge'] if '[challenge mode]' in low or key[0] == 'Victini Guardian' else ['easy', 'normal', 'challenge']
        if key[0] in ('Rain Trainer', 'Sand Trainer'): modes = ['normal', 'challenge']
        fmt = next((FMT[f] for f in FMT if f'({f})' in h), 'Single')
        n = b['shift']
        notes = list(NOTES.get(b['line'], []))
        body = '\n'.join(raw[b['line']:b['mons'][0]['line']])
        w = re.search(r'Permanent (\w+) is established before the fight', body)
        if w: notes.insert(0, f'Permanent {w[1]} is up before the fight starts.')
        shift = {}
        if 'easy' in modes and n: shift['easy'] = -n
        if 'challenge' in modes and len(modes) > 1 and n: shift['challenge'] = n
        groups = OrderedDict()
        for m in b['mons']:
            groups.setdefault(m['starter'], []).append(m)
        teams = []
        for st, ms in groups.items():
            rows = []
            for m in ms:
                d = DIFF['redux'].get(str(m['line']))
                m = dict(m, side={'Left side': "Zinzolin", 'Right side': 'Plasma Grunt'}.get(m['side'], m['side']))
                if m['side']: m['side'] = re.sub(r' ?-? ?\((Left|Right) Side\)$|^(Left|Right) side: ', '', m['side'])
                note = f'Game file has {d}' if d else None
                if m['line'] in FIX:
                    m['level'], note = FIX[m['line']]
                elif b['line'] == HUGH6:
                    m['level'] -= n
                    d = re.sub(r'^Lv\.\d+(, )?', '', d or '')
                    note = f'Game file has {d}' if d else None
                elif b['line'] in (1019, 1840):
                    note = None          # said once, for the whole team
                rows.append(mon_js(m, note))
            teams.append(dict(modes=modes, starter=st, format=fmt, shift=shift, notes=notes, team=rows,
                              label='and Hawes' if 'HAWES' in h else None))
        reward = re.search(r'\{(.+?)\}', h)
        for t in teams: t['reward'] = reward[1] if reward else None
        opp = dict(name=key[1], title=key[2], badge=key[4], location=place(b), type=key[3],
                   optional=not b['mandatory'] and key[0] not in ('Victini Guardian',), nocap='Kyurem' in key[0], teams=teams, _l=b['line'])
        if key[0] == 'Shadow Triad': opp['title'] = 'Team Plasma, ' + ('first battle' if 'First' in h else fmt.lower() + ' battle')
        if key[0] in ('Victini Guardian',): opp['optional'] = True
        last = out[-1] if out else None
        if last and last['name'] == opp['name'] and last['location'] == opp['location'] and 'challenge' in modes and len(modes) == 1:
            last['teams'] += teams
        else:
            out.append(opp)
    # Charles is on Route 5, which only opens once Elesa is beaten, but the document lists the route first.
    i = next(i for i, b in enumerate(out) if b['name'] == 'Charles'); c = out.pop(i)
    out.insert(next(i for i, b in enumerate(out) if b['name'] == 'Elesa') + 1, c)
    for b in out: b.pop('_l')
    return out


rx = redux()
write('gymdata-redux.js', '''// gymdata-redux.js: Blaze Black 2 Redux / Volt White 2 Redux bosses
// GENERATED by tools/bosses/build.py from Drayano's "Trainer Changes" (v1.4.1). Do not edit by hand.
// "modes" says which difficulties use a team; "shift" is what that difficulty adds to the levels.
// The postgame is left out: the document says its own postgame section is out of date.
''', {'Blaze Black 2 Redux': [b for b in rx if b['name'] != 'White Kyurem']},
'''
// Same bosses in both versions, except which Kyurem you face.
GYM_DATA["Volt White 2 Redux"] = GYM_DATA["Blaze Black 2 Redux"].map(b => b.name === "Black Kyurem"
  ? %s : b);
''' % js({**{k: v for k, v in next(b for b in rx if b['name'] == 'White Kyurem').items() if k != 'teams' and v},
          'teams': [{**{k: v for k, v in t.items() if k != 'team' and v}, 'team': [json.loads(m) for m in t['team']]}
                    for t in next(b for b in rx if b['name'] == 'White Kyurem')['teams']]}))

# ───────────────────────── Renegade Platinum: bosses ─────────────────────────
LEAD = {'Roark': (1, 'Rock', 'Coal Badge'), 'Gardenia': (2, 'Grass', 'Forest Badge'), 'Fantina': (3, 'Ghost', 'Relic Badge'),
        'Maylene': (4, 'Fighting', 'Cobble Badge'), 'Wake': (5, 'Water', 'Fen Badge'), 'Byron': (6, 'Steel', 'Mine Badge'),
        'Candice': (7, 'Ice', 'Icicle Badge'), 'Volkner': (8, 'Electric', 'Beacon Badge')}
E4 = {'Aaron': 'Bug', 'Bertha': 'Ground', 'Flint': 'Fire', 'Lucian': 'Psychic'}
FAMILY = {'Turtwig': 'Turtwig', 'Grotle': 'Turtwig', 'Torterra': 'Turtwig', 'Chimchar': 'Chimchar', 'Monferno': 'Chimchar',
          'Infernape': 'Chimchar', 'Piplup': 'Piplup', 'Prinplup': 'Piplup', 'Empoleon': 'Piplup'}
# Platinum's rule: Barry takes the starter that beats yours, Dawn or Lucas the one that is left.
YOURS = {'Barry': {'Chimchar': 'Turtwig', 'Piplup': 'Chimchar', 'Turtwig': 'Piplup'},
         'Dawn': {'Piplup': 'Turtwig', 'Turtwig': 'Chimchar', 'Chimchar': 'Piplup'}}
YOURS['Lucas'] = YOURS['Dawn']
POST = ('Battleground', 'Fight Area', 'Route 225', 'Route 226', 'Route 227', 'Route 228', 'Route 229', 'Route 230', 'Stark Mountain ~ Entrance', 'Pokémon League ~ Round 2')


def renplat():
    rows, blocks, _, odd = renplat_parse.parse(os.path.join(RP, 'Trainer Pokemon.txt'))
    assert not odd, odd
    done, entries = set(), []
    for b in blocks:
        for r, ms in renplat_parse.teams_of(b, rows):
            assert r['line'] not in done, r
            done.add(r['line'])
            entries.append((r, ms))
    boss = re.compile(r'^(PKMN Trainer|Leader|Elite Four|Champion|Commander|Galactic Boss)')
    for r in rows:
        if r['line'] not in done and boss.match(r['name']):
            # species and level from the document; the rest from the game file (compare.py)
            filled = DIFF['renplat_rows'].get(str(r['line']))
            entries.append((r, [dict(m, line=None) for m in filled] if filled else
                               [dict(species=s, level=l, line=None) for s, l in r['team']]))
    entries.sort(key=lambda e: e[0]['line'])
    out = []
    for r, ms in entries:
        who = renplat_parse.clean(r['name'])
        kind, person = (re.match(r'^(PKMN Trainer|Leader|Elite Four|Champion|Commander|Galactic Boss|Ace Trainer|Castle Valet|Arcade Star|Gentleman) (.+)$', who).groups())
        loc = r['area'].replace(' ~ ', ', ').replace('Pokémon League, Round 1', 'Pokémon League').replace('Pokémon League, Round 2', 'Pokémon League')
        typ, badge, title, note, cap = 'Mixed', None, None, [], False
        if kind == 'Leader': n, typ, badge = LEAD[person]; title = f'Gym Leader {n}'
        elif kind == 'Elite Four': typ = E4[person]; title = 'Elite Four'
        elif kind == 'Champion': title = 'Champion'
        elif kind in ('Commander', 'Galactic Boss'): title = 'Team Galactic boss' if kind == 'Galactic Boss' else 'Team Galactic commander'
        elif person in ('Barry', 'Dawn', 'Lucas'): title = 'Rival'
        elif kind == 'Ace Trainer': title = 'Must be beaten to enter Stark Mountain'
        elif kind == 'PKMN Trainer': title = 'Steven, former Hoenn Champion' if person == 'Steven' else 'Stat Trainer'
        else: title = kind
        if person == 'Steven': title = 'Hoenn Champion'; note.append('He only battles you after you beat the Pokémon League.')
        if r['area'].endswith('Round 1'): note.append('In the first round, each member uses one of four teams at random.')
        if r['area'].endswith('Round 2') or r['area'] == 'Battleground': title += ', rematch'
        if not ms[0].get('moves'): note.append('The document only gives species and levels for this fight.')
        elif not ms[0]['line']: note.append("Drayano's document gives only species and levels for this fight; moves, abilities, items and natures are from the game file.")
        t = dict(team=[mon_js(m, f"Game file has {DIFF['renplat'][str(m['line'])]}" if str(m.get('line')) in DIFF['renplat'] else
                              f"Game file has {m['form']}" if m.get('form') else None) for m in ms])
        if len(ms) == 2 and ms[0]['species'] == 'Palkia': note.append('Palkia and Dialga have 0 IVs in this fight.')
        name = person
        if person in YOURS:
            own = next(FAMILY[m['species']] for m in ms if m['species'] in FAMILY)
            t['starter'] = YOURS[person][own]
            if person != 'Barry':
                t['rival'] = person
                name = 'Dawn or Lucas'
        t['notes'] = note
        same = out[-1] if out else None
        if same and same['name'] == name and same['_a'] == r['area'] and not (len(ms) == 6 and same['_n'] == 2):
            same['teams'].append(t)
        else:
            # A pair of Lv.70 legendaries in the middle of the story should not set a level cap
            out.append(dict(name=name, title=title, badge=badge, location=loc, type=typ, _a=r['area'], _n=len(ms),
                            nocap=ms[0]['species'] == 'Palkia' and len(ms) == 2,
                            optional=kind in ('Castle Valet', 'Arcade Star', 'Gentleman') or person in ('Steven', 'Cheryl', 'Mira', 'Riley', 'Marley', 'Buck'),
                            postgame=r['area'] in POST or person == 'Steven', teams=[t]))
    for b in out:
        if b['name'] in ('Aaron', 'Bertha', 'Flint', 'Lucian', 'Cynthia') and len(b['teams']) == 4:
            for i, t in enumerate(b['teams']): t['label'] = f'Team {i+1}'
    out = [b for b in out if not b['postgame']] + [b for b in out if b['postgame']]
    for b in out: b.pop('_a'); b.pop('_n')
    return out


rp = renplat()
write('gymdata-renplat.js', '''// gymdata-renplat.js: Renegade Platinum bosses
// GENERATED by tools/bosses/build.py from Drayano's "Trainer Pokemon" (v1.3.0). Do not edit by hand.
// Where that document gives only species and levels, moves, abilities, items and natures are from the game file.
''', {'Renegade Platinum': rp})

# ───────────────────────── Renegade Platinum: wild areas, gifts, legendaries, trades ─────────────────────────
METHOD = re.compile(r'^(Morning|Day|Night|Poké Radar|Honey Tree|Surf|Old Rod|Good Rod|Super Rod)\s{2,}(.+)$')
ORDER = ['Morning', 'Day', 'Night', 'Poké Radar', 'Honey Tree', 'Surf', 'Old Rod', 'Good Rod', 'Super Rod']


def wild():
    L = [l.rstrip() for l in open(os.path.join(RP, 'Wild Pokemon.txt'), encoding='utf8').read().split('\n')]
    i = L.index('Area Changes') + 2
    areas, cur = OrderedDict(), None
    while i < len(L):
        l = L[i]
        if re.match(r'^(Wild )?Levels?: ', L[i+1] if i + 1 < len(L) else ''):
            cur = areas.setdefault(l.split(' ~ ')[0].strip(), dict(parts=[], by={k: [] for k in ORDER}, walk=[], other=[]))
            cur['parts'].append(l)
            for lo, hi, how in re.findall(r'(\d+)(?: - (\d+))?(?: \(([^)]+)\)|$)', L[i+1]):
                (cur['walk'] if how in ('Walking', '') else cur['other']).extend([int(lo), int(hi or lo)])
            i += 2
            continue
        m = METHOD.match(l)
        if m:
            for x in ([] if m[2].strip() == '-' else m[2].split(', ')):
                q = re.match(r'^(.+) \((\d+)%\)$', x)
                assert q, f'line {i+1}: {x}'
                cur['by'][m[1]].append(q[1])
        else:
            assert not l or l.startswith('==='), f'wild line {i+1} not understood: {l}'
        i += 1
    out = []
    for name, a in areas.items():
        sp = list(OrderedDict.fromkeys(s for k in ORDER for s in a['by'][k]))
        lv = a['walk'] or a['other']
        out.append(dict(name=name, levels=f'{min(lv)}-{max(lv)}' if min(lv) != max(lv) else str(lv[0]), encounters=sp))
    return out


def events():
    txt = open(os.path.join(RP, 'Special Events.txt'), encoding='utf8').read()
    out = [dict(name='Gift — Starter (Route 201)', levels='5', encounters=['Turtwig', 'Chimchar', 'Piplup'])]
    for title, kind in (('Gift Pokémon', 'Gift'), ('Special Encounters', 'Static'), ('Legendary Encounters', 'Legendary')):
        sec = re.search(r'=+\n' + title + r'\n=+\n(.*?)(?=\n=+\n|\Z)', txt, re.S)[1]
        found = re.findall(r'^([^\n]+)\n---\nLocation: ([^\n]+)\nLevel: ([^\n]+)\n(.*?)(?=^[^\n]+\n---\n|\Z)', sec, re.S | re.M)
        assert len(found) == len(re.findall(r'^Location:', sec, re.M)), title
        for head, loc, lvl, body in found:
            sp = [s.replace('Ho-oh', 'Ho-Oh') for s in re.findall(r'#\d+ ([^,]+)', head)]
            if head == 'Baby Pokémon Egg Gift':
                sp = [s.strip() for s in re.search(r'at random:\n\s+(.+)', body)[1].split(',')]
                label = 'Egg'
            elif 'Omanyte' in sp: label = 'Fossil'
            elif 'Turtwig' in sp: label = 'The other two Sinnoh starters'
            else: label = ' / '.join(sp)
            k = 'Gift' if sp in (['Phione'], ['Manaphy']) else kind
            loc = 'Daycare, Solaceon Town' if sp == ['Phione'] else loc
            loc = re.sub(r' \((.+)\)$', r', \1', loc)
            e = dict(name=f'{k} — {label} ({loc})', encounters=sp)
            if lvl != 'N/A': e['levels'] = lvl
            out.append(e)
    tr = open(os.path.join(RP, 'Trade Changes.txt'), encoding='utf8').read()
    for loc, give, get in re.findall(r'^(.+)\n---\nYou will be asked for an? (\w+) in exchange for an? (?:\(German\) )?(\w+)\.', tr, re.M):
        out.append(dict(name=f'Trade — {get} ({loc}, for a {give})', encounters=[get]))
    return out


W, EV = wild(), events()
with open(os.path.join(PUBLIC, 'gamedata-renplat.js'), 'w', encoding='utf8') as f:
    f.write('''// gamedata-renplat.js: Renegade Platinum encounters
// GENERATED by tools/bosses/build.py from Drayano's v1.3.0 documents
// (Wild Pokemon, Special Events, Trade Changes). Do not edit by hand.
// One entry per area name: floors and halves the document splits ("Route 204 ~ South") are joined,
// and each entry lists every species found there by any method at any time of day.
// "levels" is the walking range, or the surfing range where there is no grass.

Object.assign(GAME_DATA, {
"Renegade Platinum": {
  badgeCount: 8,
  routes: [
''')
    for e in W + EV:
        f.write('    ' + js(OrderedDict((k, e[k]) for k in ('name', 'levels', 'encounters') if k in e)) + ',\n')
    f.write('  ]\n},\n});\n')

# ───────────────────────── Type changes ─────────────────────────
# Both documents say every Pokemon that is Fairy from Gen 6 on is Fairy here too, without listing them.
# These are the 22 older Pokemon Gen 6 changed.
FAIRY = {'Clefairy': ['Fairy'], 'Clefable': ['Fairy'], 'Cleffa': ['Fairy'], 'Togepi': ['Fairy'], 'Snubbull': ['Fairy'], 'Granbull': ['Fairy'],
         'Jigglypuff': ['Normal', 'Fairy'], 'Wigglytuff': ['Normal', 'Fairy'], 'Igglybuff': ['Normal', 'Fairy'], 'Azurill': ['Normal', 'Fairy'],
         'Mr. Mime': ['Psychic', 'Fairy'], 'Mime Jr.': ['Psychic', 'Fairy'], 'Ralts': ['Psychic', 'Fairy'], 'Kirlia': ['Psychic', 'Fairy'],
         'Gardevoir': ['Psychic', 'Fairy'], 'Marill': ['Water', 'Fairy'], 'Azumarill': ['Water', 'Fairy'], 'Mawile': ['Steel', 'Fairy'],
         'Togetic': ['Fairy', 'Flying'], 'Togekiss': ['Fairy', 'Flying'], 'Cottonee': ['Grass', 'Fairy'], 'Whimsicott': ['Grass', 'Fairy']}
types = {}
for g, d in (('Renegade Platinum', RP), ('Blaze Black 2 Redux', RX)):
    t = {}
    for l in open(os.path.join(d, 'Type Changes.txt'), encoding='utf8'):
        m = re.match(r'^#\d+ (\S.*?)\s{2,}(\S.*?)\s{2,}(\S.*?)\s{2,}', l)
        if m: t[m[1]] = m[3].split(' / ')
        else: assert not l.startswith('#'), l
    types[g] = {**{k: v for k, v in FAIRY.items() if g != 'Renegade Platinum' or k not in ('Cottonee', 'Whimsicott')}, **t}
with open(os.path.join(PUBLIC, 'typechanges.js'), 'w', encoding='utf8') as f:
    f.write('// typechanges.js: Pokémon whose type a hack changes ("Complete" versions)\n'
            '// GENERATED by tools/bosses/build.py from Drayano\'s "Type Changes" documents. Do not edit by hand.\n\nconst TYPE_CHANGES = {\n')
    for g, t in types.items():
        f.write(f'  {js(g)}: {{\n' + ''.join(f'    {js(k)}: {js(v)},\n' for k, v in t.items()) + '  },\n')
    f.write('};\nTYPE_CHANGES["Volt White 2 Redux"] = TYPE_CHANGES["Blaze Black 2 Redux"];\n')

print('Redux bosses', len(rx) - 1, '| Renegade Platinum bosses', len(rp), '| areas', len(W), '| gifts, statics, legendaries, trades', len(EV),
      '| type changes', {k: len(v) for k, v in types.items()})
