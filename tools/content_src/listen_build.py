#!/usr/bin/env python3
"""Compila y valida los audios: tools/content_src/listening/<NIVEL>.txt -> content/listen_en.json

  python3 listen_build.py          valida todo y escribe el JSON (avisa si falta algún nivel, sin romperse)
  python3 listen_build.py A1 [B1]  solo valida esos niveles, no escribe nada
  python3 listen_build.py --noaudio A1   igual, sin exigir todavía el .m4a/.json (mientras se escribe)

Formato:  ## slug | Título | tema | kind | src-o-guion
            kind: dialogue|monologue|announcement|interview
            src-o-guion: «content/audio/ls/en/A1_0» si el audio ya existe, o «guion F=bf_emma M=bm_george» si es nuevo (y, opcional, «v=0.85»: velocidad)
            (src = content/audio/ls2/en/<nivel>-<slug>; las voces solo las usa listen_audio.py)
          ~ escrito => dicho          (opcional: solo cambia cómo lo lee la voz; no sale en el JSON)
          F: texto | M: texto | N: texto     un segmento por línea (F mujer, M hombre, N narrador, W segunda mujer)
          ? pregunta abierta | respuesta modelo | clave/clave ; clave/clave
          Q skill segmento | enunciado       (segmento desde 1; 0 = todo)
          + correcta | por qué (es, ≤14 palabras)
          o|e|c|r  incorrecta | por qué      (o=out_of_scope e=extreme_claim c=contradiction r=misread_reference)
          > cita literal de ese segmento (evidencia)
"""
import json,re,sys,pathlib
B=pathlib.Path(__file__).resolve().parent;R=B.parent.parent
RULE={'A1':(60,100,5,5,3),'A2':(100,160,5,5,3),'B1':(200,300,6,6,4),'B2':(280,380,7,7,4),'C1':(330,430,7,7,4),'C2':(380,480,7,7,4)}
LOW=('A1','A2')
TRAP={'o':'out_of_scope','e':'extreme_claim','c':'contradiction','r':'misread_reference'}
KIND={'dialogue','monologue','announcement','interview'}
SK={'detail','main_idea','reference','vocabulary','inference','tone','synthesis','implication'};LIT={'detail'}
n=lambda s:re.sub(r'\s+',' ',s.replace('’',"'").replace('“','"').replace('”','"')).strip()
def parse(lv):
    out=[];t=q=None
    for i,ln in enumerate((B/'listening'/(lv+'.txt')).read_text(encoding='utf-8').split('\n'),1):
        ln=ln.rstrip();bad=lambda m:sys.exit(f'{lv}.txt línea {i}: {m}: {ln[:90]}')
        if not ln.strip():continue
        if ln.startswith('## '):
            a=[x.strip() for x in ln[3:].split('|')]
            if len(a)!=5:bad('la cabecera lleva 5 campos')
            id=lv.lower()+'-'+a[0];new='/' not in a[4]
            t={'id':id,'title':n(a[1]),'topic':n(a[2]),'kind':a[3],'w':0,'src':'content/audio/ls2/en/'+id if new else a[4],'segs':[],'open':[],'q':[],
               '_new':new,'_voz':dict(x.split('=') for x in a[4].split() if '=' in x) if new else {},'_say':[]}
            out.append(t);q=None;continue
        if t is None:bad('antes de la primera cabecera')
        if ln.startswith('~ '):t['_say'].append([x.strip() for x in ln[2:].split('=>')]);continue
        m=re.match(r'^([FMNW]): (.+)',ln)
        if m:
            if t['open'] or t['q']:bad('segmento después de las preguntas')
            t['segs'].append([m.group(1),n(m.group(2))]);continue
        m=re.match(r'^([?Q+oecr>]) (?=\S)',ln)
        if not m:bad('no se entiende')
        k=m.group(1);b=ln[2:].strip()
        if k=='>':
            if not q:bad('cita sin pregunta')
            q['ev']=n(b);continue
        f=[n(x) for x in b.split('|')]
        if len(f)!={'?':3}.get(k,2):bad('número de campos')
        if k=='?':t['open'].append({'q':f[0],'model':f[1],'keys':[[w.strip() for w in g.lower().split('/')] for g in f[2].split(';')]})
        elif k=='Q':
            s,p=f[0].split();q={'id':'q%d'%(len(t['q'])+1),'skill':s,'p':int(p),'q':f[1],'ev':'','o':[]};t['q'].append(q)
        else:
            if not q:bad('opción sin pregunta')
            q['o'].append({'id':q['id']+'abcd'[len(q['o'])],'t':f[0],'why':f[1],**({'ok':1} if k=='+' else {'trap':TRAP[k]})})
    return out
def grams(s,k):
    w=re.findall(r"[a-z0-9']+",n(s).lower());return {' '.join(w[i:i+k]) for i in range(len(w)-k+1)}
