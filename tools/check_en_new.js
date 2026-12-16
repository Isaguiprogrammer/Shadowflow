// Valida clases nuevas de inglés (estructura y ejercicios) antes de insertarlas
const fs=require('fs');const files=process.argv.slice(2);let bad=0,n=0;const ids=new Set();
const clean=w=>String(w).toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,'');
const span=q=>{const t=q[1].split(/\s+/).map(clean),w=String(q[2]).split(/\s+/).map(clean);for(let i=0;i<=t.length-w.length;i++)if(w.every((x,k)=>t[i+k]===x))return i;return -1};
const tok=s=>String(s).replace(/[.!?]+$/,'').split(/\s+/).filter(Boolean);
for(const f of files){const arr=eval('['+fs.readFileSync(f,'utf8')+']');
 for(const t of arr){n++;const E=m=>{bad++;console.log(t.id+': '+m)};if(ids.has(t.id))E('id repetido');ids.add(t.id);
  ['id','lv','ic','t','f','why'].forEach(k=>{if(!t[k])E('falta '+k)});
  if(!t.c||t.c.length<3)E('menos de 3 reglas');(t.c||[]).forEach((c,i)=>{if(!c[0]||!c[1]||!Array.isArray(c[2])||c[2].length<2)E('regla '+(i+1)+' incompleta');c[2].forEach(e=>{if(!e[0]||!e[1])E('ejemplo vacío')});if(['A1','A2'].includes(t.lv))c[2].forEach(e=>{if(!e[2])E('sin pronunciación: '+e[0])})});
  if(!t.e||t.e.length<2)E('pocos errores');const q=t.q||[];if(q.length<10)E('solo '+q.length+' ejercicios');
  const cnt=k=>q.filter(x=>x[0]===k).length;if(cnt('fix')<2)E('menos de 2 fix');if(cnt('ord')<2)E('menos de 2 ord');if(cnt('mc')<4)E('menos de 4 mc');
  q.forEach((x,i)=>{const w='ej'+(i+1)+' ';if(x[0]==='mc'){if(!/_{3}/.test(x[1]))E(w+'mc sin ___');if(new Set(x[2]).size!==x[2].length||x[2].some(o=>!o))E(w+'opciones');if(!(x[3]>=0&&x[3]<x[2].length))E(w+'respuesta')}
   else if(x[0]==='gap'){if(!/_{3}/.test(x[1]))E(w+'gap sin ___');if(!x[2]||!x[2].length)E(w+'gap sin respuesta')}
   else if(x[0]==='fix'){if(span(x)<0)E(w+'fix no tocable: «'+x[2]+'» en «'+x[1]+'»');if(!x[3])E(w+'fix sin corrección')}
   else if(x[0]==='ord'){const k=tok(x[1]).length;if(k<3||k>10)E(w+'ord '+k+' fichas')}else E(w+'tipo '+x[0])})}}
console.log(n+' clases, '+bad+' problemas');process.exit(bad?1:0)
