#!/usr/bin/env python3
"""Graba las lecturas con UNA sola voz (Piper en-us-lessac-medium, la misma de las clases) -> content/audio/rm/<id>.m4a y .json {"t":[inicio de cada párrafo],"d":duración,"h":huella del texto}

  python3 reading_audio.py [archivo.json …]     graba lo que falte o lo que haya cambiado de texto (por defecto read_en.json y readx2_en.json)
La app compara la huella: si cambias un párrafo y no vuelves a grabar, usa la voz del aparato en toda la lectura (nunca mezcla)."""
import sys,os,json,re,subprocess,tempfile,pathlib
import numpy as np,soundfile as sf
R=pathlib.Path(__file__).resolve().parents[2];OUT=R/'content/audio/rm';VOZ=os.environ.get('VOZ','/tmp/tts/en-us-lessac-medium.onnx')
LARGO={'A1':1.85,'A2':1.68,'B1':1.5,'B1+':1.46,'B2':1.36,'C1':1.25,'C2':1.26};PAUSA={'A1':.65,'A2':.55,'B1':.42}   # más grande = más lento
def huella(P):
    h=7
    for c in '\n'.join(P):h=(h*31+ord(c))&0xffffffff
    return h
def trim(a,sr):
    i=np.flatnonzero(np.abs(a)>.008)
    return a[max(0,i[0]-int(.03*sr)):i[-1]+int(.08*sr)] if len(i) else a
def frases(p,m):
    S=re.split(r'(?<=[.!?])["\')”’]?\s+(?=["\'(“‘A-Z0-9])',p);o=[]
    for s in S:
        if o and len(o[-1])+len(s)<m:o[-1]+=' '+s
        else:o.append(s)
    return o
def main():
    from piper import PiperVoice,SynthesisConfig
    k=PiperVoice.load(VOZ);sr=k.config.sample_rate;OUT.mkdir(parents=True,exist_ok=True)
    A=sys.argv[1:] or ['content/read_en.json','content/readx2_en.json']
    for f in A:
        if not (R/f).exists():continue
        for lv,T in json.loads((R/f).read_text())['levels'].items():
            for t in T:
                j=OUT/(t['id']+'.json');h=huella(t['p'])
                if j.exists() and json.loads(j.read_text())['h']==h:continue
                au=[];M=[];pos=0
                for i,p in enumerate(t['p']):
                    if i:g=np.zeros(int(.6*sr),dtype=np.float32);au.append(g);pos+=len(g)
                    M.append(round(pos/sr,2))
                    for n,s in enumerate(frases(p,0 if lv in('A1','A2','B1') else 160)):
                        if n:g=np.zeros(int(PAUSA.get(lv,.34)*sr),dtype=np.float32);au.append(g);pos+=len(g)
                        a=trim(np.concatenate([c.audio_int16_array for c in k.synthesize(s,SynthesisConfig(length_scale=LARGO[lv]))]).astype(np.float32)/32768,sr);au.append(a);pos+=len(a)
                x=np.concatenate(au+[np.zeros(int(.3*sr),dtype=np.float32)])
                with tempfile.TemporaryDirectory() as d:
                    sf.write(d+'/a.wav',x,sr)
                    subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i',d+'/a.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','22050','-ac','1','-c:a','aac','-b:a','32k','-movflags','+faststart',str(OUT/(t['id']+'.m4a'))],check=True)
                j.write_text(json.dumps({'t':M,'d':round(len(x)/sr,2),'h':h},separators=(',',':')));print(t['id'],round(len(x)/sr),'s',flush=True)
if __name__=='__main__':main()
