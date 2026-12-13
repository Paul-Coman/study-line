const XPSEG={}; // last drawn XP segments per course+level, so only newly earned ones animate
/* ---------- retro game layer ---------- */
const WORLDS=LANG==='ro'?{dsa:['Câmpiile Array','Pădurea Hash','Peșterile Linked List','Turnul Stack','Canionul Binary','Regatul Tree','Vulcanul Heap','Insulele Graph','Labirintul Backtrack','Citadela DP','Bazarul Greedy','Grădinile Trie','Fabrica de Biți','Portul Obiectelor','Cerurile Sistemelor','Arena Interviului'],
 sdv:['Stația Core','Forja VSIDL','Sala Orchestrei','Minele Rust','Golful Cuttlefish','Poarta Authz','Centrala Electrică','Infirmeria','Portul SOME/IP','Depoul de Update-uri','Garajul de Servicii','Puntea de Siguranță','Turnul Telemetriei','Ruinele Platformei']}:{dsa:['Array Plains','Hash Forest','Linked Caverns','Stack Tower','Binary Canyon','Tree Kingdom','Heap Volcano','Graph Islands','Backtrack Maze','DP Citadel','Greedy Bazaar','Trie Gardens','Bit Factory','Object Harbor','System Skies','Interview Arena'],
 sdv:['Core Station','VSIDL Foundry','Orchestra Hall','Rust Mines','Cuttlefish Bay','Authz Gate','Power Plant','Health Ward','SOME/IP Port','Update Depot','Service Garage','Safety Deck','Telemetry Tower','Platform Ruins']};
