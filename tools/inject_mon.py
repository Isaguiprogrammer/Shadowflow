# Inserta tools/mon_style.css y tools/mon_module.js en index.html (entre marcadores; se puede re-ejecutar)
import re,os
D=os.path.dirname(os.path.abspath(__file__));H=os.path.join(D,'..','index.html')
h=open(H,encoding='utf8').read();css=open(os.path.join(D,'mon_style.css'),encoding='utf8').read();js=open(os.path.join(D,'mon_module.js'),encoding='utf8').read()+'\n'+open(os.path.join(D,'mon_texts.js'),encoding='utf8').read()+'\n'+open(os.path.join(D,'mon_vocab.js'),encoding='utf8').read()+''.join(open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_vocab_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_prac*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_exes*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_lead*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'pt_cls_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_pt*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'zh_cls_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_zh*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'fr_cls_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_fr*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'de_cls_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_de*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'ja_cls_*.js'))))+''.join('\n'+open(f,encoding='utf8').read() for f in sorted(__import__('glob').glob(os.path.join(D,'mon_ja*.js'))))
def put(h,a,b,body,anchor):
    if a in h: return re.sub(re.escape(a)+'.*?'+re.escape(b),lambda m:a+'\n'+body+'\n'+b,h,flags=re.S)
    i=h.index(anchor);return h[:i]+a+'\n'+body+'\n'+b+'\n'+h[i:]
h=put(h,'/*MONCSS-START*/','/*MONCSS-END*/',css,'</style>')
i=h.rindex('</script>');tail=h[i:];head=h[:i]
head=put(head+'','/*MONJS-START*/','/*MONJS-END*/',js,'\x00') if '/*MONJS-START*/' in head else head+'/*MONJS-START*/\n'+js+'\n/*MONJS-END*/\n'
open(H,'w',encoding='utf8').write(head+tail);print('ok')
# Clases nuevas de inglés (tools/en_new*.js) → GRAM.push antes del orden del curso
import glob
h=open(H,encoding='utf8').read()
body='GRAM.push(\n'+''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(os.path.join(D,'en_new*.js')))).rstrip().rstrip(',')+'\n);'
a,b='/*ENNEW-START*/','/*ENNEW-END*/'
if a in h: h=re.sub(re.escape(a)+'.*?'+re.escape(b),lambda m:a+'\n'+body+'\n'+b,h,flags=re.S)
else:
    i=h.index('{const ORD=[');h=h[:i]+a+'\n'+body+'\n'+b+'\n'+h[i:]
ids=re.findall(r"\{id:'([a-z0-9]+)',lv:",body)
m=re.search(r"\{const ORD=\[(.*?)\];",h,flags=re.S);cur=m.group(1)
add=[x for x in ids if "'"+x+"'" not in cur]
if add: h=h[:m.end(1)]+','+','.join("'"+x+"'" for x in add)+h[m.end(1):]
open(H,'w',encoding='utf8').write(h);print('clases nuevas:',len(ids),'añadidas al orden:',len(add))
