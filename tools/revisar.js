// Busca errores de código sin abrir el navegador: nombres que no existen, claves repetidas, constantes reasignadas…
const {Linter}=require('eslint'),g=require('globals'),fs=require('fs'),{execFileSync}=require('child_process');
const R=__dirname+'/..',h=fs.readFileSync(R+'/index.html','utf8'),i=h.lastIndexOf('<script>')+8,js=h.slice(i,h.lastIndexOf('</script>')),off=h.slice(0,i).split('\n').length-1;
const E='error',m=new Linter().verify(js,{languageOptions:{ecmaVersion:2024,sourceType:'script',globals:{...g.browser,YT:'readonly',firebase:'readonly',google:'readonly',SFERR:'writable',SF_LVL:'readonly',SF_MERGE:'readonly',HOY_SRC:'readonly',SF_FREQ:'readonly'}},linterOptions:{reportUnusedDisableDirectives:'off'},rules:{'no-undef':[E,{typeof:false}],'no-const-assign':E,'no-dupe-keys':E,'no-dupe-args':E,'no-unreachable':E,'no-invalid-regexp':E,'use-isnan':E,'valid-typeof':E,'no-dupe-else-if':E,'no-import-assign':E,'no-self-assign':E}});
const O=fs.existsSync(__dirname+'/revisar-conocidos.txt')?fs.readFileSync(__dirname+'/revisar-conocidos.txt','utf8').split('\n'):[];
// botones que llaman a una función que no existe
const F=new Set([...js.matchAll(/(?:function\*? ?|(?:const|let|var|,|;|\{) ?|window\.)([\w$]+) ?(?=[=(])/g)].map(x=>x[1])),J=new Set(['if','event','this','document','window','location','try','for','setTimeout','return','confirm','history','alert']);
h.split('\n').forEach((l,k)=>{for(const x of l.matchAll(/ on(?:click|change|input|submit|toggle)=\\?"([\w$]+)\(/g))if(!F.has(x[1])&&!J.has(x[1]))m.push({ruleId:'botón',message:x[1]+'() no existe',line:k+1-off})});
const N=m.map(x=>({k:x.ruleId+' '+x.message,l:x.line+off})).filter(x=>!O.includes(x.k));
if(process.argv.includes('--aceptar')){fs.writeFileSync(__dirname+'/revisar-conocidos.txt',[...new Set(m.map(x=>x.ruleId+' '+x.message))].sort().join('\n')+'\n');console.log('anotados');process.exit()}
N.slice(0,30).forEach(x=>console.log(execFileSync('python3',[__dirname+'/armar.py','--donde',x.l]).toString().trim(),x.k));console.log(N.length?'ERRORES '+N.length:'Código sin errores nuevos');process.exit(N.length?1:0);
