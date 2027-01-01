#!/usr/bin/env python3
"""Banco de «Dame un audio nuevo»: listening_extra/<NIVEL>.txt -> content/listenx_en.json (mismo formato que listen_en.json)

  python3 listen_extra_build.py           valida todo y escribe el JSON
  python3 listen_extra_build.py graba [lx-a1-cinema …]   graba con Kokoro los que falten (o rehace esos) en content/audio/ls3/en/
  python3 listen_extra_build.py oye [lx-…]    transcribe con Whisper y compara con el guion

Mismas reglas y formato que listen_build.py, pero sin número fijo de audios por nivel. Los ids empiezan por «lx-»:
así su avance no choca con el de la ruta ni cuenta para aprobar el nivel. El contexto y las palabras clave van en contexto.txt.
"""
import sys,json,os
import listen_build as LB
class Src:   # listen_build lee de B/'listening'; aquí, de listening_extra
    def __init__(s,b):s.b=b
    def __truediv__(s,x):return s.b/('listening_extra' if x=='listening' else x)
LB.B=Src(LB.B);RUTA=LB.R/'content/listen_en.json'
def parse(lv):
    L=LB.parse(lv)
    for t in L:t['id']='lx-'+t['id'];t['src']='content/audio/ls3/en/'+t['id']
    return L
def context():
    C={}
    for ln in (LB.B/'listening'/'contexto.txt').read_text(encoding='utf-8').splitlines():
        if ln.strip():
            a,c,k=[x.strip() for x in ln.split('|')];C['lx-'+a]={'c':c,'k':[[y.strip() for y in x.split('=')] for x in k.split(';')]}
    return C
def audio(D,ids,oye):
    import listen_audio as LA
    LA.OUT=LB.R/'content/audio/ls3/en';m=None
    for lv,L in D.items():
        for t in L:
            if ids and t['id'] not in ids:continue
            if oye:m=m or LA.recog();LA.verify(m,t)
            elif ids or not (LA.OUT/(t['id']+'.m4a')).exists():
                if not m:
                    import onnxruntime as rt
                    from kokoro_onnx import Kokoro
                    o=rt.SessionOptions();o.intra_op_num_threads=2;o.inter_op_num_threads=1
                    m=Kokoro.from_session(rt.InferenceSession((LA.KK+'/k.onnx' if os.path.exists(LA.KK+'/k.onnx') else LA.KK+'/kokoro-v1.0.int8.onnx'),o,providers=['CPUExecutionProvider']),LA.KK+'/voices-v1.0.bin')
                LA.make(m,lv,t)
if __name__=='__main__':
    A=sys.argv[1:];D={lv:parse(lv) for lv in LB.RULE};C=context()
    if A and A[0] in('graba','oye'):audio(D,A[1:],A[0]=='oye');sys.exit()
    er=[]
    for lv,L in D.items():er+=[x for x in LB.check(lv,L,'--noaudio' not in A) if 'deben ser 10' not in x and 'los 5 primeros' not in x]
    T=[t for L in D.values() for t in L];ids=[t['id'] for t in T]
    if len(ids)!=len(set(ids)):er.append('ids repetidos')
    ya={LB.n(t['title']).lower() for l in json.loads(RUTA.read_text())['levels'].values() for t in l}
    for t in T:
        if t['title'].lower() in ya:er.append(t['id']+': ese título ya está en la ruta')
        if t['id'] not in C:er.append(t['id']+': falta en contexto.txt');continue
        t['cx']=C[t['id']]
        if len(t['cx']['k'])!=5 or any(len(k)!=2 for k in t['cx']['k']):er.append(t['id']+': van 5 palabras clave')
    if set(C)-set(ids):er.append('contexto de sobra: '+', '.join(set(C)-set(ids)))
    if er:print('\n'.join('✗ '+x for x in er));sys.exit(1)
    if '--noaudio' in A:print('OK, sin escribir el JSON');sys.exit()
    J={k:[{a:b for a,b in t.items() if a[0]!='_'} for t in L] for k,L in D.items()}
    (LB.R/'content/listenx_en.json').write_text(json.dumps({'v':1,'levels':J},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    print('OK',len(T),'audios -> content/listenx_en.json')
