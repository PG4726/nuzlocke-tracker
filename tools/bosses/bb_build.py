"""Writes the Blaze Black / Volt White blocks of public/gymdata-romhacks.js and public/gamedata-romhacks.js.

    python3 tools/bosses/bb_build.py <documentation folder> <bb.js>

Documentation folder: src/files in github.com/zhenga8533-archive/bbvw-wiki (Drayano's own documents: Important
Trainer Rosters, Wild Pokemon, Item & Trade Changes). bb.js: backups/bb.js in github.com/hzla/Dynamic-Calc-decomps
(branch decomp), trainer data read from the game. Both are read as text and never run.

Every value for the "Full" (Complete) version. Boss teams come from the game file and are checked Pokemon by
Pokemon against the roster document; any difference is printed and shown as a note in the guide.
"""
import collections, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(HERE, '..', '..', 'public')
if len(sys.argv) != 3:
    sys.exit(__doc__)
DOCS, CALC = sys.argv[1:3]


def read(name):
    return open(os.path.join(DOCS, name), encoding='utf8').read().replace('\r', '')


def js(v):
    return json.dumps(v, ensure_ascii=False)


def norm(s):
    return re.sub(r'[^a-z0-9]', '', (s or '').lower().replace('♀', 'f').replace('♂', 'm'))


# ───────────────────────── Bosses ─────────────────────────
def load_calc():
    text = open(CALC, encoding='utf8').read()
    sets = json.loads(text[text.index('{'):text.rindex('}') + 1])['formatted_sets']
    trainers = collections.defaultdict(list)
    for species, named in sets.items():
        for name, s in named.items():
            trainers[s['tr_id']].append(dict(s, species=species, set=name))
    for t in trainers.values():
        t.sort(key=lambda s: s.get('sub_index', 0))
    return trainers


LABEL = re.compile(r'^(Species|Level|Item(?: \((?:Reg|Cln)\))?|Ability \((?:Reg|Cln)\)|Move #\d)(\t|$)')


ODD = []


def load_rosters():
    """The roster tables. A cell can hold one line per rival variant, so every row is flattened."""
    lines = read('Important Trainer Rosters.txt').split('\n')
    heads = [i for i in range(len(lines) - 1) if lines[i + 1].startswith('Battle Type:')]
    out = {}
    for n, i in enumerate(heads):
        end = heads[n + 1] if n + 1 < len(heads) else len(lines)
        rows, cur = {}, None
        for l in lines[i + 3:end]:
            m = LABEL.match(l)
            if m:
                cur = m[1]
                rows[cur] = l[len(cur):]
            elif cur:
                if not l.strip() and not rows[cur].endswith('\t'):
                    cur = None
                else:
                    rows[cur] += '\n' + l
        flat = {k: [x.strip() for x in re.split(r'[\t\n]', v) if x.strip()] for k, v in rows.items()}
        name = re.sub(r'\s+', ' ', lines[i].replace('–', '-')).strip()
        columns = []
        count = len(flat['Species'])
        # only the Full version's rows are used; a row that does not line up with the species is reported, not guessed
        used = [k for k in flat if not k.endswith('(Cln)')]
        for k in [k for k in used if len(flat[k]) != count]:
            ODD.append(f'{name}: the {k} row has {len(flat[k])} values for {count} Pokemon, not checked')
            del flat[k]
        for c in range(count):
            m = re.match(r'^(.*?)([123])?$', flat['Species'][c])
            if flat['Species'][c] == 'Porygon2':
                m = re.match(r'^(.*)()$', flat['Species'][c])
            item = flat.get('Item (Reg)', flat.get('Item'))
            columns.append(dict(
                species=m[1].replace('Rotom ', 'Rotom-'), variant=m[2] or '', level=int(flat['Level'][c]),
                item=None if not item or item[c] == '-' else item[c],
                has_item=item is not None,
                ability=flat['Ability (Reg)'][c] if 'Ability (Reg)' in flat else None,
                moves=[flat[f'Move #{x}'][c] for x in range(1, 5)] if 'Move #1' in flat else None))
        out[name] = dict(columns=columns, battle=lines[i + 1].split(':', 1)[1].strip(),
                         reward=next((l.split(':', 1)[1].strip() for l in lines[i + 3:i + 5] if l.startswith('Reward:')), None))
    return out


