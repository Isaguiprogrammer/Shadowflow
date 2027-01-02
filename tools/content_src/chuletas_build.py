# Chuletas: tools/content_src/chuletas/{a,b,c}.txt → content/chuletas_en.json
# @id | título | nivel | temas de use_en.json donde sale | para qué sirve   ·   = subtítulo   ·   inglés | español | ejemplo | nota
import json,re,sys,pathlib
R=pathlib.Path(__file__).resolve().parents[2];U=json.loads((R/'content/use_en.json').read_text('utf8'));T={a['id']:l for l in U for k in 'aw' for a in U[l].get(k,[])}
o=[];mal=[]
for f in 'abc':
    p=R/f'tools/content_src/chuletas/{f}.txt'
    if not p.exists():continue
    for n,x in enumerate(p.read_text('utf8').splitlines(),1):
        x=x.strip()
        if not x:continue
        if x[0]=='@' and x.count('|')==4:
            c=[y.strip() for y in x[1:].split('|')];a=[y.strip() for y in c[3].split(',') if y.strip()];o.append({'id':c[0],'t':c[1],'lv':c[2],'a':a,'d':c[4],'s':[]});mal+=[f'{f}:{n} tema {y}' for y in a if y not in T];continue
        if x.startswith('= '):o[-1]['s'].append([x[2:].strip(),[]]);continue
        c=[y.strip() for y in x.split('|')]
        if c[-1]=='' and len(c)>4:c.pop()
        if not 2<=len(c)<=4:mal.append(f'{f}:{n} {len(c)} columnas: {x[:60]}');continue
        while c and c[-1]=='':c.pop()
        if o[-1]['id']=='a_orden':c[0],c[1]=c[1],c[0]
        if not o[-1]['s']:o[-1]['s'].append(['',[]])
        o[-1]['s'][-1][1].append(c)
ids=[x['id'] for x in o];mal+=[f'repetido {i}' for i in set(ids) if ids.count(i)>1]
for x in o:
    e=[r[0] for s in x['s'] for r in s[1]];mal+=[f"{x['id']} repite {y}" for y in set(e) if e.count(y)>1]
cub={a for x in o for a in x['a']};falta=[t for t in T if t not in cub]
(R/'content/chuletas_en.json').write_text(json.dumps({'l':o},ensure_ascii=False,separators=(',',':')),'utf8')
print(len(o),'chuletas,',sum(len(s[1]) for x in o for s in x['s']),'filas; temas sin chuleta:',len(falta),' '.join(falta[:40]));[print('✗',m) for m in mal];sys.exit(1 if mal else 0)
