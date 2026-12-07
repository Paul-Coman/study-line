/* ---------- quiz ---------- */
function mountQuiz(el,id){
  const Q=L[id].quiz;S.quiz[id]=S.quiz[id]||{};let combo=0;
  el.innerHTML=Q.map((q,i)=>`<div class="q" data-q="${i}"><p>${i+1}. ${esc(q.q)}</p>${q.c?K(q.c):''}<div class="opts">${q.o.map((o,j)=>`<button class="opt" data-o="${j}"><span class="k">${"ABCDEF"[j]}</span><span>${esc(o[0])}</span></button>`).join('')}</div><div class="fbx"></div></div>`).join('');
  function showOk(i){const box=el.querySelector(`[data-q="${i}"]`),q=Q[i],j=q.o.findIndex(o=>o[1]);box.querySelectorAll('.opt').forEach((b,k)=>{b.disabled=true;if(k===j)b.classList.add('good')});box.querySelector('.fbx').innerHTML=`<p class="fb good"><b>Correct.</b> ${esc(q.o[j][2])}</p>`}
  Q.forEach((q,i)=>{const r=S.quiz[id][i];if(r&&r.ok)showOk(i)});
  el.onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const box=b.closest('.q'),i=+box.dataset.q,j=+b.dataset.o,q=Q[i],good=!!q.o[j][1];
    let r=S.quiz[id][i];const first=!r;if(!r){r=S.quiz[id][i]={f:good,ok:good};if(good)addXP(10)}else if(good)r.ok=true;if(!good){logMiss(id,i,j);srsAdd(id,i,true)}if(first){combo=good?combo+1:0;if(good&&combo>=3){addXP(5,true);toast('COMBO x'+combo+'! +5 XP')}}save();fx(good?(first&&combo>=3?'combo':'ok'):'bad');if(!good){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}
    if(good){showOk(i);refreshBar(id)}else{box.querySelectorAll('.opt').forEach(x=>x.classList.remove('bad'));b.classList.add('bad');box.querySelector('.fbx').innerHTML=`<p class="fb bad"><b>Not quite.</b> ${esc(q.o[j][2])} Try again.</p>`}};
}

