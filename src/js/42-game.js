/* ---------- prefs, sound, haptics ---------- */
const PREF=Object.assign({ts:1,snd:true,hap:true,mo:'full',th:'dark'},(()=>{try{return JSON.parse(localStorage.getItem('sl-prefs')||'{}')}catch(e){return {}}})());
const ZOOMS=[.92,1,1.12,1.25],ZN=['S','M','L','XL'];
const THQ=window.matchMedia?matchMedia('(prefers-color-scheme: light)'):null;
function themeNow(){return PREF.th==='system'?(THQ&&THQ.matches?'light':'dark'):PREF.th==='light'?'light':'dark'}
function applyPrefs(){const r=document.documentElement;r.style.setProperty('--zoom',ZOOMS[PREF.ts]||1);r.dataset.motion=PREF.mo;const th=themeNow();r.dataset.theme=th;document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=th==='light'?'#f4efdf':'#121834')}
if(THQ&&THQ.addEventListener)THQ.addEventListener('change',()=>{if(PREF.th==='system')applyPrefs()});
function savePrefs(){try{localStorage.setItem('sl-prefs',JSON.stringify(PREF))}catch(e){}applyPrefs()}
applyPrefs();
let AC=null;
function tone(seq){if(!PREF.snd||!seq)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();let t=AC.currentTime+.01;
  for(const [f,d,type='square',v=.05] of seq){if(f){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}t+=d}}catch(e){}}
