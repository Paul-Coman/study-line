/* ---------- lessons in steps ----------
   One idea per screen, like Brilliant or Duolingo: a progress bar on top, one
   Continue button at the bottom. Built on top of the normal lesson page, after
   everything is mounted, by moving its parts into steps; nothing is re-rendered,
   so quizzes, visuals, problems and the coach keep working exactly as before.
   "Whole lesson" switches back to the single scrolling page. */
const LMODE_KEY='sl-lmode';
const lmode=()=>{try{return localStorage.getItem(LMODE_KEY)||'steps'}catch(e){return 'steps'}};
function setLmode(m){try{localStorage.setItem(LMODE_KEY,m)}catch(e){}route(true)}

/* Split the concept text into screens of roughly one idea: a paragraph or two,
   or one table, list or code block with the sentence that introduces it. */
function chunkConcept(nodes){
  const out=[];let cur=[],len=0;
  const big=n=>/^(TABLE|PRE|UL|OL|DIV)$/.test(n.tagName);
  const tl=n=>(n.textContent||'').replace(/\s+/g,' ').trim().length;
  const flush=()=>{if(cur.length)out.push(cur);cur=[];len=0};
  for(const n of nodes){
    const l=tl(n),intro=cur.length===1&&cur[0].tagName==='P'&&len<240;
    if(cur.length&&(len>=320||(big(n)?!intro:len+l>560)))flush();
    cur.push(n);len+=l;
    if(big(n))flush();
  }
  flush();
  return out;
}
function lessonSteps(id){
  const l=L[id],app=$('#app'),band=$('.band',app);if(!band)return;
  document.body.classList.remove('stepmode','at-end');
  if(lmode()==='all'){const b=$('.back',band);if(b){const t=document.createElement('button');t.type='button';t.className='lm-sw';t.innerHTML=`${PH.cards}<span>${T('Steps','Pe pași')}</span>`;t.onclick=()=>{fx('tap');setLmode('steps')};b.after(t)}return}
  const parts=[...band.querySelectorAll(':scope>section.part')],concept=parts[0];
  const kids=[...concept.children].filter(n=>!n.classList.contains('plabel')&&!n.classList.contains('terms'));
  const terms=$('.terms',concept);
  const head=[...band.children].filter(n=>n.matches('.kick,h1'));
  const steps=[];
  chunkConcept(kids).forEach((ch,i)=>steps.push({kind:'read',nodes:i===0?[...head,...ch]:ch}));
  const rest=parts.slice(1),ask=$('#ask',band),askSec=ask&&ask.closest('section'),lnotes=$('#lnotes',band);
  for(const p of rest){
    if(p===askSec||p===lnotes)continue;
    if($('#quiz',p)){const qs=[...$('#quiz',p).querySelectorAll(':scope>.q')],lab=$('.plabel',p);const shared={nodes:[p]};
      qs.forEach((q,i)=>steps.push({kind:'quiz',q,qi:i,shared,lab,label:T(`Question ${i+1} of ${qs.length}`,`Întrebarea ${i+1} din ${qs.length}`)}));continue}
    steps.push({kind:p.id==='prob'?'prob':'part',nodes:[p]});
  }
  steps.push({kind:'end',nodes:[terms,lnotes,askSec].filter(Boolean),end:true});
  if(steps.length<3){return}

  /* build */
  document.body.classList.add('stepmode');
  const wrap=document.createElement('div');wrap.className='steps';
  steps.forEach((s,i)=>{
    if(s.shared&&s.shared.el){s.el=s.shared.el;return}
    const el=document.createElement('div');el.className='step';el.dataset.i=i;if(s.shared)s.shared.el=el;
    if(s.kind==='end'){const h=document.createElement('div');h.className='st-end';h.innerHTML=`<p class="kick">${esc(l.t)}</p><h2>${S.done[id]?T('Lesson complete','Lecție terminată'):T('That\'s the lesson','Asta a fost lecția')}</h2><p class="lead">${T('Keep a note of what you want to remember, or ask the coach about anything that wasn\'t clear.','Notează ce vrei să ții minte sau întreabă antrenorul despre orice n-a fost clar.')}</p>`;el.appendChild(h)}
    (s.nodes||s.shared.nodes).forEach(n=>el.appendChild(n));s.el=el;wrap.appendChild(el)});
  [...band.children].forEach(n=>{if(n.matches('section.part,.crumbs')&&!wrap.contains(n))n.remove()});
  const back=$('.back',band);
  const top=document.createElement('div');top.className='lhead';
  top.innerHTML=`<a class="lh-x" href="${back?back.getAttribute('href'):'#'+CID}" aria-label="${T('Close lesson','Închide lecția')}">${PH.xbold}</a><div class="lh-bar" role="tablist" aria-label="${T('Lesson progress','Progresul lecției')}">${steps.map((s,i)=>`<button type="button" role="tab" data-i="${i}" aria-label="${T(`Step ${i+1}`,`Pasul ${i+1}`)}"><i></i></button>`).join('')}</div><button type="button" class="lh-m" aria-label="${T('Show the whole lesson','Arată toată lecția')}">${PH.rows}</button>`;
  if(back)back.replaceWith(top);else band.prepend(top);
  band.appendChild(wrap);
  const bar=document.createElement('div');bar.className='stepbar';
  bar.innerHTML=`<div class="wrap"><button type="button" class="btn sb-prev" aria-label="${T('Previous','Înapoi')}">${PH.chevL}</button><button type="button" class="btn pri lg sb-next"></button></div>`;
  app.appendChild(bar);

  /* state */
  const key='sl-step-'+CID+'-'+id;let cur=0;
  try{const v=+sessionStorage.getItem(key);if(v>0&&v<steps.length&&!S.done[id])cur=v}catch(e){}
  let seen=cur;
  const qOk=s=>!!s.q.querySelector('.fb.good');
  const okToGo=s=>s.kind!=='quiz'||qOk(s);
  function paint(dir){
    const st=steps[cur];new Set(steps.map(s=>s.el)).forEach(el=>{const on=el===st.el;el.classList.toggle('on',on);el.setAttribute('aria-hidden',!on);el.inert=!on});
    if(st.kind==='quiz'){steps.filter(s=>s.shared===st.shared).forEach(s=>s.q.hidden=s!==st);if(st.lab)st.lab.textContent=st.label+T(' · 10 XP, first try',' · 10 XP, din prima')}
    top.querySelectorAll('.lh-bar button').forEach((b,i)=>{b.classList.toggle('done',i<cur||(i<=seen&&i!==cur));b.classList.toggle('cur',i===cur);b.disabled=i>seen;b.setAttribute('aria-selected',i===cur)});
    const s=steps[cur],end=!!s.end;document.body.classList.toggle('at-end',end);
    const nx=$('.sb-next',bar),pv=$('.sb-prev',bar);pv.disabled=cur===0;
    if(!end){const ok=okToGo(s);nx.disabled=!ok;nx.textContent=s.kind==='quiz'&&!ok?T('Pick an answer','Alege un răspuns'):s.kind==='prob'&&!S.solved[l.prob]?T('Continue for now','Continuă deocamdată'):T('Continue','Continuă')}
    if(dir&&PREF.mo!=='reduce'){const a=s.kind==='quiz'?s.q:s.el;a.classList.remove('in-l','in-r');void a.offsetWidth;a.classList.add(dir>0?'in-r':'in-l')}
    try{sessionStorage.setItem(key,cur)}catch(e){}
    window.dispatchEvent(new Event('resize'));
  }
  function go(i){if(i<0||i>=steps.length||i===cur)return;const d=i>cur?1:-1;cur=i;seen=Math.max(seen,cur);window.scrollTo(0,0);paint(d)}
  $('.sb-next',bar).onclick=()=>{fx('tap');go(cur+1)};
  $('.sb-prev',bar).onclick=()=>{fx('tap');go(cur-1)};
  top.querySelector('.lh-bar').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){fx('tap');go(+b.dataset.i)}};
  top.querySelector('.lh-m').onclick=()=>{fx('tap');setLmode('all')};
  /* a correct answer unlocks Continue without any extra tap */
  steps.filter(s=>s.kind==='quiz').forEach(s=>new MutationObserver(()=>{if(steps[cur]===s)paint(0)}).observe(s.q,{childList:true,subtree:true}));
  paint(0);
}

