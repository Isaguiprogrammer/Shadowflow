# Atkinson Hyperlegible Next (OFL) con el cero sin barra: en marcadores y horas la barra estorba.
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.varLib.iup import iup_delta
f=TTFont(sys.argv[1]);G=f['glyf'];g=G['zero'];c,e,fl=g.getCoordinates(G);n=e[0]+1;base=[tuple(p) for p in c]
def inner(P):
    O=P[:n];I=P[n:len(base)];ox=[p[0] for p in O];oy=[p[1] for p in O];ix=[p[0] for p in I];iy=[p[1] for p in I]
    ax,bx,ay,by=min(ox),max(ox),min(oy),max(oy);cx,dx,cy,dy=min(ix),max(ix),min(iy),max(iy)
    return [(cx+(x-ax)*(dx-cx)/(bx-ax),cy+(y-ay)*(dy-cy)/(by-ay)) for x,y in O][::-1]
I0=inner(base);new=base[:n]+[(round(x),round(y)) for x,y in I0]
V=f['gvar'].variations['zero']
for t in V:
    d=list(t.coordinates);ph=d[-4:];full=iup_delta(d,base+[(0,0),(f['hmtx']['zero'][0],0),(0,0),(0,0)],e)[:len(base)] if None in d else d[:len(base)]
    M=[(b[0]+q[0],b[1]+q[1]) for b,q in zip(base,full)];I=inner(M)
    t.coordinates=[tuple(map(round,q)) for q in full[:n]]+[(round(a[0]-b[0]),round(a[1]-b[1])) for a,b in zip(I,I0)]+[q or (0,0) for q in ph]
g.coordinates=GlyphCoordinates(new);g.endPtsOfContours=[n-1,2*n-1];g.flags=type(fl)(list(fl[:n])+list(fl[:n])[::-1]);g.numberOfContours=2
if hasattr(g,'program'):
    g.program.fromBytecode(b'')
g.recalcBounds(G);f.save(sys.argv[2])
