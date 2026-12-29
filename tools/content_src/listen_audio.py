#!/usr/bin/env python3
"""Graba con Kokoro los audios nuevos de listening/<NIVEL>.txt -> content/audio/ls2/en/<id>.m4a y .json {"t":[…],"d":…}

  nice python3 listen_audio.py A1 [id …]      sin ids: los que falten; con ids: los rehace
  nice python3 listen_audio.py --check A1 [id …]   transcribe con Whisper y compara con el guion
La velocidad es la del nivel, o la de «v=0.85» en la cabecera (cada voz habla a un ritmo distinto; mira las palabras por minuto).
Modelos: KK=/tmp/kk (Kokoro) y ASR=/tmp/asr/sherpa-onnx-whisper-small.en
"""
import sys,os,re,json,subprocess,tempfile,pathlib,difflib
import numpy as np,soundfile as sf
import listen_build as LB
KK=os.environ.get('KK','/tmp/kk');ASR=os.environ.get('ASR','/tmp/asr/sherpa-onnx-whisper-small.en')
SPEED={'A1':.85,'A2':.92,'B1':1.0,'B2':1.0,'C1':1.05,'C2':1.08}
OUT=LB.R/'content/audio/ls2/en'
def trim(a,sr,pad=.03):
    r=np.abs(a)>.008
    if not r.any():return a
    i=np.flatnonzero(r);return a[max(0,i[0]-int(pad*sr)):i[-1]+int((pad+.05)*sr)]
def hiss(y,n=240):
    """Muestras de «sss» pegadas al principio de y: a veces Kokoro lo añade en el borde de la frase, sobre todo con bf_alice."""
    v=k=0
    for i in range(0,len(y)-n+1,n):
        w=y[i:i+n];S=np.abs(np.fft.rfft(w*np.hanning(n),480))**2;d=20*np.log10(np.sqrt((w**2).mean())+1e-6);c=(S*np.arange(241)).sum()/max(S.sum(),1e-12)*.05
        if d>-45 and c>4.5:v+=1;k=i+n
        elif d>-32 and c<3:break
    return k if v>=4 else 0
def edges(a,s):
    """(inicio, final) sobrantes: solo si el texto no empieza o acaba en un sonido que de verdad suene así."""
    f=re.sub(r'\W','',s)[0].lower();e=re.sub(r"[^a-z']",'',s.split()[-1].lower())
    return hiss(a) if f not in 'scfhtkpqxgjzv' else 0,hiss(a[::-1]) if not re.search(r"(s|x|z|ce|se|ge|sh|ch|f|ve|th|t|k|p|ke|te|d|de)$",e) else 0
def clean(a,s):
    i,j=edges(a,s);a=a[i:len(a)-j].copy();n=240
    if i:a[:n]*=np.linspace(0,1,n)
    if j:a[-n:]*=np.linspace(1,0,n)
    return a
def gap(prev,cur,lv):
    """Pausa entre segmentos: más corta si contesta otro, más larga si sigue el mismo o acaba de preguntar algo largo."""
    g=.42 if prev[0]!=cur[0] else .6
    if len(cur[1].split())<4 and prev[0]!=cur[0]:g=.36
    return min(.7,g+(.08 if lv in LB.LOW else 0))
def say(t,s):
    for a,b in t['_say']:s=s.replace(a,b)
    return s
