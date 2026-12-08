/* ---------- server connection ---------- */
const CONN={url:'',token:''};let CAN_RUN=false;
try{const c=JSON.parse(localStorage.getItem('sl-conn')||'{}');CONN.url=c.url||'';CONN.token=c.token||''}catch(e){}
const apiBase=(u=CONN.url)=>(u||'').replace(/\/+$/,'')+'/api';
function api(p,o={},conn=CONN){return fetch(apiBase(conn.url)+p,{...o,headers:{'authorization':'Bearer '+conn.token,'content-type':'application/json'}})}
async function apiCoach(input,opts={}){
  const messages=typeof input==='string'?[{role:'user',content:input}]:input;
  let r;try{r=await api('/coach',{method:'POST',body:JSON.stringify({messages,tier:opts.modelTier}),signal:opts.signal})}catch(e){if(e&&e.name==='AbortError')throw e;throw {code:'unavailable'}}
  if(r.status===401){needSetup(T('The server rejected the token.','Serverul a respins tokenul.'));throw {code:'not_granted'}}
  if(r.status===429)throw {code:'rate_limited'};if(!r.ok)throw {code:'unavailable'};
  const rd=r.body.getReader(),dec=new TextDecoder();let text='';
  for(;;){const {done,value}=await rd.read();if(done)break;text+=dec.decode(value,{stream:true});if(opts.onText)opts.onText({text})}
  return {text};
}
const DBSHIM={doc:p=>{const key=p.toLowerCase().replace(/[^a-z0-9-]/g,'-');return {
  get:async()=>{const r=await api('/state/'+key);if(r.status===404)return {exists:false,data:()=>undefined};if(!r.ok)throw {code:'unavailable'};const j=await r.json();return {exists:true,data:()=>j}},
  set:async o=>{const r=await api('/state/'+key,{method:'PUT',body:JSON.stringify(o)});if(!r.ok)throw {code:'unavailable'}}}}};
async function connect(){
  if(!CONN.token){SAMPLE_DONE=true;setSync(T('Not connected: saved on this device','Neconectat: salvat pe acest dispozitiv'));return}
  try{const r=await api('/health');const j=await r.json();
    if(!j.authed){SAMPLE_DONE=true;needSetup(T('The server rejected the token.','Serverul a respins tokenul.'));return}
    SAMPLE=j.coach?apiCoach:null;SAMPLE_DONE=true;CAN_RUN=true;DB=DBSHIM;attachRemote();
  }catch(e){SAMPLE_DONE=true;setSync(T('Offline: saved on this device','Offline: salvat pe acest dispozitiv'))}
}
function needSetup(msg){try{sessionStorage.setItem('sl-msg',msg||'')}catch(e){}location.hash='#setup'}
function setupView(){
  let msg='';try{msg=sessionStorage.getItem('sl-msg')||'';sessionStorage.removeItem('sl-msg')}catch(e){}
  return `<section class="band wrap"><div class="hcard" style="grid-template-columns:1fr"><div><p class="eyebrow">${T('Connection','Conexiune')}</p><h1>${T('Connect your server','Conectează serverul')}</h1>
  <p class="sub">${T('Lessons, quizzes and visuals work offline. Running Kotlin, the AI buddy and syncing between devices need your Study Line server.','Lecțiile, quizurile și vizualurile merg offline. Rularea Kotlin, antrenorul AI și sincronizarea între dispozitive au nevoie de serverul Study Line.')}</p>
  ${msg?`<div class="note" style="border-color:var(--bad);background:var(--badsoft)">${esc(msg)}</div>`:''}
  <form id="cf"><div class="field"><label for="cu">${T('Server URL','URL server')}</label><input id="cu" type="url" inputmode="url" autocomplete="url" placeholder="https://study.example.com" value="${esc(CONN.url)}"><small>${T('Leave empty if this app is served by the server itself.','Lasă gol dacă aplicația e servită chiar de server.')}</small></div>
  <div class="field"><label for="ct">${T('Access token','Token de acces')}</label><input id="ct" type="password" autocomplete="current-password" value="${esc(CONN.token)}"><small>${T('The APP_TOKEN from the server\'s .env file.','APP_TOKEN din fișierul .env al serverului.')}</small></div>
  <div class="row"><button class="btn pri" type="submit">${T('Connect','Conectează')}</button><a class="btn" href="#${CID}">${T('Continue offline','Continuă offline')}</a>${CONN.token?`<button class="btn" type="button" id="cout">${T('Disconnect','Deconectează')}</button>`:''}</div><p class="meta" id="cst"></p></form></div></div></section>`;
}
function mountSetup(){
  const f=$('#cf');if(!f)return;
  f.onsubmit=async e=>{e.preventDefault();const c={url:$('#cu').value.trim(),token:$('#ct').value.trim()};const st=$('#cst');st.textContent=T('Checking…','Verific…');
    try{const r=await api('/health',{},c);const j=await r.json();if(!j.authed){st.textContent=T('Connected, but the token is wrong.','Conectat, dar tokenul e greșit.');return}
      CONN.url=c.url;CONN.token=c.token;localStorage.setItem('sl-conn',JSON.stringify(CONN));st.textContent=j.coach?T('Connected.','Conectat.'):T('Connected (no Anthropic key on the server, so the coach is off).','Conectat (serverul n-are cheie Anthropic, deci antrenorul e oprit).');
      LOADSEQ++;UNITS=null;connect();setTimeout(()=>{location.hash='#'+CID},400)}
    catch(err){st.textContent=T('Could not reach ','Nu pot ajunge la ')+(c.url||location.origin)+T('. Check the URL and that the server allows this origin (ALLOWED_ORIGINS).','. Verifică URL-ul și dacă serverul permite această origine (ALLOWED_ORIGINS).')}};
  const o=$('#cout');if(o)o.onclick=()=>{CONN.token='';localStorage.setItem('sl-conn',JSON.stringify(CONN));DB=null;REF=null;SAMPLE=null;CAN_RUN=false;location.hash='#'+CID};
}

/* ---------- app-like touch behavior ---------- */
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
