/* ---------- course registry ---------- */
const META={
 dsa:{id:'dsa',name:'DSA',title:T('Algorithms &amp; data structures','Algoritmi și structuri de date'),sub:T('Coding interview prep for big tech','Pregătire pentru interviurile tehnice la companii mari'),goal:80,kind:'code',probWord:T('Problem','Problemă'),solveWord:T('solve the problem','rezolvi problema'),ask:T('e.g. why is amortized different from average?','ex. de ce diferă costul amortizat de cel mediu?'),keys:['Tab','{','}','(',')','[',']','<','>','=','+','-','!','&','|','"',':','.'],indent:'    ',C:DSA_C},
 sdv:{id:'sdv',name:'SDV',title:'Android Automotive SDV',sub:T('Service development on AAOS for software-defined vehicles','Dezvoltare de servicii pe AAOS pentru vehicule definite software'),goal:60,kind:'text',probWord:T('Exercise','Exercițiu'),solveWord:T('pass the exercise','treci exercițiul'),ask:T('e.g. how is this different from CarService?','ex. prin ce diferă de CarService?'),keys:['{','}',':','"','-','_','.','#','(',')','=','>','!','&','|'],indent:'  ',C:SDV_C},
 sys:{id:'sys',name:T('Sys Design','Sys Design'),title:T('System design for Android','System design pentru Android'),sub:T('Mobile apps and AOSP platform design, interview style','Design de aplicații mobile și de platformă AOSP, în stil de interviu'),goal:60,kind:'text',probWord:T('Design','Design'),solveWord:T('pass the design review','treci review-ul de design'),ask:T('e.g. why not keep the server as the source of truth?','ex. de ce nu păstrez serverul ca sursă de adevăr?'),keys:['{','}','(',')',':','-','>','<','=','/','.','|','"','#'],indent:'  ',C:SYS_C}
};
let CID='dsa',M=META.dsa,UNITS,L,P,FR,COACH,REVIEW,GOAL,KEY;
const blank=()=>({xp:0,days:{},done:{},quiz:{},hints:{},solved:{},seen:{},rev:null,miss:[],mast:0,iv:{},updated:0});
let S=blank();
let DB=null,REF=null,SAMPLE=null,SAMPLE_DONE=false,saving=false,dirty=false,flushT=null,SYNC=T('Saved on this device','Salvat pe acest dispozitiv'),LOADSEQ=0;

function useCourse(id){
  if(!META[id])id='dsa';
  if(id===CID&&UNITS)return false;
  if(REF&&dirty){clearTimeout(flushT);const r=REF,c=JSON.parse(JSON.stringify(S));r.set(c).catch(()=>{});dirty=false}
  CID=id;M=META[id];({UNITS,L,P,FR,COACH,REVIEW}=M.C);GOAL=M.goal;KEY=id+'-v1';
  document.documentElement.dataset.course=id;
  try{localStorage.setItem('line-course',id)}catch(e){}
  S=blank();try{const j=localStorage.getItem(KEY);if(j)Object.assign(S,JSON.parse(j))}catch(e){}
  REF=null;dirty=false;
  if(DB)attachRemote();
  return true;
}
async function attachRemote(){
  const seq=++LOADSEQ,id=CID,ref=DB.doc('progress/'+id);
  const tm=setTimeout(()=>setSync(T('Sync unreachable, saved on this device','Sincronizarea nu răspunde, salvat pe acest dispozitiv')),10000);
  try{
    let snap=await ref.get();
    if(!snap.exists&&id==='dsa'){const old=await DB.doc('progress/main').get();if(old.exists)snap={exists:true,data:()=>old.data()}}
    clearTimeout(tm);if(seq!==LOADSEQ||id!==CID)return;
    REF=ref;
    if(snap.exists){const r=snap.data()||{};
      if((r.updated||0)>(S.updated||0)){for(const k of Object.keys(blank()))if(r[k]!==undefined)S[k]=JSON.parse(JSON.stringify(r[k]));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}setSync(T('Synced','Sincronizat'));route(true);return}
      else if((S.updated||0)>(r.updated||0)){dirty=true;flush()}
      else if(!(await ref.get()).exists){dirty=true;flush()}}
    else if(S.updated){dirty=true;flush()}
    setSync(T('Synced','Sincronizat'));
  }catch(e){clearTimeout(tm);setSync(T('Not synced: saved on this device','Nesincronizat: salvat pe acest dispozitiv'))}
}