const SFX={tap:[[880,.03,'square',.025]],ok:[[660,.07],[988,.13]],bad:[[196,.11,'sawtooth',.04],[147,.17,'sawtooth',.04]],clear:[[523,.09],[659,.09],[784,.09],[1047,.24]],level:[[392,.08],[523,.08],[659,.08],[784,.08],[1047,.08],[1319,.32]],star:[[1319,.07,'square',.035],[1760,.08,'square',.03]],unlock:[[784,.07],[1175,.16]],combo:[[988,.05],[1319,.1]],hint:[[440,.06,'triangle',.07],[554,.1,'triangle',.07]],step:[[1047,.025,'square',.02]]};
const HAP={tap:6,ok:18,bad:[35,45,35],clear:[20,40,20,40,70],level:[30,40,30,40,30,40,140],star:14,unlock:[18,30,24],combo:[10,25,10],hint:10,step:5};
const IOSN={bad:3,clear:2,level:3,unlock:2,combo:2};let IOSL=null,IOSLast=0;
function iosTap(){const t=Date.now();if(t-IOSLast<45)return;IOSLast=t;try{if(!IOSL){IOSL=document.createElement('label');IOSL.setAttribute('aria-hidden','true');IOSL.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;IOSL.appendChild(i);document.body.appendChild(IOSL)}IOSL.click()}catch(e){}}
function buzz(n){if(!PREF.hap)return;if(navigator.vibrate){try{navigator.vibrate(HAP[n]||0)}catch(e){}return}const k=IOSN[n]||1;for(let i=0;i<k;i++)setTimeout(iosTap,i*90)}
function fx(n){tone(SFX[n]);buzz(n)}
document.addEventListener('pointerdown',e=>{if(PREF.hap&&navigator.vibrate&&e.target.closest('.btn,.vbtn,.fsc,.opt,.csb,.csi,.keys button,.seg'))try{navigator.vibrate(5)}catch(e){}},{passive:true});
document.addEventListener('click',e=>{if(PREF.hap&&!navigator.vibrate&&e.isTrusted&&e.target.closest('.btn,.vbtn,.fsc,.csb,.csi,.keys button,.seg,.mn'))iosTap()},true);
function enter(){const a=$('#app');if(!a||PREF.mo==='reduce')return;a.classList.remove('enter');void a.offsetWidth;a.classList.add('enter')}
function rollNum(el,to,ms=650){if(!el)return;if(PREF.mo==='reduce'){el.textContent=to;return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- spaced review + mistake log ---------- */
const INTV=[1,3,7,21,60];
const addDays=(n,from)=>{const d=from?new Date(from+'T12:00'):new Date();d.setDate(d.getDate()+n);return dkey(d)};
function srsInit(){
  if(S.rev)return;S.rev={};S.miss=S.miss||[];S.mast=S.mast||0;
  for(const u of UNITS)for(const id of u.ls){if(S.done[id]!==1||!L[id].quiz)continue;L[id].quiz.forEach((_,i)=>{const r=S.quiz[id]&&S.quiz[id][i];S.rev[id+':'+i]=r&&!r.f?{d:today(),s:0}:{d:addDays(1+(i%3)),s:1}})}
  save();
}
function srsAdd(id,i,wrong){if(!S.rev)srsInit();const k=id+':'+i;if(wrong)S.rev[k]={d:addDays(1),s:0};else if(!S.rev[k])S.rev[k]={d:addDays(3),s:1}}
function logMiss(id,i,o){S.miss=S.miss||[];S.miss.push({l:id,i,o,t:Date.now()});if(S.miss.length>300)S.miss.splice(0,S.miss.length-300)}
function dueList(){srsInit();const t=today();return Object.entries(S.rev).filter(([k,v])=>{const [l,i]=k.split(':');return v.d<=t&&L[l]&&L[l].quiz&&L[l].quiz[+i]}).sort((a,b)=>a[1].d<b[1].d?-1:1).map(([k])=>k)}
function nextDue(){const ds=Object.values(S.rev||{}).map(v=>v.d).sort();return ds[0]||null}
const fmtDay=d=>{if(!d)return '';const t=today();if(d<=t)return T('today','azi');if(d===addDays(1))return T('tomorrow','mâine');const x=new Date(d+'T12:00');return x.toLocaleDateString(LOC,{weekday:'short',day:'numeric',month:'short'})};
function reviewCard(){
  srsInit();const due=dueList(),items=Object.keys(S.rev).length;
  if(!items)return `<div class="rq"><p class="px">${T('REVIEW QUEST','MISIUNEA DE RECAPITULARE')}</p><span>${T('Finish a level and its questions come back here on a schedule, so you remember them for the interview, not just today.','Termină un nivel și întrebările lui revin aici la intervale, ca să le ții minte la interviu, nu doar azi.')}</span></div>`;
  return `<div class="rq${due.length?' on':''}"><div><p class="px">${T('REVIEW QUEST','MISIUNEA DE RECAPITULARE')}</p><span>${due.length?T(`<b class="px">${due.length}</b> question${due.length>1?'s':''} due. Short and spaced: this is what makes it stick.`,`<b class="px">${due.length}</b> ${due.length>1?'întrebări de recapitulat':'întrebare de recapitulat'}. Scurt și la intervale: așa se fixează.`):T(`All caught up. Next review ${fmtDay(nextDue())}.`,`Ești la zi. Următoarea recapitulare: ${fmtDay(nextDue())}.`)}</span><small>${T(`${S.mast||0} mastered · ${items} in rotation`,`${S.mast||0} stăpânite · ${items} în rotație`)}</small></div>${due.length?`<a class="btn pri px" href="#${CID}-review">${T('REVIEW','RECAPITULEAZĂ')} ${PX.play}</a>`:''}</div>`;
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let RV=null;
function reviewView(){return `<section class="band wrap"><a class="back" href="#${CID}">${T('← Back to map','← Înapoi la hartă')}</a><p class="kick">${esc(M.name)} · ${T('spaced review','recapitulare la intervale')}</p><h1>${T('Review quest','Recapitulare')}</h1><div id="rv"></div></section>`}
function mountReview(){
  const due=dueList().slice(0,15);RV={q:shuffle(due),i:0,ok:0,xp:0,combo:0};const el=$('#rv');
  if(!due.length){el.innerHTML=`<div class="part"><p>${T('Nothing due. Next review','Nimic de recapitulat. Următoarea recapitulare:')} ${fmtDay(nextDue())||T('after your next level','după următorul nivel')}.</p><a class="btn pri px" href="#${CID}">${T('MAP','HARTA')}</a></div>`;return}
  function draw(){
    if(RV.i>=RV.q.length){fx('clear');el.innerHTML=`<div class="part rvdone"><p class="px cele-title">${T('REVIEW CLEAR!','RECAPITULARE GATA!')}</p><p class="px cele-xp">+<span id="rvx">0</span> XP</p><p>${T(`${RV.ok} of ${RV.q.length} right on the first try. Right answers come back later and later; misses come back tomorrow.`,`${RV.ok} din ${RV.q.length} corecte din prima. Răspunsurile corecte revin din ce în ce mai rar; greșelile revin mâine.`)}</p><div class="row"><a class="btn pri px" href="#${CID}">${T('MAP','HARTA')} ${PX.play}</a><a class="btn px" href="#${CID}-stats">${T('STATS','STATISTICI')}</a></div></div>`;rollNum($('#rvx'),RV.xp);return}
    const k=RV.q[RV.i],[lid,qi]=k.split(':'),q=L[lid].quiz[+qi],ord=shuffle(q.o.map((_,j)=>j));
    el.innerHTML=`<div class="rvh"><span class="px">${RV.i+1} / ${RV.q.length}</span><div class="segbar sm">${RV.q.map((_,j)=>`<i class="${j<RV.i?'f':''}"></i>`).join('')}</div></div><div class="part q"><p class="rvsrc">${T('From:','Din:')} <a href="${lh(lid)}">${esc(L[lid].t)}</a></p><p>${esc(q.q)}</p>${q.c?K(q.c):''}<div class="opts">${ord.map((j,n)=>`<button class="opt" data-o="${j}"><span class="k">${"ABCDEF"[n]}</span><span>${esc(q.o[j][0])}</span></button>`).join('')}</div><div class="fbx"></div></div>`;
    el.querySelector('.opts').onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const j=+b.dataset.o,good=!!q.o[j][1],r=S.rev[k]||{s:0};
      el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(q.o[+x.dataset.o][1])x.classList.add('good')});
      if(good){RV.ok++;RV.combo++;r.s++;if(r.s>=INTV.length){delete S.rev[k];S.mast=(S.mast||0)+1}else{r.d=addDays(INTV[r.s]);S.rev[k]=r}addXP(5,true);RV.xp+=5;fx(RV.combo>=3?'combo':'ok');if(RV.combo>=3)toast(T('COMBO x','COMBO x')+RV.combo)}
      else{RV.combo=0;b.classList.add('bad','shake');S.rev[k]={d:addDays(1),s:0};logMiss(lid,+qi,j);fx('bad')}
      save();const cj=q.o.findIndex(o=>o[1]);
      $('.fbx',el).innerHTML=`<p class="fb ${good?'good':'bad'}"><b>${good?T('Correct.','Corect.'):T('Not quite.','Nu chiar.')}</b> ${esc(good?q.o[j][2]:q.o[j][2]+T(' The right answer: ',' Răspunsul corect: ')+q.o[cj][0]+'. '+q.o[cj][2])}</p><p class="rvnext">${good?(S.rev[k]?T(`Comes back ${fmtDay(S.rev[k].d)}.`,`Revine ${fmtDay(S.rev[k].d)}.`):T('Mastered: it leaves the rotation.','Stăpânită: iese din rotație.')):T('Comes back tomorrow.','Revine mâine.')}</p><div class="row"><button class="btn pri px" id="rvn">${RV.i+1<RV.q.length?T('NEXT','ÎNAINTE'):T('FINISH','GATA')} ${PX.play}</button></div>`;
      $('#rvn').onclick=()=>{RV.i++;draw();window.scrollTo({top:0,behavior:PREF.mo==='reduce'?'auto':'smooth'})};$('#rvn').focus({preventScroll:true})};
  }
  draw();
}

