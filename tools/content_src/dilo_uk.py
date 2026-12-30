#!/usr/bin/env python3
"""Voz de Reino Unido para Dilo tú: audio/uk/NN.bin (16 paquetes, igual que audio/aula) con Kokoro bf_emma, y content/sonidos_uk_en.json {palabra:ipa}.  Modelos en KK=/tmp/kk (KKM=modelo normal de 325 MB: 3 veces más rápido)"""
import json,os,re,struct,sys,pathlib,warnings,numpy as np,lameenc;warnings.filterwarnings('ignore')
from multiprocessing import Pool
R=pathlib.Path(__file__).resolve().parents[2];KK=os.environ.get('KK','/tmp/kk')
P=json.loads((R/'content/dilo_en.json').read_text(encoding='utf-8'));fr=(R/'src/speaking/frases.js').read_text(encoding='utf-8');blk=fr[fr.index('const FRS={'):fr.index('const FRS_ST')]
T=[json.loads('"'+m.replace("\\'","'").replace('"','\\"')+'"') for m in re.findall(r"\['((?:[^'\\]|\\.)*)','(?:[^'\\]|\\.)*'\]",blk)]+[z[0] for g in 'wf' for L in P[g].values() for s in L for z in s[2]]+[w for s in P['p'] for z in s[3] for w in (z[0],z[2])]+['Hello, nice to meet you.']
norm=lambda t:re.sub(r'\s+',' ',t.lower().replace('’',"'").replace('‘',"'")).strip()
def bucket(w):
    h=0
    for c in w:h=(h*31+ord(c))&0xFFFFFFFF
    return h%32%16
K=None
def one(t):
    global K
    if K is None:
        import onnxruntime as rt
        from kokoro_onnx import Kokoro
        so=rt.SessionOptions();so.intra_op_num_threads=1;K=Kokoro.from_session(rt.InferenceSession(os.environ.get('KKM',KK+'/kokoro-v1.0.int8.onnx'),so,providers=['CPUExecutionProvider']),KK+'/voices-v1.0.bin')
    a,sr=K.create(t if re.search(r'[.!?]$',t) else t+'.',voice='bf_emma',speed=.95 if ' ' in t else .88,lang='en-gb');a=np.asarray(a,dtype=np.float32);i=np.flatnonzero(np.abs(a)>.008);a=a[max(0,i[0]-int(.04*sr)):i[-1]+int(.1*sr)];a=np.clip(a*(.09/max(1e-4,float(np.sqrt(np.mean(a[np.abs(a)>.01]**2))))),-.98,.98)
    e=lameenc.Encoder();e.set_bit_rate(32);e.set_in_sample_rate(sr);e.set_channels(1);e.set_quality(2);return norm(t),bytes(e.encode((a*32767).astype(np.int16).tobytes())+e.flush())
def graba(U):
    O=R/'audio/uk';O.mkdir(parents=True,exist_ok=True);B=[({},bytearray()) for _ in range(16)]
    with Pool(2) as p:
        for k,(q,m) in enumerate(p.imap(one,U,chunksize=8)):
            i,d=B[bucket(q)];i[q]=[len(d),len(m)];d+=m
            if k%200==0:print(k,len(U),flush=True)
    for x,(i,d) in enumerate(B):
        j=json.dumps(i,ensure_ascii=False,separators=(',',':')).encode();(O/f'{x:02d}.bin').write_bytes(struct.pack('<I',len(j))+j+bytes(d))
def sonidos(U):
    from piper.phonemize_espeak import EspeakPhonemizer
    E=EspeakPhonemizer();W=sorted({w for t in U for w in re.findall(r"[a-z]+(?:'[a-z]+)?",norm(t))});C='tʃ|dʒ|[bdfɡghjklmnŋprsʃtθðvwzʒ]'
    def ac(w):
        m=re.match(rf'^((?:{C})+)([ˈˌ])(.*)$',w)
        return m[2]+m[1]+m[3] if m else re.sub(rf'((?:[bdfɡkptθ][lrjw])|{C})([ˈˌ])',r'\2\1',w)
    FX={'a':'ə','the':'ðə','to':'tuː','and':'ænd','of':'ɒv','for':'fɔː','can':'kæn'}
    S={w:FX.get(w) or ac(''.join(''.join(s) for s in E.phonemize('en-gb-x-rp',w)).strip().rstrip('.').replace('ʲ','').replace('ᵻ','ɪ').replace('ɹ','r').replace('ɐ','ə').replace(' ','').replace('\u0329','')) for w in W}
    (R/'content/sonidos_uk_en.json').write_text(json.dumps(S,ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',len(U),'audios',len(S),'palabras')
if __name__=='__main__':
    U=list({norm(t):t for t in T}.values())
    if '--sonidos' not in sys.argv:graba(U)
    sonidos(U)
