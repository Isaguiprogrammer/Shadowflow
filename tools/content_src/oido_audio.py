#!/usr/bin/env python3
"""oido_src.py -> content/oido_en.json + content/audio/oido/*.m4a (Kokoro).
  python3 oido_audio.py            valida, graba lo que falte y escribe el JSON
  python3 oido_audio.py --check    transcribe con Whisper y compara (n, q y frases claras y naturales de g)
  python3 oido_audio.py --redo id  rehace esos audios
Modelos: KK=/tmp/kk (Kokoro; KKM=modelo .onnx, el normal de 325 MB es 3 veces más rápido en CPU que el int8), ASR=/tmp/asr/sherpa-onnx-whisper-small.en"""
import sys,os,re,json,subprocess,tempfile,pathlib,difflib,multiprocessing as mp
B=pathlib.Path(__file__).resolve().parent;R=B.parents[1];sys.path.insert(0,str(B))
import oido_src as S
KK=os.environ.get('KK','/tmp/kk');ASR=os.environ.get('ASR','/tmp/asr/sherpa-onnx-whisper-small.en');OUT=R/'content/audio/oido'
SPEED={'A1':.85,'A2':.92,'B1':1.0,'B2':1.0,'C1':1.05,'C2':1.08};LV=list(SPEED);AM=['af_heart','am_michael','af_bella','am_puck']
ac=lambda v:'us' if v[0]=='a' else 'uk'
# reducciones que se dan ya en fonemas
IP={"wanna":"wˌɑːnə","gonna":"ɡˌʌnə","gotta":"ɡˌɑːɾə","d'you":"djʊ","what're":"wˌʌɾɚ","didja":"dˌɪdʒə","wouldja":"wˌʊdʒə","couldja":"kˌʊdʒə","whatdja":"wˌʌdɪdʒə","where'dja":"wˌɛɹdʒə","dontcha":"dˌoʊntʃə","letcha":"lˌɛtʃə","meetcha":"mˈiːtʃə","cuppa":"kˈʌpə","c'n":"kən","'n'":"ən","f'r":"fɚ","t'":"tə","'v":"əv","las'":"lˈæs","nex'":"nˈɛks","mus'":"mʌs","bes'":"bˈɛs","tol'":"tˈoʊl","hol'":"hˈoʊl","don'":"dˌoʊn","jus'":"dʒˌʌs","miss'":"mˈɪst","shoulda":"ʃˈʊɾə","coulda":"kˈʊɾə","woulda":"wˈʊɾə","musta":"mˈʌstə","might've":"mˈaɪɾəv","shouldn'ta":"ʃˈʊdəntə","not've":"nˈɑːɾəv","'im":"ɪm","'er":"ɚ","'is":"ɪz","'e":"i","'dja":"dʒə"}
MG=json.loads((B/'mas2/oido_grupos.json').read_text(encoding='utf-8'));MX=json.loads((B/'mas2/acentos.json').read_text(encoding='utf-8'));IP.update(MG['ip'])
def build():
    o={'v':1,'g':[],'n':{},'q':{},'x':[]};J=[]   # J: (archivo, texto, voz, velocidad, tipo)
    for i,(t,e,d,b) in enumerate(S.G):
        L=[]
        for j,l in enumerate(b.strip().split('\n')):
            w,y,a,c,es,n=[z.strip() for z in l.split('|')];k=f'o{i}_{j}';v=AM[(i+j)%4];L.append({'id':k,'w':w,'y':y,'d':[a,c],'es':es,'n':n,'ac':'us'})
            red=i not in(3,5,8);J+=[(k,y if red else w,v,1.1 if red else 1.15,'y' if red else 't'),(k+'s',w,v,.8,'t')]
        o['g'].append({'t':t,'e':e,'d':d,'lv':MG['lvViejos'][t],'s':L})
    for i,g in enumerate(MG['grupos'],len(S.G)):   # grupos de mas2: siempre al final, el progreso va por posición
        L=[]
        for j,s in enumerate(g['s']):
            k=f'o{i}_{j}';uk=s.get('ac')=='uk';v=['bf_emma','bm_george','bf_isabella','bm_lewis'][j%4] if uk else AM[(i+j)%4];rd=g['t'] not in MG['vozConW'];L.append(dict(s,id=k));J+=[(k,s['y'] if rd else s['w'],v,1.1 if rd else 1.15,'y' if rd else 't'),(k+'s',s['w'],v,.8,'t')]
        o['g'].append({'t':g['t'],'e':g['e'],'d':g['d'],'lv':g['lv'],'s':L})
    for lv in LV:
        o['n'][lv]=[]
        for i,(t,c,v,p,n,a) in enumerate(S.N[lv]):
            k=f'n-{lv.lower()}-{i}';o['n'][lv].append({'id':k,'t':t,'c':c,'v':v,'ac':ac(v),'p':p,'n':n,'a':a});J.append((k,p,v,SPEED[lv],'p'))
        o['q'][lv]=[]
        for i,(t,s,O,a,w) in enumerate(S.Q[lv]):
            k=f'q-{lv.lower()}-{i}';o['q'][lv].append({'id':k,'t':t,'s':[{'v':v,'ac':ac(v),'x':x} for v,x in s],'o':O,'a':a,'w':w});J+=[(f'{k}_{z}',[x],v,SPEED[lv],'p') for z,(v,x) in enumerate(s)]
    for i,l in enumerate(S.X.strip().split('\n')):
        w,es,us,uk,n=[z.strip() for z in l.split('|')];o['x'].append({'id':f'x{i}','w':w,'es':es,'us':us,'uk':uk,'n':n});J+=[(f'x{i}us',w,['af_heart','am_michael'][i%2],.85,'x'),(f'x{i}uk',w,['bf_emma','bm_george'][i%2],.85,'x')]
    for i,x in enumerate(MX,len(o['x'])):
        o['x'].append(dict(x,id=f'x{i}'));J+=[(f'x{i}us',x['w'],['af_heart','am_michael'][i%2],.85,'x'),(f'x{i}uk',x['w'],['bf_emma','bm_george'][i%2],.85,'x')]
    return o,J