TRAINERS, ROSTERS = load_calc(), load_rosters()
NOTES = []

FAMILY = {'Snivy': 'Snivy', 'Servine': 'Snivy', 'Serperior': 'Snivy', 'Tepig': 'Tepig', 'Pignite': 'Tepig', 'Emboar': 'Tepig',
          'Oshawott': 'Oshawott', 'Dewott': 'Oshawott', 'Samurott': 'Oshawott'}
# The opposing starter -> yours. Cheren and the Striaton leader hold the one that beats yours, Bianca the one yours beats.
BEATS_YOURS = {'Tepig': 'Snivy', 'Oshawott': 'Tepig', 'Snivy': 'Oshawott'}
YOURS_BEATS = {'Oshawott': 'Snivy', 'Snivy': 'Tepig', 'Tepig': 'Oshawott'}
ORDER = ['Snivy', 'Tepig', 'Oshawott']

# document spellings that differ from the move, item or ability names used in the game file
ALIAS = {'hijumpkick': 'highjumpkick', 'poisonhand': 'poisonheal'}


def same(a, b):
    a, b = norm(a), norm(b)
    return ALIAS.get(a, a) == ALIAS.get(b, b)


def load_abilities():
    """species -> the abilities Drayano's "Pokemon Changes" lists for it (it lists them for every Pokemon)."""
    out = {}
    for head, body in re.findall(r'^(#\d{3}[^\n]*)\n(.*?)(?=^#\d{3}|\Z)', read('Pokemon Changes.txt'), re.M | re.S):
        found = re.findall(r'^Ability (?:One|Two): (.+?)\s*$', body, re.M)
        for name in re.findall(r'#\d{3} ([^,]+)', head):
            if found:
                out[norm(name)] = found      # "Rotom Fan" and "Rotom-Fan" are the same key
    return out


ABILITIES = load_abilities()


def can_have(species, ability):
    # a form the document does not list on its own cannot be judged
    return norm(species) not in ABILITIES or any(same(ability, x) for x in ABILITIES[norm(species)])


def settle(col, s):
    """The game's Pokemon, checked against one roster column. Where the two disagree, the disputed value is
    left out, unless Pokemon Changes shows that only one of two abilities is possible. Returns (entry, notes)."""
    item = None if s['item'] in ('None', '') else s['item'].replace('King\ufffds', "King's")
    d = dict(species=s['species'], level=s['level'], ability=s['ability'], held=item or '\u2014')
    d['moves'] = [m for m in s['moves'] if m.strip('-\u2014')]
    notes = []
    if col['level'] != s['level']:
        notes.append(f"Game file has Lv.{s['level']}, Drayano's roster Lv.{col['level']}.")
    if col['has_item'] and not same(col['item'], item):
        del d['held']
        notes.append(f"Item unconfirmed: game file has {item or 'none'}, Drayano's roster {col['item'] or 'none'}.")
    if col['ability'] and not same(col['ability'], s['ability']):
        ours, theirs = s['ability'] and can_have(s['species'], s['ability']), can_have(s['species'], col['ability'])
        if theirs and not ours:
            d['ability'] = col['ability']
        elif theirs:
            del d['ability']
            notes.append(f"Ability unconfirmed: game file has {s['ability']}, Drayano's roster {col['ability']}.")
    if col['moves']:
        doc = [m for m in col['moves'] if m.strip('-\u2014')]
        extra = [m for m in doc if not any(same(m, x) for x in d['moves'])]
        lost = [m for m in d['moves'] if not any(same(m, x) for x in doc)]
        if extra or lost:
            d['moves'] = [m for m in d['moves'] if m not in lost]
            notes.append(f"Move unconfirmed: game file has {', '.join(lost) or 'none'}, Drayano's roster {', '.join(extra) or 'none'}.")
    if not d.get('ability'):
        d.pop('ability', None)
    return d, notes


