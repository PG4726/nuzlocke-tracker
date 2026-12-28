"""Writes public/gymdata-ek.js and public/gamedata-ek.js: Emerald Kaizo.

    python3 ek_build.py <mastersheet.txt> <encounters.txt> <ek2.js>

mastersheet.txt  the community "EK Mastersheet", Google Doc 1Kp5N3TNFA5bPteFfbTHzn11QXVg4yVqH8HsMOSkefIU
encounters.txt   LHB's encounter list,          Google Doc 19SZ3GcChqqR5gGt27LeGLSZwsSl1L3zDl9c5thEMSFQ
ek2.js           backups/ek2.js in github.com/hzla/Dynamic-Calc-decomps, read from the game. Read as JSON, never run.
Both documents are saved as plain text, one line per line, without the backslashes Google adds.

The site shows the Mastersheet. Abilities come from the game file, because the Mastersheet has none.
Where the two disagree the Pokémon gets a "Game file has ..." note.
"""
import collections, json, os, re, sys
PUBLIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public')
MS, LHB, GAME = (open(p, encoding='utf8').read() for p in sys.argv[1:4])
clean = lambda t: [l.replace('\\', '').strip() for l in t.split('\n') if l.strip()]
ms, lhb = clean(MS), clean(LHB)
game = json.JSONDecoder().raw_decode(GAME[GAME.index('{'):])[0]
js = lambda v: json.dumps(v, ensure_ascii=False)
key = lambda s: re.sub('[^a-z0-9]', '', (s or '').lower())

# ───────── the Mastersheet: places, then blocks separated by --- ─────────
places = []
i = 0
while i < len(ms):
    if re.match('^-{5,}$', ms[i]) and i + 2 < len(ms) and re.match('^-{5,}$', ms[i + 2]) and ms[i + 1][0] not in '*>-':
        places.append((ms[i + 1], [])); i += 3; continue
    if places: places[-1][1].append(ms[i])
    i += 1

MON = re.compile(r"^(.+?)(?:\((?:m|f)\))? ?Lv\. ?(\d+)(?:\((?:m|f)\))?[:;]?(?: @([^:]+)[:;])?\s+(.+)$")
def mon(l):
    m = MON.match(l)
    if not m: return None
    rest, nature = re.sub(r'\s*\+\d+$', '', m[4]), None
    b = re.search(r'\[([^\]]*)\]$', rest)
    if b:
        nature = next((p for p in b[1].split('|') if re.match('^[A-Z][a-z]+$', p)), None)
        rest = rest[:b.start()]
    return dict(species=m[1].strip(), level=int(m[2]), held=(m[3] or '').strip(), nature=nature, moves=[x.strip() for x in rest.split(',') if x.strip()])

trainers = []
for place, body in places:
    cur = None
    for l in body:
        if l[0] in '->~' or l.startswith('*Weather') : cur = None if l[0] != '*' else cur; continue
        p = mon(l)
        if p and cur: cur['team'].append(p)
        elif not p and ':' not in l.split('(')[0]:
            cur = dict(place=re.sub(r' \(.*', '', place), name=l.lstrip('*'), team=[]); trainers.append(cur)

# ───────── the game file: one team per trainer ─────────
teams = collections.defaultdict(list)
for sp, sets in game['formatted_sets'].items():
    for name, s in sets.items():
        if 'level' in s: teams[re.sub(r'^Lvl -?\d+ ', '', name).strip()].append((sp, s))
for t in teams.values(): t.sort(key=lambda x: x[1].get('sub_index', 9))
MOVE = {key(m): m for m in game['moves']}
def move(m):
    k = key(m)
    k = {'xscissors': 'xscissor', 'hijumpkick': 'highjumpkick', 'faintattack': 'feintattack'}.get(k, k)
    if k.startswith('hp'): k = 'hiddenpower' + {'fight': 'fighting'}.get(k[2:], k[2:])
    if k not in MOVE: raise SystemExit('unknown move ' + m)
    return MOVE[k]
ITEM = {key(s.get('item')): s.get('item') for t in teams.values() for _, s in t}
SPECIES = {key(s): s.replace('’', "'") for s in game['poks']}
def species(s):
    s = {'Deoxys-F': 'Deoxys-Attack'}.get(s, s)
    return SPECIES[key(s)]

