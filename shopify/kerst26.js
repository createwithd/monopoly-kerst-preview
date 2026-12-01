(()=>{
/* altijd bovenaan openen: geen scroll-herstel, geen sprong naar #anker bij laden */
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
window.scrollTo(0,0);addEventListener('load',()=>window.scrollTo(0,0));
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const eur=n=>'€'+n.toFixed(2).replace('.',',');
const PRICES={1:{now:89.99,was:89.99},2:{now:159.98,was:179.98},5:{now:374.95,was:449.95},10:{now:679.90,was:899.90}};
const WRAP=19.99;
let sel=1;

/* ---------- gallery ---------- */
const G=[
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-site-monopoly-ibiza.jpg',labels:[['Limited Edition','left:6%;top:12%'],['Real Ibiza clubs','right:6%;bottom:30%'],['Custom tokens','right:8%;top:30%']]},
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/xmas26-xmas-goldbox-tree.jpg',labels:[['Optional gold gift box','left:6%;top:9%'],['Fits the game exactly','right:6%;bottom:14%']]},
 {t:'vid',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-l-box.mp4',p:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-poster-l-box.jpg'},
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-site-monopoly-10.jpg',labels:[['Game night','left:6%;top:12%']]},
 {t:'vid',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-l-dice.mp4',p:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-poster-l-dice.jpg'},
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-site-monopoly-46.jpg',labels:[['Neon IBIZA artwork','left:6%;top:9%'],['Real venues','right:6%;bottom:28%']]},
 {t:'vid',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-l-play.mp4',p:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-poster-l-play.jpg'},
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-ai-03-kerstboom.jpg',labels:[['Under the tree','left:6%;top:9%']]},
 {t:'img',s:'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/xmas26-xmas-goldbox-fit.jpg',labels:[['Gold gift box','left:6%;top:9%'],['Magnetic lid','right:6%;bottom:12%']]}
];
const gm=$('#galMain'), th=$('#thumbs');
G.forEach((g,i)=>{
  let el;
  if(g.t==='img'){el=document.createElement('img');el.src=g.s;el.alt='Monopoly Ibiza';if(i)el.loading='lazy';}
  else{el=document.createElement('video');el.src=g.s;el.poster=g.p;el.muted=true;el.loop=true;el.playsInline=true;el.preload='none';}
  el.dataset.i=i; gm.appendChild(el);
  if(g.labels){const L=document.createElement('div');L.className='lbls';L.dataset.i=i;L.innerHTML=g.labels.map(l=>`<span class="lbl" style="${l[1]}">${l[0]}</span>`).join('');gm.appendChild(L);}
  const b=document.createElement('button');b.className=g.t==='vid'?'play':'';b.innerHTML=`<img src="${g.t==='img'?g.s:g.p}" alt="">`;b.addEventListener('click',()=>show(i));th.appendChild(b);
});
function show(i){
  gm.querySelectorAll('img,video').forEach(e=>{const on=+e.dataset.i===i;e.classList.toggle('on',on);if(e.tagName==='VIDEO'){on?e.play().catch(()=>{}):e.pause();}});
  gm.querySelectorAll('.lbls').forEach(l=>l.classList.toggle('show',+l.dataset.i===i));
  th.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));
}
show(0);

/* ---------- options ---------- */
function setSel(q){
  sel=q; $$('#opts .opt').forEach(o=>o.classList.toggle('on',+o.dataset.q===q));
  const P=PRICES[q], w=$('#wrapChk').checked?WRAP*q:0;
  $('#pNow').textContent=eur(P.now+w); $('#pWas').textContent=q===1?'':eur(P.was+w);
  $('#pOff').textContent=q===1?'':'Save '+eur(P.was-P.now);
  $('#ctaP').textContent=eur(P.now+w);
  $('#pNote').textContent=(q===1?'More boards, lower price per board':`${eur(Math.floor(P.now/q*100)/100)} per board`)+(w?` · + ${q} gold box${q>1?'es':''}`:'');
  $('#addonRow').classList.toggle('on',!!w);
}
$('#wrapChk').addEventListener('change',()=>setSel(sel));
$$('#opts .opt').forEach(o=>o.addEventListener('click',()=>setSel(+o.dataset.q)));

