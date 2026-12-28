# Íconos Phosphor (MIT) en los códigos de los emojis: el texto de la app no cambia, solo cómo se dibuja.
import sys,re,os
from xml.dom import minidom
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.colorLib.builder import buildCOLR,buildCPAL
H=os.path.dirname(os.path.abspath(__file__));A=sys.argv[1]
def draw(name):
    w='fill' if name.endswith('*') else 'bold';n=name.rstrip('*')
    d=minidom.parse(f'{A}/{w}/{n}-{w}.svg');g=TTGlyphPen(None);k=1120/256
    t=TransformPen(Cu2QuPen(g,1.0,reverse_direction=True),(k,0,0,-k,40,950))
    els=d.getElementsByTagName('path');assert els and not d.getElementsByTagName('circle'),name
    for p in els: parse_path(p.getAttribute('d'),t)
    return g.glyph()
rows=[l.rstrip('\n').rsplit(' ',1) for l in open(H+'/map.txt',encoding='utf8') if l.strip()]
G={'.notdef':TTGlyphPen(None).glyph(),'zwj':TTGlyphPen(None).glyph()};M={0xFE0F:'zwj',0x200D:'zwj'};lig=[]
gn=lambda n:'i_'+n.replace('-','_').replace('*','_f')
seqs=[]
for e,n in rows:
    if gn(n) not in G: G[gn(n)]=draw(n)
    if len(e)==1:
        g=gn(n)
        if e in '✅❌🔴🟡🟢': g='c%X'%ord(e);G[g]=draw(n)
        M[ord(e)]=g
    else: seqs.append((e,gn(n)))
for e,g in seqs: lig.append('sub '+' '.join(M[ord(c)] for c in e)+' by '+g+';')
W={k:(0 if k=='zwj' else 1200,0) for k in G}
fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(list(G));fb.setupCharacterMap(M);fb.setupGlyf(G)
W={k:(W[k][0],fb.font['glyf'][k].xMin if fb.font['glyf'][k].numberOfContours else 0) for k in G}
fb.setupHorizontalMetrics(W);fb.setupHorizontalHeader(ascent=900,descent=-200);fb.setupNameTable({'familyName':'SF Icons','styleName':'Regular','licenseDescription':'MIT - Phosphor Icons'});fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,usWinAscent=1000,usWinDescent=250);fb.setupPost()
addOpenTypeFeaturesFromString(fb.font,'feature ccmp {\n'+'\n'.join(lig)+'\n} ccmp;')
C={'✅':0,'❌':1,'🔴':1,'🟡':2,'🟢':0};fb.font['COLR']=buildCOLR({'c%X'%ord(e):[('c%X'%ord(e),i)] for e,i in C.items()});fb.font['CPAL']=buildCPAL([[(.18,.72,.42,1),(.93,.36,.3,1),(.93,.7,.1,1)]])
fb.font.flavor='woff2';fb.save(H+'/../../lib/fonts/sf-icons.woff2');print(len(G),'glifos',os.path.getsize(H+'/../../lib/fonts/sf-icons.woff2'))
S=sorted(c for c in M if c not in(0xFE0F,0x200D));o=[];a=b=S[0]
for c in S[1:]+[0]:
    if c==b+1: b=c;continue
    o.append('U+%X'%a if a==b else 'U+%X-%X'%(a,b));a=b=c
print(','.join(o+['U+FE0F','U+200D']))
