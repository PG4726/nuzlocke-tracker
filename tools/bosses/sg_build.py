"""Builds the Sacred Gold / Storm Silver areas and boss teams.

  python tools/bosses/sg_build.py <documentation folder> <sgss.js>

Documentation folder: the text files of github.com/zhenga8533-archive/sgss-wiki (branch main), which hold
Drayano's "Pokemon Locations" and "Special Events" documents and a player-made list of Sacred Gold's trainers.
sgss.js: backups/sgss.js of github.com/hzla/Dynamic-Calc-decomps (the game's trainer data).
Both are read as text and never run. Writes the marked block in public/gamedata-romhacks.js and
public/gymdata-romhacks.js. Change this script, not the blocks.
"""
import collections
import json
import os
import re
import sys

PUBLIC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public')
DOCS, CALC = sys.argv[1], sys.argv[2]
BEGIN = '// >>> Sacred Gold / Storm Silver (tools/bosses/sg_build.py)'
END = '// <<< Sacred Gold / Storm Silver'
GAMES = ['Sacred Gold', 'Storm Silver']
ODD = []


def read(name):
    return open(os.path.join(DOCS, name), encoding='utf-8', errors='replace').read().replace('\r', '')


def norm(s):
    return re.sub('[^a-z0-9]', '', s.lower().replace('♀', 'f').replace('♂', 'm'))


def js(x):
    return json.dumps(x, ensure_ascii=False)


types = open(os.path.join(PUBLIC, 'typedata.js'), encoding='utf8').read()
SPECIES = {norm(n): n for n in re.findall(r'^\s*"([^"]+)"\s*:\s*\[', types, re.M)}


def species(name):
    name = name.strip().replace('’', "'")
    name = {'Nidoran F': 'Nidoran♀', 'Nidoran M': 'Nidoran♂'}.get(name, name)
    assert norm(name) in SPECIES, f'unknown species {name!r}'
    return SPECIES[norm(name)]


# ─── Wild areas ───
KANTO = re.compile(r'^(Route ([1-9]|1\d|2[0-8])|Mt\. Moon|Rock Tunnel|Seafoam Islands|Victory Road|Cerulean Cave'
                   r"|Viridian Forest|Diglett's Cave)$")


def site_name(heading):
    base = re.sub(r'\s*\[.*\]', '', heading.replace('’', "'")).strip()
    if base == 'Bell Tower / Tin Tower':
        return 'Bell Tower'
    if base == 'Mt. Silver':
        return 'Mt. Silver' if 'Outside' in heading else 'Mt. Silver Cave'   # the two names a save file uses
    return base + ' (Kanto)' if KANTO.match(base) else base


def wild():
    lines = [l.strip() for l in read('Pokemon Locations.txt').split('\n')]
    lines = lines[lines.index('Encounters') + 2:]
    areas = {g: collections.OrderedDict() for g in GAMES}
    area, block, collecting = None, [], False

    def flush():
        for group in ' '.join(block).split(' / '):
            pending = []                                   # names waiting for a version marker
            for item in group.split(','):
                item = item.strip()
                if not item:
                    continue
                mark = re.search(r'[\[(](SG|SS|SG/SS)[\])]', item)
                name = species(re.sub(r'\s*[\[(][^\])]*[\])]', '', item))
                pending.append(name)
                if mark:
                    for game, short in zip(GAMES, ('SG', 'SS')):
                        if short in mark[1]:
                            area[game]['got'].update(dict.fromkeys(pending))
                    pending = []
            for game in GAMES:
                area[game]['got'].update(dict.fromkeys(pending))
        block.clear()

    for i, line in enumerate(lines):
        following = lines[i + 1] if i + 1 < len(lines) else ''
        header = re.match(r'(Sacred Gold |Storm Silver )?Wild Levels:', following)
        if line and header and 'Wild Levels' not in line:
            if block:
                flush()
            area = {g: areas[g].setdefault(site_name(line), {'got': {}, 'levels': []}) for g in GAMES}
            collecting = False
            continue
        levels = re.match(r'(Sacred Gold |Storm Silver )?Wild Levels: (\d+)\s*[-–]\s*(\d+)$', line)
        if levels:
            for g in GAMES:
                if not levels[1] or levels[1].strip() == g:
                    area[g]['levels'] += [int(levels[2]), int(levels[3])]
            continue
        label = line.endswith(':') and 'Wild Levels' not in line
        # a lone "Super" or "Meridian" is a stray half of the label under it
        if line in ('Super', 'Meridian') or not line or label or line.startswith(('*', '(See ', '---', 'Bug Catching Contest', 'Wild Levels')) \
                or 'Wild Levels' in line:
            if block:
                flush()
            collecting = label
            continue
        if collecting:
            block.append(line)
        else:
            ODD.append(f'line not read: {line}')
    if block:
        flush()
    return areas