/* ---------- cart ---------- */
let cart=[]; // {q, wrap}
const boards=()=>cart.reduce((a,c)=>a+c.q,0);
const UNIT=n=>n>=10?67.99:n>=5?74.99:n>=2?79.99:89.99;
const r2=x=>Math.round(x*100)/100;
function lineTotal(c){return r2(c.q*UNIT(c.q)+(c.wrap?WRAP*c.q:0))}
function lineWas(c){return r2(c.q*89.99+(c.wrap?WRAP*c.q:0))}
function render(){
  const n=boards();
  const cn=$('#cartN'); if(cn){cn.textContent=n; cn.classList.toggle('show',n>0);}
  // ladder
  const pct=n>=10?100:n>=5?60+((n-5)/5)*38:n>=2?25+((n-2)/3)*30:n>=1?6:0;
  if($('#ladFill'))$('#ladFill').style.transform=`scaleX(${pct/100})`; $('#drLadBar').style.transform=`scaleX(${pct/100})`;
  $$('.ladder .mk').forEach(m=>m.classList.toggle('on',n>=+m.dataset.at));
  let t;
  if(n===0)t='<b>🎄 Christmas</b> · add 1 board to start';
  else if(n<2)t='Add 1 more board for <b>€79,99 per board</b>';
  else if(n<5)t=`<b>€79,99 per board unlocked</b> · ${5-n} more for <b>€74,99 per board</b>`;
  else if(n<10)t=`<b>€74,99 per board unlocked</b> · ${10-n} more for <b>€67,99 per board</b>`;
  else t='<b>Lowest price per board unlocked</b> 🎉';
  if($('#tbText'))$('#tbText').innerHTML=t; $('#drLadTxt').innerHTML=t;
  // body
  const body=$('#drBody');
  if(!cart.length){body.innerHTML='<div class="empty">Your cart is empty.<br>Ibiza is waiting.</div>';}
  else{
    body.innerHTML=cart.map((c,i)=>`<div class="line"><img src="${c.wrap?'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/xmas26-goldbox-closed.jpg':'https://cdn.shopify.com/s/files/1/0953/2879/7058/files/bf26-site-monopoly-ibiza-box.jpg'}" alt=""><div><b>${c.q} × Monopoly Ibiza</b><small>Limited Edition${c.wrap?` · ${c.q} gold gift box${c.q>1?'es':''}`:''}</small><button class="rm" data-rm="${i}">Remove</button></div><div class="p">${eur(lineTotal(c))}${c.q>1?`<s>${eur(lineWas(c))}</s>`:''}</div></div>`).join('');
    if(!cart.some(c=>c.wrap)){body.insertAdjacentHTML('beforeend',`<div class="upsell"><img src="https://cdn.shopify.com/s/files/1/0953/2879/7058/files/xmas26-goldbox-closed.jpg" alt=""><div><b>Gift-ready in a gold box</b><br><span style="color:var(--muted)">+€19,99 per board · magnetic lid</span></div><button data-wrapup>Add</button></div>`);}
    if(n===1){body.insertAdjacentHTML('beforeend',`<div class="upsell"><img src="https://cdn.shopify.com/s/files/1/0953/2879/7058/files/xmas26-ai-09-duo-xmas.jpg" alt=""><div><b>Second board for €69,99</b><br><span style="color:var(--muted)">One to keep, one to give.</span></div><button data-up>Add</button></div>`);}
  }
  const tot=cart.reduce((a,c)=>a+lineTotal(c),0), was=cart.reduce((a,c)=>a+lineWas(c),0);
  $('#drTot').textContent=eur(tot); $('#drSav').textContent=was-tot>0.005?`You save ${eur(was-tot)} with the bundle price`:'';
  body.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',()=>{cart.splice(+b.dataset.rm,1);render();}));
  const up=body.querySelector('[data-up]'); if(up)up.addEventListener('click',()=>{const w=cart[0].wrap;cart=[{q:2,wrap:w}];render();toast('Upgraded to 2 boards');});
  const wu=body.querySelector('[data-wrapup]'); if(wu)wu.addEventListener('click',()=>{cart.forEach(c=>c.wrap=true);render();});
}
function merge(q,wrap){
  // combine into the best bundle price
  const n=boards()+q, w=wrap||cart.some(c=>c.wrap);
  cart=[];
  cart=[{q:n,wrap:w}];
}
function openCart(){ $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); }
function closeCart(){ $('#drawer').classList.remove('on'); $('#scrim').classList.remove('on'); }
if($('#openCart'))$('#openCart').addEventListener('click',()=>{render();openCart();});
$('#closeCart').addEventListener('click',closeCart); $('#scrim').addEventListener('click',closeCart);
$('#checkout').addEventListener('click',async()=>{const n=boards();if(!n)return;const b=$('#checkout');b.disabled=true;b.textContent='One moment…';try{const r=await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({items:[{id:56246106751362,quantity:n}].concat(cart.some(c=>c.wrap)?[{id:57081474449794,quantity:n}]:[])})});if(!r.ok)throw 0;location.href='/cart';}catch(e){b.disabled=false;b.textContent='Checkout';toast('Something went wrong, please try again');}});
$$('[data-add]').forEach(b=>b.addEventListener('click',e=>{
  const q=b.dataset.q?+b.dataset.q:sel, w=b.dataset.wrap?true:(b.id==='addBtn'&&$('#wrapChk').checked);
  merge(q,w); render(); rollDice(b);
  setTimeout(openCart,RM?0:850);
}));
$('#mbarBtn').addEventListener('click',()=>document.getElementById('buy').scrollIntoView({behavior:'smooth'}));

