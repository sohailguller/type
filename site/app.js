{
const P={
 pack:{n:'Type Fusion Pack',v:'Spray + Clay, Mango',p:39.99,img:'img/duo.jpg'},
 'clay-mango':{n:'Type Fusion Clay',v:'Mango, 2 oz',p:24.99,img:'img/clay-mango.jpg'},
 spray:{n:'Type Fusion Spray',v:'Mango, 4 fl oz',p:22.99,img:'img/spray.jpg'}
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let cart=[];try{cart=JSON.parse(localStorage.getItem('typecart')||'[]').filter(i=>P[i.id])}catch(e){}
const save=()=>{try{localStorage.setItem('typecart',JSON.stringify(cart))}catch(e){}};
const money=n=>'$'+n.toFixed(2);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(t){const el=$('.toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2600)}
function render(){
 const count=cart.reduce((a,i)=>a+i.q,0);$$('.cartbtn b').forEach(b=>b.textContent=count);
 const box=$('.items');if(!box)return;
 box.innerHTML=cart.length?cart.map((i,k)=>{const p=P[i.id];return `<div class="item"><img src="${p.img}" alt="" width="72" height="72"><div><b>${esc(p.n)}</b><small>${esc(p.v)} · Qty ${i.q}</small><button class="rm" data-k="${k}">Remove</button></div><span class="price">${money(p.p*i.q)}</span></div>`}).join(''):'<p class="empty">Your cart is empty. The Fusion Pack is the easiest place to start.</p>';
 $('.drawer-foot .sub span:last-child').textContent=money(cart.reduce((a,i)=>a+P[i.id].p*i.q,0));
 $('.checkout').disabled=!cart.length;
}
function open(){document.body.classList.add('cart-open');$('.drawer').setAttribute('aria-hidden','false');$('.drawer .x').focus()}
function close(){document.body.classList.remove('cart-open');$('.drawer').setAttribute('aria-hidden','true')}
function add(id,q,btn){
 const L=btn&&(btn.querySelector('span')||btn);if(btn){btn.disabled=true;btn._l=L.textContent;L.textContent='Adding…';L.dataset.t='Adding…'}
 setTimeout(()=>{const f=cart.find(i=>i.id===id);f?f.q+=q:cart.push({id,q});save();render();
  if(btn){btn.disabled=false;L.textContent=btn._l;L.dataset.t=btn._l}open()},450);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]');if(a){e.preventDefault();add(a.dataset.add,+(a.dataset.q||1),a);return}
 if(e.target.closest('.cartbtn')){open();return}
 if(e.target.closest('.x')||e.target.classList.contains('scrim')){close();return}
 const r=e.target.closest('.rm');if(r){cart.splice(+r.dataset.k,1);save();render();return}
 if(e.target.closest('.checkout')){toast('Preview only. Checkout runs on Shopify in the live store.');return}
 const s=e.target.closest('[data-soon]');if(s){e.preventDefault();toast('That page is next, once you sign off on this one.')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$$('form[data-ok]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const b=$('button[type=submit]',f);b.disabled=true;(b.querySelector('span')||b).textContent='Sending…';setTimeout(()=>{f.classList.add('sent')},600)}));
render();

/* Image load-in: fade and settle once each image has loaded (values from hanzdefuko.com) */
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.documentElement.classList.add('js');
 const show=img=>requestAnimationFrame(()=>img.classList.add('in'));
 document.querySelectorAll('img.fade').forEach(img=>{
  if(img.complete&&img.naturalWidth)show(img);
  else{img.addEventListener('load',()=>show(img),{once:true});img.addEventListener('error',()=>show(img),{once:true})}
 });
})();
}
/* TikTok players autoplay muted. Our button turns sound on, one video at a time. */
const tt=(f,type)=>f.contentWindow.postMessage({type,'x-tiktok-player':true},'https://www.tiktok.com');
function sound(btn,on){const f=btn.previousElementSibling;tt(f,on?'unMute':'mute');tt(f,'play');btn.setAttribute('aria-pressed',on);btn.textContent=on?'Sound off':'Sound on'}
document.addEventListener('click',e=>{
 const b=e.target.closest('.snd');if(!b)return;
 const on=b.getAttribute('aria-pressed')!=='true';
 document.querySelectorAll('.snd').forEach(x=>{if(x!==b&&x.getAttribute('aria-pressed')==='true')sound(x,false)});
 sound(b,on);
});
addEventListener('message',e=>{
 if(e.origin!=='https://www.tiktok.com'||!e.data||e.data.type!=='onPlayerReady')return;
 const f=[...document.querySelectorAll('.split-vid iframe')].find(x=>x.contentWindow===e.source);
 if(f&&f.nextElementSibling.getAttribute('aria-pressed')!=='true'){tt(f,'mute');tt(f,'play')}
});

document.addEventListener('click',e=>{
 if(!e.target.closest('.bar-x'))return;
 document.documentElement.classList.add('no-bar');
 try{sessionStorage.setItem('typebar','1')}catch(err){}
});

/* customer photos: on phones, start with the middle photo centred */
(()=>{const row=document.querySelector('.cuts');if(!row)return;
 const centre=()=>{if(matchMedia('(max-width:960px)').matches){const imgs=row.querySelectorAll('img'),m=imgs[Math.floor(imgs.length/2)];row.scrollLeft=m.offsetLeft-(row.clientWidth-m.clientWidth)/2}};
 if(document.readyState==='complete')centre();else addEventListener('load',centre,{once:true});
})();
