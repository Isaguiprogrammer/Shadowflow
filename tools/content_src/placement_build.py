import json,subprocess,os
from placement_en import R,P,M,C,W,K
import placement_read as RD,placement_read2,placement_listen2 as L2m,placement_write2 as WR
# ---- Use of English: 12 por nivel ----
extra={'A1':[M('She ___ a student.',['is','are','am','be'],'she + is.','Verbo to be'),M('We ___ breakfast at eight.',['have','has','having','haves'],'we + have.','Presente simple'),M('This is ___ umbrella.',['an','a','the one','some'],'Antes de sonido vocal: an.','Artículos'),C('The cat is ____ the chair.',['on','under','near'],'Preposición de lugar: on (encima).','Preposiciones'),M('___ is your name?',['What','Who','Where','When'],'What is your name?','Preguntas'),M("I ___ coffee. I prefer tea.",["don't like","doesn't like",'not like','no like'],'Negativo con I: don\'t.','Presente simple')],
 'A2':[M('He ___ TV when I called.',['was watching','watched','is watching','watches'],'Acción en progreso en el pasado: pasado continuo.','Pasado continuo'),M('You ___ wear a seat belt. It is the law.',['must','can','might','would'],'Obligación: must.','Modales'),C('I have been waiting ____ two hours.',['for'],'for + duración.','Present perfect'),M("There isn't ___ milk in the fridge.",['any','some','many','a'],'En negativas con incontables: any.','Cuantificadores'),W('He is a very ____ person.','HELP',['helpful'],'help → helpful (adjetivo).')]}
SEC={'mc':'Parte 1 · Elige la opción correcta','clp':'Parte 2 · Completa el texto con UNA palabra','cl':'Parte 2 · Completa con UNA palabra','wf':'Parte 3 · Formación de palabras','kt':'Parte 4 · Reescribe con la palabra clave'}
U={}
for lv in R:
    its=[i for i in R[lv] if i['t']!='Comprensión lectora']+extra.get(lv,[])
    clp=[i for i in its if i.get('pid')]
    rest=[i for i in its if not i.get('pid')]
    by={}
    for i in rest:by.setdefault(i['ty'],[]).append(i)
    pick=list(clp)
    order=['mc','kt','wf','cl'];k=0
    while len(pick)<12 and any(by.values()):
        t=order[k%4];k+=1
        if by.get(t):pick.append(by[t].pop(0))
    pick=pick[:12]
    rk={'mc':0,'cl':1,'wf':2,'kt':3}
    pick.sort(key=lambda i:(1 if i.get('pid') else (0 if i['ty']=='mc' else rk[i['ty']]+1)))
    for i in pick:i['sec']=SEC['clp'] if i.get('pid') else SEC[i['ty']]
    assert len(pick)==12,(lv,len(pick))
    U[lv]=pick
# ---- Reading ----
RR={}
for lv in R:
    arr=[]
    for n in(1,2):
        pid='rd_%s_%d'%(lv,n)
        for q in RD.RQ[pid]:arr.append(dict(q,pid=pid))
    RR[lv]=arr
P2=dict(P);P2.update(RD.RP)
# ---- Listening: duraciones reales ----
LA=L2m.LA
for lv,auds in LA.items():
    for a in auds:
        f='../../content/audio/test/en/%s%s.m4a'%(lv,a['n'])
        if os.path.exists(f):a['dur']=round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])))
out=dict(R=RR,U=U,P=P2,W=WR.WT,L2=LA,RUB=WR.RUB)
json.dump(out,open('../../content/placement_en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print({k:len(v) for k,v in RR.items()},{k:len(v) for k,v in U.items()},os.path.getsize('../../content/placement_en.json'))