count = collections.Counter()
def row(p, pool):
    """One Pokémon as the site stores it, checked against the game's team."""
    sp = species(p['species'])
    hit = next((q for q in pool if key(q[0]) == key(sp) or q[0].split('-')[0] == sp), None)
    d = dict(species=sp, level=p['level'])
    moves = [move(m) for m in p['moves']]
    held = ITEM.get(key(p['held']), p['held'].title())
    if hit is None:
        count['not in game'] += 1
        return dict(d, **({'held': held} if held else {}), **({'nature': p['nature']} if p['nature'] else {}), moves=moves, note='Not on this team in the game file' + (', which has ' + pool[0][0] if len(pool) == 1 else ''))
    pool.remove(hit); g = hit[1]; diff = []
    if g['level'] != p['level']: diff.append(f"Lv.{g['level']}")
    if key(g.get('item')) != key(held): diff.append('item ' + (g.get('item') or 'none'))
    if p['nature'] and g.get('nature') and g['nature'] != p['nature']: diff.append('nature ' + g['nature'])
    gm = [move(m) for m in g['moves'] if m and m != '(No Move)']
    if sorted(gm) != sorted(moves): diff.append('moves ' + ', '.join(gm))
    count['same' if not diff else 'differs'] += 1
    if g.get('ability'): d['ability'] = g['ability']
    if held: d['held'] = held
    if p['nature']: d['nature'] = p['nature']
    d['moves'] = moves
    if diff: d['note'] = 'Game file has ' + ', '.join(diff)
    return d

def build(t, gname):
    pool = list(teams.get(gname, []))
    if gname and not pool: raise SystemExit('no game team ' + gname)
    out = [row(p, pool) for p in t['team']] if gname else [dict(species=species(p['species']), level=p['level'], **({'nature': p['nature']} if p['nature'] else {}), moves=[move(m) for m in p['moves']]) for p in t['team']]
    if pool: extra.append((gname, [q[0] for q in pool]))
    return out
extra = []

BADGE = ['Stone', 'Knuckle', 'Dynamo', 'Heat', 'Balance', 'Feather', 'Mind', 'Rain']
GYM = {'Roxanne': (1, 'Rustboro City, Rustboro Gym', 'Rock'), 'Brawly': (2, 'Dewford Town, Dewford Gym', 'Fighting'), 'Wattson': (3, 'Mauville City, Mauville Gym', 'Electric'),
       'Flannery': (4, 'Lavaridge Town, Lavaridge Gym', 'Fire'), 'Norman': (5, 'Petalburg City, Petalburg Gym', 'Normal'), 'Winona': (6, 'Fortree City, Fortree Gym', 'Flying'),
       'Tate&Liza': (7, 'Mossdeep City, Mossdeep Gym', 'Psychic'), 'Juan': (8, 'Sootopolis City, Sootopolis Gym', 'Water')}
E4 = {'Sidney': (1, 'Dark'), 'Phoebe': (2, 'Ghost'), 'Glacia': (3, 'Ice'), 'Drake': (4, 'Dragon')}
EVOLVED = {2: ['Combusken', 'Marshtomp', 'Grovyle'], 3: ['Blaziken', 'Swampert', 'Sceptile'], 4: ['Blaziken', 'Swampert', 'Sceptile']}
STARTERS = ['Treecko', 'Torchic', 'Mudkip']      # the rival takes the one that beats yours
bosses, seen, rivals = [], collections.Counter(), []

def add(name, title, place, type_, teams_, **more):
    bosses.append(dict(name=name, title=title, location=place, type=type_, **more, teams=teams_))

