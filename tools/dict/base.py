import re,collections,html
D='/tmp/dict/'
def freq(f):
    r={}
    for i,l in enumerate(open(D+f,encoding='utf8')):
        w=l.split(' ')[0]
        if w not in r:r[w]=i+1
    return r
FE,FS=freq('en_50k.txt'),freq('es_50k.txt')
W=re.compile(r'<w>\s*<c>(.*?)</c>\s*<d>(.*?)</d>\s*<t>(.*?)</t>',re.S)
def parse(f):
    out=[]
    for c,d,t in W.findall(open(D+f,encoding='utf-8-sig').read()):
        c,d,t=[re.sub(r'\s+',' ',html.unescape(x)).strip() for x in (c,d,t)]
        m=re.match(r'\{(.*?)\}',t);out.append((c,d,m.group(1) if m else '',t))
    return out
def split(d):
    # separa por comas fuera de parentesis
    o,b,n=[],'',0
    for ch in d:
        if ch in '([':n+=1
        if ch in ')]':n=max(0,n-1)
        if ch in ',;' and n==0:o.append(b);b=''
        else:b+=ch
    o.append(b);r=[]
    for x in o:
        g=re.findall(r'\{(.*?)\}',x);reg=' '.join(re.findall(r'[\[(](.*?)[\])]',x)).lower()
        x=re.sub(r'\{.*?\}|\[.*?\]|\(.*?\)','',x);x=re.sub(r'\s+',' ',x).strip(' .:;¡!¿?"“”')
        if x and len(x)<45 and not re.search(r'[<>=|/\\]',x):r.append((x,' '.join(g),reg))
    return r
EN,ES=parse('en-es.xml'),parse('es-en.xml')