/* ---------- stats ---------- */
function statsView(){
  srsInit();const built=UNITS.flatMap(u=>u.ls),lv=levelOf(S.xp);
  let fq=0,fok=0;for(const id of built)for(const [i,r] of Object.entries(S.quiz[id]||{})){fq++;if(r.f)fok++}
  const acc=fq?Math.round(fok/fq*100):null,stars=built.reduce((a,id)=>a+starsOf(id),0);
  const days=range(14,i=>addDays(i-13)),mx=Math.max(GOAL,...days.map(d=>S.days[d]||0));
  let h=`<section class="band wrap"><a class="back" href="#${CID}">${T('← Back to map','← Înapoi la hartă')}</a><p class="kick">${esc(M.name)} · ${T('how you\'re doing','cum stai')}</p><h1>${T('Stats','Statistici')}</h1>
  <div class="sgrid"><span><b class="px">LV ${lv.L}</b><small>${S.xp} ${T('XP total','XP în total')}</small></span><span><b class="px">${acc==null?'–':acc+'%'}</b><small>${T('first-try accuracy','corecte din prima')}</small></span><span><b class="px">${stars}/${built.length*3}</b><small>${T('stars','stele')}</small></span><span><b class="px">${streak()}</b><small>${T('day streak','zile la rând')}</small></span></div>
  <section class="part"><p class="plabel">${T(`XP, last 14 days · goal ${GOAL}`,`XP, ultimele 14 zile · obiectiv ${GOAL}`)}</p><div class="xpch">${days.map(d=>{const v=S.days[d]||0;return `<div title="${d}: ${v} XP"><i class="${v>=GOAL?'g':''}" style="height:${Math.round(v/mx*100)}%"></i><small>${new Date(d+'T12:00').getDate()}</small></div>`}).join('')}<span class="gl" style="bottom:calc(${Math.round(GOAL/mx*100)}% * .82 + 18px)"></span></div></section>`;
  h+=`<section class="part"><p class="plabel">${T('Worlds · first-try accuracy and stars','Lumi · corecte din prima și stele')}</p>${UNITS.filter(u=>u.ls.length).map(u=>{let q=0,ok=0;u.ls.forEach(id=>Object.values(S.quiz[id]||{}).forEach(r=>{q++;if(r.f)ok++}));const st=u.ls.reduce((a,id)=>a+starsOf(id),0),a=q?Math.round(ok/q*100):null;return `<div class="wrow"><div><b>${esc(((WORLDS[CID]||[])[u.n-1]||u.t))}</b><small>${u.ls.filter(x=>S.done[x]).length}/${u.ls.length} ${T('levels','niveluri')} · ${st}/${u.ls.length*3} ${T('stars','stele')}</small></div><div class="acc"><div class="segbar sm">${range(10,i=>`<i class="${a!=null&&i<Math.round(a/10)?'f':''}"></i>`).join('')}</div><small>${a==null?T('not started','neînceput'):a+'%'}</small></div></div>`}).join('')}</section>`;
  const cnt={};for(const id of built)for(const r of Object.values(S.quiz[id]||{}))if(!r.f)cnt[id]=(cnt[id]||0)+1;for(const m of S.miss||[])if(L[m.l])cnt[m.l]=(cnt[m.l]||0)+1;
  const weak=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5);
  h+=`<section class="part"><p class="plabel">${T('Weak spots · most misses','Puncte slabe · cele mai multe greșeli')}</p>${weak.length?`<ol class="weak">${weak.map(([id,n])=>`<li><a href="${lh(id)}">${esc(L[id].t)}</a><span class="px">${T(`${n} miss${n>1?'es':''}`,`${n} ${n>1?'greșeli':'greșeală'}`)}</span></li>`).join('')}</ol><p class="meta">${T('Misses already sit in your review quest. Rereading the concept card of your top weak spot is the best 10 minutes you can spend.','Greșelile sunt deja în recapitulare. Recitirea conceptului de la primul punct slab e cel mai bun mod de a folosi 10 minute.')}</p>`:`<p class="meta">${T('No misses yet. They show up here as you go.','Încă nicio greșeală. Apar aici pe parcurs.')}</p>`}</section>`;
  const recent=(S.miss||[]).slice(-12).reverse().filter(m=>L[m.l]&&L[m.l].quiz&&L[m.l].quiz[m.i]);
  h+=`<section class="part"><p class="plabel">${T('Mistake log · latest first','Jurnalul greșelilor · cele mai noi primele')}</p>${recent.length?recent.map(m=>{const q=L[m.l].quiz[m.i],cj=q.o.findIndex(o=>o[1]),w=q.o[m.o];return `<details class="mk"><summary><span>${esc(q.q)}</span><small>${esc(L[m.l].t)} · ${new Date(m.t).toLocaleDateString(LOC,{day:'numeric',month:'short'})}</small></summary><p class="fb bad"><b>${T('You picked:','Ai ales:')}</b> ${esc(w?w[0]:'?')}. ${esc(w?w[2]:'')}</p><p class="fb good"><b>${T('Right:','Corect:')}</b> ${esc(q.o[cj][0])}. ${esc(q.o[cj][2])}</p></details>`}).join(''):`<p class="meta">${T('Every wrong answer from quizzes and reviews lands here, with why it was wrong.','Fiecare răspuns greșit din quizuri și recapitulări ajunge aici, cu explicația.')}</p>`}</section>`;
  const items=Object.values(S.rev||{}),learn=items.filter(v=>v.s<=1).length,grow=items.length-learn;
  h+=`<section class="part"><p class="plabel">${T('Memory','Memorie')}</p><div class="sgrid three"><span><b class="px">${learn}</b><small>${T('learning','în învățare')}</small></span><span><b class="px">${grow}</b><small>${T('getting solid','se consolidează')}</small></span><span><b class="px">${S.mast||0}</b><small>${T('mastered','stăpânite')}</small></span></div><p class="meta">${T(`${dueList().length} due today. A question is mastered after five correct reviews spread over about three months.`,`${dueList().length} de recapitulat azi. O întrebare e stăpânită după cinci recapitulări corecte, pe parcursul a circa trei luni.`)}</p></section>`;
  const ps=Object.keys(P||{}).filter(pid=>UNITS.some(u=>u.ls.some(id=>L[id].prob===pid)));
  if(ps.length)h+=`<section class="part"><p class="plabel">${T(esc(M.probWord)+'s',CID==='dsa'?'Probleme':'Exerciții')}</p>${ps.map(pid=>{const s=S.solved[pid],iv=S.iv&&S.iv[pid];const t=iv&&iv.end?fmtClock(iv.end-iv.start):null;return `<div class="wrow"><div><b>${esc(P[pid].t)}</b><small>${s?(s.v==='tests'?T('all tests pass','toate testele trec'):s.v?T('confirmed by the coach','confirmat de antrenor'):T('self-checked','autoverificat')):T('not solved','nerezolvat')} · ${T(`${S.hints[pid]||0} hint${(S.hints[pid]||0)===1?'':'s'}`,`${S.hints[pid]||0} ${(S.hints[pid]||0)===1?'indiciu':'indicii'}`)}${t?T(' · interview time ',' · timp de interviu ')+t:''}</small></div><span class="px ${s?'okc':''}">${s?'✓':'–'}</span></div>`}).join('')}</section>`;
  return h+`</section>`;
}
function mountStats(){}

