/* ---------- app shell: bottom tabs, Home overview, notes ---------- */
const CACC={dsa:'light-dark(#a35f00,#f5b041)',sdv:'light-dark(#2266c4,#5aa9ff)',sys:'light-dark(#5a45d8,#a594ff)'};
const SVGI=(d,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
/* Phosphor Icons (MIT): outline when idle, filled when selected, like iOS tab bars. */
const TICON={"dsa": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-r\"><path d=\"M200,152a31.84,31.84,0,0,0-19.53,6.68l-23.11-18A31.65,31.65,0,0,0,160,128c0-.74,0-1.48-.08-2.21l13.23-4.41A32,32,0,1,0,168,104c0,.74,0,1.48.08,2.21l-13.23,4.41A32,32,0,0,0,128,96a32.59,32.59,0,0,0-5.27.44L115.89,81A32,32,0,1,0,96,88a32.59,32.59,0,0,0,5.27-.44l6.84,15.4a31.92,31.92,0,0,0-8.57,39.64L73.83,165.44a32.06,32.06,0,1,0,10.63,12l25.71-22.84a31.91,31.91,0,0,0,37.36-1.24l23.11,18A31.65,31.65,0,0,0,168,184a32,32,0,1,0,32-32Zm0-64a16,16,0,1,1-16,16A16,16,0,0,1,200,88ZM80,56A16,16,0,1,1,96,72,16,16,0,0,1,80,56ZM56,208a16,16,0,1,1,16-16A16,16,0,0,1,56,208Zm56-80a16,16,0,1,1,16,16A16,16,0,0,1,112,128Zm88,72a16,16,0,1,1,16-16A16,16,0,0,1,200,200Z\"/></svg><svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M200,152a31.84,31.84,0,0,0-19.53,6.68l-23.11-18A31.65,31.65,0,0,0,160,128c0-.74,0-1.48-.08-2.21l13.23-4.41A32,32,0,1,0,168,104c0,.74,0,1.48.08,2.21l-13.23,4.41A32,32,0,0,0,128,96a32.59,32.59,0,0,0-5.27.44L115.89,81A32,32,0,1,0,96,88a32.59,32.59,0,0,0,5.27-.44l6.84,15.4a31.92,31.92,0,0,0-8.57,39.64L73.83,165.44a32.06,32.06,0,1,0,10.63,12l25.71-22.84a31.91,31.91,0,0,0,37.36-1.24l23.11,18A31.65,31.65,0,0,0,168,184a32,32,0,1,0,32-32Zm0-64a16,16,0,1,1-16,16A16,16,0,0,1,200,88ZM80,56A16,16,0,1,1,96,72,16,16,0,0,1,80,56ZM56,208a16,16,0,1,1,16-16A16,16,0,0,1,56,208Zm144-8a16,16,0,1,1,16-16A16,16,0,0,1,200,200Z\"/></svg>", "sdv": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-r\"><path d=\"M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z\"/></svg><svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16v-8h96v8a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM80,152H56a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm120,0H176a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM44.31,104,69.2,48H186.8l24.89,56Z\"/></svg>", "sys": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-r\"><path d=\"M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z\"/></svg><svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z\"/><path d=\"M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z\"/><path d=\"M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z\"/></svg>"};
const CICON={"dsa": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M200,152a31.84,31.84,0,0,0-19.53,6.68l-23.11-18A31.65,31.65,0,0,0,160,128c0-.74,0-1.48-.08-2.21l13.23-4.41A32,32,0,1,0,168,104c0,.74,0,1.48.08,2.21l-13.23,4.41A32,32,0,0,0,128,96a32.59,32.59,0,0,0-5.27.44L115.89,81A32,32,0,1,0,96,88a32.59,32.59,0,0,0,5.27-.44l6.84,15.4a31.92,31.92,0,0,0-8.57,39.64L73.83,165.44a32.06,32.06,0,1,0,10.63,12l25.71-22.84a31.91,31.91,0,0,0,37.36-1.24l23.11,18A31.65,31.65,0,0,0,168,184a32,32,0,1,0,32-32Zm0-64a16,16,0,1,1-16,16A16,16,0,0,1,200,88ZM80,56A16,16,0,1,1,96,72,16,16,0,0,1,80,56ZM56,208a16,16,0,1,1,16-16A16,16,0,0,1,56,208Zm144-8a16,16,0,1,1,16-16A16,16,0,0,1,200,200Z\"/></svg>", "sdv": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16v-8h96v8a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM80,152H56a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm120,0H176a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM44.31,104,69.2,48H186.8l24.89,56Z\"/></svg>", "sys": "<svg viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\" class=\"ic-f\"><path d=\"M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z\"/><path d=\"M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z\"/><path d=\"M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z\"/></svg>"};
const IC2={plus:PH.plus,search:PH.search,pin:PH.pin,trash:PH.trash,back:PH.back,link:PH.link,chev:PH.chev,note:PH.note,arrow:PH.arrow,cal:PH.cal};

/* ----- which tab a screen belongs to, and how deep it is in that tab ----- */
function tabOf(h){h=h||'';
  if(h===''||h==='#'||h==='#home')return 'home';
  if(/^#note/.test(h))return 'notes';
  if(/^#(?:(?:dsa|sdv|sys)-)?settings$/.test(h))return 'settings';
  return 'course'}
function depthOf(h){h=h||'';
  if(/^#note-/.test(h))return 2;
  if(/^#(?:[a-z]+-)?drill-/.test(h))return 3;
  if(/^#[a-z]+-l-|^#(?:[a-z]+-)?(review|stats|drills|mock|story)$/.test(h))return 2;
  return 1}
const focusScreen=h=>/^#[a-z]+-l-|^#(?:[a-z]+-)?(review|mock|drill-[a-z]+)$|^#note-/.test(h||'');
const lastCourse=()=>{let c='dsa';try{c=localStorage.getItem('line-course')||'dsa'}catch(e){}return META[c]?c:'dsa'};
const TABLAST={};
function updTabs(){
  const bar=$('#tabs');if(!bar)return;const h=location.hash,tab=tabOf(h),c=tab==='course'?CID:lastCourse();
  if(!focusScreen(h))TABLAST[tab]=h||'#home';
  bar.querySelectorAll('.tab').forEach(a=>{const on=a.dataset.tab===tab;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const ct=$('#tabc');ct.querySelector('i').innerHTML=TICON[c];ct.querySelector('span').textContent=META[c].name;ct.style.setProperty('--tc',CACC[c]);ct.setAttribute('aria-label',META[c].name);
  const hide=focusScreen(h);document.body.classList.toggle('no-tabs',hide);$('#app').classList.toggle('has-tabs',!hide);
}
$('#tabs').addEventListener('click',e=>{const a=e.target.closest('.tab');if(!a)return;e.preventDefault();fx('tap');
  const t=a.dataset.tab,cur=tabOf(location.hash);
  const root={home:'#home',notes:'#notes',settings:'#settings',course:'#'+(cur==='course'?CID:lastCourse())}[t];
  let dest=t===cur?root:(TABLAST[t]&&tabOf(TABLAST[t])===t?TABLAST[t]:root);
  if(t==='course'&&cur!=='course'&&TABLAST.course){const m=TABLAST.course.match(/^#(dsa|sdv|sys)/);if(m&&m[1]!==lastCourse())dest=root}
  if(dest===location.hash||(dest==='#home'&&!location.hash)){window.scrollTo({top:0,behavior:PREF.mo==='reduce'?'auto':'smooth'});return}
  location.hash=dest});
if(LANG==='ro'){const sp=$$('#tabs .tab span');sp[0].textContent='Acasă';sp[2].textContent='Notițe';sp[3].textContent='Setări';$('#tabs').setAttribute('aria-label','Navigare')}

/* ----- data across all courses ----- */
const stOf=c=>{if(c===CID&&UNITS)return S;const st=blank();try{Object.assign(st,JSON.parse(localStorage.getItem(c+'-v1')||'{}'))}catch(e){}return st};
function csum(c){
  const st=stOf(c),C=META[c].C,ls=C.UNITS.flatMap(u=>u.ls),dn=ls.filter(x=>st.done[x]).length,nx=ls.find(x=>!st.done[x])||null,t=today();
  const due=Object.entries(st.rev||{}).filter(([k,v])=>{const [l,i]=k.split(':');return v&&v.d<=t&&C.L[l]&&C.L[l].quiz&&C.L[l].quiz[+i]}).length;
  return {c,st,C,n:ls.length,dn,pct:ls.length?Math.round(dn/ls.length*100):0,nx,u:nx&&C.UNITS.find(u=>u.ls.includes(nx)),due,xp:st.xp||0,started:dn>0||(st.xp||0)>0};
}
function allDays(){const d={};for(const c in META){const st=stOf(c);for(const k in st.days||{})d[k]=(d[k]||0)+(st.days[k]||0)}return d}
function streakAll(days){let n=0;const d=new Date();if(!(days[dkey(d)]>0))d.setDate(d.getDate()-1);while(days[dkey(d)]>0){n++;d.setDate(d.getDate()-1)}return n}
function stats(){updTabs()}

/* ----- bottom sheet (course picker and friends) ----- */
function sheetUp(html,onClick){
  let el=$('#bsh');if(!el){el=document.createElement('div');el.id='bsh';el.className='bsh';el.innerHTML=`<div class="bsh-bg"></div><div class="bsh-p" role="dialog" aria-modal="true"><i class="bsh-h" aria-hidden="true"></i><button type="button" class="ibtn bsh-x" aria-label="${T('Close','Închide')}">${PH.close}</button><div class="bsh-c"></div></div>`;document.body.appendChild(el)}
  $('.bsh-c',el).innerHTML=html;el.hidden=false;requestAnimationFrame(()=>el.classList.add('on'));
  const close=()=>{el.classList.remove('on');setTimeout(()=>{if(!el.classList.contains('on'))el.hidden=true},260);window.removeEventListener('hashchange',close)};
  $('.bsh-bg',el).onclick=close;$('.bsh-x',el).onclick=close;$('.bsh-c',el).onclick=e=>{const r=onClick&&onClick(e);if(r)close()};window.addEventListener('hashchange',close);
  return close;
}
function openCourseSheet(){
  const h=`<p class="bsh-t">${T('Courses','Cursuri')}</p>`+Object.keys(META).map(c=>{const s=csum(c);return `<button type="button" class="cs-row${c===CID?' on':''}" data-c="${c}" style="--cc:${CACC[c]}"><i class="cs-ic">${CICON[c]}</i><span><b>${esc(META[c].name)}</b><small>${esc(plainText(META[c].title))}</small></span><span class="cs-pc">${s.pct}%</span></button>`}).join('');
  sheetUp(h,e=>{const b=e.target.closest('.cs-row');if(!b)return false;fx('tap');const c=b.dataset.c;if(c!==CID||tabOf(location.hash)!=='course'||parseHash().l)location.hash='#'+c;return true});
}
const plainText=t=>{const d=document.createElement('div');d.innerHTML=t;return d.textContent};

/* ----- Home tab ----- */
function homeTabView(){
  const days=allDays(),t=today(),tx=days[t]||0,xp=Object.keys(META).reduce((a,c)=>a+(stOf(c).xp||0),0),lv=levelOf(xp),str=streakAll(days),goal=60;
  const sums=Object.keys(META).map(csum),started=sums.filter(s=>s.started),fresh=sums.filter(s=>!s.started);
  const hr=new Date().getHours(),hello=hr<12?T('Good morning','Bună dimineața'):hr<18?T('Good afternoon','Bună ziua'):T('Good evening','Bună seara');
  const wk=range(7,i=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=dkey(d);return {k,v:days[k]||0,l:d.toLocaleDateString(LOC,{weekday:'narrow'}),tod:i===6}});
  const mx=Math.max(goal,...wk.map(x=>x.v)),wsum=wk.reduce((a,x)=>a+x.v,0);
  const C=2*Math.PI*40,gf=Math.min(1,tx/goal);
  let h=`<section class="band wrap hm"><header class="hm-h"><div><p class="hm-hi">${hello}</p><h1>Study Line</h1></div><div class="hm-pills"><span class="pill lvp" aria-label="${T(`Level ${lv.L}`,`Nivelul ${lv.L}`)}"><b>${T('Lv','Nv')} ${lv.L}</b><span class="xpm" aria-hidden="true"><i style="width:${Math.round(lv.rest/lv.need*100)}%"></i></span></span><span class="pill streak${str?' hot':''}" aria-label="${T(`${str} day streak`,`${str} zile la rând`)}">${PX.flame}<b>${str}</b></span></div></header>`;
  h+=`<div class="hcard today"><div class="td-ring" role="img" aria-label="${T(`Today: ${tx} of ${goal} XP`,`Azi: ${tx} din ${goal} XP`)}"><svg viewBox="0 0 96 96"><circle class="tr" cx="48" cy="48" r="40"/><circle class="fg" cx="48" cy="48" r="40" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${(C*(1-gf)).toFixed(1)}"/></svg><div class="in"><b>${Math.min(tx,999)}</b><small>/ ${goal} XP</small></div></div>
   <div class="td-r"><p class="td-cap">${tx>=goal?T('Daily goal done','Obiectivul zilei atins'):T('Today','Azi')}</p><p class="td-sub">${T(`Level ${lv.L} · ${lv.rest} / ${lv.need} XP to level ${lv.L+1}`,`Nivelul ${lv.L} · ${lv.rest} / ${lv.need} XP până la nivelul ${lv.L+1}`)}</p>
   <div class="wk" aria-label="${T(`Last 7 days: ${wsum} XP`,`Ultimele 7 zile: ${wsum} XP`)}">${wk.map(x=>`<span class="${x.tod?'tod':''}${x.v?' on':''}"><i style="height:${Math.max(x.v?10:4,Math.round(x.v/mx*100))}%"></i><small>${esc(x.l)}</small></span>`).join('')}</div><p class="td-foot">${T(`${wsum} XP this week`,`${wsum} XP săptămâna asta`)} · ${str?T(`${str} day streak`,`${str} ${str===1?'zi':'zile'} la rând`):T('Start a streak today','Începe o serie azi')}</p></div></div>`;
  const lc=csum(lastCourse()),cont=lc.started?lc:started[0];
  if(cont){h+=cont.nx?`<a class="hcard cont" href="#${cont.c}-l-${cont.nx}" style="--cc:${CACC[cont.c]}"><i class="cs-ic">${CICON[cont.c]}</i><div><p class="ct-cap">${T('Continue','Continuă')} · ${esc(META[cont.c].name)}</p><b>${esc(cont.C.L[cont.nx].t)}</b><small>${T('World','Lumea')} ${cont.u.n} · ${esc(cont.u.t)}</small></div><span class="ct-go">${IC2.arrow}</span></a>`:`<a class="hcard cont" href="#${cont.c}" style="--cc:${CACC[cont.c]}"><i class="cs-ic">${CICON[cont.c]}</i><div><p class="ct-cap">${esc(META[cont.c].name)}</p><b>${T('Course complete','Curs terminat')}</b><small>${T('Replay levels or keep your review going','Reia niveluri sau continuă recapitularea')}</small></div><span class="ct-go">${IC2.arrow}</span></a>`}
  const dueS=sums.filter(s=>s.due);
  if(dueS.length){const tot=dueS.reduce((a,s)=>a+s.due,0);h+=`<div class="hcard hrv"><div><p class="ct-cap">${T('Review','Recapitulare')}</p><b>${T(`${tot} question${tot>1?'s':''} due`,`${tot} ${tot>1?'întrebări':'întrebare'} de recapitulat`)}</b></div><div class="hrv-l">${dueS.map(s=>`<a class="chip2" href="#${s.c}-review" style="--cc:${CACC[s.c]}"><i></i>${esc(META[s.c].name)} <b>${s.due}</b></a>`).join('')}</div></div>`}
  const crow=s=>`<a class="crs" href="#${s.c}" data-c="${s.c}" style="--cc:${CACC[s.c]}"><i class="cs-ic">${CICON[s.c]}</i><div class="crs-m"><div class="crs-t"><b>${esc(META[s.c].name)}</b><span>${s.started?s.pct+'%':T('Not started','Neînceput')}</span></div><small>${esc(plainText(META[s.c].title))}</small>${s.started?`<div class="bar"><i style="width:0" data-w="${s.pct}%"></i></div><small class="crs-f">${s.dn}/${s.n} ${T('levels','niveluri')} · ${s.xp} XP</small>`:''}</div></a>`;
  if(started.length)h+=`<h2 class="hm-sec">${T('Your courses','Cursurile tale')}</h2><div class="crs-l crs-g">${started.map(crow).join('')}</div>`;
  if(fresh.length)h+=`<h2 class="hm-sec">${started.length?T('More to explore','Mai poți explora'):T('Pick a course','Alege un curs')}</h2><div class="crs-l crs-g">${fresh.map(crow).join('')}</div>`;
  const ns=notesAll().sort((a,b)=>b.up-a.up).slice(0,3);
  h+=`<h2 class="hm-sec">${T('Recent notes','Notițe recente')}${ns.length?`<a href="#notes">${T('All','Toate')}</a>`:''}</h2>${ns.length?`<div class="nl">${ns.map(n=>noteCard(n)).join('')}</div>`:`<a class="hcard nempty sm" href="#note-new"><i>${IC2.note}</i><span>${T('Jot down what you want to remember from a lesson.','Notează ce vrei să ții minte dintr-o lecție.')}</span></a>`}`;
  if(sums.some(s=>s.started)&&Date.now()-lastBackup()>7*864e5)h+=`<div class="nudge"><span>${T('Your progress and notes live only on this phone. Back them up.','Progresul și notițele tale sunt doar pe acest telefon. Fă o copie de rezervă.')}</span><a class="btn" href="#settings">${T('Back up','Fă backup')}</a></div>`;
  return h+`</section>`;
}
function mountHomeTab(){requestAnimationFrame(()=>requestAnimationFrame(()=>{document.querySelectorAll('.td-ring .fg').forEach(c=>c.style.strokeDashoffset=c.dataset.off);document.querySelectorAll('.bar i[data-w]').forEach(b=>b.style.width=b.dataset.w)}))}

/* ----- notes ----- */
let NOTES=null;
function notesAll(){if(!NOTES){try{NOTES=JSON.parse(localStorage.getItem('sl-notes')||'[]')}catch(e){NOTES=[]}if(!Array.isArray(NOTES))NOTES=[]}return NOTES}
function notesSave(){try{localStorage.setItem('sl-notes',JSON.stringify(NOTES))}catch(e){toast(T('Could not save: storage is full','Nu s-a putut salva: spațiul e plin'))}}
const noteGet=id=>notesAll().find(n=>n.id===id);
const fold=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function relTime(ms){const s=(Date.now()-ms)/1000,rt=new Intl.RelativeTimeFormat(LOC,{numeric:'auto'});
  if(s<60)return T('just now','acum');if(s<3600)return rt.format(-Math.round(s/60),'minute');if(s<86400)return rt.format(-Math.round(s/3600),'hour');if(s<7*86400)return rt.format(-Math.round(s/86400),'day');
  return new Date(ms).toLocaleDateString(LOC,{day:'numeric',month:'short',year:new Date(ms).getFullYear()===new Date().getFullYear()?undefined:'numeric'})}
const noteTitle=n=>(n.t||'').trim()||(n.b||'').trim().split('\n')[0].replace(/^[>\-*#\s"„“]+/,'').slice(0,80)||T('Untitled note','Notiță fără titlu');
const lessonName=(c,l)=>c&&l&&META[c]&&META[c].C.L[l]?META[c].C.L[l].t:'';
function hl(text,q){const e=esc(text);if(!q)return e;const f=fold(text),fq=fold(q);let out='',i=0,j;while((j=f.indexOf(fq,i))>=0&&fq){out+=esc(text.slice(i,j))+'<mark>'+esc(text.slice(j,j+fq.length))+'</mark>';i=j+fq.length}return i?out+esc(text.slice(i)):e}
function noteCard(n,q){const title=noteTitle(n),body=(n.t?(n.b||''):(n.b||'').split('\n').slice(1).join('\n')).replace(/^[>\-*]\s?/gm,'').replace(/\s+/g,' ').trim(),ln=lessonName(n.c,n.l);
  let pv=body;if(q){const k=fold(body).indexOf(fold(q));if(k>40)pv='…'+body.slice(k-30)}
  return `<a class="ncard" href="#note-${n.id}"${n.c?` style="--cc:${CACC[n.c]}"`:''}><div class="nc-h"><b>${hl(title,q)}</b>${n.pin?`<i class="nc-pin" aria-label="${T('Pinned','Fixată')}">${PH.pinf}</i>`:''}</div>${pv?`<p>${hl(pv.slice(0,220),q)}</p>`:''}<div class="nc-f">${n.c?`<span class="nc-c">${esc(META[n.c].name)}</span>`:`<span class="nc-c gen">${T('General','Generală')}</span>`}${ln?`<span class="nc-l">${IC2.link}${esc(ln)}</span>`:''}<span class="nc-d">${relTime(n.up)}</span></div></a>`}
const NF={q:'',c:'all'};
function notesView(){
  const all=notesAll(),cnt=c=>all.filter(n=>c==='all'?1:c==='gen'?!n.c:n.c===c).length;
  const chips=[['all',T('All','Toate')],...Object.keys(META).map(c=>[c,META[c].name]),['gen',T('General','Generale')]];
  return `<section class="band wrap nts"><header class="pg-h"><h1>${T('Notes','Notițe')}</h1>${all.length?`<span class="pg-n">${all.length}</span>`:''}</header>
  ${all.length?`<label class="nsr">${IC2.search}<input type="search" id="nq" placeholder="${T('Search notes','Caută în notițe')}" value="${esc(NF.q)}" enterkeyhint="search" autocomplete="off"></label>
  <div class="nch" role="tablist">${chips.map(([v,n])=>{const k=cnt(v);return (k||v==='all'||v===NF.c)?`<button type="button" class="seg2${NF.c===v?' on':''}" data-c="${v}" role="tab" aria-selected="${NF.c===v}"${CACC[v]?` style="--cc:${CACC[v]}"`:''}>${esc(n)}<small>${k}</small></button>`:''}).join('')}</div>`:''}
  <div id="nlist"></div></section>${all.length?`<a class="fab" href="#note-new" id="nfab" aria-label="${T('New note','Notiță nouă')}">${IC2.plus}<span>${T('New note','Notiță nouă')}</span></a>`:''}`;
}
function notesList(){
  const el=$('#nlist');if(!el)return;const all=notesAll(),q=NF.q.trim();
  if(!all.length){el.innerHTML=`<div class="nempty"><i>${IC2.note}</i><b>${T('No notes yet','Nicio notiță încă')}</b><p>${T('Keep what you want to remember: a definition, a trade-off, an interview answer. In a lesson, select text and tap Note, or use "Add a note" at the end.','Păstrează ce vrei să ții minte: o definiție, un compromis, un răspuns de interviu. Într-o lecție, selectează text și apasă Notează, sau folosește „Adaugă o notiță” de la final.')}</p><a class="btn pri" href="#note-new">${IC2.plus} ${T('New note','Notiță nouă')}</a></div>`;return}
  let ns=all.filter(n=>NF.c==='all'||(NF.c==='gen'?!n.c:n.c===NF.c));
  if(q){const fq=fold(q);ns=ns.filter(n=>fold(n.t+'\n'+n.b+'\n'+lessonName(n.c,n.l)).includes(fq))}
  ns.sort((a,b)=>(b.pin||0)-(a.pin||0)||b.up-a.up);
  if(!ns.length){el.innerHTML=`<p class="nnone">${q?T(`Nothing matches "${esc(q)}".`,`Nimic nu se potrivește cu „${esc(q)}”.`):T('No notes in this filter.','Nicio notiță în acest filtru.')}</p>`;return}
  const pin=ns.filter(n=>n.pin),rest=ns.filter(n=>!n.pin);
  el.innerHTML=(pin.length&&!q?`<p class="ngrp">${T('Pinned','Fixate')}</p><div class="nl">${pin.map(n=>noteCard(n)).join('')}</div>${rest.length?`<p class="ngrp">${T('Others','Celelalte')}</p>`:''}<div class="nl">${rest.map(n=>noteCard(n)).join('')}</div>`:`<div class="nl">${ns.map(n=>noteCard(n,q)).join('')}</div>`);
}
function mountNotes(){
  notesList();const q=$('#nq');if(q)q.oninput=()=>{NF.q=q.value;notesList()};
  const ch=$('.nch');if(ch)ch.onclick=e=>{const b=e.target.closest('.seg2');if(!b)return;fx('tap');NF.c=b.dataset.c;ch.querySelectorAll('.seg2').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});notesList()};
  const f=$('#nfab');if(f)f.href=NF.c!=='all'&&NF.c!=='gen'?'#note-new-'+NF.c:'#note-new';
}
/* Editor. A new note is only stored once it has text, so backing out of an empty one leaves nothing behind. */
let NED=null,NQUOTE=null,NSAVE=null;
function noteEditView(arg){
  let n=null;const m=arg.match(/^new(?:-(dsa|sdv|sys)(?:-([a-z0-9]+))?)?$/);
  if(m){const now=Date.now();n={id:'n'+now.toString(36)+Math.random().toString(36).slice(2,5),t:'',b:NQUOTE?NQUOTE+'\n\n':'',c:m[1]||'',l:m[2]&&META[m[1]].C.L[m[2]]?m[2]:'',pin:0,at:now,up:now,_new:1};NQUOTE=null}
  else n=noteGet(arg);
  if(!n)return `<section class="band wrap"><button type="button" class="back" data-nback>${IC2.back} ${T('Notes','Notițe')}</button><h1>${T('Note not found','Notița nu există')}</h1><p class="lead">${T('It may have been deleted.','Poate a fost ștearsă.')}</p></section>`;
  NED=n;
  return `<section class="band wrap ned"><div class="ned-bar"><button type="button" class="back" data-nback>${IC2.back} ${T('Notes','Notițe')}</button><span class="ned-st" id="nst" aria-live="polite"></span><button type="button" class="nib${n.pin?' on':''}" id="npin" aria-pressed="${!!n.pin}" aria-label="${T('Pin','Fixează')}">${n.pin?PH.pinf:PH.pin}</button><button type="button" class="nib" id="ndel" aria-label="${T('Delete','Șterge')}">${IC2.trash}</button></div>
  <textarea class="ned-t" id="nt" rows="1" placeholder="${T('Title','Titlu')}" maxlength="120" enterkeyhint="next" autocomplete="off" aria-label="${T('Title','Titlu')}">${esc(n.t)}</textarea>
  <div class="ned-meta"><button type="button" class="ned-tag" id="ntag"></button><span class="ned-date" id="ndate"></span></div>
  <textarea class="ned-b" id="nb" placeholder="${T('Start writing…','Începe să scrii…')}" autocapitalize="sentences" aria-label="${T('Note','Notiță')}">${esc(n.b)}</textarea></section>`;
}
function nlsRender(){
  const n=NED,b=$('#ntag'),d=$('#ndate');if(!b)return;
  const ln=lessonName(n.c,n.l);
  b.style.setProperty('--cc',n.c?CACC[n.c]:'var(--muted)');
  b.innerHTML=`<i class="dot"></i><span>${n.c?esc(META[n.c].name):T('General','Generală')}${ln?` · ${esc(ln)}`:''}</span>${IC2.chev}`;
  b.setAttribute('aria-label',T('Course and lesson: ','Curs și lecție: ')+b.textContent);
  if(d)d.textContent=n._new?'':T(`Edited ${relTime(n.up)}`,`Editată ${relTime(n.up)}`);
}
/* Course and lesson picker in a sheet: keeps the editor itself to a title and the text. */
function noteLinkSheet(){
  const n=NED;if(!n)return;
  const row=(v,label,sub,on,attr)=>`<button type="button" class="cs-row pk${on?' on':''}" ${attr}="${v}"${CACC[v]?` style="--cc:${CACC[v]}"`:' style="--cc:var(--muted)"'}><span><b>${esc(label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><i class="pk-ck">${on?PH.check:''}</i></button>`;
  let h=`<p class="bsh-t">${T('Course','Curs')}</p>`+row('',T('General','Generală'),T('Not tied to a course','Nelegată de un curs'),!n.c,'data-c')+Object.keys(META).map(c=>row(c,META[c].name,plainText(META[c].title),n.c===c,'data-c')).join('');
  if(n.c){const C=META[n.c].C;
    h+=`<p class="bsh-t bsh-t2">${T('Lesson','Lecție')}</p>${n.l?`<a class="ned-go" href="#${n.c}-l-${n.l}">${T('Open the linked lesson','Deschide lecția legată')} ${IC2.arrow}</a>`:''}`+row('',T('No lesson','Fără lecție'),'',!n.l,'data-l')+
    C.UNITS.filter(u=>u.ls.length).map(u=>`<p class="pk-grp">${esc((WORLDS[n.c]||[])[u.n-1]||u.t)}</p>`+u.ls.map(id=>row(id,C.L[id].t,'',n.l===id,'data-l')).join('')).join('')}
  sheetUp(h,e=>{const b=e.target.closest('.cs-row');if(!b)return !!e.target.closest('a');fx('tap');
    if(b.hasAttribute('data-c')){const c=b.dataset.c;if(c!==n.c){n.c=c;n.l=''}nTouch(true);nlsRender();setTimeout(noteLinkSheet,0);return false}
    n.l=b.dataset.l;nTouch(true);nlsRender();return true});
}
function nTouch(now){
  const n=NED;if(!n)return;const st=$('#nst');
  if(n._new&&!n.t.trim()&&!n.b.trim())return;
  if(st)st.textContent=T('Saving…','Se salvează…');
  clearTimeout(NSAVE);NSAVE=setTimeout(nPersist,now?0:350);
}
function nPersist(){
  const n=NED;if(!n)return;clearTimeout(NSAVE);if(n._new&&!n.t.trim()&&!n.b.trim())return;
  n.up=Date.now();
  if(n._new){delete n._new;notesAll().push(n);history.replaceState(null,'','#note-'+n.id);TABLAST.notes='#notes'}
  notesSave();const st=$('#nst');if(st){st.textContent=T('Saved','Salvat');clearTimeout(st._t);st._t=setTimeout(()=>{st.textContent=''},1500)}nlsRender();
}
function noteBack(){nPersist();if(NAVN>0)history.back();else location.hash='#notes'}
function mountNoteEdit(){
  $$('[data-nback]').forEach(b=>b.onclick=noteBack);
  const n=NED;if(!n||!$('#nb'))return;
  const ta=$('#nb'),ti=$('#nt');
  const grow=()=>{ta.style.height='auto';ta.style.height=Math.max(Math.round(innerHeight*.5),ta.scrollHeight+2)+'px'};grow();
  const tgrow=()=>{ti.style.height='auto';ti.style.height=ti.scrollHeight+'px'};tgrow();
  ti.oninput=()=>{n.t=ti.value.replace(/\n/g,' ');if(ti.value!==n.t)ti.value=n.t;tgrow();nTouch()};ti.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ta.focus()}};
  ta.oninput=()=>{n.b=ta.value;grow();nTouch()};
  ta.onkeydown=e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing)return;
    const v=ta.value,p=ta.selectionStart,ls=v.lastIndexOf('\n',p-1)+1,line=v.slice(ls,p),m=line.match(/^(\s*)([-*•]|\d+[.)])\s+(.*)$/);if(!m)return;
    e.preventDefault();
    if(!m[3].trim()){ta.setRangeText('',ls,p,'end')}
    else{const mk=/\d/.test(m[2])?(parseInt(m[2])+1)+m[2].slice(-1):m[2];ta.setRangeText('\n'+m[1]+mk+' ',p,ta.selectionEnd,'end')}
    n.b=ta.value;grow();nTouch()};
  $('#ntag').onclick=()=>{fx('tap');noteLinkSheet()};
  nlsRender();
  $('#npin').onclick=()=>{fx('tap');n.pin=n.pin?0:1;const b=$('#npin');b.classList.toggle('on',!!n.pin);b.innerHTML=n.pin?PH.pinf:PH.pin;b.setAttribute('aria-pressed',!!n.pin);if(n._new&&!n.t.trim()&&!n.b.trim())return;nTouch(true);toast(n.pin?T('Pinned','Fixată'):T('Unpinned','Nu mai e fixată'))};
  $('#ndel').onclick=()=>{
    if(n._new){NED=null;noteBack();return}
    const all=notesAll(),i=all.indexOf(n);if(i<0)return;all.splice(i,1);notesSave();NED=null;
    snack(T('Note deleted','Notiță ștearsă'),T('Undo','Anulează'),()=>{notesAll().splice(Math.min(i,NOTES.length),0,n);notesSave();if(tabOf(location.hash)==='notes'&&!/^#note-/.test(location.hash))notesList();else route(true)});
    if(NAVN>0)history.back();else location.hash='#notes'};
  if(n._new){if(n.b){ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}else ti.focus()}
}
window.addEventListener('pagehide',()=>{if(NED)nPersist()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&NED)nPersist()});
/* A short message with one action (undo), sharing the toast slot. */
let SNT=null;
function snack(text,act,fn){const el=$('#toast');el.innerHTML=`<span>${esc(text)}</span><button type="button" class="snk">${esc(act)}</button>`;el.classList.add('on','act');clearTimeout(toastT);clearTimeout(SNT);
  $('.snk',el).onclick=()=>{clearTimeout(SNT);el.classList.remove('on','act');fn()};SNT=setTimeout(()=>el.classList.remove('on','act'),4500)}
/* Notes that belong to the open lesson, shown at its end. */
function lessonNotes(id){
  const ask=$('#ask');if(!ask)return;const sec=ask.closest('.part');const ns=notesAll().filter(n=>n.c===CID&&n.l===id).sort((a,b)=>b.up-a.up);
  const el=document.createElement('section');el.className='part';el.id='lnotes';
  el.innerHTML=`<p class="plabel">${T('Your notes','Notițele tale')}${ns.length?` · ${ns.length}`:''}</p>${ns.length?`<div class="nl">${ns.map(n=>noteCard(n)).join('')}</div>`:''}<a class="btn" href="#note-new-${CID}-${id}">${IC2.plus} ${T('Add a note to this lesson','Adaugă o notiță la lecția asta')}</a>`;
  sec.parentNode.insertBefore(el,sec);
}
/* Select text in a lesson, then Note: starts a note that quotes it and links back to the lesson. */
{const nb=$('#nbtn');nb.querySelector('span').textContent=T('Note','Notează');nb.setAttribute('aria-label',T('Save the selection to a note','Salvează selecția într-o notiță'));
  nb.addEventListener('pointerdown',e=>e.preventDefault());
  nb.addEventListener('click',()=>{const i=XSEL,lid=parseHash().l;if(!i||!lid)return;NQUOTE='> '+i.txt;xHide();window.getSelection().removeAllRanges();location.hash='#note-new-'+CID+'-'+lid})}
/* Counts how many in-app steps there are to go back through, so Back can use history like a native app. */
let NAVN=0;
/* Every pushed screen gets a back button named after the screen it returns to, like a nav bar. */
function screenName(h){h=h||'#home';
  if(h==='#home'||h==='#')return T('Home','Acasă');if(h==='#notes')return T('Notes','Notițe');if(/^#note-/.test(h))return T('Note','Notița');if(/settings$/.test(h))return T('Settings','Setări');
  const m=h.match(/^#(dsa|sdv|sys)(?:-(.+))?$/);if(!m)return T('Back','Înapoi');
  const v=m[2]||'';if(!v)return T('Map','Harta');if(v.startsWith('l-'))return T('Lesson','Lecția');if(v.startsWith('drill-'))return T('Drill','Exercițiu');
  return {stats:T('Stats','Statistici'),drills:T('Drills','Exerciții'),story:T('Story','Poveste'),review:T('Review','Recapitulare'),mock:T('Mock interview','Interviu de probă')}[v]||T('Back','Înapoi')}
function fixBack(){
  if(depthOf(location.hash)<2||$('#app .lhead'))return;
  const prev=typeof HSTACK!=='undefined'&&HSTACK.length>1?HSTACK[HSTACK.length-2]:null;
  let b=$('#app .back');
  if(!b){b=document.createElement('a');b.className='back';b.href='#home';const band=$('#app .band')||$('#app');band.prepend(b)}
  if(prev&&tabOf(prev)===tabOf(location.hash)||prev&&depthOf(prev)<depthOf(location.hash)){if(b.tagName==='A')b.setAttribute('href',prev);const sv=b.querySelector('svg');b.textContent=screenName(prev);if(sv)b.prepend(sv)}
}
/* Back links behave like a nav bar back button: when the target is the previous screen, go back in history (keeps its scroll, plays the pop transition). */
document.addEventListener('click',e=>{const a=e.target.closest('a.back');if(!a||e.defaultPrevented)return;const h=a.getAttribute('href');
  if(typeof HSTACK!=='undefined'&&HSTACK.length>1&&HSTACK[HSTACK.length-2]===h){e.preventDefault();history.back()}});

/* Top bar under the system status bar: same colour and elevation as the bottom bar.
   Its shadow appears once the content scrolls under it. */
{const tb=document.createElement('div');tb.className='topbar';tb.setAttribute('aria-hidden','true');document.body.prepend(tb);
 let up=false,dn=null;const chk=()=>{const y=window.scrollY,s=y>2,m=y+innerHeight<document.documentElement.scrollHeight-2;if(s!==up){up=s;document.body.classList.toggle('scrolled',s)}if(m!==dn){dn=m;document.body.classList.toggle('more',m)}};
 window.addEventListener('scroll',chk,{passive:true});window.addEventListener('hashchange',()=>requestAnimationFrame(chk));window.addEventListener('resize',chk,{passive:true});new ResizeObserver(()=>requestAnimationFrame(chk)).observe($('#app'));chk()}