/* ---------- state ---------- */
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}dirty=true;clearTimeout(flushT);flushT=setTimeout(flush,700)}
async function flush(){if(!REF||saving||!dirty)return;saving=true;dirty=false;const ref=REF;try{await ref.set(JSON.parse(JSON.stringify(S)));setSync(T('Synced','Sincronizat'))}catch(e){setSync(T('Not synced: saved on this device','Nesincronizat: salvat pe acest dispozitiv'))}saving=false;if(dirty&&REF===ref)flush()}
function setSync(t){SYNC=t;document.querySelectorAll('[data-sync]').forEach(e=>e.textContent=t)}
const today=()=>dkey(new Date());
function streak(){let c=0;const d=new Date();if(!(S.days[dkey(d)]>0))d.setDate(d.getDate()-1);while(S.days[dkey(d)]>0){c++;d.setDate(d.getDate()-1)}return c}
function addXP(n,quiet){const b=levelOf(S.xp).L;S.xp+=n;const k=today();S.days[k]=(S.days[k]||0)+n;save();const a=levelOf(S.xp).L;if(!quiet){toast(a>b?T('Level up! LV ','Nivel nou! LV ')+a:'+'+n+' XP');if(a>b)fx('level')}stats();return a>b?a:0}
let toastT;function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),1600)}
const IC={flame:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.5-1.5 5-1.5 7.5 0 1.4 1 2.5 2.3 2.5 1.6 0 2.7-1.3 2.4-3.4C17.6 10.4 19 12.7 19 15a7 7 0 1 1-14 0c0-4.6 4.5-7.2 7-13z"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>'};


/* ---------- progress ---------- */
const unitOf=id=>UNITS.find(u=>u.ls.includes(id));
const unitDone=u=>u.ls.length>0&&u.ls.every(x=>S.done[x]);
function unitOpen(u){if(!u.ls.length)return false;if(u.n===1)return true;const p=UNITS[u.n-2];return unitDone(p)||!!S.done[p.ls[p.ls.length-1]]}
function open(id){const u=unitOf(id);if(!u||!unitOpen(u))return false;if(L[id].check)return true;const i=u.ls.indexOf(id);return i===0||!!S.done[u.ls[i-1]]}
function nextLesson(){for(const u of UNITS)for(const id of u.ls)if(!S.done[id]&&open(id))return id;return null}
function quizOk(id){const q=L[id].quiz||[];return q.every((_,i)=>S.quiz[id]&&S.quiz[id][i]&&S.quiz[id][i].ok)}
const canComplete=id=>quizOk(id)&&(!L[id].prob||!!S.solved[L[id].prob]);
const lh=id=>`#${CID}-l-${id}`;

/* ---------- views ---------- */
function lessonView(id){
  const l=L[id];if(!l)return home();
  if(!open(id))return `<section class="band wrap"><a class="back" href="#${CID}">${T('← Back to map','← Înapoi la hartă')}</a><h1 style="margin-top:14px">${esc(l.t)}</h1><p class="lead">${T('Locked. Finish the previous stop first, or test out of the unit.','Blocat. Termină mai întâi oprirea anterioară sau trece testul unității.')}</p></section>`;
  const u=unitOf(id),p=l.prob&&P[l.prob];
  const chips=[[T('Concept','Concept'),true]];if(l.viz)chips.push([T('Visual','Vizual'),!!S.seen[id]]);if(l.quiz)chips.push([T('Quiz','Quiz'),quizOk(id)]);if(p)chips.push([M.probWord,!!S.solved[l.prob]]);
  let h=`<section class="band wrap"><a class="back" href="#${CID}">${T('← Back to map','← Înapoi la hartă')}</a><p class="kick">${T('Unit','Unitatea')} ${u.n} · ${esc(u.t)}</p><h1>${esc(l.t)}</h1><div class="crumbs">${chips.map(c=>`<span class="chip ${c[1]?'on':''}">${c[1]?'✓ ':''}${c[0]}</span>`).join('')}</div>`;
  h+=`<section class="part card"><p class="plabel">${T('Concept','Concept')}</p>${l.cards}${TERMS[CID]&&TERMS[CID][id]?termsHTML(TERMS[CID][id]):''}</section>`;
  if(FLOWS[CID]&&FLOWS[CID][id])h+=`<section class="part"><p class="plabel">${T('Live diagram · tap a box or a scenario','Diagramă live · atinge o casetă sau un scenariu')}</p><div id="flow"></div></section>`;
  if(l.viz)h+=`<section class="part"><p class="plabel">${T('Watch it run','Urmărește pas cu pas')}</p><div id="viz"></div></section>`;
  if(l.quiz)h+=`<section class="part"><p class="plabel">${T('Quick check · 10 XP each, first try','Verificare rapidă · 10 XP fiecare, din prima')}</p><div id="quiz"></div></section>`;
  if(p)h+=`<section class="part" id="prob"></section>`;
  h+=`<section class="part"><p class="plabel">${T('Ask the coach about this lesson','Întreabă antrenorul despre lecție')}</p><div id="ask"></div></section></section>`;
  const ok=canComplete(id),d=S.done[id],nx=nextLesson();
  h+=`<div class="done-bar"><div class="wrap">${d?`<span class="req">${d==='skip'?T('Tested out','Trecut prin test'):T('Completed','Terminat')}</span><a class="btn pri" href="${nx?lh(nx):'#'+CID}">${nx?T('Next stop','Următoarea oprire'):T('Back to the path','Înapoi pe traseu')}</a>`:`<button class="btn pri" id="complete" ${ok?'':'disabled'}>${l.check?T('Complete Unit ','Termină unitatea ')+u.n:T('Complete lesson +20 XP','Termină lecția +20 XP')}</button><span class="req">${ok?T('Ready.','Gata.'):reqText(id)}</span>`}</div></div>`;
  return h;
}
function reqText(id){const l=L[id],r=[];if(l.quiz&&!quizOk(id))r.push(T('answer every quiz question correctly','răspunzi corect la toate întrebările'));if(l.prob&&!S.solved[l.prob])r.push(M.solveWord);return T('To finish: ','Ca să termini: ')+r.join(T(' and ',' și '))+'.'}
function parseHash(){const m=location.hash.match(/^#(dsa|sdv|sys)(?:-l-([a-z0-9]+))?$/);if(m)return {c:m[1],l:m[2]||null};const lm=location.hash.match(/^#l-([a-z0-9]+)$/);let last='dsa';try{last=localStorage.getItem('line-course')||'dsa'}catch(e){}return {c:META[last]?last:'dsa',l:lm?lm[1]:null}}
function route(keepScroll){
  if(typeof closeScene==='function')closeScene();
  if(location.hash==='#setup'||(!IN_CLAUDE&&!CONN.token&&!location.hash&&!localStorage.getItem('sl-seen-setup'))){try{localStorage.setItem('sl-seen-setup','1')}catch(e){}if(!UNITS)useCourse(parseHash().c);$('#app').innerHTML=setupView();stats();mountSetup();return}
  closeSheet();xHide();
  if(typeof NED!=='undefined'&&NED){nPersist();NED=null}
  {const h=location.hash,nm=h.match(/^#note-([a-z0-9-]+)$/),V=h===''||h==='#'||h==='#home'?[homeTabView,mountHomeTab]:h==='#notes'?[notesView,mountNotes]:nm?[()=>noteEditView(nm[1]),mountNoteEdit]:null;
   if(V){if(!UNITS||(h!=='#notes'&&!nm))useCourse(lastCourse());document.body.classList.remove('is-lesson');$('#app').innerHTML=V[0]();stats();if(!keepScroll)window.scrollTo(0,0);V[1]();enter();return}}
  const sp=location.hash.match(/^#(?:(dsa|sdv|sys)-)?(review|stats|settings|drills|mock|story|drill-[a-z]+)$/);
  if(sp){document.body.classList.remove('is-lesson');useCourse(sp[1]||parseHash().c);const v=sp[2],dk=v.startsWith('drill-')?v.slice(6):null;const VW={review:[reviewView,mountReview],stats:[statsView,mountStats],settings:[settingsView,mountSettings],drills:[drillsView,mountDrills],mock:[mockView,mountMock],story:[storyView,mountStory]}[v]||[()=>drillView(dk),()=>mountDrill(dk)];if(dk&&!DKIND[dk]){location.hash='#'+CID+'-drills';return}$('#app').innerHTML=VW[0]();stats();if(!keepScroll)window.scrollTo(0,0);VW[1]();enter();return}
  const {c,l}=parseHash();useCourse(c);
  document.body.classList.toggle('is-lesson',!!l);
  $('#app').innerHTML=l?lessonView(l):home();stats();if(!keepScroll)window.scrollTo(0,0);
  if(l&&L[l]&&open(l)){mountLesson(l);lessonNotes(l)}
  if(!l){mountHome();const walked=homeUnlock();storyCheck(walked?1500:350)}
  enter();
  document.querySelectorAll('#app table').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());if(!hs.length)return;t.classList.add('stack');t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>td.dataset.l=hs[i]||''))});
}
function refreshBar(id){const nb=$('.done-bar');if(!nb)return;const tmp=document.createElement('div');tmp.innerHTML=lessonView(id);nb.replaceWith(tmp.querySelector('.done-bar'));const cr=$('.crumbs');if(cr)cr.replaceWith(tmp.querySelector('.crumbs'));bindComplete(id)}
function bindComplete(id){const b=$('#complete');if(b)b.onclick=()=>{if(!canComplete(id))return;const u=unitOf(id);S.done[id]=1;if(L[id].check)for(const x of u.ls)if(!S.done[x])S.done[x]='skip';const lv=addXP(20,true);save();(L[id].quiz||[]).forEach((_,i)=>srsAdd(id,i,false));save();const world=unitDone(u),nx=nextLesson(),nu=UNITS[u.n];try{sessionStorage.setItem('sl-unlock',JSON.stringify({c:CID,from:id,to:nx}))}catch(e){}celebrate({name:L[id].t.replace(/^(Checkpoint|Verificare): /,''),stars:starsOf(id),xp:20,levelUp:lv,world,nextWorld:world&&nu&&nu.ls.length>0,next:world?'#'+CID:nx?lh(nx):null});refreshBar(id)}}
function mountLesson(id){
  const l=L[id];
  if(l.viz)(l.viz==='growth'?mountGrowth:mountViz)($('#viz'),id);
  if(FLOWS[CID]&&FLOWS[CID][id])mountFlow($('#flow'),FLOWS[CID][id]);
  if(l.quiz)mountQuiz($('#quiz'),id);
  if(l.prob)mountProblem($('#prob'),id,l.prob);
  if(l.prob)mountInterview($('#prob'),l.prob);
  if(l.prob)enhanceEditor($('#code'),edLang(l.prob));
  const plain=document.createElement('div');plain.innerHTML=l.cards;
  mountChat($('#ask'),'ask-'+id,{context:`${COACH}\n\nREFERENCE (lesson "${l.t}"):\n${plain.textContent.replace(/\s+/g,' ').trim()}\n\nStudent question:\n`,placeholder:M.ask});
  bindComplete(id);
}

