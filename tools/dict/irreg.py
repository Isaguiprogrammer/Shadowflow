# Verbos espanoles con cambio de raiz (spanish-verbs no los trae todos)
import re,unicodedata
IE='''pensar cerrar empezar comenzar despertar sentar calentar negar regar confesar recomendar apretar atravesar acertar alentar arrendar aserrar aterrar cegar comprobar_ defender perder entender encender atender extender tender ascender descender querer_ gobernar helar manifestar merendar nevar plegar quebrar remendar reventar segar sembrar serrar temblar tropezar enterrar encerrar desplegar renegar fregar restregar enmendar encomendar pensar repensar tentar sosegar verter discernir sentir mentir preferir sugerir referir herir hervir divertir convertir advertir invertir digerir arrepentir consentir transferir conferir interferir ingerir requerir adherir inferir desmentir resentir presentir pervertir revertir'''.split()
UE='''contar encontrar mostrar recordar soñar volar probar aprobar comprobar costar acostar almorzar apostar colgar demostrar forzar esforzar reforzar rogar rodar renovar rebosar_ resonar sonar soltar tostar tronar colar colocar_ acordar avergonzar consolar desaprobar descolgar descontar desollar encontrar engrosar poblar repoblar revolcar volcar volver devolver envolver resolver disolver absolver revolver mover conmover promover remover morder doler llover moler cocer torcer retorcer soler dormir morir'''.split()
EI='''pedir servir repetir seguir conseguir perseguir proseguir vestir despedir impedir medir elegir corregir competir derretir gemir rendir teñir_ regir expedir concebir investir desvestir embestir freír_'''.split()
E={'ar':dict(pr=['o','as','a','amos','áis','an'],sp=['e','es','e','emos','éis','en']),'er':dict(pr=['o','es','e','emos','éis','en'],sp=['a','as','a','amos','áis','an']),'ir':dict(pr=['o','es','e','imos','ís','en'],sp=['a','as','a','amos','áis','an'])}
PT={'ar':['é','aste','ó','amos','asteis','aron'],'er':['í','iste','ió','imos','isteis','ieron']};PT['ir']=PT['er']
SI=['ra','ras','ra','ramos','rais','ran']
IRP={'traer':'traj','decir':'dij','conducir':'conduj','producir':'produj','traducir':'traduj','reducir':'reduj','introducir':'introduj','atraer':'atraj','distraer':'distraj','contraer':'contraj','extraer':'extraj','deducir':'deduj','seducir':'seduj','inducir':'induj','hacer':'hic','poner':'pus','poder':'pud','querer':'quis','saber':'sup','tener':'tuv','estar':'estuv','andar':'anduv','venir':'vin','haber':'hub','caber':'cup','suponer':'supus','proponer':'propus','componer':'compus','imponer':'impus','exponer':'expus','oponer':'opus','disponer':'dispus','mantener':'mantuv','obtener':'obtuv','contener':'contuv','detener':'detuv','retener':'retuv','sostener':'sostuv','convenir':'convin','intervenir':'intervin','prevenir':'previn','deshacer':'deshic','satisfacer':'satisfic'}
IRF={'tener':'tendr','poner':'pondr','venir':'vendr','salir':'saldr','poder':'podr','querer':'querr','saber':'sabr','haber':'habr','decir':'dir','hacer':'har','valer':'valdr','caber':'cabr','suponer':'supondr','proponer':'propondr','mantener':'mantendr','obtener':'obtendr','detener':'detendr','sostener':'sostendr','contener':'contendr','disponer':'dispondr','componer':'compondr','convenir':'convendr'}
G={'tener':'teng','poner':'pong','venir':'veng','salir':'salg','valer':'valg','caer':'caig','traer':'traig','oír':'oig','hacer':'hag','decir':'dig','suponer':'supong','proponer':'propong','mantener':'manteng','obtener':'obteng','detener':'deteng','sostener':'sosteng','contener':'conteng','disponer':'dispong','componer':'compong','convenir':'conveng','atraer':'atraig','distraer':'distraig'}
GE={'tener':'tien','venir':'vien','mantener':'mantien','obtener':'obtien','detener':'detien','sostener':'sostien','contener':'contien','convenir':'convien','decir':'dic'}
AC={'confiar':'confí','enviar':'enví','guiar':'guí','criar':'crí','espiar':'espí','variar':'varí','enfriar':'enfrí','desafiar':'desafí','fiar':'fí','ampliar':'amplí','continuar':'continú','actuar':'actú','situar':'sitú','evaluar':'evalú','graduar':'gradú','acentuar':'acentú','efectuar':'efectú','reunir':'reún','prohibir':'prohíb'}
def sp(st,en,cl):
    # ortografia: conserva el sonido de la raiz
    if cl=='ar' and en[0] in 'eé':
        if st.endswith('g'):st+='u'
        elif st.endswith('c'):st=st[:-1]+'qu'
        elif st.endswith('z'):st=st[:-1]+'c'
    if cl!='ar' and en[0] in 'aoáó':
        if st.endswith('gu'):st=st[:-1]
        elif st.endswith('g'):st=st[:-1]+'j'
        elif st.endswith('c') :st=st[:-1]+('z' if st[-2:] in('rc','oc','ec') else 'zc')
    return st+en
