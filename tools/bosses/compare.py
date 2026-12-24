"""Second check: compare both documents with trainer data read from the games themselves.

    python3 compare.py <redux doc> <redux calc file> <renplat doc> <renplat calc file>

The calc files are backups/bb2redux1-4.js and backups/rp.js from github.com/hzla/Dynamic-Calc-decomps.
They are read as JSON text and never executed. Every difference is written to
game-differences.json, keyed by the document's line number, and shows up as a note in the guide.
"""
import json, os, re, sys
from collections import defaultdict
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import redux_parse, renplat_parse


def load(path):
    t = open(path, encoding='utf8').read()
    t = t[t.index('{'):].rstrip().rstrip(';').rstrip()
    teams = defaultdict(list)
    for sp, sets in json.loads(t)['formatted_sets'].items():
        for s in sets.values():
            teams[s.get('tr_id')].append((sp, s))
    return teams


def norm(s):
    return re.sub(r'[^a-z0-9]', '', (s or '').lower().replace('♀', 'f').replace('♂', 'm'))


def moves(l):
    return sorted(norm(x) for x in l if x and x.strip('-'))


def best(pool, m):
    c = [(len(set(moves(m['moves'])) & set(moves(s['moves']))) + (s['level'] == m['level']) * .5, -i)
         for i, (sp, s) in enumerate(pool) if norm(sp).startswith(norm(m['species'])[:5])]
    return max(c) if c else None


def find(teams, mons):
    def score(t):
        pool, n = list(t), 0
        for m in mons:
            c = best(pool, m)
            if c:
                n += 1 + c[0]
                pool.pop(-c[1])
        return n - len(pool) * .1
    tid = max(teams, key=lambda t: score(teams[t]))
    return tid if score(teams[tid]) >= .55 * sum(1.5 + len(m['moves']) for m in mons) else None


def compare(label, teams, mons, expect, out, stats):
    """expect(m) = the level the game file should hold for this Pokemon."""
    tid = find(teams, mons)
    if tid is None:
        stats['missing'].append(label)
        for m in mons:
            stats['seen'].add(m['line'])
        return
    pool = list(teams[tid])
    for m in mons:
        c = best(pool, m)
        if not c:
            out[m['line']] = 'not on this team in the game file'
            stats['seen'].add(m['line'])
            continue
        sp, s = pool.pop(-c[1])
        if m['line'] in stats['seen']:
            continue
        stats['seen'].add(m['line'])
        e = []
        if norm(sp) != norm(m['species']):
            e.append(sp)
        if s['level'] != expect(m):
            e.append(f"Lv.{m['level'] + s['level'] - expect(m)}")
        if norm(s['ability']) != norm(m['ability']):
            e.append(f"ability {s['ability']}")
        item = s['item'] if s['item'] not in ('None', '') else None
        if norm(item) != norm(m['held']):
            e.append(f"item {item or 'none'}")
        if m.get('nature') and m['nature'] != s['nature']:
            e.append(f"nature {s['nature']}")
        if moves(m['moves']) != moves(s['moves']):
            d, g = moves(m['moves']), moves(s['moves'])
            extra = [x for x in s['moves'] if x and x.strip('-') and norm(x) not in d]
            lost = [x for x in m['moves'] if norm(x) not in g]
            e.append(' and '.join(filter(None, [
                f"{', '.join(extra)} instead of {', '.join(lost)}" if extra and lost else
                f"{', '.join(extra)} as well" if extra else f"no {', '.join(lost)}"])))
        if e:
            out[m['line']] = ', '.join(e)
        else:
            stats['same'] += 1
    if pool:
        stats['extra'].append((label, [sp for sp, _ in pool]))


if __name__ == '__main__':
    rd, rc, pd, pc = sys.argv[1:5]
    result = {}
    out, st = {}, dict(same=0, seen=set(), missing=[], extra=[])
    teams = load(rc)
    for b in redux_parse.parse(rd):
        only_challenge = re.search(r'\[Challenge mode\]', b['head'], re.I) or 'Victini Guardian' in b['head']
        groups = defaultdict(list)
        for m in b['mons']:
            groups[(m['starter'], m['side'])].append({**m, 'ability': m['ability'].rstrip('*')})
        for k, mons in groups.items():
            # The game stores the level before the difficulty shift is added.
            compare(f"line {b['line']} {b['head']} {k}", teams, mons,
                    (lambda m: m['level'] - b['shift']) if only_challenge else (lambda m: m['level']), out, st)
    result['redux'] = out
    print('Redux:', st['same'], 'of', len(st['seen']), 'identical;', len(out), 'differ; no game team for', st['missing'], 'extra', st['extra'])
    out, st = {}, dict(same=0, seen=set(), missing=[], extra=[])
    teams = load(pc)
    rows, blocks, _, odd = renplat_parse.parse(pd)
    assert not odd, odd
    for b in blocks:
        for r, mons in renplat_parse.teams_of(b, rows):
            compare(f"line {b['line']} {b['name']}", teams, mons, lambda m: m['level'], out, st)
    result['renplat'] = out
    print('Renegade Platinum:', st['same'], 'of', len(st['seen']), 'identical;', len(out), 'differ; no game team for', st['missing'], 'extra', st['extra'])
    here = os.path.dirname(os.path.abspath(__file__))
    json.dump(result, open(os.path.join(here, 'game-differences.json'), 'w', encoding='utf8'), indent=1, ensure_ascii=False)