def check(lv,L,audio=True):
    er=[];lo,hi,qa,qb,no=RULE[lv];longest=short=tot=0;rep=[]
    if len(L)!=10:er.append(f'{lv}: {len(L)} audios (deben ser 10)')
    for i,t in enumerate(L):
        E=lambda m:er.append(t['id']+': '+m);S=[s[1] for s in t['segs']];tx=' '.join(S)
        w=t['w']=len(tx.split());rep.append(w if t['_new'] else f'({w})')
        if t['kind'] not in KIND:E('kind '+t['kind'])
        if not S:E('sin segmentos');continue
        if t['_new']!=(i>=5):E('los 5 primeros son los existentes y los 5 últimos, los nuevos')
        if t['_new'] and not lo<=w<=hi:E(f'{w} palabras (van de {lo} a {hi})')
        if t['_new'] and {s[0] for s in t['segs']}-set(t['_voz']):E('falta la voz de algún hablante')
        if audio:
            j=R/(t['src']+'.json')
            if not (R/(t['src']+'.m4a')).exists():E('falta '+t['src']+'.m4a')
            if not j.exists():E('falta '+t['src']+'.json')
            else:
                a=json.loads(j.read_text())
                if len(a['t'])!=len(S):E(f"t tiene {len(a['t'])} valores y hay {len(S)} segmentos")
                if a['t']!=sorted(set(a['t'])) or a['t'][0]<0 or a['t'][-1]>=a['d']:E('tiempos desordenados o fuera de la duración')
        if not qa<=len(t['q'])<=qb:E(f"{len(t['q'])} preguntas")
        if len(t['open'])!=(1 if lv in LOW else 2):E(f"{len(t['open'])} preguntas abiertas")
        if lv in LOW and not all('(Puedes responder en español.)' in o['q'] for o in t['open']):E('la abierta no avisa de que se puede responder en español')
        if lv not in LOW and sum(q['skill'] not in LIT for q in t['q'])<3:E('menos de 3 no literales')
        for q in t['q']:
            I=q['id']+' '
            if q['skill'] not in SK:E(I+'skill '+q['skill'])
            if len(q['o'])!=no:E(I+f"{len(q['o'])} opciones")
            if sum(1 for o in q['o'] if o.get('ok'))!=1:E(I+'correctas != 1');continue
            if any(not o.get('ok') and not o.get('trap') for o in q['o']):E(I+'distractor sin etiqueta')
            if len({re.sub(r'\W+',' ',o['t'].lower()).strip() for o in q['o']})!=len(q['o']):E(I+'opciones repetidas')
            if not 0<=q['p']<=len(S):E(I+f"segmento {q['p']} no existe")
            elif not q['ev'] or not any(q['ev'] in s for s in S):E(I+'la cita no está en ningún segmento: '+q['ev'][:60])
            elif q['p'] and q['ev'] not in S[q['p']-1]:E(I+f"la cita no está en el segmento {q['p']}, está en el {next(i for i,s in enumerate(S,1) if q['ev'] in s)}")
            for o in q['o']:
                if re.search(r'\b(opci[oó]n|option|letra) [ABCD]\b',o['why']):E(I+'cita letras')
                if not 1<=len(o['why'].split())<=14:E(I+f"«por qué» de {len(o['why'].split())} palabras: {o['why'][:50]}")
            ok=next(o for o in q['o'] if o.get('ok'))
            if lv not in LOW and q['skill'] not in('reference','vocabulary'):
                c=set().union(*(grams(s,4) for s in S))&grams(ok['t'],4)
                if c:E(I+'la correcta copia el audio: '+sorted(c)[0])
            r=[len(o['t']) for o in q['o'] if not o.get('ok')];tot+=1;longest+=len(ok['t'])>max(r)*1.05;short+=len(ok['t'])<min(r)*.95
    pl=round(100*longest/max(1,tot));print(f"{lv}: {len(L)} audios · palabras {', '.join(map(str,rep))} · {tot} preguntas · correcta la más larga {pl} %, la más corta {round(100*short/max(1,tot))} %")
    if pl>42:er.append(f'{lv}: la correcta es la más larga el {pl} % de las veces (máx. 42)')
    return er
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a!='--noaudio'];audio='--noaudio' not in sys.argv;only=[a.upper() for a in A]
    if set(only)-set(RULE):sys.exit('Niveles: '+' '.join(RULE))
    D={};er=[]
    for lv in only or RULE:
        if not (B/'listening'/(lv+'.txt')).exists():
            print(f'! {lv}: falta listening/{lv}.txt'+('' if only else ' (se omite)'))
            if only:er.append(lv+': sin fuente')
            continue
        D[lv]=parse(lv);er+=check(lv,D[lv],audio)
    ids=[t['id'] for l in D.values() for t in l]+[t['src'] for l in D.values() for t in l]
    if len(ids)!=len(set(ids)):er.append('ids o src repetidos: '+', '.join(sorted({x for x in ids if ids.count(x)>1})))
    if er:print('\n'.join('✗ '+x for x in er));sys.exit(1)
    nq=sum(len(t['q']) for l in D.values() for t in l);na=sum(map(len,D.values()))
    if only or not audio or not D:print('OK',na,'audios,',nq,'preguntas (solo validado, no se escribe el JSON)');sys.exit(0)
    J={k:[{a:b for a,b in t.items() if a[0]!='_'} for t in l] for k,l in D.items()}
    (R/'content'/'listen_en.json').write_text(json.dumps({'v':1,'rules':{k:dict(zip(('min','max','qmin','qmax','opts'),v)) for k,v in RULE.items()},'levels':J},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    print('OK',na,'audios,',nq,'preguntas -> content/listen_en.json'+('' if len(D)==len(RULE) else ' (faltan '+', '.join(k for k in RULE if k not in D)+')'))
