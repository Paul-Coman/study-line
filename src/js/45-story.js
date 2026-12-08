/* ---------- story: an original school-of-magic tale wrapped around each course ---------- */
/* Multi-colour pixel sprite: each character in a row is a palette key; '.' is empty. */
function pixc(rows,pal){const h=rows.length,w=rows[0].length;let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!=='.'&&pal[c])r+=`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${pal[c]}"/>`}));return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}

const SPR={
 hat:['.....hh.....','....hhhh....','...hhhhgh...','..hhhhhhhh..','hhhhhhhhhhhh','..ssssssss..','..sesssses..','..ssssssss..','.cccgccgccc.','cccccccccccc','sccccccccccs','.cccccccccc.','.cccccccccc.','..bb....bb..'],
 hood:['....hhhh....','...hhhhhh...','..hhhhhhhh..','..hssssssh..','..hsesssesh.','..hssssssh..','..hhssssshh.','.cccgggcccc.','cccccccccccc','sccccccccccs','.cccccccccc.','.cccccccccc.','.cccccccccc.','..bb....bb..'],
 goggle:['...hhhhhh...','..hhhhhhhh..','..gggggggg..','..gegssgeg..','..ssssssss..','..ssssssss..','...ssssss...','.ccccgcccc..','cccccccccccc','scccggcccccs','.cccccccccc.','.cccccccccc.','.cccccccccc.','..bb....bb..'],
 crown:['..g..g..g...','..gggggggg..','..hhhhhhhh..','.hhhhhhhhhh.','.hssssssssh.','.hsesssessh.','.hssssssssh.','..hssssssh..','.cccccccccc.','ccccggcccccc','sccccccccccs','.cccccccccc.','.cccccccccc.','..bb....bb..'],
 sage:['.....hh.....','....hhhh....','...hhghhh...','..hhhhhhhh..','.hhhhhhhhhh.','..ssssssss..','..sesssses..','..swwwwwws..','..wwwwwwww..','.cwwwwwwwwc.','ccccwwwwcccc','scccccccccs.','.cccccccccc.','..bb....bb..'],
 smith:['............','...hhhhhh...','..hhhhhhhh..','..ssssssss..','..sgesgesg..','..ssssssss..','..swwwwwws..','.ccwwwwwwcc.','cccccccccccc','sccccgccccs.','.cccccccccc.','.cccccccccc.','.cccccccccc.','..bb....bb..']
};
const HEROES=[
 {id:'rook',name:'Rook Ashveil',role:'Runesmith',motto:'Hammers ideas until they hold.',spr:'hat',pal:{h:'#b8362b',g:'#ffd166',s:'#f3c49b',e:'#1c1d2b',c:'#d9572b',b:'#4a2a1f'}},
 {id:'isla',name:'Isla Marrow',role:'Star cartographer',motto:'Maps every path before taking one.',spr:'hood',pal:{h:'#2f5bd3',g:'#9be7ff',s:'#e9b98f',e:'#1c1d2b',c:'#3c73f0',b:'#22305e'}},
 {id:'bram',name:'Bram Thistlewick',role:'Golem tinkerer',motto:'If it can be built, it can be fixed.',spr:'goggle',pal:{h:'#6b4a2b',g:'#58e1c1',s:'#d9a274',e:'#1c1d2b',c:'#3e9d52',b:'#2b3a22'}},
 {id:'nyx',name:'Nyx Calder',role:'Shadow archivist',motto:'Reads the margins nobody else reads.',spr:'crown',pal:{h:'#3b2766',g:'#ffd166',s:'#c99a7a',e:'#f4f1ff',c:'#7b4fd6',b:'#24183f'}}
];
const MENTORS={
 dsa:{name:'Archivist Thessaly Quorn',spr:'sage',pal:{h:'#5c4bb5',g:'#ffd166',s:'#efc9a4',e:'#1c1d2b',w:'#e8e6f0',c:'#4a3c94',b:'#2a2250'}},
 sdv:{name:'Artificer Dorrin Vale',spr:'smith',pal:{h:'#8a8f98',g:'#58e1c1',s:'#d8a47c',e:'#1c1d2b',w:'#cfd3da',c:'#a0602e',b:'#3a2414'}}
};
const heroSprite=(h,cls='')=>`<span class="spr ${cls}">${pixc(SPR[h.spr],h.pal)}</span>`;