def check(section, game):
    """One game team against its roster table.

    Where a table cell holds one line per rival variant, the document does not keep the lines of the
    other rows in the same order as the species, so a Pokemon is compared with the closest line of its cell."""
    slots, previous = [], ''
    for c in ROSTERS[section]['columns']:
        if c['variant'] and previous and c['variant'] > previous:
            slots[-1].append(c)
        else:
            slots.append([c])
        previous = c['variant']
    left, out = list(slots), []
    for s in game:
        hit = next((g for g in left if any(same(c['species'], s['species']) for c in g)), None)
        assert hit, (section, s['species'], 'is not in the roster document')
        left.remove(hit)
        d, notes = min((settle(c, s) for c in hit), key=lambda r: (len(r[1]), len(''.join(r[1]))))
        if notes:
            d['note'] = ' '.join(notes)
            NOTES.append(f"{section} {s['species']}: {d['note']}")
        if d.get('ability') and not can_have(s['species'], d['ability']):
            ODD.append(f"{section} {s['species']}: {d['ability']} is not in Pokemon Changes")
        out.append(d)
    assert not left, (section, [g[0]['species'] for g in left], 'missing from the game file')
    return out


def team(tid, section, **extra):
    game = TRAINERS[tid]
    battle = game[0]['battle_type']
    fmt = {'Singles': None, 'Doubles': 'Double', 'Triples': 'Triple', 'Rotation': 'Rotation'}[battle]
    said = ROSTERS[section]['battle']
    if not said.startswith((fmt or 'Single').rstrip('s')):
        NOTES.append(f'{section}: document says {said}, game file says {battle}')
    t = dict(extra)
    if fmt:
        t['format'] = fmt
    if ROSTERS[section]['reward']:
        t['reward'] = ROSTERS[section]['reward']
    t['team'] = check(section, game)
    return t


def boss(name, title, location, typ, teams, badge='—', recommend=None, **flags):
    b = dict(name=name, title=title, badge=badge, location=location, type=typ)
    if recommend:
        b['recommend'] = recommend
    b.update({k: v for k, v in flags.items() if v})
    b['teams'] = teams
    return b


def rival(name, ids, section, location, rule, title='Rival', **flags):
    teams = []
    for tid in ids:
        own = next(FAMILY[s['species']] for s in TRAINERS[tid] if s['species'] in FAMILY)
        teams.append(team(tid, section, starter=rule[own]))
    teams.sort(key=lambda t: ORDER.index(t['starter']))
    assert [t['starter'] for t in teams] == ORDER, (section, ids)
    return boss(name, title, location, 'Mixed', teams, **flags)


def one(name, title, tid, section, location, typ, **kw):
    flags = {k: kw.pop(k) for k in list(kw) if k in ('badge', 'recommend', 'optional', 'postgame', 'major')}
    return boss(name, title, location, typ, [team(tid, section)], **flags)