# ─── Gifts, statics and legendaries ───
events = ' '.join(read('Special Events.txt').split())
items = ' '.join(read('Item Locations.txt').split())


def said(quote, text=None):
    assert quote in (text or events), f'the document no longer says {quote!r}'


def specials(game):
    gold = game == 'Sacred Gold'
    out = []

    def add(kind, what, place, names, level=None, quote=None, text=None):
        if quote:
            said(quote, text)
        line = {'name': f'{kind} — {what} ({place})', 'encounters': [species(n) for n in names]}
        if level:
            line['levels'] = str(level)
        out.append(line)

    gift = lambda *a, **k: add('Gift', *a, **k)
    static = lambda *a, **k: add('Static', *a, **k)
    for s in ('Chikorita', 'Cyndaquil', 'Totodile'):
        gift(s, 'New Bark Town', [s], 5, quote='The Johto starters remain in place')
    gift('Eevee', 'Mr. Pokémon', ['Eevee'], 5, quote='gift you with a Level 5 Eevee')
    gift('Togepi Egg', 'Mr. Pokémon', ['Togepi'], quote='Togepi, Spearow and Shuckle are totally unchanged')
    gift('Kanto starter', 'Violet City', ['Bulbasaur', 'Charmander', 'Squirtle'], quote='obtain a Kanto starter will be in Violet City')
    gift('Hoenn starter', 'Azalea Town', ['Treecko', 'Torchic', 'Mudkip'], quote='A Hoenn starter is first available in the Azalea Town')
    gift('Sinnoh starter', 'Goldenrod City', ['Turtwig', 'Chimchar', 'Piplup'], quote='first Sinnoh starter will be obtainable')
    gift('Spearow', 'Route 35', ['Spearow'], quote='Togepi, Spearow and Shuckle are totally unchanged')
    gift('Castform', 'Ecruteak City', ['Castform'], 25, quote='It comes at Level 25')
    gift('Pikachu', 'Cianwood City', ['Pikachu'], quote='hand the Pikachu over')
    gift('Shuckle', 'Cianwood City', ['Shuckle'], quote='Togepi, Spearow and Shuckle are totally unchanged')
    gift('Tyrogue', 'Mt. Mortar', ['Tyrogue'], quote='Tyrogue is unchanged')
    gift('Riolu Egg', 'Mahogany Town', ['Riolu'], quote='hatches into a Riolu')
    gift('Dragonair', "Dragon's Den", ['Dragonair'], 45, quote='Level 45 Dragonair')
    gift('Radio Pokémon', 'Tohjo Falls', ['Dragonite', 'Tyranitar', 'Salamence', 'Metagross', 'Garchomp'], 60,
         quote='appear at Level 60 in its shiny form')
    gift('Manaphy Egg', 'Route 40', ['Manaphy'], quote='a Manaphy Egg')
    gift('Other Johto starters', 'Saffron City', ['Chikorita', 'Cyndaquil', 'Totodile'], quote='receive the other two Johto starters')
    said('One of each fossil is obtained for free from a man in Goldenrod', items)
    add('Fossil', 'Omanyte / Kabuto / Lileep / Anorith / Cranidos / Shieldon', 'Goldenrod City',
        ['Omanyte', 'Kabuto', 'Lileep', 'Anorith', 'Cranidos', 'Shieldon'])

    static('Rotom', 'New Bark Town', ['Rotom'], 20, quote='encounter a Level 20 Rotom')
    static('Spiritomb', 'Azalea Town', ['Spiritomb'], 20, quote='encounter a Level 20 Spiritomb')
    static('Sudowoodo', 'Route 36', ['Sudowoodo'], 25, quote='it is now Level 25')
    static('Lapras — Fri', 'Union Cave', ['Lapras'], 25, quote='Lapras is now Level 25')
    static('Red Gyarados', 'Lake of Rage', ['Gyarados'], 40, quote='now Level 40 instead of Level 30')
    static('Snorlax', 'Route 11', ['Snorlax'], 60, quote='now being Level 60')
    # where a legendary stands is not always written down; Articuno, Zapdos and Mewtwo stand where they do in
    # HeartGold (PokéAPI), which is what the document means by "the same as in HG/SS"
    static('Articuno', 'Seafoam Islands', ['Articuno'], 60, quote='ten levels higher i.e. Level 60')
    static('Zapdos', 'Route 10', ['Zapdos'], 60, quote='ten levels higher i.e. Level 60')
    static('Moltres', 'Cinnabar Island', ['Moltres'], 60, quote='As with its relations, it is Level 60')
    static('Mewtwo', 'Cerulean Cave', ['Mewtwo'], 75, quote='it is now Level 75')
    static('Mew', 'Viridian Forest', ['Mew'], 45, quote='it is Level 45')
    static('Raikou', 'Roaming Johto', ['Raikou'], 40, quote='These beasts are exactly the same as HG/SS')
    static('Entei', 'Roaming Johto', ['Entei'], 40, quote='These beasts are exactly the same as HG/SS')
    static('Suicune', 'Route 25', ['Suicune'], 40, quote='These beasts are exactly the same as HG/SS')
    static('Lugia', 'Whirl Islands', ['Lugia'], quote='Lugia and Ho-oh are also unchanged')
    static('Ho-Oh', 'Bell Tower', ['Ho-Oh'], quote='Lugia and Ho-oh are also unchanged')
    static('Celebi', 'shrine', ['Celebi'], 45, quote='interact with the shrine')
    static('Regirock', 'Mt. Mortar', ['Regirock'], 40, quote='All three are encountered at Level 40')
    static('Regice', 'Ice Path', ['Regice'], 40, quote='Regice on the second to bottom floor of Ice Path')
    static('Registeel', 'Dark Cave', ['Registeel'], 40, quote='Registeel in the Blackthorn Side of Dark Cave')
    said('Latias (for SG players) or Latios (for SS players)')
    first, second = ('Latias', 'Latios') if gold else ('Latios', 'Latias')
    static(first, 'Roaming Kanto', [first], 35, quote='around the Kanto region at Level 35')
    static(second, 'Vermilion City', [second], 40, quote='it will be at Level 40')
    static('Groudon', 'Embedded Tower', ['Groudon'], quote='enter the Embedded Tower')
    static('Kyogre', 'Embedded Tower', ['Kyogre'], quote='see Kyogre')
    static('Rayquaza', 'Embedded Tower', ['Rayquaza'], 75, quote='shifted up to Level 75')
    static('Jirachi', 'Mt. Mortar', ['Jirachi'], 45, quote='Level 45 Jirachi')
    static('Deoxys', 'Route 3', ['Deoxys'], 60, quote='It will be at Level 60')
    for s in ('Uxie', 'Mesprit', 'Azelf'):
        static(s, 'Sinjoh Ruins', [s], 50, quote='All three are encountered at Level 50')
    for s in ('Dialga', 'Palkia', 'Giratina'):
        static(s, 'Sinjoh Ruins', [s], 70, quote='three are encountered at Level 70')
    static('Heatran', 'Cinnabar Island', ['Heatran'], 70, quote='encounter it at Level 70')
    static('Regigigas', 'Mt. Silver Cave', ['Regigigas'], 75, quote='appears at Level 75')
    static('Cresselia', 'Mt. Moon', ['Cresselia'], 50, quote='it is at Level 50')
    static('Darkrai', 'New Bark Town', ['Darkrai'], 50, quote='It appears at Level 50')
    static('Shaymin', 'National Park', ['Shaymin'], 45, quote='it is at Level 45')
    static('Arceus', 'Sinjoh Ruins', ['Arceus'], quote='head to the Mystri Stage')
    return out


