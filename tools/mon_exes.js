/* v44.11: traducciones al español de los ejemplos del vocabulario nuevo (unidades 13-36). EXES[nivel][unidad 1-based]=[10 frases en el orden de COURSE] */
var EXES=(typeof EXES!=='undefined')?EXES:{};
if(typeof cExesFill==='function'){const _ef2=cExesFill;cExesFill=function(lv,u){const T=EXES[lv]&&EXES[lv][u+1];if(T&&u>=12){const U=cUnits(lv)[u];if(U&&U.items&&U.items.length){U.items.forEach((x,i)=>{if(T[i]&&!x.exes)x.exes=T[i]});U.exesDone=NAT();return}}return _ef2(lv,u)}}