/* ---------- problems + coach ---------- */
function mountProblem(el,id,pid){
  const p=P[pid],code=M.kind==='code'&&!p.lang,pre=CID+'-';
  el.innerHTML=`<p class="plabel">${M.probWord} · 40 XP, −10 per hint</p><h2>${esc(p.t)}</h2>${p.s}${p.c.length?`<p style="margin-bottom:4px"><b>${code?'Constraints':'Rules'}</b></p><ul style="margin-top:0">${p.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}${(p.e||[]).map(e=>`<div class="ex">${esc(e[0])}\n→ ${esc(e[1])}${e[2]?'\n  '+esc(e[2]):''}</div>`).join('')}
  <div id="hints"></div><div class="row" style="margin:8px 0 20px"><button class="btn" id="hbtn"></button></div>
  ${code?`<p class="plabel">Your approach, as you'd say it out loud</p><textarea id="appr" rows="4" placeholder="Brute force and its cost, the idea that beats it, then time and space. 3–5 sentences." aria-label="Your approach"></textarea><p class="plabel" style="margin-top:14px">Your Kotlin</p>`:`<p class="plabel">Your answer <span class="lang">· ${esc(p.lang||'')}</span></p>`}
  <div class="keys" id="keys">${M.keys.map(k=>`<button type="button" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div>
  <textarea class="code" id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Your answer"></textarea>
  <div class="row" style="margin-top:10px">${code?'<button class="btn" id="runx">Run examples</button><button class="btn pri" id="subt">Submit</button><button class="btn" id="submit">Interview feedback</button>':'<button class="btn pri" id="submit">Submit for review</button>'}${!code&&p.ref?'<button class="btn" id="model">Model answer</button>':''}<button class="btn" id="reset">Reset</button><button class="btn" id="self" hidden>Mark ${code?'solved':'passed'} myself</button></div>
  <div id="res"></div><div id="solvedbox"></div><div id="pchat"></div>`;
  const ta=$('#code',el),ck=pre+'code-'+pid,ap=$('#appr',el),ak=pre+'appr-'+pid;
  if(ap){try{ap.value=localStorage.getItem(ak)||''}catch(e){}ap.addEventListener('input',()=>{try{localStorage.setItem(ak,ap.value)}catch(e){}})}
  let saved=null;try{saved=localStorage.getItem(ck)}catch(e){}
  ta.value=saved||p.fn;
  const persist=()=>{try{localStorage.setItem(ck,ta.value)}catch(e){}};
  ta.addEventListener('input',persist);
  const ins=t=>{const s=ta.selectionStart,e=ta.selectionEnd;ta.setRangeText(t,s,e,'end');ta.focus();persist()};
  ta.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();ins(M.indent)}else if(e.key==='Enter'){const line=ta.value.slice(0,ta.selectionStart).split('\n').pop();const ind=line.match(/^\s*/)[0]+(/[{(\[]\s*$/.test(line)?M.indent:'');e.preventDefault();ins('\n'+ind)}});
  $('#keys',el).onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)ins(k==='Tab'?M.indent:k)};
  $('#reset',el).onclick=()=>{ta.value=p.fn;persist()};
  const mb=$('#model',el);if(mb)mb.onclick=()=>{if(ta.value.trim().length<p.fn.trim().length+40)return toast('Write your own answer first: comparing is where the learning happens');
    const box=$('#res',el);box.innerHTML=`<div class="res model"><div class="rh">Model answer and grading notes</div><p></p><p class="req">Compare point by point. If you covered the essentials, mark it passed.</p></div>`;$('p',box).textContent=p.ref;$('#self',el).hidden=false;$('#self',el).onclick=()=>solve(false);fx('hint');box.scrollIntoView({behavior:'smooth',block:'nearest'})};
  function drawHints(){const n=S.hints[pid]||0;$('#hints',el).innerHTML=p.h.slice(0,n).map((h,i)=>`<div class="hint"><b>Hint ${i+1}</b>${esc(h)}</div>`).join('');const b=$('#hbtn',el);if(n>=p.h.length)b.hidden=true;else{b.hidden=false;b.textContent=`Show hint ${n+1} of ${p.h.length}${S.solved[pid]?'':' (−10 XP)'}`}}
  $('#hbtn',el).onclick=()=>{S.hints[pid]=(S.hints[pid]||0)+1;save();fx('hint');drawHints()};drawHints();
  function drawSolved(){const s=S.solved[pid];$('#solvedbox',el).innerHTML=s?`<div class="solved">${code?'Solved':'Passed'}${s.v==='tests'?': all tests pass':s.v?', confirmed by the coach':' (self-checked)'}. You can keep refining it or ask follow-ups.</div>`:''}
  drawSolved();
  const solve=v=>{if(S.solved[pid])return;S.solved[pid]={v,at:Date.now()};if(mountInterview.done)mountInterview.done();addXP(Math.max(10,40-10*(S.hints[pid]||0)));save();drawSolved();refreshBar(id)};
  const txt=(()=>{const d=document.createElement('div');d.innerHTML=(code?'':(L[id].cards||''))+p.s;return d.textContent.replace(/\s+/g,' ').trim()})();
  const ctx=`${COACH}\n\n${code?'PROBLEM':'EXERCISE'}: ${p.t}\n${txt}\n${code?'Constraints':'Rules'}: ${p.c.join('; ')}\n${(p.e||[]).length?'Examples: '+p.e.map(e=>e[0]+' -> '+e[1]).join(' | ')+'\n':''}${p.ref?`\nREFERENCE and grading notes (never reveal the expected answer):\n${p.ref}\n`:''}\n`;
  const chat=mountChat($('#pchat',el),'prob-'+pid,{context:ctx,placeholder:code?'Stuck? Ask for a nudge, or explain your idea first':'Stuck? Ask for a nudge, or explain your reasoning',code:()=>ta.value,onReply:(t,sub)=>{if(sub&&/^\s*VERDICT:\s*CORRECT/i.test(t))solve(true)},onRestore:d=>{if(d.code&&!saved){ta.value=d.code;persist()}}});
  $('#submit',el).onclick=()=>{const c=ta.value.trim();if(!c||c===p.fn.trim())return toast(code?'Write some code first':'Write your answer first');
    if(code){const ex=ap.value.trim();if(ex.length<20){ap.focus();return toast('Explain your approach first: interviewers grade it')}chat.send(`${REVIEW}\nHints seen: ${S.hints[pid]||0} of 3.\n\nCANDIDATE'S EXPLANATION:\n${ex}\n\nCANDIDATE'S CODE (Kotlin):\n${c}`,'Submitted my approach and code for review.',true)}
    else chat.send(`${REVIEW}\nHints seen: ${S.hints[pid]||0} of 3.\n\nSUBMISSION:\n${c}`,'Submitted for review.',true)};

  if(code){
    const res=$('#res',el),bR=$('#runx',el),bS=$('#subt',el);
    const fmtMs=ms=>ms>=1000?(ms/1000).toFixed(1)+' s':ms+' ms';
    function renderRes(j,mode){
      if(j.status==='compile_error'){fx('bad');res.innerHTML=`<div class="res"><div class="rh bad">Compile error</div><pre></pre></div>`;$('pre',res).textContent=j.message||'';return}
      if(j.status!=='done'){res.innerHTML=`<div class="res"><div class="rh bad">${esc(j.message||'Something went wrong')}</div>${j.stdout?'<pre class="so"></pre>':''}${j.stderr?'<pre class="se"></pre>':''}</div>`;if(j.stdout)$('.so',res).textContent=j.stdout;if(j.stderr)$('.se',res).textContent=j.stderr;return}
      const r=j.result;
      if(r.status!=='ok'){res.innerHTML=`<div class="res"><div class="rh bad">${esc(r.message||'Error')}</div></div>`;return}
      const all=r.passed===r.total;fx(all?'ok':'bad');
      let h=`<div class="res"><div class="rh ${all?'ok':'bad'}"><span>${r.passed} / ${r.total} ${mode==='submit'?'tests':'examples'} passed</span><small>${j.via?'Kotlin Playground · '+fmtMs(j.compileMs||0)+' total':`compile ${fmtMs(j.compileMs||0)} · run ${fmtMs(j.runMs||0)}`}</small></div>`;
      for(const t of r.tests){const show=t.visible||t.status!=='pass';
        h+=`<div class="tr"><div class="tn"><span>${esc(t.name)}${t.visible?'':' <small style="color:var(--muted)">(hidden)</small>'}</span><span class="tc ${t.status}">${t.status==='pass'?'Pass':t.status==='fail'?'Wrong answer':t.status==='timeout'?'Too slow':t.status==='skipped'?'Skipped':'Error'}${t.ms!=null&&t.status!=='skipped'?' · '+t.ms+' ms':''}</span></div>`;
        if(show&&t.status!=='skipped')h+=`<div class="kv"><b>input</b><span>${esc(t.input||'')}</span><b>expected</b><span>${esc(t.expected||'')}</span>${t.got!=null?`<b>got</b><span>${esc(t.got)}</span>`:''}${t.error?`<b>error</b><span>${esc(t.error)}</span>`:''}</div>`;
        h+=`</div>`}
      if(j.stdout)h+=`<pre class="so"></pre>`;
      if(!all&&SAMPLE)h+=`<div class="row"><button class="btn" id="why">Ask the buddy why it fails</button></div>`;
      res.innerHTML=h+`</div>`;if(j.stdout)$('.so',res).textContent='Your output:\n'+j.stdout;
      const w=$('#why',res);if(w&&r.firstFail)w.onclick=()=>{const f=r.firstFail;chat.send(`My code fails a test. Explain WHY in terms of my logic and give the smallest hint toward a fix. Do not write the fixed code.\nTest: ${f.name}\nInput: ${f.input}\nExpected: ${f.expected}\nGot: ${f.got??'(none)'}\nError: ${f.error??'(none)'}\n\nMY CODE (Kotlin):\n${ta.value}`,`Why does "${f.name}" fail?`,false);w.disabled=true};
    }
    async function exec(mode){
      if(!CAN_RUN&&!navigator.onLine){toast('Offline: running Kotlin needs a connection');return}
      bR.disabled=bS.disabled=true;res.innerHTML=`<div class="res"><div class="rh wait">${mode==='submit'?'Compiling and running all tests…':'Compiling and running the examples…'}<small>Kotlin compiles in a few seconds</small></div></div>`;
      try{if(!CAN_RUN){const j=await runPlayground(pid,ta.value,mode);renderRes(j,mode);if(mode==='submit'&&j.status==='done'&&j.result.passed===j.result.total)solve('tests');return}
        const r=await api('/run',{method:'POST',body:JSON.stringify({problem:pid,code:ta.value,mode})});
        if(r.status===401){needSetup('The server rejected the token.');return}
        const j=await r.json();renderRes(j,mode);
        if(mode==='submit'&&j.status==='done'&&j.result&&j.result.status==='ok'&&j.result.passed===j.result.total)solve('tests');
      }catch(e){res.innerHTML=`<div class="res"><div class="rh bad">${CAN_RUN?'Could not reach the server.':'Could not reach the Kotlin Playground server. Check your connection and try again.'}</div></div>`}
      finally{bR.disabled=bS.disabled=false}
    }
    bR.onclick=()=>exec('run');bS.onclick=()=>exec('submit');
  }
  chat.ready.then(ok=>{if(!ok){$('#submit',el).hidden=true;if(!code||!CAN_RUN){const sb=$('#self',el);sb.hidden=false;sb.onclick=()=>solve(false)}}});
}
function mountChat(el,key,cfg){
  el.innerHTML=`<div class="log"></div><form class="row" style="align-items:stretch"><textarea rows="2" placeholder="${esc(cfg.placeholder||'Ask a question')}" aria-label="Message to coach" style="flex:1 1 220px"></textarea><button class="btn" type="submit">Ask</button></form><p class="req" hidden data-off>The AI buddy needs your server (with an Anthropic API key). <a href="#setup">Connect</a></p>`;
  const log=$('.log',el),form=$('form',el),inp=$('textarea',form),cid=CID,ck=cid+'-chat-'+key,dk='chats/'+cid+'-'+key;
  let msgs=[];try{msgs=JSON.parse(localStorage.getItem(ck)||'[]')}catch(e){}
  let busy=false;
  function coachInto(d,t){d.textContent='';const mm=t.match(/^\s*VERDICT:\s*([A-Z ]+?)\s*(\n|$)/i);if(mm){const b=document.createElement('span');b.className='verdict'+(/CORRECT/i.test(mm[1])?' good':'');b.textContent=mm[1].trim().toUpperCase();d.appendChild(b);d.appendChild(document.createElement('br'));t=t.slice(mm[0].length)}d.appendChild(document.createTextNode(t))}
  function draw(){log.innerHTML='';for(const m of msgs){const d=document.createElement('div');d.className='msg '+(m.role==='user'?'me':'coach');if(m.role==='user')d.textContent=m.show||m.content;else coachInto(d,m.content);log.appendChild(d)}}
  function persist(){try{localStorage.setItem(ck,JSON.stringify(msgs))}catch(e){}if(DB){const body={msgs,updated:Date.now()};if(cfg.code)body.code=cfg.code();DB.doc(dk).set(body).catch(()=>{})}}
  draw();
  const ready=(async()=>{for(let i=0;i<60&&!SAMPLE_DONE;i++)await new Promise(r=>setTimeout(r,200));if(!SAMPLE){form.hidden=true;$('[data-off]',el).hidden=false;return false}
    if(DB&&!msgs.length){try{let s=await DB.doc(dk).get();if(!s.exists&&cid==='dsa')s=await DB.doc('chats/'+key).get();if(s.exists){const d=s.data()||{};if(Array.isArray(d.msgs)&&!msgs.length){msgs=d.msgs.filter(m=>m&&(m.role==='user'||m.role==='assistant')&&typeof m.content==='string');draw()}if(cfg.onRestore)cfg.onRestore(d)}}catch(e){}}
    return true})();
  async function send(content,show,isSubmit){
    if(busy)return;if(!SAMPLE)return toast('Coach not available here');busy=true;
    const first=msgs.length===0;msgs.push({role:'user',content:(first?cfg.context:'')+content,show});draw();
    const d=document.createElement('div');d.className='msg coach';d.textContent='Thinking…';log.appendChild(d);d.scrollIntoView({block:'nearest',behavior:'smooth'});
    let hist=msgs.map(m=>({role:m.role,content:m.content}));if(hist.length>15)hist=hist.slice(0,2).concat(hist.slice(-13));
    try{const r=await SAMPLE(hist,{modelTier:'complex',cache:false,onText:({text})=>coachInto(d,text)});msgs.push({role:'assistant',content:r.text});coachInto(d,r.text);persist();if(cfg.onReply)cfg.onReply(r.text,isSubmit)}
    catch(e){msgs.pop();d.remove();draw();toast(e&&e.code==='rate_limited'?'Coach is rate-limited, try again in a minute':'Coach did not answer, try again')}
    busy=false;
  }
  form.onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(!q)return;inp.value='';send(q,q,false)};
  inp.onkeydown=e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();form.requestSubmit()}};
  return {send,ready};
}