def routes(game, areas):
    out = []
    for name, a in areas[game].items():
        got = list(a['got'])
        if name in ('Route 40', 'Route 41'):
            said('Level 30 Phione')
            got.append('Phione')
        line = {'name': name, 'encounters': got}
        if a['levels']:
            line['levels'] = f"{min(a['levels'])}-{max(a['levels'])}"
        out.append(line)
    return out + specials(game)


# ─── Trainers ───
text = open(CALC, encoding='utf8').read()
TRAINERS = collections.defaultdict(list)
for sp, sets in json.loads(text[text.index('{'):text.rindex('}') + 1])['formatted_sets'].items():
    for name, s in sets.items():
        TRAINERS[s['tr_id']].append(dict(s, species=sp))
for v in TRAINERS.values():
    v.sort(key=lambda s: s.get('sub_index', 0))


def trainer_list():
    """The player-made list: detail blocks (species, level, item, ability, moves) and one-line teams."""
    lines = read('Trainer Pokemon.txt').split('\n')
    blocks, lineups, current = [], [], None
    for line in lines:
        m = re.match(r'^\s*([^(@]+?)\s*\(Lv\. ?(\d+)\s*\)\s*@\s*(.*?)\s*/\s*(.*?)\s*/\s*(.*?)\s*$', line)
        if m:
            if current is None:
                current = []
                blocks.append(current)
            current.append({'species': m[1], 'level': int(m[2]), 'item': m[3], 'ability': m[4],
                            'moves': [x.strip() for x in m[5].split(',')]})
            continue
        current = None
        team = re.findall(r"([A-Z][A-Za-z0-9'\-.♀♂ ]*?) Lv\. ?(\d+)", re.split(r'\s{2,}', line, 1)[-1]) \
            if re.search(r'\s{2,}', line) else []
        if team:
            lineups.append([(s.strip(), int(l)) for s, l in team])
    return blocks, lineups


