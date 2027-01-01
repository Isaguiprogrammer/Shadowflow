"""Añade a audio/aula lo que se oye FUERA de las clases (Repetir frases, cartas del día, expresiones de los juegos), con el mismo narrador. No vuelve a grabar lo que ya está.
Uso: python3 tools/aula_extra.py voz.onnx   → si graba algo nuevo, sube AUV en src/base/audio-palabras.js. Correrlo también después de aula_audio.py (que rehace los paquetes)."""
import sys,re,json,struct,warnings,numpy as np,lameenc
warnings.filterwarnings('ignore')
from piper import PiperVoice,SynthesisConfig
norm=lambda t:re.sub(r'\s+',' ',t.lower().replace('’',"'").replace('‘',"'")).strip()
def bucket(w):
    h=0
    for c in w:h=(h*31+ord(c))&0xFFFFFFFF
    return h%N
N=512   # igual que AUN en src/base/audio-palabras.js
T=[]
src=open('src/speaking/frases.js',encoding='utf-8').read();blk=src[src.index('const FRS={'):src.index('const FRS_ST')]
T+=[json.loads('"'+m.replace("\\'","'").replace('"','\\"')+'"') for m in re.findall(r"\['((?:[^'\\]|\\.)*)','(?:[^'\\]|\\.)*'\]",blk)];print('frases',len(T))
for c in json.load(open('content/cards_en.json',encoding='utf-8'))['cards']:T+=[c['en'],c['ex'],c['en']+'. '+c['ex']]
for L in json.load(open('content/ejemplos_en.json',encoding='utf-8'))['lv'].values():T+=[x[0] for x in L if ' ' in x[0]]
P=json.load(open('content/phrasal_en.json',encoding='utf-8'))['l'];T+=[x[0] for x in P]+[s[4] for x in P for s in x[2]]+[x[3][1] for x in P]
T+=[x[0] for L in (json.load(open('content/imagenes_en.json',encoding='utf-8'))['L'].values() if __import__('os').path.exists('content/imagenes_en.json') else []) for s in L for x in s['w']]
P=json.load(open('content/dilo_en.json',encoding='utf-8'));T+=[z[0] for g in 'wf' for L in P[g].values() for s in L for z in s[2]]+[w for s in P['p'] for z in s[3] for w in (z[0],z[2])]
import os
if os.path.exists('tools/content_src/voz_extra.json'):T+=json.load(open('tools/content_src/voz_extra.json',encoding='utf-8'))   # tools/voz_extra.js
for S in json.load(open('content/nivel_en.json',encoding='utf-8'))['levels'].values():T+=[q['t'] for s in S for q in s if q['k'] in 'lc']
B=[]
for x in range(N):
    b=open(f'audio/aula/{x:03d}.bin','rb').read();n=struct.unpack('<I',b[:4])[0];B.append([json.loads(b[4:4+n]),bytearray(b[4+n:])])
v=PiperVoice.load(sys.argv[1]);SR=v.config.sample_rate;new=0
for t in T:
    k=norm(t.replace('…',''));i,d=B[bucket(k)]
    if not k or k in i:continue
    a=np.concatenate([c.audio_int16_array for c in v.synthesize(t.replace('/',', '),SynthesisConfig(length_scale=1.1))]);z=np.where(np.abs(a)>500)[0]
    if len(z):a=a[max(0,z[0]-int(.05*SR)):z[-1]+int(.15*SR)]
    e=lameenc.Encoder();e.set_bit_rate(32);e.set_in_sample_rate(SR);e.set_channels(1);e.set_quality(2);m=bytes(e.encode(a.tobytes())+e.flush())
    i[k]=[len(d),len(m)];d+=m;new+=1
    if new%200==0:print(new,flush=True)
def guarda():
    for x,(i,d) in enumerate(B):
        j=json.dumps(i,ensure_ascii=False,separators=(',',':')).encode();open(f'audio/aula/{x:03d}.bin','wb').write(struct.pack('<I',len(j))+j+bytes(d))
guarda()
print(new,'audios nuevos')
