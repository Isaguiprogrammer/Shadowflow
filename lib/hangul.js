(()=>{var A=(r,n)=>()=>{try{return n||r((n={exports:{}}).exports,n),n.exports}catch(O){throw n=0,O}};var I=A(a=>{"use strict";Object.defineProperty(a,"__esModule",{value:!0});a.REVISED_ROMANIZATION_OF_KOREAN=void 0;a.REVISED_ROMANIZATION_OF_KOREAN={vowels:["a","ae","ya","yee","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"],consonants:{initial:["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"],final:["","k","k","kt","n","nt","nh","t","l","lk","lm","lp","lt","lt","lp","lh","m","p","pt","t","tt","ng","t","t","k","t","p","h"]}}});var R=A(o=>{"use strict";Object.defineProperty(o,"__esModule",{value:!0});o.convert=void 0;var e=I(),N=44032,v=55215;function s(r){var n=r.charCodeAt(0),O=n>=N&&n<v;if(O){var t=n-N,_=t%e.REVISED_ROMANIZATION_OF_KOREAN.consonants.final.length;t-=_,t/=e.REVISED_ROMANIZATION_OF_KOREAN.consonants.final.length;var E=t%e.REVISED_ROMANIZATION_OF_KOREAN.vowels.length;t-=E,t/=e.REVISED_ROMANIZATION_OF_KOREAN.vowels.length;var l=t,i=e.REVISED_ROMANIZATION_OF_KOREAN.consonants.initial[l]+e.REVISED_ROMANIZATION_OF_KOREAN.vowels[E]+e.REVISED_ROMANIZATION_OF_KOREAN.consonants.final[_];return i}return r}function u(r){return r.split("").map(s).join("")}o.convert=u});window.KoRom=R();})();
/*! Bundled license information:

hangul-romanization/dist/conversionSystems/revisedRomanizationOfKorean.js:
hangul-romanization/dist/index.js:
  (**
   * @license MIT Copyright 2016 Daniel Imms (http://www.growingwiththeweb.com)
   *)
*/