def valid(o):
    er=[];ids=[]
    for g in o['g']:
        if len(g['s'])!=8:er.append(g['t'])
        for s in g['s']:
            ids.append(s['id'])
            if len({s['w'],*s['d']})!=3 or not all(s.values()):er.append(s['id'])
    N=lambda t:' '+re.sub(r"[^a-z0-9' ]",' ',t.lower().replace('-',' ').replace('’',"'"))+' '
    for lv in LV:
        for t in o['n'][lv]:
            ids.append(t['id']);x=re.sub(' +',' ',N(' '.join(t['p'])))
            if len(t['n'])!=len(t['a']) or any(l.count('___')!=1 for l in t['n']):er.append(t['id'])
            pos=[x.find(' '+re.sub(' +',' ',N(a[0])).strip()+' ') for a in t['a']]
            if -1 in pos:er.append(t['id']+' respuesta no oída')
        for t in o['q'][lv]:
            ids.append(t['id'])
            if not(len(t['s'])==len(t['a'])==len(t['w'])==len(set(t['a']))==4 and len(t['o'])==5):er.append(t['id'])
    if len(o['x'])!=60:er.append('x')
    if len(ids)!=len(set(ids)):er.append('ids repetidos')
    return er
# espeak no distingue bien estas palabras entre los dos países
FX=[('us','ˌɔːɹɪɡˈɑːnoʊ','ɔːɹˈɛɡənˌoʊ'),('us','bˈʌfɪt','bəfˈeɪ'),('uk','bˈʌfɪt','bˈʊfeɪ'),('uk','kafˈeɪ','kˈafeɪ'),('us','ɐdɹˈɛs','ˈædɹɛs'),('us','sˌɛmɪfˈ','sˌɛmaɪfˈ'),('us','ˌæntɪvˈ','ˌæntaɪvˈ'),('us','fɹʌstɹˈeɪ','fɹˈʌstɹeɪ'),('us','doʊnˈeɪt','dˈoʊneɪt'),('us','məstˈæʃ','mˈʌstæʃ'),('uk','məstˈaʃ','məstˈɑːʃ'),('us','ˈeɪpɹɪkˌɑːt','ˈæpɹɪkˌɑːt'),('uk','ɡlˈeɪʃə','ɡlˈasiə'),('us','kwˈɑːsɑ̃','kɹəsˈɑːnt'),('uk','kwˈɑːsɑ̃','kwˈasɒn'),('us','ʃˈɑːn','ʃˈoʊn'),('us','bɹoʊʃˈʊɹr','bɹoʊʃˈʊɹ'),('uk','klˈas','klˈɑːs')]
def red(k,y,lang='en-us'):
    """fonemas de la forma reducida: las palabras de IP van fijas y el resto lo pone espeak"""
    o='';buf=[]
    def fl():
        nonlocal o
        if buf:o+=' '+k.tokenizer.phonemize(' '.join(buf),lang).strip();buf.clear()
    for w in y.split():
        c=w.rstrip(',.?!').lower();p=w[len(c):]
        if c in IP:
            fl();o+=('' if c in("'im","'er","'is","'e") else ' ')+IP[c]+p
        else:buf.append(w)
    fl();return re.sub(r'\s+([,.?!])',r'\1',o).strip()
_k=None
def model():
    global _k
    if not _k:
        import onnxruntime as rt
        from kokoro_onnx import Kokoro
        so=rt.SessionOptions();so.intra_op_num_threads=1;_k=Kokoro.from_session(rt.InferenceSession(os.environ.get('KKM',KK+'/kokoro-v1.0.int8.onnx'),so,providers=['CPUExecutionProvider']),KK+'/voices-v1.0.bin')
    return _k