BLOCKS, LINEUPS = trainer_list()


def species_key(name):
    return 'rotom' if norm(name).startswith('rotom') else norm(name)


def find(lineups, game):
    """The listed team with the same species and (all but) the same levels."""
    best, off = None, 4
    for team in lineups:
        a = sorted((species_key(s), l) for s, l in team)
        b = sorted((species_key(s['species']), s['level']) for s in game)
        if [x[0] for x in a] == [x[0] for x in b]:
            d = sum(abs(x[1] - y[1]) for x, y in zip(a, b))
            if d < off:
                best, off = team, d
    return best


NOTES, NO_DETAIL, UNLISTED = [], [], []


def one_off(game):
    """A listed team that differs in one species only, at the same levels: (listed, game) names."""
    for team in LINEUPS:
        a, b = collections.Counter((species_key(s), l) for s, l in team), collections.Counter((species_key(s['species']), s['level']) for s in game)
        if len(team) == len(game) and sum((a - b).values()) == 1:
            (theirs, level), (ours, other) = list((a - b))[0], list((b - a))[0]
            if level == other:
                return SPECIES[theirs], SPECIES[ours]
    return None


def mon(s, doc):
    """A game Pokemon, checked against its line in the trainer list. A value they disagree on is left out."""
    item = None if s['item'] in ('None', '') else s['item']
    d = {'species': species(s['species']), 'level': s['level']}
    if s['ability'] not in ('-', ''):
        d['ability'] = s['ability']
    d['held'] = item or '—'
    if s.get('nature'):
        d['nature'] = s['nature']
    d['moves'] = [m for m in s['moves'] if m.strip('-—')]
    notes = []
    if doc:
        if doc['level'] != s['level']:
            notes.append(f"Game file has Lv.{s['level']}, the trainer list Lv.{doc['level']}.")
        listed_item = None if doc['item'] == 'None' else doc['item']
        if norm(listed_item or '') != norm(item or ''):
            del d['held']
            notes.append(f"Item unconfirmed: game file has {item or 'none'}, the trainer list {listed_item or 'none'}.")
        if 'ability' not in d:
            d['ability'] = doc['ability']
        elif norm(doc['ability']) != norm(d['ability']):
            notes.append(f"Ability unconfirmed: game file has {d.pop('ability')}, the trainer list {doc['ability']}.")
        listed = [m for m in doc['moves'] if m.strip('-—')]
        lost = [m for m in d['moves'] if norm(m) not in map(norm, listed)]
        extra = [m for m in listed if norm(m) not in map(norm, d['moves'])]
        if lost or extra:
            d['moves'] = [m for m in d['moves'] if m not in lost]
            notes.append(f"Move unconfirmed: game file has {', '.join(lost) or 'none'}, the trainer list {', '.join(extra) or 'none'}.")
    if notes:
        d['note'] = ' '.join(notes)
        NOTES.append(f"{d['species']} {d['level']}: {d['note']}")
    return d