for t in trainers:
    if not t['team']: continue
    n = t['name']; dbl = 'Double Battle' in n; who = re.sub(r'\s*[\[(].*', '', n)
    fmt = {'format': 'Double'} if dbl else {}
    r = re.match(r'Pkmn Trainer (May|Brendan) \(if the player picked (\w+)\)', n)
    if r:
        rival, starter = r[1], r[2]
        seen['rival', rival, starter] += 1; no = seen['rival', rival, starter]
        g = None if no == 1 else f"Pokémon Trainer {rival} #{no} |{EVOLVED[no][STARTERS.index(starter)]}|"
        if len(rivals) < no:
            rivals.append([]); add('May or Brendan', 'Rival', t['place'], 'Mixed', rivals[-1])
        team = dict(starter=starter, rival=rival, team=build(t, g))
        if no == 1: team['notes'] = ['Not in the game file I checked against, so this fight has one source.']
        rivals[no - 1].append(team); continue
    m = re.match(r'(?:Gym )?Leaders? (?:#\d )?(.+)', who)
    if m and who.startswith(('Leader', 'Gym Leader')):
        w = m[1].strip(); g = next(k for k in teams if k.startswith('Leader') and k.endswith(w))
        if w == 'Wallace':
            add('Wallace', 'First leader of the Gym', GYM['Juan'][1], 'Water', [dict(notes=['Juan comes right after, for the badge.'], **fmt, team=build(t, g))]); continue
        no, place, ty = GYM[w]
        add(w.replace('&', ' and '), f'Gym Leader {no}', place, ty, [dict(**fmt, team=build(t, g))], badge=BADGE[no - 1] + ' Badge'); continue
    if who.startswith('Elite Four'):
        w = who.split()[-1]; no, ty = E4[w]
        note = {'notes': ['It always rains in this battle.']} if w == 'Glacia' else {}
        add(w, f'Elite Four {no}', 'Pokémon League', ty, [dict(**note, team=build(t, who))]); continue
    if who.startswith('Champion'): add('Steven', 'Champion', 'Pokémon League', 'Steel', [dict(team=build(t, who))]); continue
    if who == 'Pkmn Trainer Steven': steven = t; continue
    if who == 'Pkmn Trainer Wally':
        seen['w'] += 1
        more = dict(nocap=True, notes_=['His Lv.70 Pokémon is far above the Lv.29 Gym Leader next door, so the level cap ignores this fight.']) if seen['w'] == 1 else {}
        notes = more.pop('notes_', None)
        add('Wally', 'Rival', t['place'], 'Mixed', [dict(**({'notes': notes} if notes else {}), team=build(t, f"Pokémon Trainer Wally #{seen['w']}"))], **more); continue
    if who == 'Pkmn Trainer Red':
        g = next((k for k, v in teams.items() if re.search(r'\bRed\b', k) and sorted(q[1]['level'] for q in v) == sorted(p['level'] for p in t['team'])), None)
        add('Red', 'Pokémon Trainer', t['place'], 'Mixed', [dict(team=build(t, g))]); print('Red', t['place'], g); continue
    m = re.match(r'(?:Team )?(Magma|Aqua) (Admin|Leader) (\w+)', who)
    if m:
        side, rank, w = m.groups(); seen[w] += 1
        g = 'Aqua Leader Archie' if w == 'Archie' else f'{side} {rank} {w} #{seen[w]}'
        if 'Double Battle with Tabitha' in n:
            maxie = build(t, g); continue
        if 'Double Battle with Maxie' in n:
            tab = build(t, g); st = ', '.join(p['species'] for p in steven['team'])
            add('Maxie and Tabitha', 'Team Magma', 'Mossdeep City, Space Center', 'Mixed', [dict(format='Double', notes=[f'Steven fights beside you with {st}, all Lv.70.'],
                team=[dict(p, side='Maxie') for p in maxie] + [dict(p, side='Tabitha') for p in tab])]); continue
        where = 'Mossdeep City, Space Center' if (w, seen[w]) == ('Courtney', 2) else t['place']      # under a sub-heading the parser skips
        add(w, f'Team {side} {rank}', where, 'Mixed', [dict(**fmt, team=build(t, g))])

# The fight outside Rustboro is in the game but not in the Mastersheet
extra_rival = []
for rival in ('May', 'Brendan'):
    for s, e in zip(STARTERS, EVOLVED[2]):
        rows = []
        for sp, g in teams[f'Pokémon Trainer {rival} #1.5 |{e}|']:
            d = dict(species=species(sp), level=g['level'])
            if g.get('ability'): d['ability'] = g['ability']
            if g.get('item'): d['held'] = g['item']
            if g.get('nature'): d['nature'] = g['nature']
            rows.append(dict(d, moves=[move(m) for m in g['moves'] if m and m != '(No Move)']))
        extra_rival.append(dict(starter=s, rival=rival, notes=['From the game file only: the Mastersheet does not list this fight.'], team=rows))
at = next(i for i, b in enumerate(bosses) if b['name'] == 'Roxanne') + 1
bosses.insert(at, dict(name='May or Brendan', title='Rival', location='Rustboro City', type='Mixed', optional=True, teams=extra_rival))

FROM = 'GENERATED by tools/bosses/ek_build.py from the community Mastersheet, checked against the game file. Do not edit by hand.'
with open(os.path.join(PUBLIC, 'gymdata-ek.js'), 'w', encoding='utf8') as f:
    f.write(f'// gymdata-ek.js: Emerald Kaizo bosses\n// {FROM}\n\nObject.assign(GYM_DATA, {{\n"Emerald Kaizo": [\n')
    for b in bosses:
        f.write('  { ' + js({k: v for k, v in b.items() if k != 'teams'})[1:-1] + ', "teams": [\n')
        for t in b['teams']:
            h = js({k: v for k, v in t.items() if k != 'team'})[1:-1]
            f.write('    { ' + (h + ', ' if h else '') + '"team": [\n' + ''.join(f'      {js(m)},\n' for m in t['team']) + '    ]},\n')
        f.write('  ]},\n')
    f.write('],\n});\n')