def work(J):
    import numpy as np,soundfile as sf
    k=model()
    for f,t,v,sp,m in J:
        lang='en-us' if v[0]=='a' else 'en-gb'
        if m=='p':
            A=[]
            for i,p in enumerate(t):
                a,sr=k.create(p,voice=v,speed=sp,lang=lang)
                if i:A.append(np.zeros(int(.6*sr),dtype=np.float32))
                A.append(np.asarray(a,dtype=np.float32))
            a=np.concatenate(A)
        else:
            ph=red(k,t,lang) if m=='y' else k.tokenizer.phonemize(t,lang)
            if m=='x':
                if lang=='en-gb':ph=ph.replace('ˈaftə','ˈɑːftə').replace('bˈaθ','bˈɑːθ').replace('ɡlˈas','ɡlˈɑːs')
                elif 'twenty' in t:ph=ph.replace('twˈɛnt','twˈɛn')
                for q,x,z in FX:
                    if q==('us' if lang=='en-us' else 'uk'):ph=ph.replace(x,z)
                if not ph[-1] in '.?!':ph+='.'
            a,sr=k.create(ph,voice=v,speed=sp,lang=lang,is_phonemes=True);a=np.asarray(a,dtype=np.float32)
        z=np.flatnonzero(np.abs(a)>.008);a=a[max(0,z[0]-int(.12*sr)):z[-1]+int(.12*sr)];a=np.concatenate([np.zeros(int(.12*sr),dtype=np.float32),a,np.zeros(int(.25*sr),dtype=np.float32)])
        rms=float(np.sqrt(np.mean(a[np.abs(a)>.01]**2)));a=np.clip(a*(.11/max(rms,1e-4)),-.97,.97)
        with tempfile.TemporaryDirectory() as d:
            sf.write(d+'/a.wav',a,sr);subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-i',d+'/a.wav','-af','alimiter=limit=0.9','-ar','24000','-ac','1','-c:a','aac','-b:a','36k','-movflags','+faststart',str(OUT/(f+'.m4a'))],check=True)
        print(f,flush=True)
W=lambda s:re.findall(r"[a-z0-9']+",re.sub('[-–—]',' ',s.lower().replace('’',"'")))
def chk(J):
    import numpy as np,sherpa_onnx
    p=ASR+'/small.en-';r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=p+'encoder.int8.onnx',decoder=p+'decoder.int8.onnx',tokens=p+'tokens.txt',num_threads=1,language='en',task='transcribe');O=[]
    for f,t,*_ in J:
        t=' '.join(t) if isinstance(t,list) else t
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-nostdin','-i',str(OUT/(f+'.m4a')),'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,dtype=np.float32);h=[]
        while len(x)>28*16000:
            z=np.convolve(np.abs(x[14*16000:27*16000]),np.ones(4800),'valid');c=14*16000+int(z[::160].argmin())*160+2400;h.append(x[:c]);x=x[c:]
        tx=''
        for a in h+[x]:
            st=r.create_stream();st.accept_waveform(16000,np.concatenate([a,np.zeros(8000,dtype=np.float32)]));r.decode_stream(st);tx+=' '+st.result.text.strip()
        A,H=W(t),W(tx);D=[(' '.join(A[max(0,i-1):j+1]),' '.join(H[max(0,k-1):l+1])) for o,i,j,k,l in difflib.SequenceMatcher(None,A,H,autojunk=False).get_opcodes() if o!='equal' and ''.join(A[i:j])!=''.join(H[k:l])]
        O.append((f,t if len(t)<80 else '',tx.strip() if len(tx)<90 else '',len(A),D))
    return O
if __name__=='__main__':
    o,J=build();er=valid(o)
    if er:sys.exit('✗ '+', '.join(er))
    A=sys.argv[1:];n=os.cpu_count() or 2;OUT.mkdir(parents=True,exist_ok=True)
    if '--check' in A:
        w={s['id']:s['w'] for g in o['g'] for s in g['s']};K=[(f,w.get(f,t),v) for f,t,v,*_ in J if f[0]!='x' and (len(A)<2 or f in A)]
        with mp.Pool(n) as p:
            for L in p.imap_unordered(chk,[K[i::n*6] for i in range(n*6) if K[i::n*6]]):
                for f,t,h,m,D in L:
                    if D:print(f,m,'|',t,'=>',h,'|',D,flush=True)
        sys.exit()
    T=[j for j in J if j[0] in A or not (OUT/(j[0]+'.m4a')).exists()];T.sort(key=lambda j:'goxqn'.index(j[0][0]))
    if T:
        with mp.Pool(n) as p:p.map(work,[[t] for t in T],chunksize=1)
    for lv in LV:
        for t in o['n'][lv]:t['d']=round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(OUT/(t['id']+'.m4a'))])),1)
    ok={j[0]+'.m4a' for j in J};[x.unlink() for x in OUT.glob('*.m4a') if x.name not in ok]
    (R/'content/oido_en.json').write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',len(J),'audios',round(sum(x.stat().st_size for x in OUT.glob('*.m4a'))/1e6,1),'MB')