/* ---------- dice roll + confetti ---------- */
function rollDice(btn){
  if(RM)return;
  const r=btn.getBoundingClientRect(), box=$('#roll');
  const cols=['#FF8A3D','#FF3E8A','#FFC65C','#36C9C6','#fff'];
  for(let k=0;k<2;k++){
    const d=document.createElement('div');d.className='die';d.innerHTML='<div class="fc"></div>';
    d.style.left=(r.left+r.width/2-23)+'px';d.style.top=(r.top-10)+'px';box.appendChild(d);
    const dx=(k?1:-1)*(60+Math.random()*60), dy=-(140+Math.random()*80);
    d.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx}px,${dy}px) rotate(${360+Math.random()*360}deg)`,offset:.45},{transform:`translate(${dx*1.5}px,${dy*.2}px) rotate(${720+Math.random()*180}deg)`}],{duration:900,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>d.remove();
  }
  for(let k=0;k<26;k++){
    const c=document.createElement('div');c.className='cfx';c.style.background=cols[k%cols.length];
    c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+r.height/2)+'px';box.appendChild(c);
    const a=Math.random()*Math.PI*2, v=90+Math.random()*160;
    c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v-90}px) rotate(${Math.random()*720}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*v*1.2}px,${Math.sin(a)*v+120}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>c.remove();
  }
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200);}

/* ---------- countdown ---------- */
const END=new Date('2026-12-16T23:59:59+01:00').getTime();
const pad=n=>String(n).padStart(2,'0');
function tick(){
  let s=Math.max(0,Math.floor((END-Date.now())/1000));
  const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;
  if($('#tbClock'))$('#tbClock').textContent=`${d}d ${pad(h)}:${pad(m)}:${pad(s)}`;
  const b=$('#bigClock').querySelectorAll('b');b[0].textContent=pad(d);b[1].textContent=pad(h);b[2].textContent=pad(m);b[3].textContent=pad(s);
}
tick();setInterval(tick,1000);
// ship day
(function(){const n=new Date(),d=n.getDay(),late=n.getHours()*60+n.getMinutes()>=23*60+30;let txt='tomorrow';if(d===5||(d===4&&late)||d===6)txt='on Monday';$('#shipDay').textContent=txt;})();

/* ---------- marquee ---------- */
const V=['Ushuaïa Ibiza','Hï Ibiza','Blue Marlin','UNVRS','Nassau Beach','BAHIA Talamanca','1742','Ibiza Padel Academy'];
const s=V.map(v=>`<span>${v}</span>`).join(''); $('#mq').innerHTML=s+s;

/* ---------- property cards ---------- */
const P=[
 ['Ushuaïa Ibiza','#2E9E5B','M 320','The open-air stage you queued for. Now you collect the rent.'],
 ['Hï Ibiza','#1C1C1C','Club','Build a hotel here and the whole table pays.'],
 ['Blue Marlin','#2B6CB0','M 300','Daybeds, rosé and a sunset. Yours, if you land on it first.'],
 ['UNVRS','#6B2FA0','Club','The newest club on the island, now the newest square on the board.'],
 ['Nassau Beach','#D9822B','Beach club','Long lunch, longer afternoon. Charge them for every minute.'],
 ['BAHIA Talamanca','#C53A6B','Restaurant','Dinner by the bay. Rent due at dessert.'],
 ['1742','#9C6B2F','Restaurant','The table everyone wants. Only one player gets it.'],
 ['Ibiza Padel Academy','#1E9AA6','Sport','For the morning after. Somebody has to own it.']
];
$('#props').innerHTML=P.map(p=>`<div class="prop reveal" style="--c:${p[1]}" tabindex="0" role="button" aria-label="${p[0]}"><div class="f"><div class="band"><small>TITLE DEED</small><b>${p[0]}</b></div><div class="body"><span class="k">On the board</span><span class="val">${p[2]}</span><span class="tap">Tap to flip ↻</span></div></div><div class="b"><b>${p[0]}</b><p>${p[3]}</p></div></div>`).join('');
$$('.prop').forEach(c=>{const f=()=>c.classList.toggle('flip');c.addEventListener('click',f);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});

/* ---------- chance ---------- */
const CARDS=['Advance to Hï Ibiza','You\'ve got a free VIP table at Ushuaïa','Collect M200 salary as you pass GO'];
let ci=0, drawn=false;
$('#drawBtn').addEventListener('click',()=>{
  const c=$('#card3d');
  if(drawn){c.classList.remove('drawn');drawn=false;setTimeout(()=>{ci=(ci+1)%CARDS.length;$('#cardMsg').textContent=CARDS[ci];c.classList.add('drawn');drawn=true;},RM?0:450);}
  else{$('#cardMsg').textContent=CARDS[ci];c.classList.add('drawn');drawn=true;}
  $('#drawBtn').textContent='Draw another card';
});

/* ---------- crew splitter ---------- */
$('#pplRange').addEventListener('input',e=>{const n=+e.target.value;$('#ppl').textContent=n+' friends';$('#ppp').innerHTML=eur(89.99/n)+'<small> each</small>';});

/* ---------- ugc videos ---------- */
$$('.vcard').forEach(v=>v.addEventListener('click',()=>{
  if(v.classList.contains('playing')){const vid=v.querySelector('video');vid.paused?vid.play():vid.pause();return;}
  $$('.vcard.playing video').forEach(x=>x.pause());
  const vid=document.createElement('video');vid.src=v.dataset.src;vid.playsInline=true;vid.controls=true;vid.autoplay=true;
  v.appendChild(vid);v.classList.add('playing');vid.play().catch(()=>{vid.muted=true;vid.play();});
}));

/* ---------- auto loops in view ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!RM)v.play().catch(()=>{});}else v.pause();}),{threshold:.25});
$$('video[data-auto]').forEach(v=>io.observe(v));

/* ---------- reveal ---------- */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}}),{threshold:.12});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=((i%4)*70)+'ms';ro.observe(el);});

/* ---------- floating dice in BF band ---------- */
const db=$('#diceBg');
if(db)for(let i=0;i<46;i++){const d=document.createElement('span');d.style.left=(Math.random()*100)+'%';const z=2+Math.random()*5;d.style.width=d.style.height=z+'px';d.style.opacity=(.25+Math.random()*.6).toFixed(2);d.style.animationDuration=(5+Math.random()*7)+'s';d.style.animationDelay=(-Math.random()*12)+'s';db.appendChild(d);}

/* ---------- sunset -> night on scroll ---------- */
const st=$('#stars');for(let i=0;i<70;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.top=Math.random()*70+'%';s.style.animationDelay=(-Math.random()*3)+'s';st.appendChild(s);}
const sky=$('#island');
function skyUpd(){
  const r=sky.getBoundingClientRect(), vh=innerHeight;
  let p=(vh-r.top)/(vh+r.height); p=Math.min(1,Math.max(0,p));
  const k=Math.min(1,Math.max(0,(p-.2)/.6));
  sky.style.setProperty('--n',k.toFixed(3)); sky.style.setProperty('--o',(1-k*.85).toFixed(3));
  sky.style.setProperty('--sy',(12+k*70)+'%'); sky.style.setProperty('--so',(1-k).toFixed(3));
}
if(!RM){addEventListener('scroll',skyUpd,{passive:true});} skyUpd();

/* ---------- chips active + mobile bar ---------- */
const secs=['gift','clubs','chance','island','crew','videos','compare','faq'].map(id=>document.getElementById(id));
const chipA=$$('.chips a');
addEventListener('scroll',()=>{
  const y=scrollY+innerHeight*.35; let cur=-1;
  secs.forEach((s,i)=>{if(s.offsetTop<=y)cur=i;});
  chipA.forEach((a,i)=>a.classList.toggle('on',i===cur));
  const b=$('#buy').getBoundingClientRect(); $('#mbar').classList.toggle('show',b.bottom<0);
},{passive:true});

/* ---------- sneeuw ---------- */
if(!RM){const sn=document.createElement('div');sn.className='snow';document.body.appendChild(sn);
 for(let i=0;i<55;i++){const f=document.createElement('i');const z=2+Math.random()*4;f.style.width=f.style.height=z+'px';f.style.left=Math.random()*100+'%';f.style.opacity=(.25+Math.random()*.5).toFixed(2);f.style.animationDuration=(9+Math.random()*12)+'s';f.style.animationDelay=(-Math.random()*20)+'s';sn.appendChild(f);}}
/* ---------- aantal borden in cadeau- en slotblok ---------- */
document.querySelectorAll('.qpick').forEach(qp=>{const btns=qp.nextElementSibling.querySelectorAll('[data-lbl]');
 const n=q=>q===1?'1 board':q+' boards';
 qp.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const q=+b.dataset.pq;qp.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  btns.forEach(x=>{x.dataset.q=q;const p=PRICES[q].now,g=p+WRAP*q,L=x.dataset.lbl;
   x.textContent=L==='gold'?`🎁 ${n(q)} in the gold box`:L==='plain'?(q===1?'Just the board':'Just the boards'):L==='plain2'?`${n(q)} · ${eur(p)}`:`${n(q)} + gold box${q>1?'es':''} · ${eur(g)}`;});}));});
/* ---------- cadeaublok: geen prijs, door naar koopblok ---------- */
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const q=+b.dataset.q;$('#wrapChk').checked=!!b.dataset.wrap;setSel(q);$('#buy').scrollIntoView({behavior:'smooth',block:'start'});}));
/* ---------- gouden doos galerij ---------- */
(function(){const box=document.getElementById('gbxMain'),its=[...box.querySelectorAll(':scope>img,:scope>video')],bs=[...document.querySelectorAll('#gbxThumbs button')];
 bs.forEach((b,i)=>b.addEventListener('click',()=>{its.forEach((el,j)=>{el.classList.toggle('on',i===j);if(el.tagName==='VIDEO'){if(i===j){el.play().catch(()=>{});}else el.pause();}});bs.forEach((x,j)=>x.classList.toggle('on',i===j));box.classList.toggle('vid-on',its[i].tagName==='VIDEO');}));})();


const setHH=()=>{const h=document.querySelector('sticky-header,.shopify-section-header-sticky,header.header,.section-header');const st=h&&getComputedStyle(h.closest('.shopify-section')||h).position;document.getElementById('mibf').style.setProperty('--hh',(h&&(st==='sticky'||st==='fixed')?h.offsetHeight:0)+'px');};setHH();addEventListener('resize',setHH);
render();
})();
/* gift video */
(()=>{const v=document.getElementById('giftVid'),b=document.getElementById('giftSnd');if(!v)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();}
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(v.muted&&v.classList.contains('on')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)v.play().catch(()=>{});}else v.pause();}),{threshold:.3}).observe(v);
 b.addEventListener('click',()=>{if(v.muted){v.muted=false;v.currentTime=0;v.play();b.textContent='🔇 Mute';}else{v.muted=true;b.textContent='🔊 Tap for sound';}});
})();

})();