def bosses(version):
    cheren = lambda ids, n, loc, **f: rival('Cheren', ids, f'Rival Cheren - {n}', loc, BEATS_YOURS, **f)
    bianca = lambda ids, n, loc, **f: rival('Bianca', ids, f'Rival Bianca - {n}', loc, YOURS_BEATS, **f)
    striaton = []
    for tid, who in ((11, 'Chili'), (13, 'Cress'), (12, 'Cilan')):
        own = next(FAMILY[s['species']] for s in TRAINERS[tid] if s['species'] in FAMILY)
        striaton.append(team(tid, f'Gym Leader {who}', starter=BEATS_YOURS[own]))
    striaton.sort(key=lambda t: ORDER.index(t['starter']))
    out = [
        bianca([59, 60, 61], 1, 'Nuvema Town'),
        cheren([53, 54, 55], 1, 'Nuvema Town'),
        one('N', 'Team Plasma', 64, 'PKMN Trainer N - 1', 'Accumula Town', 'Mixed'),
        bianca([498, 499, 500], 2, 'Route 2'),
        cheren([287, 288, 289], 2, 'Striaton City'),
        boss('Cilan / Chili / Cress', 'Gym Leader 1', 'Striaton City', 'varies', striaton, badge='Trio Badge',
             recommend=["Whichever type beats your starter's weakness"]),
        cheren([56, 57, 58], 3, 'Route 3'),
        one('N', 'Team Plasma', 65, 'PKMN Trainer N - 2', 'Nacrene City', 'Mixed'),
        one('Lenora', 'Gym Leader 2', 21, 'Gym Leader Lenora', 'Nacrene City', 'Normal', badge='Basic Badge', recommend=['Fighting']),
        one('Burgh', 'Gym Leader 3', 22, 'Gym Leader Burgh', 'Castelia City', 'Bug', badge='Insect Badge', recommend=['Fire', 'Flying', 'Rock']),
        bianca([507, 508, 509], 3, 'Route 4'),
        cheren([403, 404, 405], 4, 'Route 4'),
        one('N', 'Team Plasma', 89, 'PKMN Trainer N - 3', 'Nimbasa City', 'Mixed'),
        one('Elesa', 'Gym Leader 4', 23, 'Gym Leader Elesa', 'Nimbasa City', 'Electric', badge='Bolt Badge', recommend=['Ground']),
        cheren([90, 91, 92], 5, 'Route 5'),
        one('Clay', 'Gym Leader 5', 24, 'Gym Leader Clay', 'Driftveil City', 'Ground', badge='Quake Badge', recommend=['Water', 'Grass', 'Ice']),
        bianca([491, 492, 493], 4, 'Driftveil City'),
        one('N', 'Team Plasma', 218, 'PKMN Trainer N - 4', 'Chargestone Cave', 'Electric'),
        one('Skyla', 'Gym Leader 6', 25, 'Gym Leader Skyla', 'Mistralton City', 'Flying', badge='Jet Badge', recommend=['Electric', 'Ice', 'Rock']),
        cheren([539, 540, 541], 6, 'Twist Mountain'),
        one('Brycen', 'Gym Leader 7', 131, 'Gym Leader Brycen', 'Icirrus City', 'Ice', badge='Freeze Badge', recommend=['Fire', 'Fighting', 'Rock', 'Steel']),
        bianca([494, 495, 496], 5, 'Route 8'),
    ]
    gym8 = ('Drayden', 133) if version == 'Blaze Black' else ('Iris', 132)
    out += [
        one(gym8[0], 'Gym Leader 8', gym8[1], f'Gym Leader {gym8[0]}', 'Opelucid City', 'Dragon', badge='Legend Badge', recommend=['Ice', 'Dragon', 'Fairy']),
        cheren([588, 589, 590], 7, 'Route 10'),
        one('Shauntal', 'Elite Four 1', 228, 'Elite Four Shauntal', 'Pokémon League', 'Ghost', recommend=['Ghost', 'Dark']),
        one('Grimsley', 'Elite Four 2', 230, 'Elite Four Grimsley', 'Pokémon League', 'Dark', recommend=['Fighting', 'Bug', 'Fairy']),
        one('Marshal', 'Elite Four 3', 229, 'Elite Four Marshal', 'Pokémon League', 'Fighting', recommend=['Psychic', 'Flying', 'Fairy']),
        one('Caitlin', 'Elite Four 4', 231, 'Elite Four Caitlin', 'Pokémon League', 'Psychic', recommend=['Bug', 'Ghost', 'Dark']),
        one('N', 'Team Plasma', 587 if version == 'Blaze Black' else 586, 'PKMN Trainer N - Final', "N's Castle", 'Mixed', major=True),
        one('Ghetsis', 'Team Plasma', 232, 'Team Plasma Ghetsis', "N's Castle", 'Mixed', major=True),
        # ── after the credits ──
        cheren([591, 592, 593], 'Final', 'Victory Road', title='Rival, final battle', postgame=True),
        bianca([594, 595, 596], 'Final', 'Nuvema Town', title='Rival, final battle', postgame=True),
    ]
    for name, tid, section, location, typ in (
            ('Cilan', 440, 'Backpacker Cilan', 'Route 11', 'Grass'), ('Cress', 437, 'Backpacker Cress', 'Route 11', 'Water'),
            ('Chili', 575, 'Youngster Chili', 'Abundant Shrine', 'Fire'), ('Lenora', 580, 'Scientist Lenora', 'Village Bridge', 'Normal'),
            ('Burgh', 416, 'Artist Burgh', 'Route 13', 'Bug'), ('Elesa', 446, 'Lady Elesa', 'Route 13', 'Electric'),
            ('Clay', 458, 'Hiker Clay', 'Route 14', 'Ground'), ('Skyla', 410, 'Ace Trainer Skyla', 'Route 14', 'Flying'),
            ('Brycen', 411, 'Ace Trainer Brycen', 'Route 14', 'Ice'), ('Drayden', 259, 'Veteran Drayden', "Challenger's Cave", 'Dragon'),
            ('Iris', 444, 'Battle Girl Iris', 'Route 15', 'Dragon')):
        out.append(one(name, 'Gym Leader rematch', tid, section, location, typ, optional=True, postgame=True))
    for name, tid, typ in (('Shauntal', 563, 'Ghost'), ('Grimsley', 565, 'Dark'), ('Marshal', 564, 'Fighting'), ('Caitlin', 566, 'Psychic')):
        out.append(one(name, 'Elite Four, rematch', tid, f'Elite Four {name} - Rematch', 'Pokémon League', typ, postgame=True))
    morimoto = next(i for i, t in TRAINERS.items() if 'Morimoto' in t[0]['set'])
    out += [
        one('Alder', 'Champion', 407, 'Champion Alder', 'Pokémon League', 'Mixed', postgame=True),
        one('Cynthia', 'Sinnoh Champion', 567, 'PKMN Trainer Cynthia', 'Undella Town', 'Mixed', optional=True, postgame=True),
        one('Morimoto', 'GAME FREAK', morimoto, 'GAME Freak Morimoto', 'Castelia City', 'Mixed', optional=True, postgame=True),
    ]
    return out


