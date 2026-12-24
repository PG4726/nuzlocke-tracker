import sys
from raster import load, show
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
G=load('metax.ttf')
def art(ch,top,rows,adv=None):
    px={(c,top-r) for r,row in enumerate(rows) for c,k in enumerate(row) if k=='#'}
    w=max([c for c,_ in px]+[0])+1
    G[ord(ch)]=(px,adv or w+1)
# column 0 is always blank side bearing, like the originals
art('(',10-1+0,['..#','.#.','.#.','.#.','.#.','.#.','.#.','.#.','.#.','..#'])
art(')',9,['.#.','..#','..#','..#','..#','..#','..#','..#','..#','.#.'])
art('[',9,['.##','.#.','.#.','.#.','.#.','.#.','.#.','.#.','.#.','.##'])
art(']',9,['.##','..#','..#','..#','..#','..#','..#','..#','..#','.##'])
art('{',9,['..##','..#.','..#.','..#.','.#..','.#..','..#.','..#.','..#.','..##'])
art('}',9,['.##.','..#.','..#.','..#.','...#','...#','..#.','..#.','..#.','.##.'])
art('|',9,['.#']*10)
art('-',4,['.####']); art('–',4,['.#####']); art('—',4,['.#######']); art('−',4,['.#####'])
art('_',-1,['.#####'])
art('+',6,['...#..','...#..','.#####','...#..','...#..'])
art('=',5,['.#####','......','.#####'])
art('*',9,['...#..','.#.#.#','..###.','.#.#.#','...#..'])
art('×',6,['.#...#','..#.#.','...#..','..#.#.','.#...#'])
art('#',8,['..#.#.','..#.#.','.#####','..#.#.','..#.#.','.#####','..#.#.','..#.#.'])
art('&',9,['..##...','.#..#..','.#..#..','..##...','..##...','.#..#.#','.#..#.#','.#...#.','.#..##.','..##..#'])
art('@',8,['..####.','.#....#','.#.##.#','.#.##.#','.#.##.#','.#.###.','.#.....','..####.'])
art('<',7,['....#','...#.','..#..','.#...','..#..','...#.','....#'])
art('>',7,['.#...','..#..','...#.','....#','...#.','..#..','.#...'])
art('≤',8,['....#','...#.','..#..','.#...','..#..','...#.','....#','.....','.####'])
art('≥',8,['.#...','..#..','...#.','....#','...#.','..#..','.#...','.....','.####'])
art('~',5,['..##..#','.#..##.']); art('≈',6,['..##..#','.#..##.','.......','..##..#','.#..##.'])
art('^',9,['...#..','..#.#.','.#...#']); art('`',9,['.#.','..#'])
art('…',0,['.#.#.#']); art('·',4,['.##','.##']); art('•',5,['.###','.###','.###'])
art('°',9,['..#.','.#.#','.#.#','..#.'])
art('→',6,['....#..','.....#.','.######','.....#.','....#..'])
art('←',6,['...#..','..#...','.######','..#...','...#..'])
art('↑',8,['...#..','..###.','.#.#.#','...#..','...#..','...#..','...#..','...#..'])
art('↓',8,['...#..','...#..','...#..','...#..','...#..','.#.#.#','..###.','...#..'])
art('▶',7,['.#...','.##..','.###.','.####','.###.','.##..','.#...'])
art('◀',7,['....#','...##','..###','.####','..###','...##','....#'])
art('▼',6,['.#######','..#####.','...###..','....#...']); art('▲',6,['....#...','...###..','..#####.','.#######'])
art('■',6,['.#####']*5); art('●',6,['..###.','.#####','.#####','.#####','..###.'])
art('✓',7,['......#','.....#.','.....#.','.#..#..','.#..#..','..##...','...#...'])
art('✕',6,['.#...#','..#.#.','...#..','..#.#.','.#...#'])
art('♀',9,['..###.','.#...#','.#...#','.#...#','..###.','...#..','.#####','...#..','...#..'])
art('♂',9,['...###','....##','...#.#','..#...','.###..','#...#.','#...#.','#...#.','.###..'])
G[ord('♂')]=({(c+1,r) for c,r in G[ord('♂')][0]},8)
art('★',8,['....#...','....#...','...###..','.#######','..#####.','..#####.','..##.##.','.##...##'])
art('½',9,['.#.....#','.#....#.','.#...#..','.#..#...','...#....','..#.##..','.#....#.','.....#..','....#...','....###.'])
# accents on lowercase / caps from existing letters
def acc(new,base,rows,top,dx=0):
    b,w=G[ord(base)]; px=set(b)
    for r,row in enumerate(rows):
        for c,k in enumerate(row):
            if k=='#': px.add((c+dx,top-r))
    G[ord(new)]=(px,w)
ac=['....#.','...#..'];gr=['..#...','...#..'];ci=['...#..','..#.#.'];di=['..#.#.'];ti=['..#..#','.#.##.']
def noi():  # dotless i
    b,w=G[ord('i')]; return ({p for p in b if p[1]<=5},w)
