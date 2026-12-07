/* ---------- drills ---------- */
const DKIND={pattern:{n:'Pattern spotting',d:'Which technique fits? Quick rounds of 10. Spotting the pattern is most of the interview.',k:10},
 order:{n:'Rebuild the code',d:'Tap shuffled lines into the right order. Builds recall of whole solutions without typing on a phone.',k:4},
 bug:{n:'Find the bug',d:'Tap the broken line, like a code review or an interviewer\'s "is this correct?".',k:5},
 predict:{n:'Predict it',d:'Read code or rules and predict the result before running anything.',k:6}};
const drillOpen=it=>!it.l||(L[it.l]&&(S.done[it.l]||open(it.l)));
function drillPool(kind){const D=(DRILLS[CID]||{})[kind]||[];return D.map((it,i)=>({it,i})).filter(x=>drillOpen(x.it))}
function drillsView(){
  const D=DRILLS[CID]||{};S.drill=S.drill||{best:{},n:{}};
  const cards=Object.keys(DKIND).filter(k=>D[k]&&D[k].length).map(k=>{const pool=drillPool(k),best=S.drill.best[k];
    return `<div class="dk${pool.length?'':' locked'}"><div><p class="px">${DKIND[k].n.toUpperCase()}</p><span>${DKIND[k].d}</span><small>${pool.length}/${D[k].length} unlocked${best!=null?` · best ${best}%`:''}${k==='pattern'?' · includes patterns from later worlds':''}</small></div>${pool.length?`<a class="btn pri px" href="#${CID}-drill-${k}">PLAY ${PX.play}</a>`:`<span class="btn px" aria-disabled="true">${PX.lock}</span>`}</div>`}).join('');
  const probs=CID==='dsa'?UNITS.flatMap(u=>u.ls).filter(id=>L[id].prob&&open(id)):[];
  const mock=CID==='dsa'?`<div class="dk${probs.length?'':' locked'}"><div><p class="px">MOCK INTERVIEW</p><span>A random problem from the levels you've opened, with the 45-minute clock running and no lesson context.</span><small>${probs.length} problem${probs.length===1?'':'s'} in the pool</small></div>${probs.length?`<a class="btn pri px" href="#${CID}-mock">START ${PX.play}</a>`:`<span class="btn px" aria-disabled="true">${PX.lock}</span>`}</div>`:'';
  return `<section class="band wrap"><a class="back" href="#${CID}">← Back to map</a><p class="kick">${esc(M.name)} · practice</p><h1>Drills</h1><p class="lead">Short, replayable rounds. +2 XP per right answer.</p>${mock}${cards}</section>`;
}
function mountDrills(){try{sessionStorage.removeItem('sl-mock')}catch(e){}}
let DR=null;
function drillView(kind){return `<section class="band wrap"><a class="back" href="#${CID}-drills">← Drills</a><p class="kick">${esc(M.name)} · drill</p><h1>${esc(DKIND[kind]?DKIND[kind].n:'Drill')}</h1><div id="dr"></div></section>`}
function mountDrill(kind){
  const el=$('#dr'),pool=shuffle(drillPool(kind)),k=Math.min(DKIND[kind].k,pool.length);
  S.drill=S.drill||{best:{},n:{}};DR={kind,q:pool.slice(0,k),i:0,ok:0,xp:0,combo:0};
  if(!k){el.innerHTML='<p class="lead">Nothing unlocked yet. Clear a level first.</p>';return}
  const head=()=>`<div class="rvh"><span class="px">${DR.i+1} / ${DR.q.length}</span><div class="segbar sm">${DR.q.map((_,j)=>`<i class="${j<DR.i?'f':''}"></i>`).join('')}</div></div>`;
  const next=()=>`<div class="row"><button class="btn pri px" id="drn">${DR.i+1<DR.q.length?'NEXT':'FINISH'} ${PX.play}</button></div>`;
  function result(good,html){if(good){DR.ok++;DR.combo++;addXP(2,true);DR.xp+=2;fx(DR.combo>=3?'combo':'ok');if(DR.combo>=3)toast('COMBO x'+DR.combo)}else{DR.combo=0;fx('bad')}
    S.drill.n[kind+':'+DR.q[DR.i].i]=(S.drill.n[kind+':'+DR.q[DR.i].i]||0)+(good?0:1);save();
    $('.fbx',el).innerHTML=html+next();$('#drn').onclick=()=>{DR.i++;draw();window.scrollTo({top:0,behavior:PREF.mo==='reduce'?'auto':'smooth'})};$('#drn').focus({preventScroll:true})}
  function draw(){
    if(DR.i>=DR.q.length){const pct=Math.round(DR.ok/DR.q.length*100),prev=S.drill.best[kind];const rec=prev==null||pct>prev;if(rec)S.drill.best[kind]=pct;save();fx('clear');
      el.innerHTML=`<div class="part rvdone"><p class="px cele-title">${pct===100?'PERFECT!':'ROUND CLEAR!'}</p><p class="px cele-xp">+<span id="drx">0</span> XP</p><p>${DR.ok} of ${DR.q.length} right${rec&&prev!=null?' · new best':''}.</p><div class="row"><a class="btn pri px" href="#${CID}-drill-${kind}" id="again">AGAIN ${PX.play}</a><a class="btn px" href="#${CID}-drills">DRILLS</a></div></div>`;
      rollNum($('#drx'),DR.xp);$('#again').onclick=e=>{e.preventDefault();mountDrill(kind)};return}
    const it=DR.q[DR.i].it;
    if(kind==='pattern'){const opts=shuffle([it.a,...shuffle(PATTERNS.filter(p=>p!==it.a&&!(it.alt||[]).includes(p))).slice(0,3)]);
      el.innerHTML=head()+`<div class="part q"><p class="dprob">${esc(it.p)}</p><div class="opts">${opts.map((o,n)=>`<button class="opt" data-o="${esc(o)}"><span class="k">${"ABCD"[n]}</span><span>${esc(o)}</span></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.opts',el).onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const good=b.dataset.o===it.a;el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===it.a)x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?'Yes.':'It\'s '+esc(it.a)+'.'}</b> ${esc(it.why)}${it.alt?` Also fine: ${esc(it.alt.join(', '))}.`:''}</p>`)}}
    else if(kind==='predict'){const ord=shuffle(it.o.map((_,j)=>j));
      el.innerHTML=head()+`<div class="part q"><p>${esc(it.q)}</p>${it.c?K(it.c):''}<div class="opts">${ord.map((j,n)=>`<button class="opt" data-o="${j}"><span class="k">${"ABCD"[n]}</span><span>${esc(it.o[j][0])}</span></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.opts',el).onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const j=+b.dataset.o,good=!!it.o[j][1],cj=it.o.findIndex(o=>o[1]);el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(it.o[+x.dataset.o][1])x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?'Correct.':'Not quite.'}</b> ${esc(good?it.o[j][2]:it.o[j][2]+' Answer: '+it.o[cj][0]+'. '+it.o[cj][2])}</p>`)}}
    else if(kind==='bug'){
      el.innerHTML=head()+`<div class="part q"><p><b>${esc(it.t)}</b><br>Tap the line with the bug.</p><div class="codel">${it.code.map((ln,n)=>`<button type="button" class="cln" data-n="${n}"><i>${n+1}</i><code>${esc(ln)||' '}</code></button>`).join('')}</div><div class="fbx"></div></div>`;
      $('.codel',el).onclick=e=>{const b=e.target.closest('.cln');if(!b||b.disabled)return;const n=+b.dataset.n,good=n===it.bug;el.querySelectorAll('.cln').forEach(x=>{x.disabled=true;if(+x.dataset.n===it.bug)x.classList.add('good')});if(!good)b.classList.add('bad','shake');
        result(good,`<p class="fb ${good?'good':'bad'}"><b>${good?'Found it.':'The bug is on line '+(it.bug+1)+'.'}</b> ${esc(it.why)}</p><p class="fixl">Fix: <code>${esc(it.fix)}</code></p>`)}}
    else if(kind==='order'){
      const exp=it.code,ord=(()=>{let o;do{o=shuffle(exp.map((_,j)=>j))}while(exp.length>2&&o.every((v,j)=>exp[v]===exp[j]));return o})();
      let ans=[],tries=0;
      el.innerHTML=head()+`<div class="part q"><p><b>${esc(it.t)}</b><br>Tap lines in order. Tap a placed line to send it back.</p><p class="plabel">Your code</p><div class="codel" id="pa"></div><p class="plabel">Lines left</p><div class="codel" id="pp"></div><div class="row"><button class="btn pri px" id="pchk" disabled>CHECK</button></div><div class="fbx"></div></div>`;
      const pa=$('#pa',el),pp=$('#pp',el),chk=$('#pchk',el);
      const line=(j,n,cls='')=>`<button type="button" class="cln ${cls}" data-j="${j}">${n!=null?`<i>${n+1}</i>`:''}<code>${esc(exp[j])||' '}</code></button>`;
      function render(mark){pa.innerHTML=ans.map((j,n)=>line(j,n,mark&&mark.has(n)?'bad':'')).join('')||'<p class="meta" style="margin:8px">Nothing yet.</p>';pp.innerHTML=ord.filter(j=>!ans.includes(j)).map(j=>line(j,null)).join('')||'';chk.disabled=ans.length!==exp.length}
      pp.onclick=e=>{const b=e.target.closest('.cln');if(!b)return;ans.push(+b.dataset.j);fx('step');render()};
      pa.onclick=e=>{const b=e.target.closest('.cln');if(!b||chk.dataset.done)return;ans=ans.filter(j=>j!==+b.dataset.j);render()};
      const slotOk=(n)=>{const g=(it.any||[]).find(g=>g.includes(n));if(!g)return exp[ans[n]]===exp[n];const want=g.map(k=>exp[k]).sort().join('\n'),got=g.map(k=>exp[ans[k]]).sort().join('\n');return want===got};
      chk.onclick=()=>{tries++;const bad=new Set(exp.map((_,n)=>n).filter(n=>!slotOk(n)));
        if(!bad.size){chk.dataset.done=1;chk.hidden=true;render();pa.querySelectorAll('.cln').forEach(x=>x.classList.add('good'));result(tries===1,`<p class="fb good"><b>${tries===1?'Perfect order.':'Fixed it.'}</b> ${tries===1?'':'Counts as a miss for the score, but now it is in your head.'}</p>`);return}
        if(tries<2){fx('bad');render(bad);$('.fbx',el).innerHTML=`<p class="fb bad"><b>${bad.size} line${bad.size>1?'s are':' is'} out of place</b> (marked). Tap them to send them back and try once more.</p>`;return}
        chk.dataset.done=1;chk.hidden=true;ans=exp.map((_,j)=>j);render();pa.querySelectorAll('.cln').forEach(x=>x.classList.add('good'));result(false,`<p class="fb bad"><b>Here is the right order.</b> Read it top to bottom once, then try this one again next round.</p>`)};
      render()}
  }
  draw();
}
function mockView(){return `<section class="band wrap"><a class="back" href="#${CID}-drills">← Drills</a><p class="kick">Mock interview</p><h1>Your problem</h1><p class="lead">Talk through it out loud as if someone were listening: clarify, example, brute force, then optimize. The clock is running.</p><section class="part" id="prob"></section></section>`}
function mountMock(){
  const ids=UNITS.flatMap(u=>u.ls).filter(id=>L[id].prob&&open(id)&&(M.kind!=='code'||!P[L[id].prob].lang));if(!ids.length){$('#prob').innerHTML='<p>Open a level with a problem first.</p>';return}
  let pick;try{pick=sessionStorage.getItem('sl-mock')}catch(e){}if(!ids.includes(pick)){pick=ids[Math.floor(Math.random()*ids.length)];try{sessionStorage.setItem('sl-mock',pick)}catch(e){}}
  const pid=L[pick].prob;S.iv=S.iv||{};S.iv[pid]={start:Date.now(),ph:[]};save();
  mountProblem($('#prob'),pick,pid);mountInterview($('#prob'),pid);enhanceEditor($('#code'),edLang(pid));
  const lab=$('#prob .plabel');if(lab)lab.textContent='Mock interview · hints cost XP and an interviewer would notice';
}
