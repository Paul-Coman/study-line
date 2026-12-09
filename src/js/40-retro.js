const XPSEG={}; // last drawn XP segments per course+level, so only newly earned ones animate
/* ---------- retro game layer ---------- */
const WORLDS=LANG==='ro'?{dsa:['Câmpiile Array','Pădurea Hash','Peșterile Linked List','Turnul Stack','Canionul Binary','Regatul Tree','Vulcanul Heap','Insulele Graph','Labirintul Backtrack','Citadela DP','Bazarul Greedy','Grădinile Trie','Fabrica de Biți','Portul Obiectelor','Cerurile Sistemelor','Arena Interviului'],
 sdv:['Stația Core','Forja VSIDL','Sala Orchestrei','Minele Rust','Golful Cuttlefish','Poarta Authz','Centrala Electrică','Infirmeria','Portul SOME/IP','Depoul de Update-uri','Garajul de Servicii','Puntea de Siguranță','Turnul Telemetriei','Ruinele Platformei']}:{dsa:['Array Plains','Hash Forest','Linked Caverns','Stack Tower','Binary Canyon','Tree Kingdom','Heap Volcano','Graph Islands','Backtrack Maze','DP Citadel','Greedy Bazaar','Trie Gardens','Bit Factory','Object Harbor','System Skies','Interview Arena'],
 sdv:['Core Station','VSIDL Foundry','Orchestra Hall','Rust Mines','Cuttlefish Bay','Authz Gate','Power Plant','Health Ward','SOME/IP Port','Update Depot','Service Garage','Safety Deck','Telemetry Tower','Platform Ruins']};