/* ---------- interview mode ---------- */
const fmtClock=ms=>{const s=Math.max(0,Math.round(ms/1000));return `${Math.floor(s/60)}:${pad(s%60)}`};
const PHASES=T(['Clarify','Example','Brute force','Optimize','Code','Test by hand'],['Clarifică','Exemplu','Brute force','Optimizează','Cod','Testează de mână']);
let IVT=null;
function mountInterview(el,pid){
  const ta=$('#code',el);if(!ta||M.kind!=='code'||P[pid].lang)return;
  const box=document.createElement('div');box.className='ivbox';const anchor=$('#appr',el);(anchor?anchor.previousElementSibling:ta).before(box);
  S.iv=S.iv||{};
  function draw(){const iv=S.iv[pid];clearInterval(IVT);
    if(!iv){box.innerHTML=`<div class="ivh"><div><p class="px">${T('INTERVIEW MODE','MOD INTERVIU')}</p><small>${T('45-minute clock and the six steps interviewers look for. Your time is saved.','Ceas de 45 de minute și cei șase pași urmăriți de intervievatori. Timpul tău se salvează.')}</small></div><button class="btn px" id="ivs">${T('START','START')} ${PX.play}</button></div>`;$('#ivs',box).onclick=()=>{S.iv[pid]={start:Date.now(),ph:[]};save();fx('unlock');draw()};return}
    const run=!iv.end;box.innerHTML=`<div class="ivh"><div><p class="px">${T('INTERVIEW','INTERVIU')} ${run?T('· LIVE','· ÎN DESFĂȘURARE'):T('· DONE','· GATA')}</p><b class="px ivc" id="ivc"></b></div>${run?`<button class="btn px" id="ivx">${T('STOP','STOP')}</button>`:`<button class="btn px" id="ivr">${T('RETRY','DIN NOU')}</button>`}</div><div class="ivp">${PHASES.map((p,i)=>`<button type="button" class="seg${iv.ph.includes(i)?' on':''}" data-i="${i}">${i+1}. ${p}</button>`).join('')}</div>`;
    const c=$('#ivc',box);const tick=()=>{const ms=(iv.end||Date.now())-iv.start,left=45*60000-ms;c.textContent=iv.end?T(`Solved in ${fmtClock(ms)}`,`Rezolvat în ${fmtClock(ms)}`):left>=0?fmtClock(left)+T(' left',' rămas'):'+'+fmtClock(-left)+T(' over',' peste');c.classList.toggle('over',left<0)};tick();if(run)IVT=setInterval(()=>{if(!document.body.contains(box)){clearInterval(IVT);return}tick()},1000);
    box.querySelector('.ivp').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;const i=+b.dataset.i,k=iv.ph.indexOf(i);if(k<0){iv.ph.push(i);fx('step')}else iv.ph.splice(k,1);save();b.classList.toggle('on')};
    const x=$('#ivx',box);if(x)x.onclick=()=>{delete S.iv[pid];save();draw()};
    const r=$('#ivr',box);if(r)r.onclick=()=>{S.iv[pid]={start:Date.now(),ph:[]};save();draw()};
  }
  draw();
  mountInterview.done=()=>{const iv=S.iv[pid];if(iv&&!iv.end){iv.end=Date.now();save();draw()}};
}