def team(ids, **extra):
    game = [s for i in ids for s in TRAINERS[i]]
    assert game, ids
    block = find([[(m['species'], m['level']) for m in b] for b in BLOCKS], game)
    details = []
    if block:
        left = list(next(b for b in BLOCKS if [(m['species'], m['level']) for m in b] == block))
        for s in game:
            same = [m for m in left if species_key(m['species']) == species_key(s['species'])]
            m = next((m for m in same if m['level'] == s['level']), same[0])
            left.remove(m)
            details.append(mon(s, m))
    else:
        details = [mon(s, None) for s in game]
        label = f"{ids[0]} {', '.join(s['species'] + ' ' + str(s['level']) for s in game)}"
        if find(LINEUPS, game):
            NO_DETAIL.append(label)
            note = 'The trainer list gives species and levels for this fight. Everything else is from the game file alone.'
        elif one_off(game):
            theirs, ours = one_off(game)
            UNLISTED.append(f'{label}: the list has {theirs} for {ours}')
            note = f'The trainer list has {theirs} where the game file has {ours}; this is the game file\'s team.'
        else:
            UNLISTED.append(label)
            note = 'From the game file alone: the trainer list does not have this fight.'
        extra['notes'] = [note] + extra.get('notes', [])
    t = dict(extra)
    t['team'] = details
    return t


def boss(name, title, location, typ, teams, badge='—', **flags):
    b = {'name': name, 'title': title, 'badge': badge, 'location': location, 'type': typ}
    b.update(flags)
    b['teams'] = teams
    return b


POST = {'postgame': True}
EXTRA = {'postgame': True, 'optional': True}
LEAGUE = 'Pokémon League'