function pix(rows){const h=rows.length,w=rows[0].length;let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='#')r+=`<rect x="${x}" y="${y}" width="1.04" height="1.04"/>`}));return `<svg viewBox="0 0 ${w} ${h}" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}
const PX={
 star:pix(['...#...','...#...','#######','.#####.','..###..','.##.##.','.#...#.']),
 check:pix(['......#','.....##','#...##.','##.##..','.###...','..#....']),
 lock:pix(['..###..','.#...#.','.#...#.','#######','###.###','###.###','#######']),
 crown:pix(['#...#...#','##..#..##','###.#.###','#########','#########','#########']),
 play:pix(['#.....','###...','#####.','######','#####.','###...','#.....']),
 flame:pix(['...#...','..##...','.####..','.#####.','###.###','##...##','.##.##.','..###..']),
 flag:pix(['#.......','#####...','#.#.###.','###.#.##','#.#.###.','#####...','#.......','#.......']),
 q:pix(['.###.','#...#','....#','..##.','..#..','.....','..#..'])
};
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
  $('#stats').innerHTML=`<span class="pill lvp" title="${T(`Player level ${lv.L}: ${lv.rest} of ${lv.need} XP to the next level`,`Nivelul jucătorului ${lv.L}: ${lv.rest} din ${lv.need} XP până la următorul nivel`)}"><b class="px">LV ${lv.L}</b><span class="xpm" aria-hidden="true"><i style="width:${Math.round(lv.rest/lv.need*100)}%"></i></span></span><span class="pill streak" title="${T('Day streak','Zile la rând')}">${PX.flame}<b class="px">${streak()}</b></span><span class="pill quest${t>=GOAL?' done':''}" title="${T('Daily quest','Misiunea zilei')}: ${GOAL} XP"><b class="px">${Math.min(t,999)}</b><span class="sub px">/${GOAL}</span></span>`;
}
function worldMap(u,nx){
  let h='';
  u.ls.forEach((id,i)=>{const d=S.done[id],o=open(id),nxt=id===nx,boss=!!L[id].check;
    const st=d?'done':nxt?'cur':o?'open':'lock',ic=d?PX.check:boss?PX.flag:o?PX.play:PX.lock;
    h+=`<div class="mrow ${i%2?'r':'l'}${boss?' boss':''}"><div class="mnode">${nxt?`<span class="bub px">${T('START!','START!')}</span>`:''}<button type="button" class="mn ${st}${boss?' boss':''}" data-id="${id}" aria-label="${esc((boss?T('Final: ','Final: '):T('Level ','Nivelul ')+(i+1)+': ')+L[id].t)}">${ic}</button></div><div class="ml"><b class="px">${boss?'FINAL':'LV '+(i+1)}</b><span>${esc(L[id].t.replace(/^(?:Checkpoint|Verificare): (.)/,(_,c)=>c.toUpperCase()))}</span>${d?starRow(starsOf(id),'sm'):''}</div></div>`});
  return `<div class="map"><svg class="mpath" aria-hidden="true" shape-rendering="crispEdges"></svg>${h}</div>`;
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
    out+=`<path data-a="${nodes[i].dataset.id}" class="mseg${S.done[nodes[i].dataset.id]?' lit':''}" d="M${ax} ${ay}V${my}H${bx}V${by}"/>`}
  svg.innerHTML=out;
  if(typeof placeHero==='function')placeHero(map);
}

function home(){
  const nx=nextLesson(),built=UNITS.flatMap(u=>u.ls),dn=built.filter(x=>S.done[x]).length,lv=levelOf(S.xp),t=S.days[today()]||0;
  const totalStars=built.reduce((a,id)=>a+starsOf(id),0),W=WORLDS[CID]||[];
  let h=`<section class="band wrap"><div class="hcard player"><div class="pl-top"><span class="lvbig px">LV ${lv.L}</span><div class="pl-xp"><p class="px pl-cap">${esc(M.name)} · ${lv.rest}/${lv.need} XP</p><div class="segbar">${(()=>{const nf=Math.round(lv.rest/lv.need*12),k=CID+lv.L,pf=XPSEG[k]==null?nf:XPSEG[k];XPSEG[k]=nf;return range(12,i=>`<i class="${i<nf?(i>=pf?'f n':'f'):''}"></i>`).join('')})()}</div></div></div>
    <div class="pl-stats"><span><b class="px">${PX.star}${totalStars}</b><small>${T('stars','stele')}</small></span><span><b class="px">${dn}/${built.length}</b><small>${T('levels cleared','niveluri trecute')}</small></span><span><b class="px">${PX.flame}${streak()}</b><small>${T('day streak','zile la rând')}</small></span></div>
    <div class="quest${t>=GOAL?' done':''}"><p class="px">${T('DAILY QUEST','MISIUNEA ZILEI')}</p><span>${T(`Earn ${GOAL} XP today`,`Câștigă ${GOAL} XP azi`)}</span><div class="segbar sm">${range(10,i=>`<i class="${i<Math.round(Math.min(1,t/GOAL)*10)?'f':''}"></i>`).join('')}</div><small>${t>=GOAL?T('Complete! Come back tomorrow to keep the streak.','Gata! Revino mâine ca să păstrezi seria.'):`${Math.min(t,GOAL)} / ${GOAL} XP`}</small></div>
    <div class="row plinks"><a class="btn px" href="#${CID}-stats">${T('STATS','STATISTICI')}</a><a class="btn px" href="#${CID}-drills">${T('DRILLS','EXERCIȚII')}</a><a class="btn px" href="#${CID}-story">${T('STORY','POVESTE')}</a><a class="btn px" href="#settings">${T('SETTINGS','SETĂRI')}</a></div><p class="meta">${esc(M.sub)} · <span data-sync>${esc(SYNC)}</span></p></div>${reviewCard()}${needBackup()?`<div class="nudge"><span>${T('Your progress lives only on this phone. Back it up.','Progresul tău e doar pe acest telefon. Fă o copie de rezervă.')}</span><a class="btn px" href="#settings">${T('BACK UP','BACKUP')}</a></div>`:''}</section>`;
  h+=`<section class="wrap" style="padding-bottom:40px">`;
  UNITS.filter(u=>u.ls.length).forEach(u=>{const d=u.ls.filter(x=>S.done[x]).length,cd=unitDone(u),op=unitOpen(u);
    h+=`<div class="world${cd?' clear':''}${op?'':' locked'}" data-u="${u.n}"><div class="wh"><p class="px wnum">${T(`WORLD ${u.n} OF ${UNITS.length}`,`LUMEA ${u.n} DIN ${UNITS.length}`)}${cd?T(' · CLEAR',' · TERMINATĂ'):''}</p><h2 class="px">${esc((W[u.n-1]||u.t).toUpperCase())}</h2><p class="topics">${esc(u.t)} · ${esc(u.k)}</p><div class="segbar sm">${u.ls.map(x=>`<i class="${S.done[x]?'f':''}"></i>`).join('')}</div></div>${worldMap(u,nx)}<div class="lvc" aria-live="polite"></div></div>`});
  const probs=UNITS.flatMap(u=>u.ls.filter(id=>L[id].prob).map(id=>[id,L[id].prob]));
  if(probs.length)h+=`<p class="sec px">${T(M.probWord.toUpperCase()+'S',CID==='dsa'?'PROBLEME':'EXERCIȚII')}</p><div class="unit"><ol class="stops plain">`+probs.map(([id,pid])=>{const sv=S.solved[pid],o=open(id),cls=sv?'done':o?'open':'lock';const inner=`<span class="dot"><i>${sv?IC.check:o?'':IC.lock}</i></span><span class="tt">${esc(P[pid].t)}<small style="display:block;color:var(--muted);font-weight:400;font-size:13px">${esc(L[id].t)}</small></span><span class="st">${sv?(sv.v==='tests'?T('All tests pass','Toate testele trec'):T('Passed','Trecut')):o?T('Open','Deschis'):T('Locked','Blocat')}</span>`;return `<li class="stop ${cls}">${o?`<a href="${lh(id)}">${inner}</a>`:`<span class="lk">${inner}</span>`}</li>`}).join('')+`</ol></div>`;
  if(UNITS.some(u=>!u.ls.length))h+=`<p class="sec px">${T('WORLDS AHEAD','LUMI CE URMEAZĂ')}</p><div class="soon">`+UNITS.filter(u=>!u.ls.length).map(u=>`<div class="unit locked wt"><div class="uh"><div class="num px">${PX.lock}</div><div><h2 class="px">${esc((W[u.n-1]||u.t).toUpperCase())}</h2><p class="topics">${T('World','Lumea')} ${u.n} · ${esc(u.t)}</p></div></div></div>`).join('')+`</div>`;
  h+=`${M.C.HOWTO}</section>`;
  return h;
}
function mountHome(){
  const nx=nextLesson();
  document.querySelectorAll('.world .map').forEach(m=>{drawMapPath(m);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>drawMapPath(m));if(window.ResizeObserver){let rz=0;new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>drawMapPath(m))}).observe(m)}});
  document.querySelectorAll('.world').forEach(w=>{
    const u=UNITS[+w.dataset.u-1],card=$('.lvc',w);
    function sel(id){w.querySelectorAll('.mn').forEach(b=>b.classList.toggle('sel',b.dataset.id===id));
      const i=u.ls.indexOf(id),l=L[id],d=S.done[id],o=open(id),boss=!!l.check,st=starsOf(id);
      const status=d?(d==='skip'?T('Cleared by passing the final','Trecut prin finala lumii'):T('Cleared','Trecut')):id===nx?T('Your next level','Următorul tău nivel'):o?(boss?T('Pass it to clear the whole world','Trece-o ca să termini toată lumea'):T('Open','Deschis')):T('Locked: clear the level before it','Blocat: trece nivelul dinainte');
      card.innerHTML=`<div class="lvc-in"><div><p class="px lvc-cap">${boss?'FINAL':T('LEVEL ','NIVELUL ')+(i+1)} · ${T('WORLD','LUMEA')} ${u.n}</p><b>${esc(l.t.replace(/^(?:Checkpoint|Verificare): (.)/,(_,c)=>c.toUpperCase()))}</b><small>${status}</small>${d?starRow(st):''}</div>${o?`<a class="btn pri px" href="${lh(id)}">${d?T('REPLAY','REIA'):T('PLAY','JOACĂ')} ${PX.play}</a>`:`<span class="btn px" aria-disabled="true">${PX.lock} ${T('LOCKED','BLOCAT')}</span>`}</div>`}
    w.querySelectorAll('.mn').forEach(b=>b.addEventListener('click',()=>{fx('tap');sel(b.dataset.id)}));
    sel(u.ls.includes(nx)?nx:(u.ls.find(x=>!S.done[x]&&open(x))||u.ls[u.ls.length-1]));
  });
}
function celebrate(o){
  let el=$('#cele');if(!el){el=document.createElement('div');el.id='cele';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  el.innerHTML=`<div class="cele-card"><p class="px cele-title">${o.world?T('WORLD CLEAR!','LUME TERMINATĂ!'):T('LEVEL CLEAR!','NIVEL TRECUT!')}</p><b class="cele-name">${esc(o.name)}</b>${starRow(o.stars,'big')}<p class="px cele-xp">+<b>0</b> XP</p>${o.levelUp?`<p class="px cele-lv">${T('LEVEL UP!','NIVEL NOU!')} LV ${o.levelUp}</p>`:''}${o.world?`<p class="cele-note">${o.nextWorld?T('A new world is unlocked.','O lume nouă s-a deblocat.'):T('Every built world is clear. New ones arrive with app updates.','Ai terminat toate lumile. Altele noi vin cu actualizările.')}</p>`:''}<div class="row cele-btns">${o.next?`<a class="btn pri px" href="${o.next}">${o.world?T('CONTINUE','CONTINUĂ'):T('NEXT LEVEL','NIVELUL URMĂTOR')} ${PX.play}</a>`:''}${o.world&&o.next?'':`<a class="btn px" href="#${CID}">${T('MAP','HARTA')}</a>`}</div></div>`;
  el.classList.add('on');fx('clear');el.querySelectorAll('.stars.big i.on').forEach((s,i)=>setTimeout(()=>fx('star'),450+i*280));if(o.levelUp)setTimeout(()=>fx('level'),1400);rollNum(el.querySelector('.cele-xp b'),o.xp);
  el.querySelectorAll('.stars.big i').forEach((s,i)=>{s.style.animationDelay=(0.25+i*0.28)+'s'});
  const close=()=>el.classList.remove('on');el.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  el.onclick=e=>{if(e.target===el)close()};
  const f=el.querySelector('.btn.pri')||el.querySelector('.btn');if(f)f.focus();
}
