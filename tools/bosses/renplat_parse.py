"""Read the boss teams out of Drayano's "Trainer Pokemon.txt" (Renegade Platinum v1.3.0).

Every boss is in the document twice: once as a summary row (species and level) and
once in detail (item, nature, ability, moves). Both are read, and they must agree.
"""
import re

SUM = re.compile(r'^(?P<n>\S.*?)\s{2,}(?P<t>\S.* Lv\. \d+.*)$')
SMON = re.compile(r'^(.+) Lv\. (\d+)$')
MON = re.compile(r'^(?P<sp>.+?) \(Lv\. (?P<lv>\d+)(?:, (?P<iv>\d+) IV)?\) @ (?P<it>.+?)\s+/\s+(?P<na>\S+)\s+/\s+(?P<ab>.+?)\s+/\s+(?P<mv>.+?)$')


def parse(path):
    L = [l.rstrip() for l in open(path, encoding='utf8').read().split('\n')]
    start = L.index('Area Changes')
    area, rows, blocks, cur, odd = None, [], [], None, []
    for i in range(start + 2, len(L)):
        l = L[i]
        if i + 1 < len(L) and L[i+1] == '---':
            area, cur = l, None
            continue
        if not l or l == '---' or l.startswith('==='):
            cur = None if not l else cur
            continue
        m = MON.match(l)
        if m:
            if cur is None:
                # Arcade Star Dahlia's detail block has no name line: it belongs to the row above it.
                cur = dict(line=i+1, area=area, name=rows[-1]['name'], mons=[])
                blocks.append(cur)
            mv = m['mv']; flag = mv.endswith('(!)')
            mv = re.sub(r'\s*\(!\)$', '', mv)
            ab = m['ab']
            cur['mons'].append(dict(line=i+1, species=m['sp'], level=int(m['lv']), iv=m['iv'],
                held=None if m['it'] == 'None' else m['it'], nature=None if m['na'] == '?' else m['na'],
                ability=re.sub(r'\s*\(!\)$', '', ab), changed=ab.endswith('(!)'),
                moves=[x.strip() for x in mv.split(',')], pick=flag))
            continue
        m = SUM.match(l)
        if m:
            team = []
            for x in m['t'].split(', '):
                q = SMON.match(x.strip())
                if not q: odd.append((i+1, 'summary: ' + x)); continue
                team.append((q[1], int(q[2])))
            rows.append(dict(line=i+1, area=area, name=m['n'], team=team))
            continue
        cur = dict(line=i+1, area=area, name=l, mons=[])
        blocks.append(cur)
    empty = [b for b in blocks if not b['mons']]
    return rows, [b for b in blocks if b['mons']], empty, odd



def clean(name):
    """Row and header names, without markers and with the document's one spelling slip fixed."""
    return re.sub(r'^\(.*?\) ', '', name).replace(' *', '').replace('Bryon', 'Byron').strip()


def teams_of(block, rows):
    """Every summary row this detail block describes, with its Pokemon in row order."""
    have = {(m['species'], m['level']) for m in block['mons']}
    out = []
    for r in rows:
        if clean(r['name']) != clean(block['name']) or not set(r['team']) <= have:
            continue
        used, mons = set(), []
        for sp, lv in r['team']:
            i = next(i for i, m in enumerate(block['mons']) if (m['species'], m['level']) == (sp, lv) and i not in used)
            used.add(i)
            mons.append(block['mons'][i])
        if len(mons) == len(block['mons']) or any(m['pick'] for m in block['mons']):
            out.append((r, mons))
    assert out, f"line {block['line']}: no summary row matches"
    covered = {m['line'] for _, ms in out for m in ms}
    assert covered == {m['line'] for m in block['mons']}, f"line {block['line']}: some detail rows are in no team"
    return out


if __name__ == '__main__':
    import sys
    rows, blocks, empty, odd = parse(sys.argv[1])
    print('rows', len(rows), 'blocks', len(blocks), 'detail mons', sum(len(b['mons']) for b in blocks))
    print('odd', odd); print('empty', [(b['line'], b['name'][:70]) for b in empty])
    for b in blocks:
        nm = re.sub(r'^\(.*?\) ', '', b['name'])
        have = {(m['species'], m['level']) for m in b['mons']}
        hits = [r for r in rows if r['area'] and set(r['team']) <= have and len(r['team']) > 0 and (r['name'].split()[-1] == nm.split()[-1] or nm.split()[-1] in r['name'] or r['area'] == b['area'])]
        print(b['line'], b['area'], '|', b['name'], len(b['mons']), 'pick' if any(m['pick'] for m in b['mons']) else '', '<-', [(r['line'], r['name'], len(r['team'])) for r in hits])
