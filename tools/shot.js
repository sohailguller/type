const c=require('@sparticuz/chromium');const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,'--ignore-certificate-errors-spki-list'],headless:true,proxy:{server:process.env.HTTPS_PROXY,bypass:'<-loopback>'}});
const url='file://'+require('path').resolve(__dirname,'../site')+'/'+(process.argv[2]||'index.html');
for(const [w,h,n] of [process.argv[3]==='m'?[390,844,'m']:[1440,900,'d']]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
 await p.goto(url,{waitUntil:'networkidle'}).catch(e=>errs.push('goto '+e.message));await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=450){scrollTo(0,y);await new Promise(r=>setTimeout(r,160))}scrollTo(0,0)});
 await p.waitForTimeout(800);
 const info=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:innerWidth,h:document.documentElement.scrollHeight,font:document.fonts.check('500 32px \"Schibsted Grotesk\"'),
  over:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'&&!e.closest('.drawer,.toast,.products,.portraits')}).slice(0,8).map(e=>e.tagName+'.'+e.className)}));
 console.log(n,JSON.stringify(info),errs.join(' | '));
 await p.screenshot({path:`/tmp/shot-${n}.png`,fullPage:true});
 
 await p.close();
}
await b.close();})();