/* ---------- Kotlin in the browser via JetBrains' free Kotlin Playground compiler ---------- */
const KPG='https://api.kotlinlang.org';
async function kVersion(){try{const c=localStorage.getItem('sl-kver');if(c){const j=JSON.parse(c);if(Date.now()-j.t<7*864e5)return j.v}}catch(e){}
  try{const r=await fetch(KPG+'/versions');const a=await r.json();const st=a.filter(x=>x.latestStable);const v=(st[st.length-1]||a[a.length-1]).version;localStorage.setItem('sl-kver',JSON.stringify({v,t:Date.now()}));return v}catch(e){return '2.1.0'}}
async function runPlayground(pid,code,mode){
  const test=KT[pid];if(!test)return {status:'error',message:T('No browser tests for this problem yet.','Încă nu există teste în browser pentru această problemă.')};
  const text=code+'\n\n'+KT._prelude+'\n'+test.replace('__ALL__',mode==='submit'?'true':'false');
  const t0=Date.now(),v=await kVersion();
  const r=await fetch(`${KPG}/api/${v}/compiler/run`,{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({args:'',files:[{name:'File.kt',text,publicId:''}],confType:'java'})});
  if(!r.ok)return {status:'error',message:T('The Kotlin Playground server answered ','Serverul Kotlin Playground a răspuns ')+r.status+T('. Try again in a minute.','. Încearcă din nou peste un minut.')};
  const d=await r.json(),ms=Date.now()-t0;
  const errs=[].concat(...Object.values(d.errors||{})).filter(e=>e.severity==='ERROR');
  const userLines=code.split('\n').length;
  if(errs.length)return {status:'compile_error',message:errs.map(e=>{const ln=e.interval&&e.interval.start?e.interval.start.line+1:null;return (ln&&ln<=userLines?T(`line ${ln}: `,`linia ${ln}: `):ln?T('(test file) ','(fișierul de test) '):'')+e.message}).join('\n')};
  const raw=String(d.text||'').replace(/<\/?(outStream|errStream)>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  const tests=[],out=[];
  for(const line of raw.split('\n')){if(line.startsWith('@@T\t')){const f=line.split('\t');tests.push({name:f[1],visible:f[2]==='true',status:f[3],ms:+f[4],input:f[5],expected:f[6],got:f[7]||null,error:f[8]||null})}else if(line.trim())out.push(line)}
  if(d.exception){const ex=d.exception,msg=(ex.fullName||'')+(ex.message?': '+ex.message:'');
    if(!tests.length)return {status:'error',message:/Timeout|time limit|interrupt/i.test(msg)?T('Took too long on the Playground server (about 10 s for all tests). Probably too slow, or an infinite loop.','A durat prea mult pe serverul Playground (circa 10 s pentru toate testele). Probabil prea lent, sau o buclă infinită.'):T('Crashed: ','S-a oprit cu eroare: ')+msg,stdout:out.join('\n')};
    tests.push({name:T('next test','testul următor'),visible:true,status:'error',ms:null,input:'',expected:'',got:null,error:msg})}
  const passed=tests.filter(t=>t.status==='pass').length,ff=tests.find(t=>t.status!=='pass');
  return {status:'done',compileMs:ms,runMs:tests.reduce((a,t)=>a+(t.ms||0),0),stdout:out.join('\n').slice(0,4000),result:{status:'ok',passed,total:tests.length,tests,firstFail:ff||null},via:'playground'};
}

/* ---------- settings + backup ---------- */
const BKEYS=k=>/^(dsa|sdv)-|^line-|^sl-(prefs|lastbackup|seen-setup|lang|hero)$/.test(k);
function backupJSON(){const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(BKEYS(k))data[k]=localStorage.getItem(k)}return JSON.stringify({app:'study-line',v:1,at:new Date().toISOString(),data})}
function lastBackup(){try{return +localStorage.getItem('sl-lastbackup')||0}catch(e){return 0}}
function needBackup(){const any=Object.keys(S.done||{}).length>0;return any&&Date.now()-lastBackup()>7*864e5}
function settingsView(){
  return `<section class="band wrap"><a class="back" href="#${CID}">${T('← Back to map','← Înapoi la hartă')}</a><p class="kick">Study Line</p><h1>${T('Settings','Setări')}</h1>
  <section class="part"><p class="plabel">${T('Language','Limba')}</p><div class="segs" id="lang">${[['system',T('System','Sistem')],['en','English'],['ro','Română']].map(([v,n])=>`<button type="button" class="seg${LANG_PREF===v?' on':''}" data-v="${v}">${n}</button>`).join('')}</div><p class="meta">${T('System follows your phone\'s language. Technical terms and code stay in English either way; anything not translated yet shows in English.','Sistem urmează limba telefonului. Termenii tehnici și codul rămân în engleză oricum; ce nu e tradus încă apare în engleză.')}</p></section>
  <section class="part"><p class="plabel">${T('Theme','Temă')}</p><div class="segs" id="th">${[['system',T('System','Sistem')],['dark',T('Dark','Întunecată')],['light',T('Light','Luminoasă')]].map(([v,n])=>`<button type="button" class="seg${PREF.th===v?' on':''}" data-v="${v}">${n}</button>`).join('')}</div><p class="meta">${T('System follows your phone\'s light or dark mode.','Sistem urmează modul luminos sau întunecat al telefonului.')}</p></section>
  <section class="part"><p class="plabel">${T('Text size','Dimensiunea textului')}</p><div class="segs" id="ts">${ZN.map((n,i)=>`<button type="button" class="seg${PREF.ts===i?' on':''}" data-v="${i}">${n}</button>`).join('')}</div><p class="meta">${T('Scales everything inside the app, lessons and map included.','Scalează tot ce e în aplicație, inclusiv lecțiile și harta.')}</p></section>
  <section class="part"><p class="plabel">${T('Feel','Senzație')}</p>
   <label class="tg"><span><b>${T('Sound effects','Efecte sonore')}</b><small>${T('8-bit blips for answers, stars and level ups','Sunete 8-bit pentru răspunsuri, stele și niveluri noi')}</small></span><input type="checkbox" id="snd" ${PREF.snd?'checked':''}><i></i></label>
   <label class="tg"><span><b>${T('Haptics','Vibrații')}</b><small>${T('Taps and results. Android: full patterns. iPhone (iOS 18+): a single system tap, repeated for big moments.','La atingeri și rezultate. Android: tipare complete. iPhone (iOS 18+): o atingere de sistem, repetată la momentele importante.')}</small></span><input type="checkbox" id="hap" ${PREF.hap?'checked':''}><i></i></label>
   <label class="tg"><span><b>${T('Reduce motion','Reduce animațiile')}</b><small>${T('Turns off bouncing, pops and transitions','Oprește sărituri, efecte și tranziții')}</small></span><input type="checkbox" id="mo" ${PREF.mo==='reduce'?'checked':''}><i></i></label></section>
  <section class="part"><p class="plabel">${T('Your progress','Progresul tău')}</p><p id="pst" class="meta">${T('Checking storage…','Verific spațiul de stocare…')}</p>
   <div class="row"><button class="btn pri px" id="exp">${T('EXPORT BACKUP','EXPORTĂ BACKUP')}</button><button class="btn px" id="imp">${T('IMPORT','IMPORTĂ')}</button><input type="file" id="impf" accept="application/json,.json" hidden></div>
   <p class="meta" id="bst">${lastBackup()?T('Last backup: ','Ultimul backup: ')+new Date(lastBackup()).toLocaleString(LOC):T('No backup yet.','Niciun backup încă.')} ${T('The file holds both courses, your code drafts and settings. It never holds your server token.','Fișierul conține ambele cursuri, ciornele de cod și setările. Nu conține niciodată tokenul serverului.')}</p><div id="impc"></div></section>
  <section class="part"><p class="plabel">${T('Server','Server')}</p><p class="meta"><span data-sync>${esc(SYNC)}</span>. ${T('Without a server: lessons, quizzes, review and the Kotlin tests (online, via JetBrains\' free Kotlin Playground) all work. The AI coach and cross-device sync need it.','Fără server funcționează lecțiile, quizurile, recapitularea și testele Kotlin (online, prin Kotlin Playground, gratuit, de la JetBrains). Antrenorul AI și sincronizarea între dispozitive au nevoie de server.')}</p><a class="btn px" href="#setup">${T('SERVER SETTINGS','SETĂRI SERVER')}</a></section><p class="meta" id="ver"></p></section>`;
}
async function storageStatus(){const el=$('#pst');if(!el)return;
  if(!navigator.storage||!navigator.storage.persisted){el.textContent=T('This browser cannot protect storage. Export a backup now and then.','Acest browser nu poate proteja datele. Exportă din când în când un backup.');return}
  const p=await navigator.storage.persisted();
  el.innerHTML=p?T('<b style="color:var(--ok)">Protected.</b> The browser will not delete your progress to free space.','<b style="color:var(--ok)">Protejat.</b> Browserul nu-ți va șterge progresul ca să elibereze spațiu.'):T('<b style="color:var(--bad)">Not protected yet.</b> The browser may clear it when the phone is low on space.','<b style="color:var(--bad)">Încă neprotejat.</b> Browserul îl poate șterge când telefonul rămâne fără spațiu.')+` <button class="btn px" id="prot" style="margin-top:8px">${T('PROTECT','PROTEJEAZĂ')}</button>`;
  const b=$('#prot');if(b)b.onclick=async()=>{const ok=await navigator.storage.persist();toast(ok?T('Storage protected','Date protejate'):T('The browser said no. Install the app, then try again','Browserul a refuzat. Instalează aplicația, apoi încearcă din nou'));storageStatus()}}
