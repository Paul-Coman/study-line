/* ---------- server connection ---------- */
const CONN={url:'',token:''};let CAN_RUN=false;
try{const c=JSON.parse(localStorage.getItem('sl-conn')||'{}');CONN.url=c.url||'';CONN.token=c.token||''}catch(e){}
const apiBase=(u=CONN.url)=>(u||'').replace(/\/+$/,'')+'/api';
function api(p,o={},conn=CONN){return fetch(apiBase(conn.url)+p,{...o,headers:{'authorization':'Bearer '+conn.token,'content-type':'application/json'}})}
async function apiCoach(input,opts={}){
  const messages=typeof input==='string'?[{role:'user',content:input}]:input;
  let r;try{r=await api('/coach',{method:'POST',body:JSON.stringify({messages,tier:opts.modelTier}),signal:opts.signal})}catch(e){if(e&&e.name==='AbortError')throw e;throw {code:'unavailable'}}
  if(r.status===401){needSetup('The server rejected the token.');throw {code:'not_granted'}}
  if(r.status===429)throw {code:'rate_limited'};if(!r.ok)throw {code:'unavailable'};
  const rd=r.body.getReader(),dec=new TextDecoder();let text='';
  for(;;){const {done,value}=await rd.read();if(done)break;text+=dec.decode(value,{stream:true});if(opts.onText)opts.onText({text})}
  return {text};
}
const DBSHIM={doc:p=>{const key=p.toLowerCase().replace(/[^a-z0-9-]/g,'-');return {
  get:async()=>{const r=await api('/state/'+key);if(r.status===404)return {exists:false,data:()=>undefined};if(!r.ok)throw {code:'unavailable'};const j=await r.json();return {exists:true,data:()=>j}},
  set:async o=>{const r=await api('/state/'+key,{method:'PUT',body:JSON.stringify(o)});if(!r.ok)throw {code:'unavailable'}}}}};
async function connect(){
  if(!CONN.token){SAMPLE_DONE=true;setSync('Not connected: saved on this device');return}
  try{const r=await api('/health');const j=await r.json();
    if(!j.authed){SAMPLE_DONE=true;needSetup('The server rejected the token.');return}
    SAMPLE=j.coach?apiCoach:null;SAMPLE_DONE=true;CAN_RUN=true;DB=DBSHIM;attachRemote();
  }catch(e){SAMPLE_DONE=true;setSync('Offline: saved on this device')}
}
function needSetup(msg){try{sessionStorage.setItem('sl-msg',msg||'')}catch(e){}location.hash='#setup'}
function setupView(){
  let msg='';try{msg=sessionStorage.getItem('sl-msg')||'';sessionStorage.removeItem('sl-msg')}catch(e){}
  return `<section class="band wrap"><div class="hcard" style="grid-template-columns:1fr"><div><p class="eyebrow">Connection</p><h1>Connect your server</h1>
  <p class="sub">Lessons, quizzes and visuals work offline. Running Kotlin, the AI buddy and syncing between devices need your Study Line server.</p>
  ${msg?`<div class="note" style="border-color:var(--bad);background:var(--badsoft)">${esc(msg)}</div>`:''}
  <form id="cf"><div class="field"><label for="cu">Server URL</label><input id="cu" type="url" inputmode="url" autocomplete="url" placeholder="https://study.example.com" value="${esc(CONN.url)}"><small>Leave empty if this app is served by the server itself.</small></div>
  <div class="field"><label for="ct">Access token</label><input id="ct" type="password" autocomplete="current-password" value="${esc(CONN.token)}"><small>The APP_TOKEN from the server's .env file.</small></div>
  <div class="row"><button class="btn pri" type="submit">Connect</button><a class="btn" href="#${CID}">Continue offline</a>${CONN.token?'<button class="btn" type="button" id="cout">Disconnect</button>':''}</div><p class="meta" id="cst"></p></form></div></div></section>`;
}
function mountSetup(){
  const f=$('#cf');if(!f)return;
  f.onsubmit=async e=>{e.preventDefault();const c={url:$('#cu').value.trim(),token:$('#ct').value.trim()};const st=$('#cst');st.textContent='Checking…';
    try{const r=await api('/health',{},c);const j=await r.json();if(!j.authed){st.textContent='Connected, but the token is wrong.';return}
      CONN.url=c.url;CONN.token=c.token;localStorage.setItem('sl-conn',JSON.stringify(CONN));st.textContent=j.coach?'Connected.':'Connected (no Anthropic key on the server, so the coach is off).';
      LOADSEQ++;UNITS=null;connect();setTimeout(()=>{location.hash='#'+CID},400)}
    catch(err){st.textContent='Could not reach '+(c.url||location.origin)+'. Check the URL and that the server allows this origin (ALLOWED_ORIGINS).'}};
  const o=$('#cout');if(o)o.onclick=()=>{CONN.token='';localStorage.setItem('sl-conn',JSON.stringify(CONN));DB=null;REF=null;SAMPLE=null;CAN_RUN=false;location.hash='#'+CID};
}

/* ---------- app-like touch behavior ---------- */
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
