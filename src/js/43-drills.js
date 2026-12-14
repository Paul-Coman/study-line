/* ---------- drills ---------- */
const DKIND={pattern:{n:T('Pattern spotting','Recunoaște tiparul'),d:T('Which technique fits? Quick rounds of 10. Spotting the pattern is most of the interview.','Ce tehnică se potrivește? Runde rapide de 10. Recunoașterea tiparului e cea mai mare parte din interviu.'),k:10},
 order:{n:T('Rebuild the code','Reconstruiește codul'),d:T('Tap shuffled lines into the right order. Builds recall of whole solutions without typing on a phone.','Atinge liniile amestecate în ordinea corectă. Îți fixezi soluții întregi fără să tastezi pe telefon.'),k:4},
 bug:{n:T('Find the bug','Găsește bugul'),d:T('Tap the broken line, like a code review or an interviewer\'s "is this correct?".','Atinge linia greșită, ca la un code review sau la întrebarea intervievatorului „e corect?”.'),k:5},
 predict:{n:T('Predict it','Prezice rezultatul'),d:T('Read code or rules and predict the result before running anything.','Citește codul sau regulile și prezice rezultatul înainte să rulezi ceva.'),k:6}};
const drillOpen=it=>!it.l||(L[it.l]&&(S.done[it.l]||open(it.l)));
function drillPool(kind){const D=(DRILLS[CID]||{})[kind]||[];return D.map((it,i)=>({it,i})).filter(x=>drillOpen(x.it))}
function drillsView(){
  const D=DRILLS[CID]||{};S.drill=S.drill||{best:{},n:{}};
  const cards=Object.keys(DKIND).filter(k=>D[k]&&D[k].length).map(k=>{const pool=drillPool(k),best=S.drill.best[k];
    return `<div class="dk${pool.length?'':' locked'}"><div><p class="px">${DKIND[k].n}</p><span>${DKIND[k].d}</span><small>${pool.length}/${D[k].length} ${T('unlocked','deblocate')}${best!=null?T(` · best ${best}%`,` · record ${best}%`):''}${k==='pattern'?T(' · includes patterns from later worlds',' · include tipare din lumile următoare'):''}</small></div>${pool.length?`<a class="btn pri px" href="#${CID}-drill-${k}">${T('Play','Joacă')} ${PX.play}</a>`:`<span class="btn px" aria-disabled="true">${PX.lock}</span>`}</div>`}).join('');
  const probs=CID==='dsa'?UNITS.flatMap(u=>u.ls).filter(id=>L[id].prob&&open(id)):[];
  const mock=CID==='dsa'?`<div class="dk${probs.length?'':' locked'}"><div><p class="px">${T('Mock interview','Interviu de probă')}</p><span>${T('A random problem from the levels you\'ve opened, with the 45-minute clock running and no lesson context.','O problemă aleatoare din nivelurile deschise, cu ceasul de 45 de minute pornit și fără contextul lecției.')}</span><small>${T(`${probs.length} problem${probs.length===1?'':'s'} in the pool`,`${probs.length} ${probs.length===1?'problemă':'probleme'} disponibile`)}</small></div>${probs.length?`<a class="btn pri px" href="#${CID}-mock">${T('Start','Începe')} ${PX.play}</a>`:`<span class="btn px" aria-disabled="true">${PX.lock}</span>`}</div>`:'';
  return `<section class="band wrap"><a class="back" href="#${CID}">${T('Map','Harta')}</a><p class="kick">${esc(M.name)} · ${T('practice','exersare')}</p><h1>${T('Drills','Exerciții')}</h1><p class="lead">${T('Short, replayable rounds. +2 XP per right answer.','Runde scurte, care se pot relua. +2 XP pentru fiecare răspuns corect.')}</p>${mock}${cards}</section>`;
}
function mountDrills(){try{sessionStorage.removeItem('sl-mock')}catch(e){}}
let DR=null;
function drillView(kind){return `<section class="band wrap"><a class="back" href="#${CID}-drills">${T('Drills','Exerciții')}</a><p class="kick">${esc(M.name)} · ${T('drill','exercițiu')}</p><h1>${esc(DKIND[kind]?DKIND[kind].n:T('Drill','Exercițiu'))}</h1><div id="dr"></div></section>`}
function mountDrill(kind){
  const el=$('#dr'),pool=shuffle(drillPool(kind)),k=Math.min(DKIND[kind].k,pool.length);
  S.drill=S.drill||{best:{},n:{}};DR={kind,q:pool.slice(0,k),i:0,ok:0,xp:0,combo:0};
  if(!k){el.innerHTML=`<p class="lead">${T('Nothing unlocked yet. Clear a level first.','Nimic deblocat încă. Trece mai întâi un nivel.')}</p>`;return}
  const head=()=>`<div class="rvh"><span class="px">${DR.i+1} / ${DR.q.length}</span><div class="segbar sm">${DR.q.map((_,j)=>`<i class="${j<DR.i?'f':''}"></i>`).join('')}</div></div>`;
  const next=()=>`<div class="row"><button class="btn pri px" id="drn">${DR.i+1<DR.q.length?T('Next','Înainte'):T('Finish','Gata')} ${PX.play}</button></div>`;
  function result(good,html){if(good){DR.ok++;DR.combo++;addXP(2,true);DR.xp+=2;fx(DR.combo>=3?'combo':'ok');if(DR.combo>=3)toast(T(`${DR.combo} in a row`,`${DR.combo} la rând`))}else{DR.combo=0;fx('bad')}
    S.drill.n[kind+':'+DR.q[DR.i].i]=(S.drill.n[kind+':'+DR.q[DR.i].i]||0)+(good?0:1);save();
    $('.fbx',el).innerHTML=html+next();$('#drn').onclick=()=>{DR.i++;draw();window.scrollTo({top:0,behavior:PREF.mo==='reduce'?'auto':'smooth'})};$('#drn').focus({preventScroll:true})}
  function draw(){
    if(DR.i>=DR.q.length){const pct=Math.round(DR.ok/DR.q.length*100),prev=S.drill.best[kind];const rec=prev==null||pct>prev;if(rec)S.drill.best[kind]=pct;save();fx('clear');
      el.innerHTML=`<div class="part rvdone"><p class="px cele-title">${pct===100?T('Perfect!','Perfect!'):T('Round clear!','Rundă terminată!')}</p><p class="px cele-xp">+<span id="drx">0</span> XP</p><p>${T(`${DR.ok} of ${DR.q.length} right`,`${DR.ok} din ${DR.q.length} corecte`)}${rec&&prev!=null?T(' · new best',' · record nou'):''}.</p><div class="row"><a class="btn pri px" href="#${CID}-drill-${kind}" id="again">${T('Again','Din nou')} ${PX.play}</a><a class="btn px" href="#${CID}-drills">${T('Drills','Exerciții')}</a></div></div>`;
      rollNum($('#drx'),DR.xp);$('#again').onclick=e=>{e.preventDefault();mountDrill(kind)};return}
    const it=DR.q[DR.i].it;
    if(kind==='pattern'){const opts=shuffle([it.a,...shuffle(PATTERNS.filter(p=>p!==it.a&&!(it.alt||[]).includes(p))).slice(0,3)]);
      el.innerHTML=head()+`<div class="part q"><p class="dprob">${esc(it.p)}</p><div class="opts">${opts.map((o,n)=>`<button class="opt" data-o="${esc(o)}"><span class="k">${"ABCD"[n]}</span><span>${esc(o)}</span></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.opts',el).onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const good=b.dataset.o===it.a;el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===it.a)x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?T('Yes.','Da.'):T('It\'s ','Este ')+esc(it.a)+'.'}</b> ${esc(it.why)}${it.alt?T(` Also fine: ${esc(it.alt.join(', '))}.`,` Merge și: ${esc(it.alt.join(', '))}.`):''}</p>`)}}
    else if(kind==='predict'){const ord=shuffle(it.o.map((_,j)=>j));
      el.innerHTML=head()+`<div class="part q"><p>${esc(it.q)}</p>${it.c?K(it.c):''}<div class="opts">${ord.map((j,n)=>`<button class="opt" data-o="${j}"><span class="k">${"ABCD"[n]}</span><span>${esc(it.o[j][0])}</span></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.opts',el).onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const j=+b.dataset.o,good=!!it.o[j][1],cj=it.o.findIndex(o=>o[1]);el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(it.o[+x.dataset.o][1])x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?T('Correct.','Corect.'):T('Not quite.','Nu chiar.')}</b> ${esc(good?it.o[j][2]:it.o[j][2]+T(' Answer: ',' Răspuns: ')+it.o[cj][0]+'. '+it.o[cj][2])}</p>`)}}
    else if(kind==='bug'){
      el.innerHTML=head()+`<div class="part q"><p><b>${esc(it.t)}</b><br>${T('Tap the line with the bug.','Atinge linia cu bugul.')}</p><div class="codel">${it.code.map((ln,n)=>`<button type="button" class="cln" data-n="${n}"><i>${n+1}</i><code>${esc(ln)||' '}</code></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.codel',el).onclick=e=>{const b=e.target.closest('.cln');if(!b||b.disabled)return;const n=+b.dataset.n,good=n===it.bug;el.querySelectorAll('.cln').forEach(x=>{x.disabled=true;if(+x.dataset.n===it.bug)x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?T('Found it.','L-ai găsit.'):T('The bug is on line ','Bugul e pe linia ')+(it.bug+1)+'.'}</b> ${esc(it.why)}</p><p class="fixl">${T('Fix:','Corectura:')} <code>${esc(it.fix)}</code></p>`)}}
    else if(kind==='order'){
      const exp=it.code,ord=(()=>{let o;do{o=shuffle(exp.map((_,j)=>j))}while(exp.length>2&&o.every((v,j)=>exp[v]===exp[j]));return o})();
      let ans=[],tries=0;
      el.innerHTML=head()+`<div class="part q"><p><b>${esc(it.t)}</b><br>${T('Tap lines in order. Tap a placed line to send it back.','Atinge liniile în ordine. Atinge o linie pusă ca s-o trimiți înapoi.')}</p><p class="plabel">${T('Your code','Codul tău')}</p><div class="codel" id="pa"></div><p class="plabel">${T('Lines left','Linii rămase')}</p><div class="codel" id="pp"></div><div class="row"><button class="btn pri px" id="pchk" disabled>${T('Check','Verifică')}</button></div><div class="fbx"></div></div>`;
      const pa=$('#pa',el),pp=$('#pp',el),chk=$('#pchk',el);
      const line=(j,n,cls='')=>`<button type="button" class="cln ${cls}" data-j="${j}">${n!=null?`<i>${n+1}</i>`:''}<code>${esc(exp[j])||' '}</code></button>`;
      function render(mark){pa.innerHTML=ans.map((j,n)=>line(j,n,mark&&mark.has(n)?'bad':'')).join('')||`<p class="meta" style="margin:8px">${T('Nothing yet.','Nimic încă.')}</p>`;pp.innerHTML=ord.filter(j=>!ans.includes(j)).map(j=>line(j,null)).join('')||'';chk.disabled=ans.length!==exp.length}
      pp.onclick=e=>{const b=e.target.closest('.cln');if(!b)return;ans.push(+b.dataset.j);fx('step');render()};
      pa.onclick=e=>{const b=e.target.closest('.cln');if(!b||chk.dataset.done)return;ans=ans.filter(j=>j!==+b.dataset.j);render()};
      const slotOk=(n)=>{const g=(it.any||[]).find(g=>g.includes(n));if(!g)return exp[ans[n]]===exp[n];const want=g.map(k=>exp[k]).sort().join('\n'),got=g.map(k=>exp[ans[k]]).sort().join('\n');return want===got};
      chk.onclick=()=>{tries++;const bad=new Set(exp.map((_,n)=>n).filter(n=>!slotOk(n)));
        if(!bad.size){chk.dataset.done=1;chk.hidden=true;render();pa.querySelectorAll('.cln').forEach(x=>x.classList.add('good'));result(tries===1,`<p class="fb good"><b>${tries===1?T('Perfect order.','Ordine perfectă.'):T('Fixed it.','Ai corectat.')}</b> ${tries===1?'':T('Counts as a miss for the score, but now it is in your head.','Contează ca greșeală la scor, dar acum o ții minte.')}</p>`);return}
        if(tries<2){fx('bad');render(bad);$('.fbx',el).innerHTML=`<p class="fb bad">${T(`<b>${bad.size} line${bad.size>1?'s are':' is'} out of place</b> (marked). Tap them to send them back and try once more.`,`<b>${bad.size} ${bad.size>1?'linii sunt':'linie e'} la locul greșit</b> (marcate). Atinge-le ca să le trimiți înapoi și mai încearcă o dată.`)}</p>`;return}
        chk.dataset.done=1;chk.hidden=true;ans=exp.map((_,j)=>j);render();pa.querySelectorAll('.cln').forEach(x=>x.classList.add('good'));result(false,`<p class="fb bad">${T('<b>Here is the right order.</b> Read it top to bottom once, then try this one again next round.','<b>Iată ordinea corectă.</b> Citește-o o dată de sus în jos, apoi reîncearcă runda viitoare.')}</p>`)};
      render()}
  }
  draw();
}
function mockView(){return `<section class="band wrap"><a class="back" href="#${CID}-drills">${T('Drills','Exerciții')}</a><p class="kick">${T('Mock interview','Interviu de probă')}</p><h1>${T('Your problem','Problema ta')}</h1><p class="lead">${T('Talk through it out loud as if someone were listening: clarify, example, brute force, then optimize. The clock is running.','Gândește cu voce tare, ca și cum te-ar asculta cineva: clarifică, exemplu, brute force, apoi optimizează. Ceasul merge.')}</p><section class="part" id="prob"></section></section>`}
function mountMock(){
  const ids=UNITS.flatMap(u=>u.ls).filter(id=>L[id].prob&&open(id)&&(M.kind!=='code'||!P[L[id].prob].lang));if(!ids.length){$('#prob').innerHTML=`<p>${T('Open a level with a problem first.','Deschide mai întâi un nivel cu o problemă.')}</p>`;return}
  let pick;try{pick=sessionStorage.getItem('sl-mock')}catch(e){}if(!ids.includes(pick)){pick=ids[Math.floor(Math.random()*ids.length)];try{sessionStorage.setItem('sl-mock',pick)}catch(e){}}
  const pid=L[pick].prob;S.iv=S.iv||{};S.iv[pid]={start:Date.now(),ph:[]};save();
  mountProblem($('#prob'),pick,pid);mountInterview($('#prob'),pid);enhanceEditor($('#code'),edLang(pid));
  const lab=$('#prob .plabel');if(lab)lab.textContent=T('Mock interview · hints cost XP and an interviewer would notice','Interviu de probă · indiciile costă XP și un intervievator ar observa');
}