def bosses():
    one = lambda name, title, location, typ, tid, badge='—', **f: boss(name, title, location, typ, [team([tid])], badge, **f)

    def silver(location, ids, **flags):
        """ids: the team with Meganium's line, Typhlosion's, Feraligatr's. The rival takes the starter that beats yours."""
        teams = [team([tid], starter=mine) for mine, tid in zip(('Totodile', 'Chikorita', 'Cyndaquil'), ids)]
        return boss('Silver', 'Rival', location, 'Mixed', teams, **flags)

    def leader(n, name, location, typ, tid, badge, recommend=None, **flags):
        if recommend:
            flags['recommend'] = recommend
        return one(name, f'Gym Leader {n}', location, typ, tid, badge, **flags)

    rocket = lambda name, title, location, tid, **f: one(name, title, location, 'Mixed', tid, **f)
    out = [
        silver('Cherrygrove City', (495, 496, 497)),
        leader(1, 'Falkner', 'Violet City', 'Flying', 20, 'Zephyr Badge', ['Electric', 'Ice', 'Rock']),
        rocket('Proton', 'Team Rocket Executive', 'Slowpoke Well', 486),
        leader(2, 'Bugsy', 'Azalea Town', 'Bug', 21, 'Hive Badge', ['Fire', 'Flying', 'Rock']),
        silver('Azalea Town', (1, 266, 269)),
        boss('Lyra / Ethan', 'Pokémon Trainer', 'Goldenrod Tunnel', 'Mixed',
             [team([11], rival='Lyra'), team([19], rival='Ethan')]),
        leader(3, 'Whitney', 'Goldenrod City', 'Normal', 30, 'Plain Badge', ['Fighting']),
        silver('Burned Tower', (263, 267, 270)),
        leader(4, 'Morty', 'Ecruteak City', 'Ghost', 31, 'Fog Badge', ['Dark', 'Ghost']),
        one('Eusine', 'Mystery Man', 'Cianwood City', 'Mixed', 498),
        leader(5, 'Chuck', 'Cianwood City', 'Fighting', 34, 'Storm Badge', ['Psychic', 'Flying']),
        rocket('Ariana', 'Team Rocket Executive', 'Route 47', 107),
        rocket('Petrel', 'Team Rocket Executive', 'Cliff Cave', 171),
        rocket('Archer', 'Team Rocket Executive', 'Safari Zone Gate', 170),
        leader(6, 'Jasmine', 'Olivine City', 'Steel', 33, 'Mineral Badge', ['Fire', 'Fighting', 'Ground']),
        rocket('Petrel', 'Team Rocket Executive', 'Team Rocket HQ', 488),
        rocket('Ariana', 'Team Rocket Executive', 'Team Rocket HQ', 479),
        leader(7, 'Pryce', 'Mahogany Town', 'Ice', 32, 'Glacier Badge', ['Fire', 'Fighting', 'Rock', 'Steel']),
        rocket('Petrel', 'Team Rocket Executive', 'Radio Tower', 487),
        rocket('Proton', 'Team Rocket Executive', 'Radio Tower', 706),
        rocket('Ariana', 'Team Rocket Executive', 'Radio Tower', 478),
        rocket('Archer', 'Team Rocket Executive', 'Radio Tower', 485),
        rocket('Giovanni', 'Team Rocket Boss', 'Radio Tower', 700, major=True),
        silver('Goldenrod City', (288, 289, 271)),
        leader(8, 'Clair', 'Blackthorn City', 'Dragon', 35, 'Rising Badge', ['Ice', 'Dragon']),
        boss('Kimono Girls', 'Kimono Girls', 'Ecruteak City', 'Mixed',
             [team([162, 160, 225, 226, 164, 161, 163], notes=['Seven fights, one Pokémon each.'])]),
        silver('Victory Road', (264, 268, 272)),
        one('Will', 'Elite Four 1', LEAGUE, 'Psychic', 245, recommend=['Bug', 'Ghost', 'Dark']),
        one('Koga', 'Elite Four 2', LEAGUE, 'Poison', 247, recommend=['Ground', 'Psychic']),
        one('Bruno', 'Elite Four 3', LEAGUE, 'Fighting', 418, recommend=['Psychic', 'Flying']),
        one('Karen', 'Elite Four 4', LEAGUE, 'Dark', 246, recommend=['Fighting', 'Bug']),
        one('Lance', 'Champion', LEAGUE, 'Dragon', 244, recommend=['Ice', 'Dragon']),
        # Kanto
        leader(9, 'Brock', 'Pewter City', 'Rock', 253, 'Boulder Badge', **POST),
        silver('Mt. Moon', (285, 286, 287), **POST),
        leader(10, 'Misty', 'Cerulean City', 'Water', 254, 'Cascade Badge', **POST),
        leader(11, 'Lt. Surge', 'Vermilion City', 'Electric', 255, 'Thunder Badge', **POST),
        leader(12, 'Janine', 'Fuchsia City', 'Poison', 257, 'Soul Badge', **POST),
        leader(13, 'Erika', 'Celadon City', 'Grass', 256, 'Rainbow Badge', **POST),
        leader(14, 'Sabrina', 'Saffron City', 'Psychic', 258, 'Marsh Badge', **POST),
        leader(15, 'Blaine', 'Seafoam Islands', 'Fire', 259, 'Volcano Badge', **POST),
        leader(16, 'Blue', 'Viridian City', 'Mixed', 261, 'Earth Badge', **POST),
        one('Red', 'Pokémon Trainer', 'Mt. Silver', 'Mixed', 260, **POST),
        one('Will', 'Elite Four 1, round 2', LEAGUE, 'Psychic', 702, **EXTRA),
        one('Koga', 'Elite Four 2, round 2', LEAGUE, 'Poison', 703, **EXTRA),
        one('Bruno', 'Elite Four 3, round 2', LEAGUE, 'Fighting', 704, **EXTRA),
        one('Karen', 'Elite Four 4, round 2', LEAGUE, 'Dark', 705, **EXTRA),
        one('Lance', 'Champion, round 2', LEAGUE, 'Dragon', 701, **EXTRA),
        silver(LEAGUE, (489, 490, 491), **EXTRA),
        one('Clair', "Dragon's Den", "Dragon's Den", 'Dragon', 734, **EXTRA),
        one('Lance', "Dragon's Den", "Dragon's Den", 'Dragon', 733, **EXTRA),
        silver("Dragon's Den", (735, 736, 737), **EXTRA),
        one('???', 'Post-game challenge', 'Cerulean Cave', 'Mixed', 511, **EXTRA),
    ]
    rematches = [('Falkner', 712, 'Flying'), ('Bugsy', 713, 'Bug'), ('Whitney', 714, 'Normal'), ('Morty', 715, 'Ghost'),
                 ('Chuck', 718, 'Fighting'), ('Jasmine', 717, 'Steel'), ('Pryce', 716, 'Ice'), ('Clair', 719, 'Dragon'),
                 ('Brock', 720, 'Rock'), ('Misty', 721, 'Water'), ('Lt. Surge', 722, 'Electric'), ('Erika', 723, 'Grass'),
                 ('Janine', 724, 'Poison'), ('Sabrina', 725, 'Psychic'), ('Blaine', 726, 'Fire'), ('Blue', 727, 'Mixed')]
    out += [one(n, 'Gym Leader rematch', 'Saffron City', typ, tid, **EXTRA) for n, tid, typ in rematches]
    out += [rocket(n, 'Team Rocket rematch', 'Saffron City', tid, **EXTRA)
            for n, tid in (('Proton', 473), ('Petrel', 474), ('Ariana', 475), ('Archer', 476), ('Giovanni', 477))]
    # fights Drayano added that no document places
    nowhere = 'Place not documented'
    out += [one('Steven', 'Champion (post-game)', nowhere, 'Steel', 521, **EXTRA),
            one('Cynthia', 'Champion (post-game)', nowhere, 'Mixed', 526, **EXTRA),
            one('Eusine', 'Mystery Man', nowhere, 'Mixed', 529, **EXTRA),
            boss('Lyra / Ethan', 'Pokémon Trainer', nowhere, 'Mixed',
                 [team([532], rival='Lyra'), team([531], rival='Ethan')], **EXTRA)]
    return out


