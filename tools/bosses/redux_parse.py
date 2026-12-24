"""Read the boss teams out of Drayano's "Trainer Changes.txt" (Redux v1.4.1).

Nothing here is typed in by hand: every Pokemon line is copied from the document.
"""
import re

MON = re.compile(r'^(?P<sp>.+?) \[(?P<ab>[^\]]+)\], lv\.(?P<lv>\d+)(?: @(?P<it>[^:]+))?: (?P<mv>.+)$')
STARTER = re.compile(r'^\(If you picked (\w+)\):$')
SHIFT = re.compile(r'Levels -(\d+) on Easy mode, \+(\d+) on Challenge mode')
# Boss fights the document does not mark with a crown.
EXTRA = ('Victini Guardian', 'Shadow Triad', 'Black Kyurem', 'White Kyurem', 'Heartbreaker Charles',
         'Hail Trainer', 'Sun Trainer', 'Rain Trainer', 'Sand Trainer')


def parse(path):
    lines = open(path, encoding='utf8').read().split('\n')
    start = next(i for i, l in enumerate(lines) if l == 'Trainer Changes' and lines[i-1].startswith('='))
    end = next(i for i, l in enumerate(lines) if l == 'The Postgame')
    area = sub = None
    shift = 0
    out, cur, starter, side, partner = [], None, None, None, False
    for i in range(start + 2, end):
        l = lines[i].rstrip()
        nxt = lines[i+1].rstrip() if i + 1 < end else ''
        if nxt == '+++':
            area, sub, shift, cur = l, None, 0, None
            continue
        if re.match(r'^~{5,}$', nxt) and re.match(r'^~{5,}$', lines[i-1].rstrip()):
            sub, cur = l.rstrip(':'), None
            continue
        if re.match(r'^(~{5,}|={5,})$', l):
            continue
        m = re.match(r'^~~~~~ (.+) ~~~~~$', l)
        if m:
            sub, cur = m[1], None
            continue
        if SHIFT.search(l):
            shift = int(SHIFT.search(l)[2])
            assert SHIFT.search(l)[1] == SHIFT.search(l)[2]
            continue
        if 'No level shift' in l:
            shift = 0
            continue
        is_head = l[:1] in '●○' if l else False
        if is_head or any(l.startswith(e) for e in EXTRA):
            starter = side = None
            partner = False
            crown = '♕' in l or '♛' in l
            if crown or any(e in l for e in EXTRA):
                cur = dict(line=i+1, head=l, area=area, sub=sub, shift=shift, mandatory=l[0] == '●',
                           cap='♛' in l, mons=[])
                out.append(cur)
            else:
                cur = None
            continue
        if cur is None:
            continue
        if l.startswith('Partner'):
            partner = True
            continue
        s = STARTER.match(l)
        if s:
            starter = s[1]
            continue
        m = MON.match(l)
        if m:
            if partner:
                continue          # the ally in a tag battle is not the boss
            cur['mons'].append(dict(line=i+1, species=m['sp'], ability=m['ab'], level=int(m['lv']),
                                    held=m['it'], moves=m['mv'].split(', '), starter=starter, side=side))
            continue
        if re.search(r'\((?:Left|Right) Side\):?$', l) or re.match(r'^(Left|Right) side:', l):
            side = l.rstrip(':')
            continue
        if l and l != '---' and not l.startswith((' ', '\t')) and 'Colress will show off' not in l:
            raise SystemExit(f'line {i+1} not understood: {l}')
    return out


if __name__ == '__main__':
    import sys
    for b in parse(sys.argv[1]):
        g = {}
        for m in b['mons']:
            g.setdefault((m['starter'], m['side']), []).append(m)
        print(b['line'], b['head'], '|', b['area'], '/', b['sub'], '| shift', b['shift'], '|',
              ' ; '.join(f"{k[0] or ''}{'/'+k[1] if k[1] else ''} {len(v)} max{max(x['level'] for x in v)}" for k, v in g.items()))