def rsub(st,a,b):
    i=st.rfind(a);return st[:i]+b+st[i+len(a):] if i>=0 else st
def fix(ES,verbs):
    vs=set(verbs);new={}
    def setf(v,t,p,f):new[(v,t,p)]=f
    for v in vs:
        cl=v[-2:].replace('í','i')
        if cl not in E:continue
        st=v[:-2];k='ie' if v in IE else 'ue' if v in UE else 'i' if v in EI else None
        if k:
            ch={'ie':('e','ie'),'ue':('o','ue'),'i':('e','i')}[k];s1=rsub(st,*ch);wk=(rsub(st,'e','i') if k!='ue' else rsub(st,'o','u')) if cl=='ir' else st
            for p in range(6):
                x=s1 if p in(0,1,2,5) else st
                setf(v,'pr',p,sp(x,E[cl]['pr'][p],cl));setf(v,'sp',p,sp(s1 if p in(0,1,2,5) else wk,E[cl]['sp'][p],cl))
                if v not in IRP:setf(v,'pt',p,sp(wk if p in(2,5) else st,PT[cl][p],cl));setf(v,'si',p,sp(wk,'ie' if cl!='ar' else 'a','xx')+SI[p] if p!=3 else (wk+('ié' if cl!='ar' else 'á')+SI[p]))
        if v in AC:
            for p in(0,1,2,5):
                setf(v,'pr',p,sp(AC[v],E[cl]['pr'][p],cl));setf(v,'sp',p,sp(AC[v],E[cl]['sp'][p],cl))
        if v in IRP:
            r=IRP[v]
            for p,e in enumerate(['e','iste','o','imos','isteis','eron' if r.endswith('j') else 'ieron']):setf(v,'pt',p,(r[:-1]+'z' if r.endswith('ic') and p==2 else r)+e)
            for p in range(6):setf(v,'si',p,r+(('é' if p==3 else 'e') if r.endswith('j') else ('ié' if p==3 else 'ie'))+SI[p])
        if v in IRF:
            for p,e in enumerate(['é','ás','á','emos','éis','án']):setf(v,'fu',p,IRF[v]+e)
            for p,e in enumerate(['ía','ías','ía','íamos','íais','ían']):setf(v,'co',p,IRF[v]+e)
        if v in G:
            setf(v,'pr',0,G[v]+'o')
            for p in range(6):setf(v,'sp',p,G[v]+E['er']['sp'][p])
        if v in GE:
            for p in(1,2,5):setf(v,'pr',p,GE[v]+E['er']['pr'][p])
        if v in('leer','creer','caer','poseer','oír','proveer') or v.endswith('uir') and not v.endswith('guir') or v in('traer',):
            if v not in IRP:
                a='í' if not v.endswith('uir') else 'i'
                for p,e in enumerate(['í',a+'ste','yó',a+'mos',a+'steis','yeron']):setf(v,'pt',p,st+e)
                for p in range(6):setf(v,'si',p,st+('yé' if p==3 else 'ye')+SI[p])
        if v.endswith('uir') and not v.endswith('guir'):
            for p in(0,1,2,5):setf(v,'pr',p,st+'y'+E['ir']['pr'][p])
            for p in range(6):setf(v,'sp',p,st+'y'+E['ir']['sp'][p])
        if v=='oír':
            for p,f in enumerate(['oigo','oyes','oye','oímos','oís','oyen']):setf(v,'pr',p,f)
        if v=='haber':
            for p,f in enumerate(['haya','hayas','haya','hayamos','hayáis','hayan']):setf(v,'sp',p,f)
        if v=='ver':
            for p,f in enumerate(['veía','veías','veía','veíamos','veíais','veían']):setf(v,'im',p,f)
    keys=set(new)
    for f in list(ES):
        ES[f]=[x for x in ES[f] if tuple(x) not in keys]
        if not ES[f]:del ES[f]
    for (v,t,p),f in new.items():ES.setdefault(f,[]).append([v,t,p])
