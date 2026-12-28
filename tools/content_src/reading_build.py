#!/usr/bin/env python3
"""Compila y valida las lecturas: tools/content_src/reading/<nivel>.txt -> content/read_en.json

Formato:  ## slug | Título | tema
          párrafos separados por línea en blanco
          ? pregunta abierta | respuesta modelo | clave/clave ; clave/clave
          Q skill párrafo | enunciado
          + correcta | por qué (es)
          o|e|c|r  opción incorrecta | por qué (es)      (o=out_of_scope e=extreme_claim c=contradiction r=misread_reference)
          > cita literal del texto (evidencia)
          T|F|N  afirmación | por qué (es)               (opcional, True/False/Not Given)
"""
import json,re,sys,pathlib
B=pathlib.Path(__file__).parent;R=B.parent.parent
RULE={'A1':(80,150,4,5,3),'A2':(150,250,5,6,3),'B1':(350,450,6,7,4),'B1+':(450,550,7,8,4),'B2':(550,700,8,10,4),'C1':(700,850,8,10,4),'C2':(850,1000,10,12,4)}
SENT={'A1':(4,10),'A2':(8,14),'B1':(11,18),'B1+':(13,20),'B2':(14,23),'C1':(15,32),'C2':(16,36)}
TRAP={'o':'out_of_scope','e':'extreme_claim','c':'contradiction','r':'misread_reference'}
SK={'detail','main_idea','reference','vocabulary','inference','tone','synthesis','implication'};LIT={'detail'}
n=lambda s:re.sub(r'\s+',' ',s.replace('’',"'").replace('“','"').replace('”','"')).strip()
def parse(lv):
    out=[];t=q=None
    for ln in (B/'reading'/(lv.replace('+','p')+'.txt')).read_text(encoding='utf-8').split('\n'):
        ln=ln.rstrip()
        if not ln.strip():continue
        if ln.startswith('## '):
            a=[x.strip() for x in ln[3:].split('|')];t={'id':lv.lower().replace('+','p')+'-'+a[0],'title':a[1],'topic':a[2],'p':[],'open':[],'q':[],'tf':[]};out.append(t);q=None;continue
        m=re.match(r'^(\?|Q|\+|o|e|c|r|>|T|F|N) (?=\S)',ln)
        k=m.group(1) if m else None;b=ln[2:].strip()
        if k in('+','o','e','c','r','T','F','N','?','Q') and '|' not in ln:k=None
        if k is None:
            if t['open'] or t['q']:sys.exit(f"{lv} {t['id']}: línea suelta: {ln[:80]}")
            t['p'].append(n(ln));continue
        f=[n(x) for x in b.split('|')]
        if k=='?':t['open'].append({'q':f[0],'model':f[1],'keys':[g.strip().lower().split('/') for g in f[2].split(';')]})
        elif k=='Q':
            s,p=f[0].split();q={'id':'q%d'%(len(t['q'])+1),'skill':s,'p':int(p),'q':f[1],'o':[],'ev':''};t['q'].append(q)
        elif k=='>':q['ev']=n(b)
        elif k in'TFN':t['tf'].append({'a':k,'s':f[0],'why':f[1]})
        else:q['o'].append({'id':q['id']+'abcd'[len(q['o'])],'t':f[0],'why':f[1],**({'ok':1} if k=='+' else {'trap':TRAP[k]})})
    return out
def grams(s,k):
    w=re.findall(r"[a-z']+",n(s).lower());return {' '.join(w[i:i+k]) for i in range(len(w)-k+1)}
def check(lv,L):
    er=[];lo,hi,qa,qb,no=RULE[lv];longest=tot=0;rep=[]
    if len(L)!=10:er.append(f'{len(L)} textos')
    for t in L:
        tx=' '.join(t['p']);w=len(tx.split());t['w']=w;E=lambda m:er.append(t['id']+': '+m)
        se=[x for x in re.split(r'(?<=[.!?])["\')]*\s+',tx) if x];av=w/len(se);rep.append((w,round(av,1)))
        if not lo<=w<=hi:E(f'{w} palabras')
        if not SENT[lv][0]<=av<=SENT[lv][1]:E(f'media {av:.1f} palabras por oración')
        if not qa<=len(t['q'])<=qb:E(f"{len(t['q'])} preguntas")
        if not 1<=len(t['open'])<=2:E('preguntas abiertas')
        if lv not in('A1','A2') :
            if sum(q['skill'] not in LIT for q in t['q'])<3:E('menos de 3 no literales')
            if not any(q['skill']=='synthesis' for q in t['q']):E('sin síntesis')
        if lv=='C2' and not any(q['skill']=='implication' for q in t['q']):E('sin implicación')
        for q in t['q']:
            if q['skill'] not in SK:E(q['id']+' skill '+q['skill'])
            if len(q['o'])!=no:E(q['id']+f" {len(q['o'])} opciones")
            if sum(1 for o in q['o'] if o.get('ok'))!=1:E(q['id']+' correctas != 1')
            if len({o['t'].lower() for o in q['o']})!=len(q['o']):E(q['id']+' opciones repetidas')
            if not q['ev'] or q['ev'] not in tx:E(q['id']+' evidencia no está en el texto: '+q['ev'][:50])
            elif q['p'] and q['ev'] not in t['p'][q['p']-1]:E(q['id']+' evidencia en otro párrafo')
            if any(re.search(r'\b(opci[oó]n|option|letra) [ABCD]\b',o['why']) for o in q['o']):E(q['id']+' cita letras')
            ok=next((o for o in q['o'] if o.get('ok')),None)
            if ok and lv not in('A1','A2') and q['skill'] not in('reference','vocabulary'):
                c=grams(ok['t'],4)&grams(tx,4)
                if c:E(q['id']+' copia el texto: '+sorted(c)[0])
            if ok:
                tot+=1;longest+=len(ok['t'])>max(len(o['t']) for o in q['o'] if not o.get('ok'))*1.05
    print(f"{lv:3} {len(L)} textos · palabras/media {rep} · correcta más larga {round(100*longest/max(1,tot))}% de {tot}")
    if tot and longest/tot>.42:er.append(f'{lv}: la correcta es la más larga demasiadas veces')
    return er
if __name__=='__main__':
    D={};er=[]
    for lv in RULE:
        if not (B/'reading'/(lv.replace('+','p')+'.txt')).exists():er.append(lv+' falta');continue
        D[lv]=parse(lv);er+=check(lv,D[lv])
    ids=[t['id'] for l in D.values() for t in l]
    if len(ids)!=len(set(ids)):er.append('ids repetidos')
    if er:print('\n'.join('✗ '+x for x in er))
    else:
        (R/'content'/'read_en.json').write_text(json.dumps({'v':1,'rules':{k:dict(zip(('min','max','qmin','qmax','opts'),v)) for k,v in RULE.items()},'levels':D},ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',len(ids),'textos,',sum(len(t['q']) for l in D.values() for t in l),'preguntas')
