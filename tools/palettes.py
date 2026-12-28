#!/usr/bin/env python3
"""Paletas de color de la app. Imprime el CSS que va entre las marcas «paletas» de index.html y comprueba el contraste.
uso: python3 tools/palettes.py index.html"""
import colorsys,re,sys
# id, nombre, (tono y saturación del fondo oscuro), (acento oscuro), (tono y saturación del fondo claro), (acento claro)
P=[('azul','Azul',(213,30),'#8db4dd',(210,33),'#2f5f92'),
('negro','Negro',(0,0),'#f2f2f2',(0,0),'#1b1b1b'),
('marron','Marrón',(26,31),'#dfae7c',(33,44),'#85532a'),
('verde','Verde',(152,30),'#6fd494',(138,28),'#1f6b42'),
('turquesa','Turquesa',(186,38),'#4fd1cf',(182,34),'#0f6568'),
('naranja','Naranja',(16,26),'#ff9d52',(28,60),'#9c4309'),
('rosa','Rosa',(334,24),'#ff93b8',(340,52),'#a82a5f'),
('morado','Morado',(258,27),'#b9a5ff',(256,44),'#5a43a8')]
hx=lambda c:'#%02x%02x%02x'%tuple(round(max(0,min(1,x))*255) for x in c)
rg=lambda h:[int(h[i:i+2],16)/255 for i in(1,3,5)]
hsl=lambda h,s,l:hx(colorsys.hls_to_rgb(h/360,l/100,s/100))
mix=lambda a,b,k:hx([x*k+y*(1-k) for x,y in zip(rg(a),rg(b))])
def lum(h):return sum(k*(v/12.92 if v<=.03928 else((v+.055)/1.055)**2.4) for k,v in zip((.2126,.7152,.0722),rg(h)))
def cr(a,b):x,y=sorted((lum(a),lum(b)),reverse=True);return(x+.05)/(y+.05)
rgba=lambda h,a:'rgba(%d,%d,%d,%s)'%(*[round(x*255) for x in rg(h)],a)
def dark(p):
    h,s=p[2];a=p[3];n=p[0]=='negro';L=(0,6.5,10.5,16,12,17.5) if n else(8.8,13,17,23.5,19.5,25.5)
    bg,pp,p2,p3,b1,b2=[hsl(h,s,l) for l in L];t=hsl(h,min(s,30),95);m=hsl(h,min(s,18),70)
    return dict(bg=bg,p=pp,p2=p2,p3=p3,t=t,m=m,b=rgba(t,.1),b2=rgba(t,.19),a=a,a2=mix(a,'#ffffff',.78),a3=mix(a,'#000000',.76),a4=mix(a,bg,.42),at=mix(a,'#ffffff',.8),on=hsl(h,s,8),v=a,sel=rgba(a,.15),btn=b1,btn2=b2,tap=rgba(a,.44),edge='rgba(0,0,0,.5)')
def light(p):
    h,s=p[4];a=p[5];bg,p2,p3=[hsl(h,s,l) for l in(95.2,90.4,84)];t=hsl(p[2][0],min(p[2][1],38),12);m=hsl(p[2][0],min(p[2][1],18),36)
    return dict(bg=bg,p='#ffffff',p2=p2,p3=p3,t=t,m=m,b=rgba(t,.12),b2=rgba(t,.22),a=a,a2=mix(a,'#ffffff',.86),a3=mix(a,'#000000',.82),a4=mix(a,'#000000',.62),at=mix(a,'#000000',.9),on='#ffffff',v=a,sel=mix(a,'#ffffff',.17),btn='#ffffff',btn2=mix(a,'#ffffff',.08),tap=rgba(a,.46),edge=rgba(a4:=mix(a,'#000000',.6),.26))
css=lambda d:''.join('--%s:%s;'%x for x in d.items())
out=[];bad=0
for p in P:
    D,L=dark(p),light(p);q='html[data-c=%s]'%p[0]
    D['d1'],D['d2'],D['d3'],D['d4']=D['bg'],D['p'],D['p2'],D['p3'];k={x:D.pop(x) for x in('d1','d2','d3','d4')}
    for nm,d in(('oscuro',D),('claro',L)):
        for f,b,mn in(('t','bg',7),('m','bg',4.5),('m','p',4.5),('m','btn',4.5),('m','p2',4.5),('at','bg',4.5),('at','btn',4.5),('at','p2',4.5),('on','a',4.5),('on','a2',4.5)):
            c=cr(d[f],d[b])
            if c<mn:bad+=1;print('contraste',p[1],nm,f,b,round(c,2),file=sys.stderr)
    out.append('%s{%s}\n%s:not(.light),%s #learn.lwon,%s #learn.lwon .lw,%s .lw{%s}\n%s.light{%s}'%(q,css(k),q,q,q,q,css(D),q,css(L)))
s=open(sys.argv[1],encoding='utf8').read();A,Z='/* paletas: tools/palettes.py */','/* fin paletas */'
s=re.sub(re.escape(A)+'.*?'+re.escape(Z),lambda _:A+'\n'+'\n'.join(out)+'\n'+Z,s,flags=re.S)
js='const TH_C='+repr([[p[0],p[1],dark(p)['bg'],p[3],light(p)['bg'],p[5]] for p in P]).replace(' ','')+';'
s=re.sub(r'const TH_C=.*?;(?=\n)',lambda _:js,s);open(sys.argv[1],'w',encoding='utf8').write(s);print('paletas',len(P),'contraste bajo',bad)