function mountSettings(){
  if(window.caches)caches.keys().then(k=>{const v=k.filter(x=>/^sl-v\d+$/.test(x)).sort().pop();const e=$('#ver');if(e&&v)e.textContent=T('Version ','Versiunea ')+v.slice(3)}).catch(()=>{});
  $('#lang').onclick=e=>{const b=e.target.closest('.seg');if(!b||b.dataset.v===LANG_PREF)return;fx('tap');setLang(b.dataset.v)};
  $('#th').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;PREF.th=b.dataset.v;savePrefs();fx('tap');document.querySelectorAll('#th .seg').forEach(x=>x.classList.toggle('on',x===b))};
  $('#ts').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;PREF.ts=+b.dataset.v;savePrefs();fx('tap');document.querySelectorAll('#ts .seg').forEach(x=>x.classList.toggle('on',x===b))};
  $('#snd').onchange=e=>{PREF.snd=e.target.checked;savePrefs();fx('ok')};
  $('#hap').onchange=e=>{PREF.hap=e.target.checked;savePrefs();fx('ok')};
  $('#mo').onchange=e=>{PREF.mo=e.target.checked?'reduce':'full';savePrefs()};
  $('#exp').onclick=async()=>{const js=backupJSON(),name=`study-line-backup-${today()}.json`,file=new File([js],name,{type:'application/json'});
    let done=false;if(IN_CLAUDE){let dl=null;try{dl=await window.claude.use('downloads')}catch(e){}if(dl){try{await dl.save({filename:name,data:js});done=true}catch(e){toast(T('Backup not saved','Backup nesalvat'));return}}}
    if(!done&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:T('Study Line backup','Backup Study Line')});done=true}catch(e){if(e&&e.name==='AbortError')return}}
    if(!done&&IN_CLAUDE){toast(T('Downloads aren\'t available here: use the web app to back up','Descărcările nu sunt disponibile aici: folosește aplicația web pentru backup'));return}
    if(!done){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
    try{localStorage.setItem('sl-lastbackup',String(Date.now()))}catch(e){}$('#bst').firstChild.textContent=T('Last backup: ','Ultimul backup: ')+new Date().toLocaleString(LOC)+'.';fx('ok');toast(T('Backup saved','Backup salvat'))};
  $('#imp').onclick=()=>$('#impf').click();
  $('#impf').onchange=async e=>{const f=e.target.files[0];if(!f)return;const c=$('#impc');
    try{const j=JSON.parse(await f.text());if(j.app!=='study-line'||!j.data)throw 0;const ks=Object.keys(j.data).filter(BKEYS);
      const sum=id=>{try{const s=JSON.parse(j.data[id+'-v1']||'{}');return `${META[id].name}: ${Object.keys(s.done||{}).length} ${T('levels','niveluri')}, ${s.xp||0} XP`}catch(e){return ''}};
      c.innerHTML=`<div class="note"><b>${T('Backup from ','Backup din ')}${new Date(j.at).toLocaleString(LOC)}</b><br>${['dsa','sdv'].map(sum).filter(Boolean).join(' · ')}<br>${T('This replaces the progress on this device.','Asta înlocuiește progresul de pe acest dispozitiv.')}<div class="row" style="margin-top:10px"><button class="btn pri px" id="impy">${T('REPLACE','ÎNLOCUIEȘTE')}</button><button class="btn px" id="impn">${T('CANCEL','ANULEAZĂ')}</button></div></div>`;
      $('#impn').onclick=()=>{c.innerHTML='';e.target.value=''};
      $('#impy').onclick=()=>{for(const k of ks)localStorage.setItem(k,j.data[k]);fx('clear');toast(T('Progress restored','Progres restaurat'));UNITS=null;setTimeout(()=>{location.hash='#'+CID;location.reload()},500)};
    }catch(err){c.innerHTML=`<div class="note" style="border-color:var(--bad)">${T('That file is not a Study Line backup.','Fișierul nu e un backup Study Line.')}</div>`;fx('bad')}};
  storageStatus();
}
if(navigator.storage&&navigator.storage.persisted)navigator.storage.persisted().then(p=>{if(!p&&matchMedia('(display-mode: standalone)').matches)navigator.storage.persist()}).catch(()=>{});
function homeUnlock(){let u=null;try{u=JSON.parse(sessionStorage.getItem('sl-unlock')||'null');sessionStorage.removeItem('sl-unlock')}catch(e){}
  if(!u||u.c!==CID)return false;const n=u.to&&document.querySelector(`.mn[data-id="${u.to}"]`);if(n)n.scrollIntoView({block:'center'});if(PREF.mo==='reduce'){placeHeroes();return false}
  const seg=document.querySelector(`.mseg[data-a="${u.from}"]`);if(seg){seg.classList.add('draw');setTimeout(()=>fx('step'),300)}
  if(n){n.classList.add('unlocking');setTimeout(()=>{n.classList.remove('unlocking');n.classList.add('unlocked');fx('unlock')},1100)}
  if(u.from&&u.to)walkHero(u.from,u.to);return true}
