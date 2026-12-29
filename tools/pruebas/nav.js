// Playwright con el navegador que ya haya en el equipo, para no descargar otro
const pw=require('playwright'),fs=require('fs'),path=require('path'),L=pw.chromium.launch.bind(pw.chromium);
function hay(){try{if(fs.existsSync(pw.chromium.executablePath()))return}catch(e){}const D=process.env.PLAYWRIGHT_BROWSERS_PATH||'/opt/pw-browsers';if(!fs.existsSync(D))return;
  for(const d of fs.readdirSync(D).filter(x=>/^chromium/.test(x)).sort().reverse())for(const f of ['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/headless_shell','chrome-linux64/chrome','chrome-linux/chrome']){const q=path.join(D,d,f);if(fs.existsSync(q))return q}}
pw.chromium.launch=o=>L({...o,...(hay()?{executablePath:hay()}:{})});module.exports=pw;
