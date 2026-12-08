const c=require('@sparticuz/chromium');const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});
for(const [w,h] of [[1440,900]]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../site/index.html'),{waitUntil:'networkidle'});
const r={};
await p.locator('.product [data-add=pack]').scrollIntoViewIfNeeded();await p.click('.product [data-add=pack]');await p.waitForTimeout(700);
r.open=await p.evaluate(()=>document.body.classList.contains('cart-open'));
r.count=await p.textContent('.cartbtn b');r.sub=await p.textContent('.drawer-foot .sub span:last-child');
await p.click('.x');await p.waitForTimeout(400);
await p.locator('.product [data-add=spray]').scrollIntoViewIfNeeded();await p.click('.product [data-add=spray]');await p.waitForTimeout(700);
r.sub2=await p.textContent('.drawer-foot .sub span:last-child');
await p.click('.checkout');await p.waitForTimeout(200);r.toast=await p.textContent('.toast');
await p.click('.rm');await p.waitForTimeout(100);r.sub3=await p.textContent('.drawer-foot .sub span:last-child');
await p.keyboard.press('Escape');await p.waitForTimeout(400);
await p.click('.acc summary');r.det=await p.evaluate(()=>document.querySelector('.acc details').open);
await p.fill('#n-email','a@b.co');await p.click('.news button');await p.waitForTimeout(800);r.news=await p.isVisible('.news .ok');
await p.click('.ftr a[data-soon]');await p.waitForTimeout(200);r.soon=await p.textContent('.toast');
r.imgs=await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src));
r.fadeNotIn=await p.evaluate(()=>[...document.querySelectorAll('img.fade:not(.in)')].length);
console.log(w,JSON.stringify(r),errs.join('|'));await p.close()}
await b.close()})();