# ───────────────────────── Wild areas ─────────────────────────
MON = re.compile(r'([^,():]+?) \((\d+)%\)')


def species(name):
    name = name.strip().replace('’', "'")
    return {'Nidoran M': 'Nidoran♂', 'Nidoran F': 'Nidoran♀', 'Ho-oh': 'Ho-Oh'}.get(name, name)


# where the document places a legendary that stands still -> area name
STATIC_PLACE = {'Liberty Tower Basement': 'Liberty Garden', 'Rumination Field': 'Pinwheel Forest', 'Guidance Chamber': 'Mistralton Cave',
                'Trial Chamber': 'Victory Road', 'Dreamyard Basement': 'Dreamyard'}


def wild():
    """Returns areas {name: [(species, version or None)]} and legendaries that stand still."""
    areas, statics = collections.OrderedDict(), []
    for section in re.split(r'\n=+(?=\n)', read('Wild Pokemon.txt'))[1:]:
        lines = [l.strip() for l in section.split('\n') if l.strip() and not re.match(r'^=+$', l.strip())]
        if not lines:
            continue
        area, i, listing = lines[0], 1, False
        while i < len(lines):
            l = lines[i]
            if l in ('Legendary Encounter', 'Special Encounter'):
                name, level = re.match(r'^(.+), Level (\d+)$', lines[i + 1]).groups()
                where = lines[i + 2]
                version = next((v for v in ('Blaze Black', 'Volt White') if v in where), None)
                i += 3
                if i < len(lines) and re.match(r'^[A-Za-z ]+, 1%\.?$', lines[i]):
                    home = where.split(',')[0].strip().rstrip('.')
                    areas.setdefault(home, []).append((species(name), version))
                    i += 1
                else:
                    place = where.split(',')[0].strip()
                    statics.append((species(name), int(level), STATIC_PLACE.get(place, place), version))
                listing = False
                continue
            m = re.match(r'^([A-Z][A-Za-z ]+): (.*\(\d+%\).*)$', l)
            if m or listing and re.match(r'^[^:*]+\(\d+%\)', l):
                found = MON.findall(m[2] if m else l)
                areas.setdefault(area, []).extend((species(s), None) for s, _ in found)
                listing = True
            else:
                # sub-headings ("Desert Resort – Main"), notes and the Liberty Ticket instructions
                assert '%)' not in l or l.startswith('*'), (area, l)
                listing = False
            i += 1
    return areas, statics


