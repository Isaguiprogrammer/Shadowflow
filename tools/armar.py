#!/usr/bin/env python3
"""Une src/ en index.html (según src/orden.txt) y actualiza docs/MAPA.md y docs/funciones.txt.
  python3 tools/armar.py            arma la página
  python3 tools/armar.py --ver      solo comprueba que index.html coincide con src/
  python3 tools/armar.py --donde N  a qué archivo de src/ corresponde la línea N de index.html"""
import sys,re,pathlib,subprocess,tempfile
R=pathlib.Path(__file__).resolve().parent.parent;S=R/'src';I=R/'index.html'
P=[l.strip() for l in (S/'orden.txt').read_text(encoding='utf-8').split('\n') if l.strip() and l[0]!='#']
sob={str(f.relative_to(S)) for f in S.rglob('*') if f.is_file()}-set(P)-{'orden.txt'}
if sob or len(P)!=len(set(P)):sys.exit('Archivos fuera de orden.txt o repetidos: '+', '.join(sorted(sob)))
T={p:(S/p).read_text(encoding='utf-8') for p in P}
for p,t in T.items():
    if t and not t.endswith('\n') and p!=P[-1]:T[p]=t+'\n'
out=''.join(T[p] for p in P);A=sys.argv[1:]
def donde(n):
    for p in P:
        k=T[p].count('\n')
        if n<=k or p==P[-1]:return p,n
        n-=k
if __name__=='__main__':
    if '--donde' in A:print('%s:%d'%donde(int(A[A.index('--donde')+1])));sys.exit()
    if '--ver' in A:
        ok=I.read_text(encoding='utf-8')==out;print('index.html','coincide con src/' if ok else 'NO coincide con src/');sys.exit(not ok)
    js=out[out.rfind('<script>')+8:out.rfind('</script>')]
    with tempfile.NamedTemporaryFile('w',suffix='.js',encoding='utf-8') as f:
        f.write(js);f.flush();r=subprocess.run(['node','--check',f.name],capture_output=True,text=True)
    if r.returncode:
        m=re.search(r':(\d+)\n',r.stderr);n=int(m.group(1))+out[:out.rfind('<script>')].count('\n') if m else 0
        sys.exit('Error de código en %s:%d\n'%donde(n)+'\n'.join(x[:200] for x in r.stderr.split('\n')[1:5]))
    I.write_text(out,encoding='utf-8')
    F=[];D={}
    for p in P:
        if p.endswith('.js') and not p.startswith('contenido/') and 'datos-' not in p:
            for i,l in enumerate(T[p].split('\n'),1):
                m=re.match(r'(?:async )?function\*? ?([\w$]+)|(?:const|let|var) ([\w$]+) ?=',l)
                if m:F.append('%s %s:%d'%(m.group(1) or m.group(2),p,i))
        D.setdefault(p.split('/')[0],[]).append(p)
    (R/'docs/funciones.txt').write_text('\n'.join(sorted(F,key=str.lower))+'\n',encoding='utf-8')
    h=['# Mapa del código','','Lo genera `tools/armar.py`. Para encontrar una función: `grep "^nombre " docs/funciones.txt`.','']
    for d in sorted(D):
        h.append('## '+d);
        for p in D[d]:
            m=re.search(r'/\*[\s=]*(.*?)[\s=]*\*/',T[p][:400],re.S);h.append('- `src/%s` · %d líneas, %d KB%s'%(p,T[p].count('\n'),len(T[p].encode())//1024+1,' · '+' '.join(m.group(1).split())[:90] if m and p.endswith('.js') else ''))
        h.append('')
    (R/'docs/MAPA.md').write_text('\n'.join(h),encoding='utf-8');print('index.html armado:',len(P),'archivos,',len(out.encode())//1024,'KB')