/* Each course: a prologue, then an intro and an outro per world. {h} is the hero's first name. Lines: [speaker, text], speaker 'm' mentor or 'h' hero. */
const STORY={
dsa:{title:'The Scrambled Index',
 pro:[['m','Welcome to Lumenreach Academy, {h}. I am Thessaly Quorn, keeper of the Great Index: the book that knows where every spell is written.'],['m','Last night the Tangle got in. A moth made of pure disorder. It shredded the Index and scattered its pages across sixteen realms.'],['h','So every spell in the academy is… lost?'],['m','Lost, not gone. Each realm hides one rune of order. Learn its craft, pass its final trial, and the rune comes home. Start with the plains. Bring a pencil.']],
 w:[
 [[['m','The Array Plains. Everything here stands in a row, and every spot has a number. Learn to walk them with two feet, and to look back with a prefix.']],[['m','The Rune of Rows. You walked the plains in one pass, {h}. The Index already reads a little straighter.']]],
 [[['m','The Hash Forest. Every tree is labelled, and a good label finds any tree in one step. Bad labels, and you wander for hours.']],[['m','The Rune of Keys. One look, one answer. The Tangle hates that.']]],
 [[['m','The Linked Caverns. Each chamber only knows the next. Lose a pointer here and you lose the way back. Carry a dummy lantern.']],[['m','The Rune of Links. You reversed the caverns without dropping a single chamber.']]],
 [[['m','The Stack Tower. Last one up is first one down. The tower remembers what is still waiting for an answer.']],[['m','The Rune of Order. Every bracket closed, every temperature warmer. Well climbed.']]],
 [[['m','Binary Canyon. Halve the canyon, and halve it again. The trick is knowing which half the answer cannot be in.']],[['m','The Rune of Halves. Even the rotated cliffs gave up their secrets.']]],
 [[['m','The Tree Kingdom. Every ruler has children, and every question travels down or bubbles up. Trust the recursion, {h}.']],[['m','The Rune of Roots. The kingdom\'s lines of succession are restored.']]],
 [[['m','Heap Volcano. The hottest stone always rises to the top. Ask for the top k, never for everything.']],[['m','The Rune of Peaks. You tamed the median of a moving river. Not many apprentices can.']]],
 [[['m','The Graph Islands. Bridges everywhere, some one-way, some with tolls. Mark where you have been, or the islands will keep you forever.']],[['m','The Rune of Bridges. Shortest paths, safe orders, joined islands. The map is whole.']]],
 [[['m','The Backtrack Maze. Choose, explore, then undo the choice. The maze only punishes those who forget to step back.']],[['m','The Rune of Choices. Even the eight queens agreed to share the board.']]],
 [[['m','The DP Citadel. Its walls are built from smaller walls, and every brick has been laid before. Remember them, {h}.']],[['m','The Rune of Memory. The citadel never solves the same riddle twice again.']]],
 [[['m','The Greedy Bazaar. Merchants offer the best deal right now. Sometimes that is wisdom. Sometimes it is a trap. Learn to prove which.']],[['m','The Rune of Bargains. You knew when to grab and when to walk away.']]],
 [[['m','The Trie Gardens. Every hedge is a letter, and every path a word. The gardeners keep a sum tree for the fountains.']],[['m','The Rune of Prefixes. Wildcards and all, the gardens answer you now.']]],
 [[['m','The Bit Factory. Machines of ones and zeros, and numbers that overflow if you blink. Measure twice, shift once.']],[['m','The Rune of Bits. Even a power of 10 to the 18th bowed to your squaring.']]],
 [[['m','Object Harbor. Ships are built from parts that each know their job. A good design survives the next storm of requirements.']],[['m','The Rune of Forms. Parking towers and lift shafts, all in order.']]],
 [[['m','The System Skies. Here we build for a million travellers at once. Caches, shards, queues: every choice costs something. Say what.']],[['m','The Rune of Scale. The skies hold, even at peak.']]],
 [[['m','The Interview Arena, {h}. The Council of Examiners waits. No new magic here: only what you already know, spoken clearly, under the clock.']],[['m','The last rune. The Great Index is whole again, and the Tangle has nowhere left to hide.'],['h','Then what\'s next?'],['m','Next, you walk into a real arena. Review what fades, run a mock every few days, and you will be ready. Lumenreach is proud of you.']]]
 ]},
sdv:{title:'The Clockwork Carriage',
 pro:[['m','So you\'re the new apprentice, {h}. Dorrin Vale, Artificer. That machine behind me is the Wayfarer: the carriage that carries Lumenreach between realms.'],['m','Its spirit cores went dark. The Core thinks, the Media core paints the windows, the IVI core talks to passengers. Without them it\'s just a very heavy box.'],['h','Can we wake them?'],['m','Part by part. Fourteen workshops, from the core station to the ruins under the platform. Read the official schematics when in doubt: the carriage changes every season.']],
 w:[
 [[['m','Core Station. The carriage\'s mind runs headless here, no grand interpreter, just lean services in sealed bundles.']],[['m','The core hums again. You know what a bundle is, what talks to what, and on which channel.']]],
 [[['m','The VSIDL Foundry. Every service starts as a contract inked in VSIDL and proto. The forge, vsidlc, turns contracts into machinery.']],[['m','Contracts forged. The carriage\'s parts finally agree on what they are saying.']]],
 [[['m','Orchestra Hall. The conductor decides who plays in which mode, and what to do when a musician stumbles.']],[['m','The orchestra keeps time. Modes, precedence, retries: you heard every rule play out.']]],
 [[['m','The Rust Mines. Ownership is the law down here. Borrow carefully and the walls never collapse.']],[['m','You came up with no dangling references and no deadlocks. Rare for a first descent.']]],
 [[['m','Cuttlefish Bay. A whole carriage simulated in tide pools: build, launch, read the logs, trace the slow parts.']],[['m','You can build, run and debug the carriage without leaving the bay. That is real power.']]],
 [[['m','The Authz Gate. Wardens check every message: who sent it, to whom, and from which core. Default answer: no.']],[['m','The wardens let the right messages through, and you know which "violations" are meant to be denied.']]],
 [[['m','The Power Plant. The carriage sleeps and wakes. Do your last important work before the lights go out.']],[['m','The carriage naps and wakes without losing a single trip log.']]],
 [[['m','The Health Ward. A healer listens to every heartbeat in the core. Silence means trouble.']],[['m','Every heartbeat has a meaning now, and every late message gets noticed.']]],
 [[['m','SOME/IP Port. Old golem ECUs speak an ancient protocol. We built a broker to translate, and a gateway for the passengers.']],[['m','The golems answer the carriage now, and the passengers can see them.']]],
 [[['m','The Update Depot. New parts arrive by caravan. Prepare, activate, verify, and keep the old part until you are sure.']],[['m','Updates land safely, with a way back if they don\'t.']]],
 [[['m','The Service Garage. Calibrations, diagnostics, and each passenger\'s favourite seat warmth.']],[['m','The garage runs itself. Workshops can read it, and passengers feel at home.']]],
 [[['m','The Safety Deck. These beacons must shine even if every other core is asleep. A renderer that never blinks.']],[['m','The beacons hold. If the passenger window freezes, placeholders take over and the warnings still sound.']]],
 [[['m','The Telemetry Tower. Watch the whole caravan without hauling every raw reading home.']],[['m','The tower reports only what matters. The cloud thanks you.']]],
 [[['m','The Platform Ruins. Under everything: build files, frozen interfaces, and the wards of SELinux. Old magic, still load-bearing.']],[['m','All three cores are awake, {h}. The Wayfarer rolls again.'],['h','Where to first?'],['m','Your own carriage. The real one, at work. Keep the schematics close; they change every quarter.']]]
 ]}
};