def carried(version):
    """Gifts and statics the hack's documents do not change. Names follow the audited Black and White entries."""
    out = [('Gift', s, 'Nuvema Town') for s in ('Snivy', 'Tepig', 'Oshawott')]
    out += [('Gift', s, 'Dreamyard') for s in ('Panpour', 'Pansear', 'Pansage')]
    out += [('Gift', 'Zorua', 'Castelia City'), ('Gift', 'Magikarp', 'Marvelous Bridge'), ('Gift', 'Larvesta Egg', 'Route 18')]
    # Item & Trade Changes puts the fossils on the ground in Route 4, Desert Resort and Relic Castle
    out += [('Fossil', s, 'Nacrene City') for s in ('Tirtouga', 'Archen', 'Omanyte', 'Kabuto', 'Aerodactyl', 'Lileep', 'Anorith', 'Cranidos', 'Shieldon')]
    out += [('Static', 'Zoroark', 'Lostlorn Forest'), ('Static', 'Foongus', 'Route 6'), ('Static', 'Foongus', 'Route 10'), ('Static', 'Amoonguss', 'Route 10')]
    return out


def trades():
    text = read('Item & Trade Changes.txt')
    found = re.findall(r'TRADE #\d: (.+)\nOriginal: .+\nNew: (.+?) -> (.+?) \[Lv\. (\d+)\]', text)
    assert len(found) == 5, found
    title = lambda s: ' '.join(w.capitalize() for w in s.split())
    return [dict(name=f'Trade — {get} ({title(place)})', encounters=[get], levels=level) for place, _, get, level in found]


def routes(version):
    areas, statics = wild()
    out = []
    for name, mons in areas.items():
        sp = list(dict.fromkeys(s for s, v in mons if v in (None, version)))
        if sp:
            out.append(dict(name=name, encounters=sp))
    if version == 'Volt White':
        # "White Forest has no changes to Wild Pokemon whatsoever": the audited vanilla White entry
        gen5 = open(os.path.join(PUBLIC, 'gamedata-gen5.js'), encoding='utf8').read()
        found = re.findall(r'\{ name: "White Forest",\s*encounters: (\[.*?\]), levels: "([\d-]+)" \}', gen5)
        assert len(found) == 1
        out.append(dict(name='White Forest', encounters=json.loads(found[0][0]), levels=found[0][1]))
    out += [dict(name=f'{kind} — {s} ({place})', encounters=[s.replace(' Egg', '')]) for kind, s, place in carried(version)]
    out += trades()
    out += [dict(name=f'Static — {s} ({place})', encounters=[s], levels=str(level))
            for s, level, place, v in statics if v in (None, version)]
    names = [r['name'] for r in out]
    assert len(names) == len(set(names)), [n for n in names if names.count(n) > 1]
    return out


# ───────────────────────── Writing ─────────────────────────
BEGIN, END = '// >>> Blaze Black / Volt White (tools/bosses/bb_build.py)', '// <<< Blaze Black / Volt White'


