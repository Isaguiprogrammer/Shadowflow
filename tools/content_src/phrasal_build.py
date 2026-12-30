#!/usr/bin/env python3
"""phrasal.txt -> content/phrasal_en.json {"v":1,"l":[[phrasal,ipa,[[nivel,s|j,español,inglés,ejemplo,traducción],…]],…]}   Después: python3 tools/aula_extra.py voz.onnx (graba cómo suenan) y sube AUV."""
import json,pathlib,re,sys,warnings;warnings.filterwarnings('ignore')
B=pathlib.Path(__file__).resolve().parent;R=B.parents[1]
from piper.phonemize_espeak import EspeakPhonemizer
E=EspeakPhonemizer();o={};er=[]
for n,l in enumerate((B/'phrasal.txt').read_text(encoding='utf-8').splitlines(),1):
    if not l.strip() or l[0]=='#':continue
    p=[x.strip() for x in l.split('|')]
    if len(p)!=7 or p[1] not in('A1','A2','B1','B2','C1','C2') or p[2] not in 'sj' or not all(p):er.append(f'línea {n}');continue
    o.setdefault(p[0],[]).append(p[1:])
if er:sys.exit('✗ '+', '.join(er))
# espeak pone el acento justo antes de la vocal; los diccionarios, al empezar la sílaba
C='tʃ|dʒ|[bdfɡghjklmnŋprsʃtθðvwzʒ]'
def ac(w):
    m=re.match(rf'^((?:{C})+)([ˈˌ])(.*)$',w)
    if m:return m[2]+m[1]+m[3]
    return re.sub(rf'((?:[bdfɡkptθ][lrjw])|{C})([ˈˌ])',r'\2\1',w)
L=[]
for k,S in o.items():
    ip=''.join(''.join(s) for s in E.phonemize('en-us',k)).strip().rstrip('.').replace('ᵻ','ɪ').replace('ɾ','t').replace('ɹ','r').replace('ɚ','ər').replace('ɜː','ɜːr').replace('ɜːrr','ɜːr')
    ip=' '.join(ac(w) for w in ip.split())
    L.append([k,ip,S])
(R/'content/phrasal_en.json').write_text(json.dumps({'v':1,'l':L},ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',len(L),'phrasal verbs',sum(len(x[2]) for x in L),'significados');print(L[0][:2],L[30][:2],L[60][:2])