function heroId(){let id=S.hero;try{id=id||localStorage.getItem('sl-hero')}catch(e){}return HEROES.find(h=>h.id===id)?id:null}
function heroOf(){return HEROES.find(h=>h.id===heroId())||HEROES[0]}
function setHero(id){S.hero=id;save();try{localStorage.setItem('sl-hero',id)}catch(e){}}
function storySeen(k){return !!(S.story&&S.story[k])}
function markSeen(k){S.story=S.story||{};S.story[k]=1;save()}

/* Freeze the page behind a scene. position:fixed is what actually stops iOS Safari from scrolling the body. */
let SCROLL_Y=null;
function lockPage(){if(SCROLL_Y!==null)return;SCROLL_Y=window.scrollY;const b=document.body.style;b.position='fixed';b.top=`-${SCROLL_Y}px`;b.left='0';b.right='0';b.width='100%';document.documentElement.classList.add('scene-lock')}
function unlockPage(){if(SCROLL_Y===null)return;const y=SCROLL_Y;SCROLL_Y=null;const b=document.body.style;b.position=b.top=b.left=b.right=b.width='';document.documentElement.classList.remove('scene-lock');window.scrollTo(0,y)}
function showScene(el){el.classList.add('on');lockPage()}
function hideScene(el){el.classList.remove('on');unlockPage()}
let SCENE_DONE=null;
/* Close any open scene (route change); resolves whoever is waiting on it. */
function closeScene(){const el=$('#scene');if(el)hideScene(el);if(SCENE_DONE){const f=SCENE_DONE;SCENE_DONE=null;f(null)}}
/* Dialogue overlay. lines: [[speaker,text]], banner: small caption. Resolves when closed. */
function playScene(banner,lines){return new Promise(res0=>{
  closeScene();const res=v=>{SCENE_DONE=null;res0(v)};SCENE_DONE=res0;
  const st=STORY[CID],m=MENTORS[CID],hero=heroOf(),first=hero.name.split(' ')[0];if(!st||!lines||!lines.length)return res();
  let el=$('#scene');if(!el){el=document.createElement('div');el.id='scene';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  let i=0,typing=null;
  const draw=()=>{const [who,raw]=lines[i],t=raw.replace(/\{h\}/g,first),isM=who==='m',sp=isM?m:hero;
    el.innerHTML=`<div class="sc-card"><p class="px sc-ban">${esc(banner)}</p><div class="sc-row ${isM?'':'me'}"><div class="sc-por">${heroSprite(sp)}</div><div class="sc-bub"><b class="px">${esc(isM?m.name:hero.name)}</b><div class="sc-txt">${lines.map(([,r])=>`<span class="ghost" aria-hidden="true">${esc(r.replace(/\{h\}/g,first))}</span>`).join('')}<p aria-live="polite"></p></div></div></div><div class="row sc-btns"><button class="btn px" data-k="skip">SKIP</button><button class="btn pri px" data-k="next">${i<lines.length-1?'NEXT':'CONTINUE'} ${PX.play}</button></div></div>`;
    const p=$('.sc-txt p',el);clearInterval(typing);
    if(PREF.mo==='reduce'){p.textContent=t;typing=null}
    else{let k=0;p.textContent='';typing=setInterval(()=>{k+=2;p.textContent=t.slice(0,k);if(k>=t.length){clearInterval(typing);typing=null}},16)}
    el.querySelector('[data-k=next]').focus()};
  const finish=()=>{clearInterval(typing);hideScene(el);res(true)};
  el.onclick=e=>{const b=e.target.closest('[data-k]');
    if(b&&b.dataset.k==='skip'){fx('tap');finish();return}
    if(typing){clearInterval(typing);typing=null;const [,raw]=lines[i];$('.sc-txt p',el).textContent=raw.replace(/\{h\}/g,first);return}
    if(b||e.target.closest('.sc-card')){fx('tap');if(i<lines.length-1){i++;draw()}else finish()}};
  el.onkeydown=e=>{if(e.key==='Escape')finish()};
  draw();showScene(el);
})}

/* Hero picker. Resolves with the chosen id. */
function pickHero(){return new Promise(res0=>{
  closeScene();const res=v=>{SCENE_DONE=null;res0(v)};SCENE_DONE=res0;
  let el=$('#scene');if(!el){el=document.createElement('div');el.id='scene';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  const cur=heroId()||HEROES[0].id;let sel=cur;
  const draw=()=>{el.innerHTML=`<div class="sc-card pick"><p class="px sc-ban">CHOOSE YOUR APPRENTICE</p><div class="heroes">${HEROES.map(h=>`<button class="hcard-p${h.id===sel?' on':''}" data-h="${h.id}" aria-pressed="${h.id===sel}">${heroSprite(h,'big')}<b>${esc(h.name)}</b><small>${esc(h.role)}</small></button>`).join('')}</div><div class="motto">${HEROES.map(h=>`<p class="${h.id===sel?'':'ghost'}"${h.id===sel?'':' aria-hidden="true"'}>“${esc(h.motto)}”</p>`).join('')}</div><div class="row sc-btns"><button class="btn pri px" data-k="go">BEGIN ${PX.play}</button></div></div>`;
    el.querySelector('[data-k=go]').focus()};
  el.onclick=e=>{const h=e.target.closest('[data-h]');if(h){sel=h.dataset.h;fx('tap');draw();return}
    if(e.target.closest('[data-k=go]')){setHero(sel);fx('ok');hideScene(el);res(sel)}};
  el.onkeydown=null;draw();showScene(el);
})}

/* Which scenes are due on the map, in order. */
function dueScenes(){
  const st=STORY[CID];if(!st)return [];const out=[];const W=WORLDS[CID]||[];
  if(!storySeen('pro')){out.push(['pro',st.title.toUpperCase(),st.pro]);
    // Returning players: don't replay every cleared world at once; those chapters stay in the story log.
    UNITS.filter(u=>u.ls.length&&unitDone(u)).forEach(u=>{markSeen('i'+u.n);markSeen('o'+u.n)})}
  UNITS.filter(u=>u.ls.length).forEach(u=>{const w=st.w[u.n-1];if(!w)return;const name=`WORLD ${u.n} · ${(W[u.n-1]||u.t).toUpperCase()}`;
    if(unitDone(u)&&!storySeen('o'+u.n)){if(!storySeen('i'+u.n))markSeen('i'+u.n);out.push(['o'+u.n,name+' · CLEAR',w[1]])}
    else if(!unitDone(u)&&unitOpen(u)&&u.ls.some(id=>open(id))&&!storySeen('i'+u.n))out.push(['i'+u.n,name,w[0]])});
  // Only the current (lowest) intro: later worlds introduce themselves when you reach them.
  let introShown=false;return out.filter(([k])=>{if(k[0]!=='i')return true;if(introShown)return false;introShown=true;return true});
}
let STORY_BUSY=false;
async function storyCheck(delay){
  if(STORY_BUSY||!STORY[CID]||!$('.world'))return;STORY_BUSY=true;
  try{
    if(delay)await new Promise(r=>setTimeout(r,delay));
    if(!$('.world'))return;
    if(!heroId()){const h=await pickHero();if(!h)return;placeHeroes()}
    for(const [k,ban,lines] of dueScenes()){if(!$('.world'))break;const done=await playScene(ban,lines);if(done===null)break;markSeen(k)}
  }finally{STORY_BUSY=false}
}

/* The hero stands beside the current node and walks the path when a level unlocks. */
function heroPos(map,node){const a=(el=>{let x=0,y=0,e=el;while(e&&e!==map){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return {x,y,w:el.offsetWidth,h:el.offsetHeight}})(node);
  const right=!!node.closest('.mrow.r'),H=35;return {x:Math.round(right?a.x+a.w-14:a.x-16),y:Math.round(a.y+a.h-H+8)}}
function placeHeroes(){document.querySelectorAll('.world .map').forEach(placeHero)}
function placeHero(map){
  if(!heroId())return;const nx=nextLesson(),node=map.querySelector(`.mn[data-id="${nx}"]`);let el=$('.mhero',map);
  if(!node){if(el)el.remove();return}
  if(!el){el=document.createElement('span');el.className='mhero';el.setAttribute('aria-hidden','true');map.appendChild(el)}
  el.innerHTML=heroSprite(heroOf());if(el.dataset.walking)return;const p=heroPos(map,node);el.style.transform=`translate(${p.x}px,${p.y}px)`;
}
function walkHero(fromId,toId){
  const to=document.querySelector(`.mn[data-id="${toId}"]`),from=document.querySelector(`.mn[data-id="${fromId}"]`);if(!to||!heroId())return;
  const map=to.closest('.map');if(!map||!from||from.closest('.map')!==map){placeHero(map);return}
  placeHero(map);const el=$('.mhero',map);if(!el||PREF.mo==='reduce'||!el.animate)return;
  const a=heroPos(map,from),b=heroPos(map,to),my=Math.round((a.y+b.y)/2);
  el.dataset.walking='1';el.classList.add('walk');
  const k=[[a.x,a.y],[a.x,my],[b.x,my],[b.x,b.y]].map(([x,y])=>({transform:`translate(${x}px,${y}px)`}));
  const an=el.animate(k,{duration:1100,easing:'steps(22,end)',fill:'forwards'});
  an.onfinish=()=>{delete el.dataset.walking;el.classList.remove('walk');el.style.transform=`translate(${b.x}px,${b.y}px)`;an.cancel();placeHero(map)};
}

/* Story view: hero, change button, replay any scene already seen. */
function storyView(){const st=STORY[CID],W=WORLDS[CID]||[],h=heroOf();if(!st)return `<section class="band wrap"><a class="back" href="#${CID}">← Back to map</a><p>No story for this course yet.</p></section>`;
  const rows=[['pro','Prologue',st.pro]].concat(UNITS.flatMap(u=>{const w=st.w[u.n-1];if(!w)return [];const n=`World ${u.n} · ${W[u.n-1]||u.t}`;return [['i'+u.n,n,w[0]],['o'+u.n,n+' · clear',w[1]]]}));
  return `<section class="band wrap"><a class="back" href="#${CID}">← Back to map</a><p class="kick">${esc(M.name)}</p><h1 class="px st-h">${esc(st.title.toUpperCase())}</h1>
  <div class="hcard st-me">${heroSprite(h,'big')}<div><b>${esc(h.name)}</b><small>${esc(h.role)} · “${esc(h.motto)}”</small><button class="btn px" id="chg">CHANGE</button></div></div>
  <p class="sec px">CHAPTERS</p><ol class="chap">${rows.map(([k,n])=>{const s=storySeen(k);return `<li><button class="btn${s?'':' dis'}" data-k="${k}" ${s?'':'disabled'}>${s?PX.play:PX.lock}<span>${esc(n)}</span></button></li>`}).join('')}</ol></section>`}
function mountStory(){const st=STORY[CID];if(!st)return;const W=WORLDS[CID]||[];
  const c=$('#chg');if(c)c.onclick=async()=>{await pickHero();$('#app').innerHTML=storyView();mountStory()};
  document.querySelectorAll('.chap [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='pro')return playScene(st.title.toUpperCase(),st.pro);
    const n=+k.slice(1),w=st.w[n-1];playScene(`WORLD ${n} · ${(W[n-1]||'').toUpperCase()}`,k[0]==='i'?w[0]:w[1])})}
