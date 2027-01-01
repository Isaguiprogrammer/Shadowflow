#!/usr/bin/env python3
"""shadowing.txt -> content/audio/sh/<id>.m4a y content/shadow_en.json, con el segundo en que empieza cada palabra.
   python3 tools/content_src/shadowing_build.py   (Kokoro en /tmp/kk; KKM=modelo)   Graba solo lo que cambió.
   Los tiempos por palabra los mide el mismo detector de la app (tools/content_src/shadowing_tiempos.js), que además comprueba que el audio diga el texto."""
import re,json,os,subprocess,pathlib,hashlib,numpy as np,soundfile as sf
R=pathlib.Path(__file__).resolve().parents[2];OUT=R/'content/audio/sh';OUT.mkdir(parents=True,exist_ok=True);TMP=pathlib.Path('/tmp/sh');TMP.mkdir(exist_ok=True)
VEL={'A1':.84,'A2':.9,'B1':.96,'B2':1.0,'C1':1.02,'C2':1.02};VOZ={'us':{'A':'af_heart','B':'am_michael'},'uk':{'A':'bf_emma','B':'bm_george'}};GAP={'A1':.55,'A2':.5,'B1':.42,'B2':.38,'C1':.38,'C2':.38}
E=[];n={}
for x in open(R/'tools/content_src/shadowing.txt',encoding='utf8'):
    x=x.strip()
    if not x or x[0]=='#':continue
    if x.startswith('=='):
        lv,t,es,ac=[y.strip() for y in x[2:].split('|')];n[lv]=n.get(lv,0)+1;E.append({'id':f's-{lv.lower()}-{n[lv]}','lv':lv,'t':t,'es':es,'ac':ac,'tip':'','L':[]})
    elif x[0]=='>':E[-1]['tip']=x[1:].strip()
    else:
        m=re.match(r'([AB]): (.*?) = (.*)$',x);E[-1]['L'].append([m[1],m[2],m[3]])
old={}
p=R/'content/shadow_en.json'
if p.exists():old={e['id']:e for v in json.loads(p.read_text())['levels'].values() for e in v}
K=[None]
def graba(e):
    """voz de un podcast; deja el audio y los tiempos en TMP por si se corta a medias"""
    c=TMP/f"{e['id']}.{e['h']}.json"
    if c.exists() and (OUT/(e['id']+'.m4a')).exists():return json.loads(c.read_text())
    if K[0] is None:
        from kokoro_onnx import Kokoro;K[0]=Kokoro(os.environ.get('KKM','/tmp/kk/k.onnx'),'/tmp/kk/voices-v1.0.bin')
    au=[np.zeros(6000,dtype=np.float32)];pos=6000;sr=24000;M=[]
    for l in e['L']:
        a,sr=K[0].create(l[1],voice=VOZ[e['ac']][l[0]],speed=VEL[e['lv']],lang='en-gb' if e['ac']=='uk' else 'en-us');a=np.asarray(a,dtype=np.float32)
        i=np.flatnonzero(np.abs(a)>.01);a=a[max(0,i[0]-720):i[-1]+2400];rms=np.sqrt((a[np.abs(a)>.01]**2).mean());a=np.clip(a*(.09/rms),-.97,.97)
        M.append([round(pos/sr,2),round((pos+len(a))/sr,2)]);au.append(a);pos+=len(a);g=int(GAP[e['lv']]*sr);au.append(np.zeros(g,dtype=np.float32));pos+=g
    x=np.concatenate(au);w=TMP/(e['id']+'.wav');sf.write(w,x,sr,subtype='PCM_16')
    m=int(len(x)*16000/sr);np.interp(np.linspace(0,len(x)-1,m),np.arange(len(x)),x).astype('<f4').tofile(TMP/(e['id']+'.f32'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(w),'-c:a','aac','-b:a','48k','-ac','1','-movflags','+faststart',str(OUT/(e['id']+'.m4a'))],check=True);w.unlink()
    r={'d':round(len(x)/sr,2),'M':M};c.write_text(json.dumps(r));print(e['id'],r['d'],flush=True);return r
N=[]
for e in E:
    h=hashlib.md5(json.dumps([e['ac'],[l[:2] for l in e['L']],VEL[e['lv']]]).encode()).hexdigest()[:8];e['h']=h
    if old.get(e['id'],{}).get('h')==h and (OUT/(e['id']+'.m4a')).exists():
        for a,b in zip(e['L'],old[e['id']]['L']):a+=b[3:]
        e['d']=old[e['id']]['d']
    elif e['lv'] in os.environ.get('NIV',e['lv']).split(','):N.append(e)
if __name__=='__main__':
  from multiprocessing import Pool
  with Pool(int(os.environ.get('PROC','2'))) as P:
    for e,r in zip(N,P.imap(graba,N)):
        e['d']=r['d'];e['new']=1
        for l,t in zip(e['L'],r['M']):l+=t
  if os.environ.get('NIV'):raise SystemExit('solo voz: '+str(len(N)))
  json.dump(E,open(TMP/'e.json','w'),ensure_ascii=False)
  subprocess.run(['node',str(R/'tools/content_src/shadowing_tiempos.js'),str(TMP)],check=True)
  E=json.load(open(TMP/'e.json'));D={}
  for e in E:e.pop('new',0);D.setdefault(e.pop('lv'),[]).append(e)
  p.write_text(json.dumps({'v':1,'levels':D},ensure_ascii=False,separators=(',',':')))
  print({l:(len(v),round(sum(x['d'] for x in v))) for l,v in D.items()},p.stat().st_size)