const sv=(d,f)=>`<svg viewBox="0 0 24 24" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${d}</svg>`;
const PX={
 star:sv('<path d="M12 2.8l2.75 5.9 6.45.72-4.8 4.4 1.3 6.37L12 17l-5.7 3.2 1.3-6.37-4.8-4.4 6.45-.72z"/>',1),
 check:sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 lock:sv('<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
 crown:sv('<path d="M4 18h16M5 15l-1-8 5 4 3-6 3 6 5-4-1 8z"/>'),
 play:sv('<path d="M8 5.5v13l10.5-6.5z"/>',1),
 flame:sv('<path d="M12 2.5c1 3.5-1.6 5.2-1.6 7.7 0 1.4 1 2.5 2.4 2.5 1.6 0 2.7-1.3 2.4-3.4C17.4 10.6 19 13 19 15.5A7 7 0 0 1 5 15.5c0-4.5 4.6-7 7-13z"/>',1),
 flag:sv('<path d="M6 21V4M6 4.5h11l-2.5 4 2.5 4H6"/>'),
 q:sv('<path d="M9.5 9a2.5 2.5 0 1 1 3.6 2.25c-.75.36-1.1.9-1.1 1.75v.5M12 17.5h.01"/>'),
 stats:sv('<path d="M5 20V11M12 20V4M19 20v-6"/>'),
 drills:sv('<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'),
 story:sv('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>')
};
/* A world card: dune contours, seeded per world. Each world gets its own sky mood and dune shape; the course accent tints the light. */
const MOODS=[
 {sky:['#070d2b','#1d2a68','#5d70c2'],glow:.75,d:['#dfe6ff','#5468b8','#16205a'],e:['#a9b8ee','#2f3f8f','#0c1440']},        // night
 {sky:['#1b1446','#5a3b8c','#e39a7a'],glow:.55,d:['#ffd9c2','#8a5a9e','#2a1a52'],e:['#f2b6a0','#5b3a80','#1a1040']},        // dusk
 {sky:['#0d2240','#1f5a8a','#8fd0e8'],glow:.45,d:['#d8f3ff','#3d7fb0','#0b2a4a'],e:['#a6dcf0','#245a87','#081d36']},        // dawn sea
 {sky:['#02060f','#0e1a3a','#33427a'],glow:.35,d:['#c8d2ff','#38468c','#0a0f2e'],e:['#7d8bd0','#1d2766','#05081c']},        // deep night
 {sky:['#2a1030','#8a3a52','#ffb36b'],glow:.6, d:['#ffe0b8','#c0645a','#3a1430'],e:['#ffc08a','#8e3f55','#240a22']},        // sunset
 {sky:['#0b1a2e','#2c4f6e','#c9d8e8'],glow:.4, d:['#f2f6ff','#7d96b8','#1c2d48'],e:['#d3def0','#4f6a90','#122036']}         // moonlit
];
function hash32(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function duneArt(seed,n=1){
  let x=hash32(seed);const rnd=()=>((x=Math.imul(x^(x>>>15),2246822507)^Math.imul(x^(x>>>13),3266489909),(x^=x>>>16)>>>0)/4294967296);
  const m=MOODS[(n-1)%MOODS.length],ridge=Math.floor((n-1)/MOODS.length)%2===1||n%4===0;
  const W=380,H=200,id='d'+(hash32(seed)%1e6),bands=4+Math.floor(rnd()*3);let p='';
  const ph=[rnd()*6,rnd()*6,rnd()*6],fr=[1+rnd()*1.6,2.4+rnd()*2.2,5+rnd()*3];
  const wave=(t,b,amp,r)=>{const s1=Math.sin(t*fr[0]+ph[0]+b*.7);const main=ridge?(1-Math.abs(s1))*1.6-.8:s1;return amp*main+amp*.42*Math.sin(t*fr[1]+ph[1]-b)+2.6*Math.sin(t*fr[2]+ph[2]+r*.4)};
  for(let b=0;b<bands;b++){const base=H*(.4+b*.12+rnd()*.03),amp=18+rnd()*32-b*2.5;let line='';
    for(let k=0;k<=48;k++){const t=k/48;line+=(k?'L':'M')+(t*W).toFixed(1)+' '+(base-wave(t,b,amp,0)).toFixed(1)}
    p+=`<path d="${line}L${W} ${H}L0 ${H}Z" fill="url(#${id}g${b%2})" opacity="${(.4+b*.14).toFixed(2)}"/>`;
    for(let r=0;r<9;r++){let l='';for(let k=0;k<=48;k++){const t=k/48;l+=(k?'L':'M')+(t*W).toFixed(1)+' '+(base+3+r*4.2-wave(t,b,amp*(1-r*.07),r)).toFixed(1)}p+=`<path d="${l}" fill="none" stroke="rgba(255,255,255,${(.34-r*.032).toFixed(2)})" stroke-width=".8"/>`}}
  let stars='';const ns=m.glow>.5?12:28;for(let k=0;k<ns;k++)stars+=`<circle cx="${(rnd()*W).toFixed(0)}" cy="${(rnd()*H*.42).toFixed(0)}" r="${(rnd()*.9+.3).toFixed(2)}" fill="#fff" opacity="${(rnd()*.6+.2).toFixed(2)}"/>`;
  const mix=(c,k)=>`color-mix(in srgb,var(--acc) ${k}%,${c})`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.sky[0]}"/><stop offset=".55" stop-color="${m.sky[1]}"/><stop offset="1" stop-color="${mix(m.sky[2],Math.round(m.glow*30))}"/></linearGradient><radialGradient id="${id}h" cx="${(.2+rnd()*.6).toFixed(2)}" cy=".62" r=".55"><stop offset="0" stop-color="${mix('#ffffff',40)}" stop-opacity="${m.glow}"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><linearGradient id="${id}g0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(m.d[0],15)}"/><stop offset=".55" stop-color="${m.d[1]}"/><stop offset="1" stop-color="${m.d[2]}"/></linearGradient><linearGradient id="${id}g1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.e[0]}"/><stop offset=".6" stop-color="${m.e[1]}"/><stop offset="1" stop-color="${m.e[2]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/><rect width="${W}" height="${H}" fill="url(#${id}h)"/>${stars}${p}</svg>`;
}
function levelOf(xp){let L=1,need=100,rest=xp||0;while(rest>=need){rest-=need;L++;need+=25}return {L,rest,need}}
function starsOf(id){
  const l=L[id],d=S.done[id];if(!d)return 0;if(d==='skip')return 1;
  const hints=l.prob?(S.hints[l.prob]||0):0,q=l.quiz||[];
  const first=q.filter((_,i)=>S.quiz[id]&&S.quiz[id][i]&&S.quiz[id][i].f).length,miss=q.length-first;
  if(miss===0&&hints===0)return 3;if(miss<=1&&hints<=1)return 2;return 1;
}
const starRow=(n,cls='')=>`<span class="stars ${cls}" aria-label="${T(`${n} of 3 stars`,`${n} din 3 stele`)}">${[0,1,2].map(i=>`<i class="${i<n?'on':''}">${PX.star}</i>`).join('')}</span>`;
function stats(){
  const t=S.days[today()]||0,lv=levelOf(S.xp);
  $('#stats').innerHTML=`<span class="pill lvp" title="${T(`Player level ${lv.L}: ${lv.rest} of ${lv.need} XP to the next level`,`Nivelul jucătorului ${lv.L}: ${lv.rest} din ${lv.need} XP până la următorul nivel`)}"><b class="px">${T('Lv','Nv')} ${lv.L}</b><span class="xpm" aria-hidden="true"><i style="width:${Math.round(lv.rest/lv.need*100)}%"></i></span></span><span class="pill streak" title="${T('Day streak','Zile la rând')}">${PX.flame}<b class="px">${streak()}</b></span><span class="pill quest${t>=GOAL?' done':''}" title="${T('Daily quest','Misiunea zilei')}: ${GOAL} XP"><b class="px">${Math.min(t,999)}</b><span class="sub px">/${GOAL}</span></span>`;
}
function worldMap(u,nx){
  let h='';
  u.ls.forEach((id,i)=>{const d=S.done[id],o=open(id),nxt=id===nx,boss=!!L[id].check;
    const st=d?'done':nxt?'cur':o?'open':'lock',ic=d?PX.check:boss?PX.flag:o?PX.play:PX.lock;
    h+=`<div class="mrow ${i%2?'r':'l'}${boss?' boss':''}"><div class="mnode">${nxt?`<span class="bub">${T('Start here','Începe aici')}</span>`:''}<button type="button" class="mn ${st}${boss?' boss':''}" data-id="${id}" aria-label="${esc((boss?T('Final: ','Final: '):T('Level ','Nivelul ')+(i+1)+': ')+L[id].t)}">${ic}</button></div><div class="ml"><b class="px">${boss?T('Final','Final'):T('Level ','Nivelul ')+(i+1)}</b><span>${esc(L[id].t.replace(/^(?:Checkpoint|Verificare): (.)/,(_,c)=>c.toUpperCase()))}</span>${d?starRow(starsOf(id),'sm'):''}</div></div>`});
  return `<div class="map"><svg class="mpath" aria-hidden="true"></svg>${h}</div>`;
}
/* Connect the nodes with a stepped pixel path that runs only through the gaps between rows. */
function drawMapPath(map){
  // Layout offsets, not getBoundingClientRect: those disagree with SVG units when the app is zoomed (text size setting).
  const svg=$('.mpath',map);if(!svg)return;const nodes=[...map.querySelectorAll('.mn')];
  const at=el=>{let x=0,y=0,e=el;while(e&&e!==map){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return {x,y,w:el.offsetWidth,h:el.offsetHeight}};
  const W=map.offsetWidth,H=map.offsetHeight;svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  let out='';
  for(let i=0;i<nodes.length-1;i++){const a=at(nodes[i]),b=at(nodes[i+1]),bub=nodes[i+1].closest('.mnode').querySelector('.bub');
    const ax=Math.round(a.x+a.w/2),ay=Math.round(a.y+a.h+8),bx=Math.round(b.x+b.w/2),by=Math.round(bub?at(bub).y-6:b.y-8),my=Math.round((ay+by)/2);
    out+=`<path data-a="${nodes[i].dataset.id}" class="mseg${S.done[nodes[i].dataset.id]?' lit':''}" d="M${ax} ${ay}C${ax} ${my+(by-ay)*.25},${bx} ${my-(by-ay)*.25},${bx} ${by}"/>`}
  svg.innerHTML=out;
  if(typeof placeHero==='function')placeHero(map);
}

function home(){
  const nx=nextLesson(),built=UNITS.flatMap(u=>u.ls),dn=built.filter(x=>S.done[x]).length,lv=levelOf(S.xp),t=S.days[today()]||0;
  const totalStars=built.reduce((a,id)=>a+starsOf(id),0),W=WORLDS[CID]||[];
  const C=2*Math.PI*48,frac=lv.rest/lv.need,qf=Math.min(1,t/GOAL);
  let h=`<section class="band wrap"><div class="hcard player"><div class="pl-top"><div class="lring" role="img" aria-label="${T(`Level ${lv.L}, ${lv.rest} of ${lv.need} XP`,`Nivelul ${lv.L}, ${lv.rest} din ${lv.need} XP`)}"><svg viewBox="0 0 112 112"><defs><linearGradient id="lrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--acc2)"/><stop offset="1" stop-color="var(--acc)"/></linearGradient></defs><circle class="tr" cx="56" cy="56" r="48"/><circle class="fg" cx="56" cy="56" r="48" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${(C*(1-frac)).toFixed(1)}"/></svg><div class="in"><small>${T('Level','Nivel')}</small><b>${lv.L}</b></div></div>
    <div class="pl-xp"><p class="pl-cap">${esc(M.name)}</p><p class="pl-sub">${lv.rest} / ${lv.need} XP ${T('to level','până la nivelul')} ${lv.L+1}</p><div class="goal${t>=GOAL?' done':''}"><span>${t>=GOAL?T('Daily goal done','Obiectivul zilei atins'):T('Daily goal','Obiectivul zilei')}</span><b>${Math.min(t,GOAL)}/${GOAL} XP</b></div><div class="bar"><i style="width:0" data-w="${(qf*100).toFixed(0)}%"></i></div></div></div>
    <div class="pl-stats"><span>${PX.star}<b>${totalStars}</b> ${T('stars','stele')}</span><span>${PX.check}<b>${dn}/${built.length}</b> ${T('levels','niveluri')}</span><span>${PX.flame}<b>${streak()}</b> ${T(streak()===1?'day':'days',streak()===1?'zi':'zile')}</span></div>
    <nav class="plinks" aria-label="${T('More','Mai mult')}"><a class="qa" href="#${CID}-stats"><i>${PX.stats}</i>${T('Stats','Statistici')}</a><a class="qa" href="#${CID}-drills"><i>${PX.drills}</i>${T('Drills','Exerciții')}</a><a class="qa" href="#${CID}-story"><i>${PX.story}</i>${T('Story','Poveste')}</a></nav><p class="meta">${esc(M.sub)} · <span data-sync>${esc(SYNC)}</span></p></div>${reviewCard()}${needBackup()?`<div class="nudge"><span>${T('Your progress lives only on this phone. Back it up.','Progresul tău e doar pe acest telefon. Fă o copie de rezervă.')}</span><a class="btn" href="#settings">${T('Back up','Fă backup')}</a></div>`:''}</section>`;
  h+=`<section class="wrap" style="padding-bottom:40px">`;
  UNITS.filter(u=>u.ls.length).forEach(u=>{const d=u.ls.filter(x=>S.done[x]).length,cd=unitDone(u),op=unitOpen(u);
    h+=`<div class="world${cd?' clear':''}${op?'':' locked'}" data-u="${u.n}"><div class="wh"><div class="dune">${duneArt(CID+u.n,u.n)}<p class="wnum">${T(`World ${u.n} of ${UNITS.length}`,`Lumea ${u.n} din ${UNITS.length}`)}</p><div class="cap"><h2>${esc(W[u.n-1]||u.t)}</h2><span class="tag">${cd?T('Cleared','Terminată'):`${d} / ${u.ls.length}`}</span></div></div><p class="topics">${esc(u.t)} · ${esc(u.k)}</p><div class="bar"><i style="width:${(d/u.ls.length*100).toFixed(0)}%"></i></div></div>${worldMap(u,nx)}<div class="lvc" aria-live="polite"></div></div>`});
  const probs=UNITS.flatMap(u=>u.ls.filter(id=>L[id].prob).map(id=>[id,L[id].prob]));
  if(probs.length)h+=`<p class="sec">${T(M.probWord+'s',CID==='dsa'?'Probleme':'Exerciții')}</p><div class="unit"><ol class="stops plain">`+probs.map(([id,pid])=>{const sv=S.solved[pid],o=open(id),cls=sv?'done':o?'open':'lock';const inner=`<span class="dot"><i>${sv?IC.check:o?'':IC.lock}</i></span><span class="tt">${esc(P[pid].t)}<small style="display:block;color:var(--muted);font-weight:400;font-size:13px">${esc(L[id].t)}</small></span><span class="st">${sv?(sv.v==='tests'?T('All tests pass','Toate testele trec'):T('Passed','Trecut')):o?T('Open','Deschis'):T('Locked','Blocat')}</span>`;return `<li class="stop ${cls}">${o?`<a href="${lh(id)}">${inner}</a>`:`<span class="lk">${inner}</span>`}</li>`}).join('')+`</ol></div>`;
  if(UNITS.some(u=>!u.ls.length))h+=`<p class="sec">${T('Worlds ahead','Lumi ce urmează')}</p><div class="soon">`+UNITS.filter(u=>!u.ls.length).map(u=>`<div class="unit locked wt"><div class="uh"><div class="num px">${PX.lock}</div><div><h2>${esc(W[u.n-1]||u.t)}</h2><p class="topics">${T('World','Lumea')} ${u.n} · ${esc(u.t)}</p></div></div></div>`).join('')+`</div>`;
  h+=`${M.C.HOWTO}</section>`;
  return h;
}
function mountHome(){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{document.querySelectorAll('.lring .fg').forEach(c=>c.style.strokeDashoffset=c.dataset.off);document.querySelectorAll('.bar i[data-w]').forEach(b=>b.style.width=b.dataset.w)}));
  const nx=nextLesson();
  document.querySelectorAll('.world .map').forEach(m=>{drawMapPath(m);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>drawMapPath(m));if(window.ResizeObserver){let rz=0;new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>drawMapPath(m))}).observe(m)}});
  document.querySelectorAll('.world').forEach(w=>{
    const u=UNITS[+w.dataset.u-1],card=$('.lvc',w);
    function sel(id){w.querySelectorAll('.mn').forEach(b=>b.classList.toggle('sel',b.dataset.id===id));
      const i=u.ls.indexOf(id),l=L[id],d=S.done[id],o=open(id),boss=!!l.check,st=starsOf(id);
      const status=d?(d==='skip'?T('Cleared by passing the final','Trecut prin finala lumii'):T('Cleared','Trecut')):id===nx?T('Your next level','Următorul tău nivel'):o?(boss?T('Pass it to clear the whole world','Trece-o ca să termini toată lumea'):T('Open','Deschis')):T('Locked: clear the level before it','Blocat: trece nivelul dinainte');
      card.innerHTML=`<div class="lvc-in"><div><p class="lvc-cap">${boss?T('Final','Final'):T('Level ','Nivelul ')+(i+1)}, ${T('world','lumea')} ${u.n}</p><b>${esc(l.t.replace(/^(?:Checkpoint|Verificare): (.)/,(_,c)=>c.toUpperCase()))}</b><small>${status}</small>${d?starRow(st):''}</div>${o?`<a class="btn pri" href="${lh(id)}">${PX.play} ${d?T('Replay','Reia'):T('Play','Joacă')}</a>`:`<span class="btn" aria-disabled="true">${PX.lock} ${T('Locked','Blocat')}</span>`}</div>`}
    w.querySelectorAll('.mn').forEach(b=>b.addEventListener('click',()=>{fx('tap');sel(b.dataset.id)}));
    sel(u.ls.includes(nx)?nx:(u.ls.find(x=>!S.done[x]&&open(x))||u.ls[u.ls.length-1]));
  });
}
function celebrate(o){
  let el=$('#cele');if(!el){el=document.createElement('div');el.id='cele';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  const cols=['var(--acc)','var(--acc2)','var(--ok)','#ff8fa3','#ffffff'];const conf=range(34,i=>{const ang=Math.random()*Math.PI*2,dist=120+Math.random()*170;return `<i style="background:${cols[i%5]};--x:${(Math.cos(ang)*dist).toFixed(0)}px;--y:${(Math.sin(ang)*dist+90).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`}).join('');
  el.innerHTML=`<div class="cele-card"><div class="confetti" aria-hidden="true">${conf}</div><p class="cele-title">${o.world?T('World cleared','Lume terminată'):T('Level cleared','Nivel trecut')}</p><b class="cele-name">${esc(o.name)}</b>${starRow(o.stars,'big')}<p class="cele-xp">+<b>0</b> XP</p>${o.levelUp?`<p class="cele-lv">${T('Level up: ','Nivel nou: ')}${o.levelUp}</p>`:''}${o.world?`<p class="cele-note">${o.nextWorld?T('A new world is unlocked.','O lume nouă s-a deblocat.'):T('Every built world is clear. New ones arrive with app updates.','Ai terminat toate lumile. Altele noi vin cu actualizările.')}</p>`:''}<div class="row cele-btns">${o.next?`<a class="btn pri" href="${o.next}">${o.world?T('Continue','Continuă'):T('Next level','Nivelul următor')} ${PX.play}</a>`:''}${o.world&&o.next?'':`<a class="btn" href="#${CID}">${T('Map','Harta')}</a>`}</div></div>`;
  el.classList.add('on');fx('clear');el.querySelectorAll('.stars.big i.on').forEach((s,i)=>setTimeout(()=>fx('star'),450+i*280));if(o.levelUp)setTimeout(()=>fx('level'),1400);rollNum(el.querySelector('.cele-xp b'),o.xp);
  el.querySelectorAll('.stars.big i').forEach((s,i)=>{s.style.animationDelay=(0.25+i*0.28)+'s'});
  const close=()=>el.classList.remove('on');el.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  el.onclick=e=>{if(e.target===el)close()};
  const f=el.querySelector('.btn.pri')||el.querySelector('.btn');if(f)f.focus();
}