/* Step mode gestures: swipe left for the next step, right for the previous one; a tap on empty space works like story pages (right half next, left half back). */
(()=>{let st=null;
  const btn=d=>$(d>0?'.stepbar .sb-next':'.stepbar .sb-prev');
  function step(d){const b=btn(d);if(!b||b.offsetParent===null)return;
    if(b.disabled){if(d>0){b.classList.remove('nudge');void b.offsetWidth;b.classList.add('nudge');fx('bad')}return}
    b.click()}
  const skip=el=>el.closest('textarea,input,select,.lhead,.stepbar,[contenteditable],.cm-editor')||[...el.closest('.step')?[el]:[]].some(x=>{for(let e=x;e&&e!==document.body;e=e.parentElement){if(e.scrollWidth>e.clientWidth+4&&/(auto|scroll)/.test(getComputedStyle(e).overflowX))return true}return false});
  document.addEventListener('touchstart',e=>{st=null;if(!document.body.classList.contains('stepmode')||e.touches.length!==1)return;const t=e.touches[0];if(!NO_HIST&&t.clientX<24)return;if(skip(e.target))return;st={x:t.clientX,y:t.clientY,t:Date.now()}},{passive:true});
  document.addEventListener('touchend',e=>{if(!st)return;const t=e.changedTouches[0],dx=t.clientX-st.x,dy=t.clientY-st.y;const s=st;st=null;
    if(String(window.getSelection()||'').length)return;
    if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)*.6&&Date.now()-s.t<800)step(dx<0?1:-1)},{passive:true});
  document.addEventListener('touchcancel',()=>{st=null},{passive:true});
  /* Tap like story pages: left third goes back, the rest goes forward. Taps on anything interactive, long presses and taps that end a text selection are ignored. */
  let tp=null;
  document.addEventListener('touchstart',e=>{tp=null;if(!document.body.classList.contains('stepmode')||e.touches.length!==1)return;const t=e.touches[0];
    if(e.target.closest('a,button,input,textarea,select,label,summary,[role=button],[tabindex],.opt,.term,[data-term],pre,code,.viz,.flow,.lhead,.stepbar,#selbar,#sheet,.cm-editor,img,svg'))return;
    tp={x:t.clientX,y:t.clientY,t:Date.now(),sel:String(window.getSelection()||'').length>0}},{passive:true,capture:true});
  document.addEventListener('touchend',e=>{const p=tp;tp=null;if(!p||p.sel)return;const t=e.changedTouches[0];
    if(Math.abs(t.clientX-p.x)>10||Math.abs(t.clientY-p.y)>10||Date.now()-p.t>350)return;
    if(String(window.getSelection()||'').length)return;
    step(t.clientX<innerWidth*.3?-1:1)},{passive:true});
})();
