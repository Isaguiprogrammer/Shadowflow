// Formas conjugadas en espanol y en ingles -> /tmp/dict/forms.json  (NODE_PATH=/tmp/dict/n/node_modules)
const fs=require('fs'),SV=require('spanish-verbs'),EH=require('english-verbs-helper');
let irr=require('english-verbs-irregular/dist/verbs.json');
const VD=EH.mergeVerbsData(irr,null);
const inp=JSON.parse(fs.readFileSync('/tmp/dict/verbs_in.json','utf8'));
const T={INDICATIVE_PRESENT:'pr',INDICATIVE_PRETERITE:'pt',INDICATIVE_IMPERFECT:'im',INDICATIVE_FUTURE:'fu',CONDITIONAL_PRESENT:'co',SUBJUNCTIVE_PRESENT:'sp',SUBJUNCTIVE_IMPERFECT_RA:'si'};
const es={},bad=[];
for(const v of inp.es){for(const t in T)for(let p=0;p<6;p++){let f;try{f=SV.getConjugation(v,t,p)}catch(e){bad.push(v+' '+t);break}
  if(!f)continue;(es[f]=es[f]||[]).push([v,T[t],p])}}
const en={};
for(const v of inp.en){const o={};try{o.s=EH.getConjugation(VD,v,'SIMPLE_PRESENT',2)}catch(e){}try{o.p=EH.getConjugation(VD,v,'SIMPLE_PAST',0)}catch(e){}
  try{o.g=EH.getIngPart(VD,v)}catch(e){}o.pp=irr[v]?[].concat(irr[v][0])[1]:o.p;en[v]=o}
fs.writeFileSync('/tmp/dict/forms.json',JSON.stringify({es,en}));console.log('es forms',Object.keys(es).length,'bad',new Set(bad.map(x=>x.split(' ')[1])),bad.length,'en',Object.keys(en).length, en.go,en.stop,en.make,en.be);
