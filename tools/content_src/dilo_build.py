#!/usr/bin/env python3
"""dilo.txt -> content/dilo_en.json {"v":1,"w":{nivel:[[título,emoji,[[en,es],…]],…]},"f":{…},"p":[[título,emoji,consejo,[[a,aEs,b,bEs],…]],…]}
y content/sonidos_en.json {palabra:ipa} con las palabras de todo el contenido: sirve para mostrar cómo se dice y para saber si lo oído suena igual o parecido.
Después: python3 tools/aula_extra.py voz.onnx y sube AUV."""
import json,pathlib,re,sys,unicodedata,warnings;warnings.filterwarnings('ignore')
B=pathlib.Path(__file__).resolve().parent;R=B.parents[1];sys.argv=[sys.argv[0]]
from piper.phonemize_espeak import EspeakPhonemizer
E=EspeakPhonemizer();o={'v':1,'w':{},'f':{},'p':[]};cur=None;er=[]
for n,l in enumerate(((B/'dilo.txt').read_text(encoding='utf-8')+'\n'+(B/'mas2/dilo_mas.txt').read_text(encoding='utf-8')).splitlines(),1):
    l=l.strip()
    if not l:continue
    m=re.match(r'^# ([wf]) (A1|A2|B1|B2|C1|C2) (\S+) (.+)$',l)
    if m:cur=[m[4],m[3],[]];o[m[1]].setdefault(m[2],[]).append(cur);k=2;continue
    m=re.match(r'^# p (\S+) ([^|]+)\|(.+)$',l)
    if m:cur=[m[2].strip(),m[1],m[3].strip(),[]];o['p'].append(cur);k=4;continue
    p=[x.strip() for x in l.split('|')]
    if len(p)!=k or not all(p):er.append(f'línea {n}: {l[:50]}');continue
    cur[-1].append(p)
if er:sys.exit('✗ '+'\n'.join(er[:20]))
(R/'content/dilo_en.json').write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
W=set();sa=lambda t:''.join(c for c in unicodedata.normalize('NFD',t) if not unicodedata.combining(c));tok=lambda t:re.findall(r"[a-z]+(?:'[a-z]+)?",sa(t).lower().replace('’',"'"))
def walk(x):
    if isinstance(x,str):
        if not re.search(r'[áéíóúñ¿¡]',x):W.update(tok(x))
    elif isinstance(x,list):[walk(y) for y in x]
    elif isinstance(x,dict):[walk(y) for y in x.values()]
D=json.loads((R/'content/ejemplos_en.json').read_text(encoding='utf-8'))
for L in D['lv'].values():[W.update(tok(x[0]+' '+x[3])) for x in L]
for g in ('w','f'):[W.update(tok(z[0])) for L in o[g].values() for s in L for z in s[2]]
[W.update(tok(z[0]+' '+z[2])) for s in o['p'] for z in s[3]]
[W.update(tok(x[0]+' '+' '.join(s[4] for s in x[2])+' '+x[3][1])) for x in json.loads((R/'content/phrasal_en.json').read_text(encoding='utf-8'))['l']]
W.update(tok((R/'src/speaking/frases.js').read_text(encoding='utf-8')))
# lecturas: solo el texto en inglés que se repite, para no cargar rarezas
import collections
C=collections.Counter()
for f in ('read_en','readx_en','listen_en','retell_en','use_en'):
    C.update(tok((R/f'content/{f}.json').read_text(encoding='utf-8').replace('\\n',' ')))
EN=json.loads((R/'content/dict_en_es.json').read_text(encoding='utf-8'))['en']
W|={w for w,c in C.items() if c>1 and (w in EN or w.rstrip('s') in EN or re.sub(r'(ed|ing|es|d)$','',w) in EN)}
W.update("two too to for four there their they're your you're its it's hour our right write know no here hear by buy bye sea see meet meat been bin being be bee one won son sun ate eight whole hole week weak wear where weather whether which witch peace piece plain plane break brake flower flour mail male tail tale sale sail wait weight way weigh knew new night knight cell sell scent cent sent rain reign role roll steal steel threw through toe tow waste waist wood would board bored bare bear fair fare hair hare heal heel dear deer pair pear pare red read led lead made maid main mane pail pale peek peak poor pour pore principal principle root route allowed aloud aisle isle i'll i eye ice scream wanna gonna gotta mom color favorite center neighbor organize apologize recognize realize".split())
W={w for w in W if len(w)>1 or w in 'ai'}
C2='tʃ|dʒ|[bdfɡghjklmnŋprsʃtθðvwzʒ]'
def ac(w):
    m=re.match(rf'^((?:{C2})+)([ˈˌ])(.*)$',w)
    if m:return m[2]+m[1]+m[3]
    return re.sub(rf'((?:[bdfɡkptθ][lrjw])|{C2})([ˈˌ])',r'\2\1',w)
FX={'use':'juːs','cliche':'kliːˈʃeɪ','facade':'fəˈsɑːd','worcestershire':'ˈwʊstərʃər',"they're":'ðɛr','their':'ðɛr','there':'ðɛr','our':'aʊər','a':'ə','the':'ðə','to':'tuː','and':'ænd','of':'ʌv','been':'bɪn','an':'æn','was':'wʌz','for':'fɔːr','from':'frʌm','are':'ɑːr','can':'kæn','at':'æt','as':'æz','your':'jʊr',"you're":'jʊr'}
O={}
for w in sorted(W):
    ip=''.join(''.join(s) for s in E.phonemize('en-us',w)).strip().rstrip('.').replace('\u0329','').replace('ʲ','').replace('ʔ','t').replace('ᵻ','ɪ').replace('ɾ','t').replace('ɹ','r').replace('ɚ','ər').replace('ɜː','ɜːr').replace('ɐ','ə').replace('ɜːrr','ɜːr').replace(' ','').replace('n̩','ən')
    O[w]=FX.get(w) or ac(ip)
(R/'content/sonidos_en.json').write_text(json.dumps(O,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
print('OK',{k:{l:len(v) for l,v in o[k].items()} for k in 'wf'},'pares',len(o['p']),'sonidos',len(O))
bad=[s[0]+': '+z[0]+'='+z[2] for s in o['p'] for z in s[3] if O.get(z[0])==O.get(z[2])]
if bad:print('SUENAN IGUAL',bad)
