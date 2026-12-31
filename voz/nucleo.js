/* Detector de voz propio. Corre en el aparato: la voz no se envía a ningún sitio.
   No adivina qué se dijo: comprueba, palabra por palabra, si suena como lo que tocaba decir.
   Modelo: NVIDIA Conformer-CTC Small (en-US), CC BY 4.0, convertido a ONNX int8 por sherpa-onnx. */
(function(R){
const SR=16000,WIN=400,HOP=160,NF=512,NM=80,EPS=1.1920929e-7;
let MB=null,HW=null,PZ=null,IX=null,BL=0;
/* bancos de mel como librosa (escala de Slaney, con área normalizada) */
function mel(){const h2m=f=>f<1000?f*3/200:15+Math.log(f/1000)/(Math.log(6.4)/27),m2h=m=>m<15?m*200/3:1000*Math.exp((m-15)*Math.log(6.4)/27),a=h2m(0),b=h2m(SR/2),P=Array.from({length:NM+2},(_,i)=>m2h(a+(b-a)*i/(NM+1))),n=NF/2+1;
  MB=[];for(let i=0;i<NM;i++){const l=P[i],c=P[i+1],r=P[i+2],e=2/(r-l),o=[];let s=-1;for(let k=0;k<n;k++){const f=k*SR/NF,v=Math.max(0,Math.min((f-l)/(c-l),(r-f)/(r-c)))*e;if(v>0){if(s<0)s=k;o.push(v)}}MB.push([Math.max(0,s),Float64Array.from(o)])}
  HW=new Float64Array(WIN);for(let i=0;i<WIN;i++)HW[i]=.5-.5*Math.cos(2*Math.PI*i/(WIN-1))}
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let L=2;L<=n;L<<=1){const g=-2*Math.PI/L,wr=Math.cos(g),wi=Math.sin(g),h=L>>1;for(let i=0;i<n;i+=L){let cr=1,ci=0;for(let k=0;k<h;k++){const a=i+k,b=a+h,x=re[b]*cr-im[b]*ci,y=re[b]*ci+im[b]*cr;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}}
/* PCM a 16 kHz → [80 × cuadros], normalizado por banda */
function feats(x){if(!MB)mel();const T=Math.max(1,Math.floor((x.length+HOP/2)/HOP)),F=new Float32Array(NM*T),re=new Float64Array(NF),im=new Float64Array(NF),n=x.length,w=new Float64Array(WIN);
  for(let t=0;t<T;t++){const s=t*HOP+HOP/2-WIN/2;for(let i=0;i<WIN;i++){let k=s+i;while(k<0||k>=n)k=k<0?-k-1:2*n-1-k;w[i]=x[k]}
    for(let i=WIN-1;i>0;i--)w[i]-=.97*w[i-1];w[0]-=.97*w[0];re.fill(0);im.fill(0);for(let i=0;i<WIN;i++)re[i]=w[i]*HW[i];fft(re,im);
    for(let m=0;m<NM;m++){const [o,c]=MB[m];let v=0;for(let k=0;k<c.length;k++){const j=o+k;v+=c[k]*(re[j]*re[j]+im[j]*im[j])}F[m*T+t]=Math.log(Math.max(v,EPS))}}
  for(let m=0;m<NM;m++){let a=0,b=0;for(let t=0;t<T;t++)a+=F[m*T+t];a/=T;for(let t=0;t<T;t++)b+=(F[m*T+t]-a)**2;b=Math.sqrt(b/T)+1e-5;for(let t=0;t<T;t++)F[m*T+t]=(F[m*T+t]-a)/b}
  return {F,T}}
function piezas(L){PZ=L;IX=new Map(L.map((t,i)=>[t,i]));BL=L.length-1}
/* las formas más cortas de escribir una palabra con las piezas del modelo */
const SG=new Map();
function partes(w,max){w=String(w).toLowerCase().replace(/[^a-z']/g,'');const id=w+max;if(SG.has(id))return SG.get(id);const R=[],s='▁'+w;(function go(i,c){if(R.length>=80)return;if(i===s.length){R.push(c);return}for(let j=Math.min(s.length,i+14);j>i;j--){const k=IX.get(s.slice(i,j));if(k!=null)go(j,c.concat(k))}})(0,[]);
  R.sort((a,b)=>a.length-b.length);const o=w?R.slice(0,max||4):[];SG.set(id,o);return o}
/* camino libre: lo mejor que el modelo oye en cada cuadro */
function libre(L,T,V){const m=new Float64Array(T),a=new Int32Array(T);for(let t=0;t<T;t++){let b=-1e9,k=0;for(let v=0;v<V;v++){const x=L[t*V+v];if(x>b){b=x;k=v}}m[t]=b;a[t]=k}return {m,a}}
function texto(a,i,j){let p=-1,s='';for(let t=i;t<j;t++){if(a[t]!==p&&a[t]!==BL)s+=PZ[a[t]];p=a[t]}return s.replace(/▁/g,' ').trim()}
/* Recorre la frase: cada palabra compite con «otra cosa» (cuesta TH) y con no decirse. Devuelve por palabra {i,j,r,ok}: cuadros y qué tan por debajo del mejor camino quedó (0 = idéntica) */
function alinea(L,T,V,W,o){o=o||{};const TH=o.th||10,FR=libre(L,T,V),cs=new Float64Array(T+1);for(let t=0;t<T;t++)cs[t+1]=cs[t]+FR.m[t];
  /* estados: k 0 pausa tras la palabra w, 1 pieza, 2 pausa interna, 3 otra cosa. Las puntuaciones son relativas al camino libre */
  const E=[],P=[],add=(k,v,w,th)=>{E.push([k,v,w]);P.push(th);return E.length-1};let out=[];const B0=add(0,BL,-1,[]),X0=add(3,-1,-1,[]);out=[[B0,0],[X0,0]];const ini=[[B0,0],[X0,-(o.x||3)]];
  /* W[i] = lista de alternativas (cada una, lista de piezas) */
  W.forEach((A,w)=>{const nx=[];const b=add(0,BL,w,[]);A.forEach(y=>{let pv=null;y.forEach((k,q)=>{const s=add(1,k,w,[]);if(!q)out.forEach(([z,c])=>P[s].push([z,c]));else{const bi=add(2,BL,w,[[pv,0]]);P[s].push([bi,0]);if(E[pv][1]!==k)P[s].push([pv,0])}pv=s});nx.push([pv,0]);P[b].push([pv,0])});
    const g=add(3,-1,w,[]);out.forEach(([z,c])=>P[g].push([z,c-TH]));nx.push([g,0]);P[b].push([g,0]);nx.push([b,0]);out.forEach(([z,c])=>{if(c>-3*TH)nx.push([z,c-TH-(o.m||2)])});out=nx});
  const xf=add(3,-1,W.length,[]);out.forEach(([z,c])=>P[xf].push([z,c-(o.x||3)]));const fin=out.concat([[xf,0]]);
  const S=E.length;if(S>9000)return null;let d=new Float64Array(S).fill(-1e9),e=new Float64Array(S);const bk=new Int16Array(T*S);
  const em=(s,t)=>{const v=E[s][1];return v<0?-.02:L[t*V+v]-FR.m[t]};
  ini.forEach(([s,c])=>d[s]=c+em(s,0));/* la primera palabra puede empezar en el primer cuadro */
  for(let s=0;s<S;s++)if(d[s]===-1e9&&E[s][0]!==0)P[s].forEach(([z,c])=>{if((z===B0||z===X0))d[s]=Math.max(d[s],c+em(s,0))});
  for(let s=0;s<S;s++)bk[s]=s;
  for(let t=1;t<T;t++){for(let s=0;s<S;s++){let b=d[s],k=s;const p=P[s];for(let i=0;i<p.length;i++){const x=d[p[i][0]]+p[i][1];if(x>b){b=x;k=p[i][0]}}e[s]=b+em(s,t);bk[t*S+s]=k}const z=d;d=e;e=z}
  let b=-1e9,s=0;fin.forEach(([z,c])=>{if(d[z]+c>b){b=d[z]+c;s=z}});const Q=new Int32Array(T);for(let t=T-1;t>=0;t--){Q[t]=s;s=bk[t*S+s]}
  const R=W.map(()=>({i:-1,j:-1,r:-99,ok:0}));for(let t=0;t<T;t++){const [k,,w]=E[Q[t]];if(w<0||w>=W.length||k===0)continue;const r=R[w];if(r.i<0){r.i=t;r.g=k===3}r.j=t+1}
  R.forEach((r,w)=>{if(r.i<0){r.m=1;return}if(r.g){r.said=texto(FR.a,r.i,r.j);r.r=-99;return}let v=0;for(let t=r.i;t<r.j;t++)v+=L[t*V+E[Q[t]][1]]-FR.m[t];r.r=v;r.ok=1});
  return {R,t:texto(FR.a,0,T),T,FR}}
/* una palabra contra otras parecidas, en su tramo */
function suelta(L,T,V,i,j,A,FR){i=Math.max(0,i-2);j=Math.min(T,j+3);let best=-1e9;const n=j-i,f=FR||libre(L,T,V);let fr=0;for(let t=i;t<j;t++)fr+=f.m[t];
  A.forEach(y=>{const z=[BL];y.forEach(k=>z.push(k,BL));let a=new Float64Array(z.length).fill(-1e9);a[0]=L[i*V+BL];a[1]=L[i*V+z[1]];for(let t=i+1;t<j;t++){const b=new Float64Array(z.length);for(let s=0;s<z.length;s++){let m=a[s];if(s)m=lse(m,a[s-1]);if(s>2&&s%2&&z[s]!==z[s-2])m=lse(m,a[s-2]);b[s]=m+L[t*V+z[s]]}a=b}best=lse(best,lse(a[z.length-1],a[z.length-2]))});return best-fr}
const lse=(a,b)=>a>b?a+Math.log1p(Math.exp(b-a)):b>-1e8?b+Math.log1p(Math.exp(a-b)):a;
R.OIDO={feats,piezas,partes,alinea,suelta,libre,texto,SR}})(typeof self!=='undefined'?self:globalThis);