# ─── Writing ───
def splice(path, block, first, after):
    """Replace the marked block. The first time, replace from `first` up to `after` (regexes); no regex: append."""
    raw = open(path, 'rb').read().decode('utf8')
    crlf = '\r\n' in raw
    t = raw.replace('\r\n', '\n')
    if BEGIN in t:
        a, b = t.rfind('\n', 0, t.index(BEGIN)) + 1, t.index(END) + len(END) + 1
    elif first:
        a, b = re.search(first, t, re.M).start(), re.search(after, t, re.M).start()
    else:
        t = t.rstrip('\n') + '\n\n'
        a = b = len(t)
    t = t[:a] + block + t[b:]
    t = t.replace('    ["Sacred Gold",  "Storm Silver"],\n', '')     # the two versions are no longer identical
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


areas = wild()
game_lines = [f'  {BEGIN}',
              "  // GENERATED. Wild areas: Drayano's \"Pokemon Locations\" (every method except Headbutt, both times of day,",
              "  // swarms and radio). Gifts and legendaries: Drayano's \"Special Events\"."]
for game in GAMES:
    game_lines += [f'  {js(game)}: {{', '    badgeCount: 16,', '    routes: [']
    game_lines += [f'      {js(r)},' for r in routes(game, areas)]
    game_lines += ['    ]', '  },', '']
game_lines += [f'  {END}', '']

all_bosses = bosses()
gym = [BEGIN,
       "// GENERATED. Teams from the game's trainer data (hzla sgss.js), checked against a player-made list of",
       "// Sacred Gold's trainers (@JD48096761, v1.05). Full (Complete) version.",
       'Object.assign(GYM_DATA, {', '"Sacred Gold": [']
for b in all_bosses:
    gym += dump_boss(b)
gym += [']});', 'GYM_DATA["Storm Silver"] = GYM_DATA["Sacred Gold"];', END, '']

splice(os.path.join(PUBLIC, 'gymdata-romhacks.js'), '\n'.join(gym), None, None)
splice(os.path.join(PUBLIC, 'gamedata-romhacks.js'), '\n'.join(game_lines),
       r'^ *// [═�]+.*\n *// *STORM SILVER', r'^ *// Renegade Platinum lives')

mons = [m for b in all_bosses for t in b['teams'] for m in t['team']]
print('Bosses:', len(all_bosses), '| boss Pokemon', len(mons))
for game in GAMES:
    r = routes(game, areas)
    print(game, '| areas', len(r), '| entries', sum(len(x['encounters']) for x in r))
for line in dict.fromkeys(ODD):
    print(line)
print(f'Teams with no detail block in the trainer list: {len(NO_DETAIL)}; not in the list at all: {len(UNLISTED)}')
for line in UNLISTED:
    print('  unlisted:', line)
print(f'List and game file differ in {len(dict.fromkeys(NOTES))} places:')
for line in dict.fromkeys(NOTES):
    print(' ', line)