print(len(bosses), 'bosses;', dict(count), '; game Pokémon not in the document:', extra)

# ───────── wild areas: every species either list has, by any method ─────────
def name(s):
    s = re.sub(r'\s*\(Can.t.*|\s+\d+%.*', '', s.strip().rstrip('.')); k = {'nidoranm': 'Nidoran♂', 'nidoranf': 'Nidoran♀', 'girafirig': 'Girafarig'}.get(key(s))
    if k: return k
    if key(s) not in SPECIES: raise SystemExit('unknown species ' + repr(s))
    return SPECIES[key(s)]
def table(t):
    out = []
    for x in t.split(','):
        x = x.strip()
        if not x: continue
        two = re.findall(r"([A-Za-z.' ()]+?) \d+%", x) if len(re.findall(r'\d+%', x)) > 1 else [re.sub(r'\d+%\s*[A-Za-z]{0,2}$|^\d+%', '', x)]
        out += [name(y) for y in two] + ([name(x.split('%')[-1])] if len(two) == 1 and re.search(r'\d+% [A-Z][a-z]+$', x) and not re.match(r'^\d+%', x) else [])
    return out
PLACE = {'Magma Hideout': 'Team Magma Hideout', 'Aqua Hideout': 'Team Aqua Hideout'}
WALK = ('grass', 'cave', 'tower', 'desert')
areas, levels, src = collections.OrderedDict({'Route 101': []}), collections.defaultdict(lambda: ([], [])), collections.defaultdict(lambda: (set(), set()))
for place, body in places:
    for l in body:
        m = re.match(r"^([A-Z][A-Za-z ]*?)\s*(?:\[(.+?)\])?\s*\((\d+)(?:-(\d+))?\)\s*:\s*(.*%.*)$", l)
        if not m: continue
        where = re.sub(r' \(.*', '', place)
        if where == 'Underwater': where = 'Underwater, ' + (m[2] or '')
        where = PLACE.get(where, where); areas.setdefault(where, [])
        for s in table(m[5]):
            src[where][0].add(s)
            if s not in areas[where]: areas[where].append(s)
        levels[where][0 if m[1].lower().startswith(WALK) else 1].extend([int(m[3]), int(m[4] or m[3])])
where = None
for l in lhb:
    if re.match('Area ', l): ext = 'Extended' in l
    if l.startswith('#'):
        ext = False
        where = re.sub(r' \d(?= \()', '', l.strip('# ')); where = {'Mirage Island': 'Route 130'}.get(where, where); continue
    if where in (None, 'Introduction', 'Resources') or '%' not in l: continue
    if 'postgame for entei' in l.lower(): continue
    if where.startswith('Safari Zone'): where = 'Safari Zone Extension (Postgame)' if ext else 'Safari Zone'
    areas.setdefault(where, [])
    for s in table(l.split(':', 1)[1] if ':' in l else l):
        src[where][1].add(s)
        if s not in areas[where]: areas[where].append(s)
for w, (a, b) in src.items():
    if a and b and a != b: print('  species in one list only,', w, '| Mastersheet', sorted(a - b), '| LHB', sorted(b - a))
    elif not (a and b): print('  one source,', w, 'Mastersheet' if a else 'LHB', len(a | b))
routes = [dict(name='Gift — Starter (Route 101)', encounters=STARTERS)]
for w, e in areas.items():
    lv = levels[w][0] or levels[w][1]
    routes.append(dict(name=w, **({'levels': f'{min(lv)}-{max(lv)}' if min(lv) != max(lv) else str(lv[0])} if lv else {}), encounters=e))
routes += [dict(name='Gift — Wynaut egg (Lavaridge Town)', encounters=['Wynaut']), dict(name='Gift — Castform (Route 119, Weather Institute)', levels='25', encounters=['Castform'])]
with open(os.path.join(PUBLIC, 'gamedata-ek.js'), 'w', encoding='utf8') as f:
    f.write('''// gamedata-ek.js: Emerald Kaizo encounters
// GENERATED by tools/bosses/ek_build.py from the community Mastersheet and LHB's encounter list. Do not edit by hand.
// One entry per area: floors and halves are joined, and each lists every species found there by any method.
// "levels" is the walking range, or the surfing and fishing range where there is no grass.

Object.assign(GAME_DATA, {
"Emerald Kaizo": {
  badgeCount: 8,
  routes: [
''' + ''.join(f'    {js(r)},\n' for r in routes) + '  ]\n},\n});\n')
print(len(areas), 'areas,', sum(len(e) for e in areas.values()), 'species entries,', len({s for e in areas.values() for s in e}), 'species')
