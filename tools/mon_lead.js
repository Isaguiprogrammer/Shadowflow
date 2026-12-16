/* v44.12: introducción por regla (lead) y pronunciación de ejemplos para clases antiguas. LP[id]={lead:[por regla], pron:[[por ejemplo]...]} */
var LP=(typeof LP!=='undefined')?LP:{};
function lpPatch(t){if(!t||t._lp||!t.c)return t;const d=LP[t.id];t._lp=1;if(!d)return t;
  t.c.forEach((c,i)=>{c[5]=c[5]||{};if(d.lead&&d.lead[i]&&!c[5].lead)c[5].lead=d.lead[i];
    const pr=d.pron&&d.pron[i];if(pr)(c[2]||[]).forEach((e,k)=>{if(pr[k]&&!e[2])e[2]=pr[k]})});return t}
if(typeof lxSlides==='function'){const _s=lxSlides;lxSlides=function(t){lpPatch(t);return _s.apply(this,arguments)}}
if(typeof lxLearnHtml==='function'){const _l=lxLearnHtml;lxLearnHtml=function(t){lpPatch(t);return _l.apply(this,arguments)}}
if(typeof lwPP==='function'){const _p=lwPP;lwPP=function(t){lpPatch(t);return _p.apply(this,arguments)}}
