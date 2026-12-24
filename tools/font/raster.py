from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
def load(p):
    f=TTFont(p);gs=f.getGlyphSet();out={}
    for cp,n in f.getBestCmap().items():
        pen=DecomposingRecordingPen(gs);gs[n].draw(pen)
        polys=[];cur=[]
        for op,a in pen.value:
            if op in('moveTo','lineTo'):cur.append(a[0])
            elif op in('closePath','endPath'):polys.append(cur);cur=[]
            else: raise Exception(op)
        px=set()
        for r in range(-2,11):
            for c in range(-1,9):
                x=c*64+32;y=r*64+32;w=0
                for P in polys:
                    for i in range(len(P)):
                        (x0,y0),(x1,y1)=P[i],P[(i+1)%len(P)]
                        if (y0>y)!=(y1>y) and x < x0+(y-y0)*(x1-x0)/(y1-y0): w+= 1 if y1>y0 else -1
                if w: px.add((c,r))
        out[cp]=(px,f['hmtx'][n][0]//64)
    return out
def show(g):
    rows=[]
    for r in range(9,-3,-1): rows.append([''.join('#' if (c,r) in px else '.' for c in range(0,w)) for px,w in g])
    return '\n'.join('  '.join(x) for x in rows)
if __name__=='__main__':
    G=load('metax.ttf')
    for s in ['ABGKMNQRSWXY','abdefghijklm','nopqrstuvwyz','0123456789','.,:;!?%/$é\'"','“”‘’À\\']:
        print(s);print(show([G[ord(c)] for c in s]));print()