for n,b in zip('áóú','aou'): acc(n,b,ac,8)
for n,b in zip('àèòù','aeou'): acc(n,b,gr,8)
for n,b in zip('âêôû','aeou'): acc(n,b,ci,8)
for n,b in zip('äëöü','aeou'): acc(n,b,di,7)
for n,b in zip('ñõã','noa'): acc(n,b,ti,8)
i=noi(); G[ord('ı')]=i
G[ord('í')]=(i[0]|{(3,8),(2,7)},4); G[ord('ï')]=(i[0]|{(1,7),(3,7)},4)
c,w=G[ord('c')]; G[ord('ç')]=(c|{(3,-1),(2,-2)},w)
# capitals with accents need headroom: squash cap to 9 rows by dropping one row
def cap(new,base,rows):
    b,w=G[ord(base)]; px={(x,y if y<4 else y-1) for x,y in b if y!=4}
    for r,row in enumerate(rows):
        for c,k in enumerate(row):
            if k=='#': px.add((c,11-r))
    G[ord(new)]=(px,w)
for n,b in (('É','E'),('Á','A'),('Ó','O')): cap(n,b,['....#.'])
G[ord('\u00a0')]=G[32]
G[ord("'")]=({(1,9),(1,8),(1,7)},3); G[ord('"')]=({(x,y) for x in(1,3) for y in(9,8,7)},5)
# tighter, more legible brackets width
def outline(px,scale_x):
    edges={}
    def add(a,b): edges.setdefault(a,[]).append(b)
    for (x,y) in px:   # clockwise (TrueType fill) in y-up space
        if (x-1,y) not in px: add((x,y),(x,y+1))
        if (x,y+1) not in px: add((x,y+1),(x+1,y+1))
        if (x+1,y) not in px: add((x+1,y+1),(x+1,y))
        if (x,y-1) not in px: add((x+1,y),(x,y))
    loops=[]
    while edges:
        s=next(iter(edges)); cur=s; prev=None; loop=[]
        while True:
            opts=edges[cur]
            if len(opts)>1 and prev:  # at diagonal touch: turn right, keeping pixels separate
                d=(cur[0]-prev[0],cur[1]-prev[1]); right=(d[1],-d[0])
                n=next((o for o in opts if (o[0]-cur[0],o[1]-cur[1])==right),opts[0])
            else: n=opts[0]
            opts.remove(n)
            if not opts: del edges[cur]
            loop.append(cur); prev,cur=cur,n
            if cur==s: break
        P=[]
        for k in range(len(loop)):
            a,b,c=loop[k-1],loop[k],loop[(k+1)%len(loop)]
            if (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]): P.append(b)
        loops.append([(x*scale_x,y*64) for x,y in P])
    return loops
WIDE={}
def wide(ch,rows):
    WIDE[ord(ch)]=({(c,9-r) for r,row in enumerate(rows) for c,k in enumerate(row) if k=='#'},8)
wide('M',['.#.....#']*2+['.##...##']*2+['.#.#.#.#']*2+['.#..#..#']*2+['.#.....#']*2)
wide('W',['.#.....#']*2+['.#..#..#']*4+['.#.#.#.#']*2+['..#...#.']*2)
wide('m',['........']*4+['.###.##.']+['.#..#..#']*5)
wide('w',['........']*4+['.#..#..#']*4+['.#.#.#.#','..#...#.'])
def build(path,bold):
    names={cp:('uni%04X'%cp) for cp in G}
    glyphs={};metrics={}
    pen=TTGlyphPen(None);[pen.lineTo(p) if i else pen.moveTo(p) for i,p in enumerate([(64,0),(64,640),(384,640),(384,0)])];pen.closePath();glyphs['.notdef']=pen.glyph();metrics['.notdef']=(448,64)
    for cp,(px,w) in G.items():
        if bold and cp in WIDE: px,w=WIDE[cp]
        fine={(x*2+d,y) for x,y in px for d in ((0,1,2) if bold and cp not in (37,189,64) else (0,1))}
        pen=TTGlyphPen(None)
        for L in outline(fine,32):
            for i,p in enumerate(L): (pen.lineTo if i else pen.moveTo)(p)
            pen.closePath()
        g=pen.glyph(); glyphs[names[cp]]=g
        lsb=min([x for x,_ in fine],default=0)*32
        metrics[names[cp]]=(w*64+(32 if bold else 0),lsb)
    fb=FontBuilder(1024,isTTF=True)
    fb.setupGlyphOrder(list(glyphs)); fb.setupCharacterMap(names|{}); fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=832,descent=-192)
    sty='Bold' if bold else 'Regular'
    fb.setupNameTable(dict(copyright='Based on "Pokemon B/W" by metax (c) 2011, CC BY 3.0. Extra glyphs, bold weight and metrics added for Nuzlocke Tracker; same licence.',
      familyName='Unova BW',styleName=sty,uniqueFontIdentifier='UnovaBW-'+sty,fullName='Unova BW '+sty,psName='UnovaBW-'+sty,version='Version 1.0',
      designer='metax; modified',licenseDescription='Creative Commons Attribution 3.0',licenseInfoURL='https://creativecommons.org/licenses/by/3.0/'))
    fb.setupOS2(sTypoAscender=832,sTypoDescender=-192,sTypoLineGap=0,usWinAscent=832,usWinDescent=192,usWeightClass=700 if bold else 400,sxHeight=384,sCapHeight=640)
    fb.setupPost()
    fb.save(path+'.ttf'); fb.font.flavor='woff2'; fb.font.save(path+'.woff2')
build('unova-bw-400',False); build('unova-bw-700',True)
for s in ['()[]-–+=*×#&','@<>≤≥~…·•°→←','↑↓▶◀▼▲✓✕♀♂★½','óñíÉ\'"●■']: print(s);print(show([G[ord(c)] for c in s]))