def splice(path, block, first, after):
    """Replace the marked block. The first time, replace from `first` up to `after` (regexes, found once)."""
    raw = open(path, 'rb').read().decode('utf8')
    crlf = '\r\n' in raw
    t = raw.replace('\r\n', '\n')
    if BEGIN in t:
        a, b = t.rfind('\n', 0, t.index(BEGIN)) + 1, t.index(END) + len(END) + 1
    else:
        a, b = re.search(first, t, re.M).start(), re.search(after, t, re.M).start()
    t = t[:a] + block + t[b:]
    open(path, 'wb').write((t.replace('\n', '\r\n') if crlf else t).encode('utf8'))


def dump_boss(b):
    head = {k: v for k, v in b.items() if k != 'teams'}
    out = ['  { ' + js(head)[1:-1] + ', "teams": [']
    for t in b['teams']:
        h = js({k: v for k, v in t.items() if k != 'team'})[1:-1]
        out.append('    { ' + (h + ', ' if h else '') + '"team": [')
        out += [f'      {js(m)},' for m in t['team']]
        out.append('    ]},')
    out.append('  ]},')
    return out


bb = bosses('Blaze Black')
found = list(NOTES)
vw = bosses('Volt White')
differences = list(dict.fromkeys(NOTES))
ODD[:] = dict.fromkeys(ODD)
changed = {(b['name'], b['location']): b for b in vw if b not in bb}

gym = [BEGIN,
       "// GENERATED. Teams from the game's trainer data (hzla bb.js), checked against Drayano's \"Important Trainer Rosters\".",
       '// Full (Complete) version.',
       'Object.assign(GYM_DATA, {', '"Blaze Black": [']
for b in bb:
    gym += dump_boss(b)
gym += [']});', '',
        "// Volt White differs in two fights: Iris leads the Opelucid Gym, and N's last team uses Reshiram.",
        'GYM_DATA["Volt White"] = GYM_DATA["Blaze Black"].map(boss => {',
        '  const theirs = {']
assert list(changed) == [('Iris', 'Opelucid City'), ('N', "N's Castle")], list(changed)
for name, key in (('Drayden', ('Iris', 'Opelucid City')), ('N', ('N', "N's Castle"))):
    gym += [f'{js(name)}:'] + dump_boss(changed[key])
gym += ['  };',
        '  const swapped = boss.name === "Drayden" && !boss.postgame || boss.name === "N" && boss.location === "N\'s Castle";',
        '  return swapped ? theirs[boss.name] : boss;', '});', END, '']
splice(os.path.join(PUBLIC, 'gymdata-romhacks.js'), '\n'.join(gym), r'^Object\.assign\(GYM_DATA, \{', r'(?![\s\S])')

wilds = {v: routes(v) for v in ('Blaze Black', 'Volt White')}
data = ['  ' + BEGIN,
        "  // GENERATED. Wild areas, trades and legendaries: Drayano's \"Wild Pokemon\" and \"Item & Trade Changes\" documents.",
        '  // The wild document gives no levels. Gifts and statics it does not change are listed without levels.']
for game, list_ in wilds.items():
    data += [f'  {js(game)}: {{', '    badgeCount: 8,', '    routes: [']
    data += ['      { ' + js(r)[1:-1] + ' },' for r in list_]
    data += ['    ]', '  },', '']
data += ['  ' + END, '']
path = os.path.join(PUBLIC, 'gamedata-romhacks.js')
splice(path, '\n'.join(data), r'^  "Blaze Black": \{', r'^\}\);\n\n// ── POST-LOAD')
t = open(path, 'rb').read()
t = re.sub(rb' *\["Volt White", +"Blaze Black"\],\r?\n', b'', t)
open(path, 'wb').write(t)

print('Bosses:', len(bb), '| boss Pokemon', sum(len(t['team']) for b in bb for t in b['teams']))
print('Areas:', {g: (len(l), sum(len(r['encounters']) for r in l)) for g, l in wilds.items()})
print('\n'.join(ODD))
print(f'Document and game file differ in {len(differences)} places:')
print('\n'.join('  ' + d for d in differences))
