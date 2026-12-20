/* ----- daily session and streak with a weekly free day ----- */
const TLOG_K='sl-today';
function tlog(){let o=null;try{o=JSON.parse(localStorage.getItem(TLOG_K)||'null')}catch(e){}if(!o||o.d!==today())o={d:today(),rv:{},ls:[]};return o}
function tlogSave(o){try{localStorage.setItem(TLOG_K,JSON.stringify(o))}catch(e){}}
function logReview(c){const o=tlog();o.rv[c]=1;tlogSave(o)}
function logLesson(c,id){const o=tlog();if(!o.ls.some(x=>x.c===c&&x.id===id))o.ls.push({c,id});tlogSave(o)}

/* Streak: active days in a row. One missed day is covered for free if no other free day was used in the 7 days around it. */
const dayGap=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
function streakInfo(days){
  const t=today(),d=new Date(),act=k=>(days[k]||0)>0;let n=0;const frozen=[];
  const todayOn=act(t);if(!todayOn)d.setDate(d.getDate()-1);
  for(let guard=0;guard<2000;guard++){const k=dkey(d);
    if(act(k)){n++;d.setDate(d.getDate()-1);continue}
    const p=new Date(d);p.setDate(p.getDate()-1);
    if(act(dkey(p))&&(!frozen.length||dayGap(k,frozen[frozen.length-1])>=7)){frozen.push(k);d.setDate(d.getDate()-1);continue}
    break}
  if(!n)frozen.length=0;
  const free=!frozen.some(f=>dayGap(f,t)<7);
  return {n,todayOn,frozen,free};
}

function sessSteps(){
  const o=tlog(),sums=Object.keys(META).map(csum),steps=[];
  sums.forEach(s=>{if(o.rv[s.c]&&!s.due)steps.push({k:'rv',c:s.c,done:true,n:0})});
  sums.filter(s=>s.due).sort((a,b)=>b.due-a.due).slice(0,2).forEach(s=>steps.push({k:'rv',c:s.c,done:false,n:Math.min(s.due,15),href:`#${s.c}-review`}));
  if(o.ls.length){const x=o.ls[o.ls.length-1];steps.push({k:'ls',c:x.c,id:x.id,done:true})}
  else{const started=sums.filter(s=>s.started&&s.nx),lc=csum(lastCourse()),s=lc.started&&lc.nx?lc:started[0]||sums.find(x=>x.nx);
    if(s)steps.push({k:'ls',c:s.c,id:s.nx,done:false,href:`#${s.c}-l-${s.nx}`,first:!s.started})}
  return steps;
}
const sessNext=()=>{const s=sessSteps().find(x=>!x.done);return s?s.href:null};
const sessOn=()=>{try{return sessionStorage.getItem('sl-sess')==='1'}catch(e){return false}};
function sessEnd(){try{sessionStorage.removeItem('sl-sess')}catch(e){}}

function sessCard(days){
  const st=sessSteps(),left=st.filter(x=>!x.done),si=streakInfo(days),tx=days[today()]||0,goal=60;
  const mins=Math.max(2,Math.round(left.reduce((a,x)=>a+(x.k==='rv'?x.n*.4:6),0)));
  const allDone=st.length>0&&!left.length;if(allDone)sessEnd();
  const lname=x=>{const C=META[x.c].C;return C.L[x.id]?C.L[x.id].t:''};
  const row=x=>{const nm=esc(META[x.c].name),ic=x.done?PH.checkc:'<i class="ss-o"></i>';
    const body=x.k==='rv'?`<b>${T('Review','Recapitulare')} · ${nm}</b><small>${x.done?T('Done for today','Gata pe azi'):T(`${x.n} question${x.n>1?'s':''} due`,`${x.n} ${x.n>1?'întrebări':'întrebare'} de recapitulat`)}</small>`
      :`<b>${esc(lname(x))}</b><small>${x.done?T('Lesson done today','Lecție terminată azi'):(x.first?T('First lesson','Prima lecție'):T('Next lesson','Următoarea lecție'))} · ${nm}</small>`;
    return x.done?`<li class="done"><span class="ss-i">${ic}</span><div>${body}</div></li>`:`<li><a href="${x.href}" data-sess><span class="ss-i">${ic}</span><div>${body}</div><span class="ss-c">${PH.caretR}</span></a></li>`};
  const wk=range(7,i=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=dkey(d);return {k,on:(days[k]||0)>0,fz:si.frozen.includes(k),tod:i===6,l:d.toLocaleDateString(LOC,{weekday:'narrow'})}});
  const strTxt=si.n?T(`${si.n} day streak`,`${si.n} ${si.n===1?'zi':'zile'} la rând`):T('No streak yet','Nicio serie încă');
  const freeTxt=si.free?T('1 free day available this week: a missed day won’t break your streak.','1 zi liberă disponibilă săptămâna asta: o zi ratată nu îți rupe seria.')
    :T('Free day used this week. Miss another day and the streak restarts.','Ziua liberă e folosită săptămâna asta. Încă o zi ratată și seria o ia de la capăt.');
  const head=allDone?T('Done for today','Gata pe azi'):left.length&&st.some(x=>x.done)?T(`${mins} min left`,`Mai ai ${mins} min`):T(`About ${mins} min`,`Cam ${mins} min`);
  const btn=allDone?`<p class="ss-ok">${si.n?T(`Streak safe: ${si.n} ${si.n===1?'day':'days'}. See you tomorrow.`,`Seria e în siguranță: ${si.n} ${si.n===1?'zi':'zile'}. Ne vedem mâine.`):T('See you tomorrow.','Ne vedem mâine.')}</p>`
    :left.length?`<a class="btn pri ss-go" href="${left[0].href}" data-sess>${st.some(x=>x.done)?T('Continue session','Continuă sesiunea'):T('Start session','Începe sesiunea')}</a>`:'';
  return `<div class="hcard sess${allDone?' fin':''}"><div class="ss-h"><div><p class="ct-cap">${T('Today’s session','Sesiunea de azi')}</p><b class="ss-t">${head}</b></div><span class="ss-str${si.n?' hot':''}${!si.todayOn&&si.n?' risk':''}" aria-label="${strTxt}">${PX.flame}<b>${si.n}</b></span></div>
   ${st.length?`<ol class="ss-l">${st.map(row).join('')}</ol>`:''}${btn}
   <div class="ss-goal"><span>${T('Daily goal','Obiectivul zilei')}</span><b>${Math.min(tx,999)} / ${goal} XP</b></div><div class="bar"><i data-w="${Math.min(100,Math.round(tx/goal*100))}%" style="width:0"></i></div>
   <div class="ss-wk" aria-label="${strTxt}">${wk.map(x=>`<span class="${x.on?'on':x.fz?'fz':''}${x.tod?' tod':''}"><i>${x.on?PH.check:x.fz?PH.snow:''}</i><small>${esc(x.l)}</small></span>`).join('')}</div>
   <p class="ss-f">${PH.snow}<span>${!si.todayOn&&si.n?T('Do something today to keep your streak. ','Fă ceva azi ca să-ți păstrezi seria. '):''}${freeTxt}</span></p></div>`;
}
document.addEventListener('click',e=>{if(e.target.closest('[data-sess]'))try{sessionStorage.setItem('sl-sess','1')}catch(x){}},true);