/* ---------- visual steppers ---------- */
function rowHTML(r){return `<div class="vrow"><div class="vlab">${r.label}</div><div class="cells">${r.cells.map((v,j)=>`<div class="cell ${v==null?'empty':''} ${(r.hi&&r.hi[j])||''}"><i>${j}</i><b>${v==null?'·':v}</b><u>${(r.ptr&&r.ptr[j])||''}</u></div>`).join('')}</div></div>`}
function diagHTML(f){return `<div class="dg">${f.cols.map((c,ci)=>(ci?'<span class="arr" aria-hidden="true">→</span>':'')+`<div class="dcol">${c.map(x=>`<div class="box ${(f.hi&&f.hi[x.id])||''}"><b>${esc(x.b)}</b>${x.s?`<small>${esc(x.s)}</small>`:''}${f.tags&&f.tags[x.id]?`<em>${esc(f.tags[x.id])}</em>`:''}</div>`).join('')}</div>`).join('')}</div>`}
function codeHTML(f){return `<div class="cl">${f.code.map((l,i)=>`<div class="${(f.hi&&f.hi[i])||''}">${esc(l)||' '}</div>`).join('')}</div>`}
function rowShell(r){return `<div class="vrow" data-l="${r.label}"><div class="vlab">${r.label}</div><div class="cells">${r.cells.map((v,j)=>`<div class="cell"><i>${j}</i><b></b><u></u></div>`).join('')}<div class="ptrs"></div></div></div>`}
function renderRows(stage,rows){
  const sig=rows.map(r=>r.label+':'+r.cells.length).join('|');
  if(stage.dataset.sig!==sig){stage.innerHTML=rows.map(rowShell).join('');stage.dataset.sig=sig}
  rows.forEach((r,ri)=>{const rowEl=stage.children[ri];if(!rowEl)return;const cells=rowEl.querySelectorAll('.cell');
    cells.forEach((c,j)=>{const v=r.cells[j];const cls='cell'+(v==null?' empty':'')+(r.hi&&r.hi[j]?' '+r.hi[j]:'');if(c.className!==cls)c.className=cls;const t=v==null?'·':String(v),b=c.querySelector('b');if(b.textContent!==t)b.textContent=t});
    const layer=rowEl.querySelector('.ptrs'),want={};
    for(const [idx,lab] of Object.entries(r.ptr||{})){const ns=String(lab).split(' ');ns.forEach((nm,q)=>want[nm]={idx:+idx,off:(q-(ns.length-1)/2)*14})}
    [...layer.children].forEach(p=>{if(!want[p.dataset.p])p.remove()});
    for(const [nm,w] of Object.entries(want)){let p=layer.querySelector(`[data-p="${nm}"]`);const c=cells[w.idx];if(!c)continue;const x=c.offsetLeft+c.offsetWidth/2+w.off;
      if(!p){p=document.createElement('span');p.className='ptr';p.dataset.p=nm;p.textContent=nm;p.style.transition='none';layer.appendChild(p);p.style.transform=`translateX(${x}px) translateX(-50%)`;p.offsetWidth;p.style.transition=''}
      else p.style.transform=`translateX(${x}px) translateX(-50%)`}});
}
function mountViz(el,id){
  const vz=L[id].viz,gen=FR[vz],spec=(M.C.VIN||{})[vz];let Fr=gen(),i=0;
  const chevL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const chevR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const again='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const vin=spec?`<details class="vin"><summary>${T('Try your own input','Încearcă propriile date')}</summary><form class="vinf" novalidate>${spec.f.map(([k,lab,ph,ty])=>`<div class="field"><label for="vin-${k}">${esc(lab)}</label><input id="vin-${k}" name="${k}" inputmode="${k==='a'||ty?'text':'numeric'}" autocomplete="off" placeholder="${esc(ph)}" value="${esc(ph)}"></div>`).join('')}<p class="verr" hidden></p><div class="row"><button type="submit" class="btn pri">${T('Run it','Rulează')}</button><button type="button" class="btn" data-rand>${T('Random','Aleator')}</button></div></form></details>`:'';
  el.innerHTML=`${vin}<div class="viz" tabindex="0" aria-label="${T('Step-by-step visual. Use the left and right arrow keys.','Vizual pas cu pas. Folosește săgețile stânga și dreapta.')}"><div class="stage"></div><p class="vnote" aria-live="polite"></p><div class="vstat"></div><div class="vctl"><button type="button" class="vbtn" data-a="prev" aria-label="${T('Previous step','Pasul anterior')}">${chevL}</button><div class="vprog"><div class="vbar"><span></span></div><span class="ctr"></span></div><button type="button" class="vbtn pri" data-a="next"></button></div></div>`;
  const v=$('.viz',el),stage=$('.stage',el),prev=$('[data-a=prev]',el),next=$('[data-a=next]',el);
  function draw(){const f=Fr[i],last=i===Fr.length-1;
    if(f.rows)renderRows(stage,f.rows);else{stage.dataset.sig='';stage.innerHTML=f.code?codeHTML(f):diagHTML(f)}
    $('.vnote',el).textContent=f.note;const vs=$('.vstat',el);vs.textContent=f.stat||'';vs.hidden=!f.stat;
    $('.ctr',el).textContent=T(`Step ${i+1} of ${Fr.length}`,`Pasul ${i+1} din ${Fr.length}`);$('.vbar span',el).style.width=((i+1)/Fr.length*100)+'%';
    prev.disabled=i===0;next.innerHTML=last?`${again}<span>${T('Again','Din nou')}</span>`:`<span>${T('Next','Înainte')}</span>${chevR}`;next.classList.toggle('again',last);
    if(last&&!S.seen[id]){S.seen[id]=1;save();refreshBar(id)}}
  const go=d=>{i=Math.max(0,Math.min(Fr.length-1,i+d));draw()};
  prev.onclick=()=>go(-1);
  next.onclick=()=>{if(i===Fr.length-1){i=0;draw()}else go(1)};
  v.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}};
  if(spec){const form=$('.vinf',el),err=$('.verr',el);
    const fill=o=>{for(const [k] of spec.f){const inp=form.elements[k];inp.value=Array.isArray(o[k])?o[k].join(', '):String(o[k])}};
    const fail=m=>{err.textContent=m;err.hidden=false};
    form.addEventListener('input',()=>{err.hidden=true});
    $('[data-rand]',form).onclick=()=>{fill(spec.rand());form.requestSubmit()};
    form.onsubmit=e=>{e.preventDefault();const o={};
      for(const [k,lab,,ty] of spec.f){const raw=form.elements[k].value.trim();
        if(ty==='words'){if(!/^[a-z]{1,5}([\s,]+[a-z]{1,5}){0,4}$/.test(raw))return fail(lab+T(': 1 to 5 words of 1 to 5 lowercase letters.',': 1–5 cuvinte de 1–5 litere mici.'));o[k]=raw;continue}
        if(ty==='word'){if(!/^[a-z]{1,12}$/.test(raw))return fail(lab+T(': use 1 to 12 lowercase letters.',': folosește 1–12 litere mici.'));o[k]=raw;continue}
        if(ty==='brk'){if(!/^[()\[\]{}]{1,16}$/.test(raw))return fail(lab+T(': 1 to 16 characters, only ()[]{}.',': 1–16 caractere, doar ()[]{}.'));o[k]=raw;continue}
        if(ty==='nums'){const nums=raw.split(/[\s,;]+/).filter(Boolean).map(Number);if(!nums.length||nums.length>10||nums.some(x=>!Number.isInteger(x)||Math.abs(x)>999))return fail(lab+T(': 1 to 10 whole numbers between −999 and 999.',': 1–10 numere întregi între −999 și 999.'));o[k]=nums;continue}
        if(ty==='digits'){if(!/^[0-9]{1,14}$/.test(raw))return fail(lab+T(': use 1 to 14 digits.',': folosește 1–14 cifre.'));o[k]=raw;continue}
        if(k==='a'){const parts=raw.split(/[\s,;]+/).filter(Boolean),nums=parts.map(Number);
          if(nums.some(x=>!Number.isInteger(x)))return fail(T('Array: use whole numbers separated by commas.','Tablou: numere întregi separate prin virgulă.'));
          if(nums.length<2||nums.length>12)return fail(T('Array: use 2 to 12 numbers so it fits on screen.','Tablou: 2–12 numere, ca să încapă pe ecran.'));
          if(nums.some(x=>Math.abs(x)>999))return fail(T('Array: keep values between −999 and 999.','Tablou: valori între −999 și 999.'));
          if((vz==='hashtable'||vz==='consec')&&nums.some(x=>x<0))return fail(T('Use non-negative numbers here.','Aici folosește numere nenegative.'));
          if(vz==='window'&&nums.some(x=>x<=0))return fail(T('Sliding window needs positive numbers. With negatives the window breaks (see the lesson).','Sliding window are nevoie de numere pozitive. Cu negative fereastra nu mai funcționează (vezi lecția).'));
          o.a=nums}
        else{const x=Number(raw);if(raw===''||!Number.isInteger(x))return fail(lab+T(': enter a whole number.',': introdu un număr întreg.'));o[k]=x}}
      if(vz==='partition'&&(o.k<1||o.k>o.a.length))return fail(T(`k must be between 1 and ${o.a.length}.`,`k trebuie să fie între 1 și ${o.a.length}.`));
      if(vz==='answer'&&(o.a.some(x=>x<1)||o.h<o.a.length||o.h>60))return fail(T(`Piles must be ≥ 1, and hours between ${o.a.length} (one per pile) and 60.`,`Grămezile trebuie să fie ≥ 1, iar orele între ${o.a.length} (una pe grămadă) și 60.`));
      if(vz==='robdp'&&o.a.some(x=>x<0))return fail(T('House values can\'t be negative.','Valorile caselor nu pot fi negative.'));
      if(vz==='coindp'&&(o.c.some(x=>x<1||x>14)||o.n<1||o.n>14))return fail(T('Coins between 1 and 14, amount between 1 and 14.','Monede între 1 și 14, suma între 1 și 14.'));
      if(vz==='knapdp'&&(o.a.length>6||o.a.some(x=>x<1||x>20)))return fail(T('Up to 6 values, each between 1 and 20.','Cel mult 6 valori, fiecare între 1 și 20.'));
      if(vz==='lisdp'&&o.a.length>10)return fail(T('Use at most 10 values.','Cel mult 10 valori.'));
      if(vz==='jumpviz'&&o.a.some(x=>x<0||x>9))return fail(T('Jump lengths between 0 and 9.','Lungimile salturilor între 0 și 9.'));
      if(vz==='gasviz'&&(o.g.length!==o.c.length||o.g.length<2||[...o.g,...o.c].some(x=>x<0||x>99)))return fail(T('Gas and cost need the same count (2 to 10), values 0 to 99.','Gas și cost trebuie să aibă același număr de valori (2–10), între 0 și 99.'));
      if(vz==='xorviz'&&o.a.some(x=>x<0||x>15))return fail(T('Use values from 0 to 15 so the bits fit.','Valori între 0 și 15, ca să încapă biții.'));
      if(vz==='bitcount'&&(o.n<1||o.n>15))return fail(T('n between 1 and 15.','n între 1 și 15.'));
      if(vz==='sieve'&&(o.n<10||o.n>50))return fail(T('n between 10 and 50.','n între 10 și 50.'));
      if(vz==='powmod'&&(Math.abs(o.x)>999||o.n<0||o.n>1000||o.m<2||o.m>1000))return fail(T('Base up to ±999, exponent 0 to 1000, modulus 2 to 1000.','Baza până la ±999, exponentul 0–1000, modulul 2–1000.'));
      if(vz==='ratewin'&&(o.a.some((x,i)=>x<0||i&&x<o.a[i-1])||o.l<1||o.l>5||o.w<1||o.w>5000))return fail(T('Times ascending and ≥ 0, limit 1 to 5, window 1 to 5000.','Timpi crescători și ≥ 0, limita 1–5, fereastra 1–5000.'));
      if(vz==='estimate'&&(o.m<1||o.m>10000||o.r<1||o.r>1000))return fail(T('Writes 1 to 10,000 million per day; reads per write 1 to 1000.','Scrieri 1–10.000 milioane pe zi; citiri per scriere 1–1000.'));
      if(vz==='dequeviz'&&(o.k<1||o.k>o.a.length))return fail(T(`k between 1 and ${o.a.length}.`,`k între 1 și ${o.a.length}.`));
      if(vz==='choosetree'&&o.a.length>4)return fail(T('Use at most 4 elements (2⁴ = 16 subsets already).','Cel mult 4 elemente (2⁴ = deja 16 submulțimi).'));
      if(vz==='calltree'&&(o.n<1||o.n>4096))return fail(T('n between 1 and 4096.','n între 1 și 4096.'));
      if(vz==='floyd'&&(o.p<-1||o.p>=o.a.length))return fail(T(`Tail index must be −1 (no cycle) or between 0 and ${o.a.length-1}.`,`Indexul cozii trebuie să fie −1 (fără ciclu) sau între 0 și ${o.a.length-1}.`));
      if(vz==='dynarr'&&(o.n<1||o.n>20))return fail(T('Use 1 to 20 appends.','Folosește 1–20 adăugări.'));
      if(vz==='prefix'){const n=o.a.length;if(o.l<0||o.r<0||o.l>=n||o.r>=n)return fail(T(`Query indexes must be between 0 and ${n-1}.`,`Indicii interogării trebuie să fie între 0 și ${n-1}.`))}
      err.hidden=true;Fr=gen(o);i=0;stage.dataset.sig='';draw();v.scrollIntoView({block:'nearest',behavior:'smooth'})}}
  let rz=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{if(Fr[i].rows)renderRows(stage,Fr[i].rows)})});ro.observe(stage);
  draw();
}
function mountGrowth(el,id){
  const fs=[['O(1)',n=>1],['O(log n)',n=>Math.max(1,Math.log2(n))],['O(n)',n=>n],['O(n log n)',n=>n*Math.max(1,Math.log2(n))],['O(n²)',n=>n*n],['O(2ⁿ)',n=>Math.pow(2,n)]];
  el.innerHTML=`<div class="viz grow"><p style="margin:0">${T('Input size','Dimensiunea intrării')} n = <span class="gn"></span></p><input type="range" min="0" max="60" value="37" aria-label="${T('input size','dimensiunea intrării')}"><div class="rows"></div><p class="vnote" style="font-size:14px;color:var(--muted)">${T('Time assumes about 10⁸ simple operations per second; red is over 1 second. No judge times you in an interview, but this is why an O(n²) brute force on 10⁵ items isn\'t an acceptable final answer.','Timpul presupune cam 10⁸ operații simple pe secundă; roșu înseamnă peste 1 secundă. La interviu nu te cronometrează un judge, dar de aceea un brute force O(n²) pe 10⁵ elemente nu e un răspuns final acceptabil.')}</p></div>`;
  const inp=$('input',el);
  const tf=s=>s<1e-3?(s*1e6).toFixed(s<1e-5?2:0)+' µs':s<1?(s*1e3).toFixed(1)+' ms':s<120?s.toFixed(1)+' s':s<7200?(s/60).toFixed(0)+' min':s<86400*730?(s/3600).toFixed(0)+' h':T('> 2 years','> 2 ani');
  function draw(){const k=+inp.value,n=Math.max(1,Math.round(Math.pow(10,k/10)));$('.gn',el).textContent=n.toLocaleString('en');
    $('.rows',el).innerHTML=fs.map(([lab,f])=>{const ops=f(n),sec=ops/1e8,w=Math.min(100,Math.log10(ops+1)/18*100);return `<div class="gr ${sec>1?'slow':''}"><span class="gl">${lab}</span><span class="gb"><span style="width:${w}%"></span></span><span class="gt">${ops>1e18?T('> 10^18 ops','> 10^18 op.'):tf(sec)}</span></div>`}).join('');
    if(!S.seen[id]&&n>=1e5){S.seen[id]=1;save();refreshBar(id)}}
  inp.oninput=draw;draw();
}