def make(k,lv,t):
    au=[];T=[];pos=0;sr=24000
    for i,s in enumerate(t['segs']):
        if i:
            g=np.zeros(int(gap(t['segs'][i-1],s,lv)*sr),dtype=np.float32);au.append(g);pos+=len(g)
        a,sr=k.create(say(t,s[1]),voice=t['_voz'][s[0]],speed=float(t['_voz'].get('v',SPEED[lv])),lang='en-gb');a=clean(trim(np.asarray(a,dtype=np.float32),sr),s[1])
        a=a*(.08/max(1e-4,float(np.sqrt(np.mean(a[np.abs(a)>.01]**2)))))   # las dos voces, al mismo volumen
        T.append(round(pos/sr,2));au.append(a);pos+=len(a)
    au.append(np.zeros(int(.35*sr),dtype=np.float32));x=np.concatenate(au);OUT.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as d:
        sf.write(d+'/a.wav',x,sr);f='loudnorm=I=-16:TP=-1.5:LRA=11'
        r=subprocess.run(['ffmpeg','-hide_banner','-nostdin','-i',d+'/a.wav','-af',f+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr
        m=json.loads(r[r.rindex('{'):r.rindex('}')+1])
        f+=f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
        subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i',d+'/a.wav','-af',f,'-ar','24000','-ac','1','-c:a','aac','-b:a','48k','-movflags','+faststart',str(OUT/(t['id']+'.m4a'))],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(OUT/(t['id']+'.m4a'))]))
    (OUT/(t['id']+'.json')).write_text(json.dumps({'t':T,'d':round(d,2)}));print(f"{t['id']}: {round(d,1)} s, {(w:=len(' '.join(s[1] for s in t['segs']).split()))} palabras, {round(w/d*60)} por minuto",flush=True)
W=lambda s:re.findall(r"[a-z0-9']+",re.sub(r"[-–—]",' ',LB.n(s).lower()))
def recog():
    import sherpa_onnx;p=ASR+'/small.en-'
    return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=p+'encoder.int8.onnx',decoder=p+'decoder.int8.onnx',tokens=p+'tokens.txt',num_threads=2,language='en',task='transcribe')
def verify(r,t):
    b=subprocess.run(['ffmpeg','-v','error','-nostdin','-i',str(LB.R/(t['src']+'.m4a')),'-ar','24000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(b,dtype=np.float32);T=json.loads((LB.R/(t['src']+'.json')).read_text());T=T['t']+[T['d']+.1]
    for i,s in enumerate(t['segs']):
        a=edges(x[int(T[i]*24000):int((T[i+1]-.1)*24000)],s[1])
        if any(a):print(f"   {t['id']} seg {i+1}: siseo de sobra ({a[0]//24} ms al principio, {a[1]//24} ms al final)")
    b=subprocess.run(['ffmpeg','-v','error','-nostdin','-i',str(LB.R/(t['src']+'.m4a')),'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(b,dtype=np.float32);j=json.loads((LB.R/(t['src']+'.json')).read_text());E=j['t'][1:]+[j['d']];mal=tot=0;D=[]
    for i,s in enumerate(t['segs']):
        a=x[max(0,int((j['t'][i]-.12)*16000)):int((E[i]-.1)*16000)];h=[]   # Whisper admite 30 s: se parte por la zona más callada
        while len(a)>28*16000:
            z=np.convolve(np.abs(a[15*16000:27*16000]),np.ones(4800),'valid');c=15*16000+int(z[::160].argmin())*160+2400;h.append(a[:c]);a=a[c:]
        tx=''
        for a in h+[a]:
            st=r.create_stream();st.accept_waveform(16000,np.concatenate([a,np.zeros(8000,dtype=np.float32)]));r.decode_stream(st);tx+=' '+st.result.text.strip()
        A=W(s[1]);H=W(tx);tot+=len(A)
        for o,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,H,autojunk=False).get_opcodes():
            if o!='equal' and ''.join(A[i1:i2])!=''.join(H[j1:j2]):mal+=max(i2-i1,j2-j1);D.append(f"   seg {i+1}: «{' '.join(A[max(0,i1-2):i2+1])}» -> «{' '.join(H[max(0,j1-2):j2+1])}»")
    print(f"{t['id']}: {tot} palabras, {mal} distintas ({100-round(100*mal/tot,1)} %)");print('\n'.join(D),flush=True)
if __name__=='__main__':
    A=sys.argv[1:];chk='--check' in A;A=[a for a in A if a!='--check']
    lvs=[a for a in A if a in LB.RULE];ids=[a for a in A if a not in LB.RULE];m=None
    for lv in lvs or LB.RULE:
        if not (LB.B/'listening'/(lv+'.txt')).exists():continue
        for t in LB.parse(lv):
            if not t['_new'] or ids and t['id'] not in ids:continue
            if chk:m=m or recog();verify(m,t)
            elif ids or not (OUT/(t['id']+'.m4a')).exists():
                if not m:
                    from kokoro_onnx import Kokoro
                    m=Kokoro(KK+'/kokoro-v1.0.int8.onnx',KK+'/voices-v1.0.bin')
                make(m,lv,t)
