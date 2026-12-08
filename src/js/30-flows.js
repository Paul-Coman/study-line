/* ---------- live flow diagrams ---------- */
const FX=[14,138,262],FW=104;
const FLOWS={dsa:{},sdv:{
comms:{h:250,sec:[[14,'Publish/subscribe'],[160,'RPC on a channel']],
 nodes:{pub:[0,40,'Tires','publisher','k2'],topic:[1,40,'front-left','topic','k4'],sub1:[2,24,'Climate','subscriber','k2',42],sub2:[2,76,'Telemetry','subscriber','k2',42],
  cli:[0,184,'Seat UI','client','k3'],chan:[1,184,'driver-seat','channel','k4'],srv:[2,184,'Heater','server','k3']},
 edges:{p1:['pub','topic'],p2:['topic','sub1',{dy:-6}],p3:['topic','sub2',{dy:6}],q1:['cli','chan',{dy:-9}],q2:['chan','srv',{dy:-9}],r1:['srv','chan',{dy:9,resp:1}],r2:['chan','cli',{dy:9,resp:1}]},
 info:{pub:'Tires publishes TirePressure on topic front-left. It has no idea who listens.',topic:'A topic is a named pub/sub stream of one message type: many-to-many, decoupled, no reply path.',sub1:'Climate subscribes to front-left and gets every reading. It never calls the publisher.',sub2:'Telemetry subscribes to the same topic. Adding it changed nothing for the publisher.',cli:'Seat UI is an RPC client. It names the channel driver-seat, never a server or a VM.',chan:'A channel is the rendezvous for one RPC service. The middleware finds the server behind it.',srv:'Heater serves SeatHeatingService on driver-seat and answers every request.'},
 sc:[{t:'Publish a reading',s:[
  {say:'Tires publishes TirePressure(32 kPa) on topic front-left.',go:['p1'],c:'k2'},
  {say:'The topic fans out to every subscriber at once.',go:['p2','p3'],c:'k2',set:{sub1:['32 kPa','on'],sub2:['32 kPa','on']}},
  {say:'Both got the reading, and the publisher never learned who they are. Add a third subscriber and nothing on the publisher side changes.'}]},
 {t:'Call an RPC',s:[
  {say:'Seat UI calls SetSeatHeating(HIGH) on channel driver-seat.',go:['q1'],c:'k3'},
  {say:'The middleware resolves the channel to the Heater server. The client never names a VM.',go:['q2'],c:'k3'},
  {say:'Heater applies the setting and returns success=true.',go:['r1'],c:'ok',set:{srv:['HIGH','on']}},
  {say:'The response reaches Seat UI. That reply path is why commands are RPCs, not topics.',go:['r2'],c:'ok',set:{cli:['success','ok']}}]}]},
arch:{h:262,
 nodes:{core:[0,40,'SDV Core','headless · Rust','k1'],media:[0,110,'SDV Media','cluster · HAR','k1'],ivi:[0,190,'SDV IVI','apps · CarService','k1'],
  comms:[1,110,'SDV Comms','vsock · Ethernet','k4'],gw:[1,190,'ISdvGateway','VHAL bridge','k4'],someip:[2,40,'SOME/IP','ISomeIpStack','k3'],ecu:[2,110,'ECU','AUTOSAR','k3']},
 edges:{cc:['core','comms'],mc:['media','comms'],ig:['ivi','gw'],gc:['gw','comms'],cs:['core','someip'],se:['someip','ecu']},
 info:{core:'SDV Core: headless Android without a JVM. Your Rust service bundles run here.',media:'SDV Media: cockpit graphics outside IVI. Display Safety (HAR + Safety Monitor) draws speed and tell-tales.',ivi:'SDV IVI: the AAOS you know, with apps, CarService and the VHAL.',comms:'SDV Comms connects services across VMs over vsock or Ethernet, with service discovery.',gw:'ISdvGateway bridges the IVI VHAL to SDV services, so existing apps keep working.',someip:'The SOME/IP broker (ISomeIpStack) connects SDV services to external ECUs.',ecu:'External ECUs, typically AUTOSAR, speaking SOME/IP over automotive Ethernet.'},
 sc:[{t:'IVI app reads tire pressure',s:[
  {say:'An IVI app reads a VHAL property, exactly as on any AAOS car.',go:['ig'],c:'k3'},
  {say:'ISdvGateway maps the property to an SDV service and calls it through SDV Comms.',go:['gc'],c:'k3'},
  {say:'SDV Comms carries the call to the service on the Core VM.',go:['-cc'],c:'k3',set:{core:['serving','on']}},
  {say:'The Core service gets the value from the tire ECU over SOME/IP.',go:['cs','se'],c:'k3',set:{ecu:['32 kPa','on']}},
  {say:'The answer travels back the same way, and the app never knew the VM layout.',go:['-se','-cs','cc','-gc','-ig'],c:'ok',set:{ivi:['32 kPa','ok']}}]},
 {t:'Cluster shows speed',s:[
  {say:'A Core service publishes vehicle speed.',set:{core:['publishing','on']}},
  {say:'SDV Comms delivers it to the Media VM.',go:['cc','-mc'],c:'k2'},
  {say:'HAR draws it on the cluster, and the Safety Monitor checks what is on screen. IVI is not involved.',set:{media:['72 km/h','ok']}}]}]},
bundles:{h:258,
 nodes:{pkg:[0,62,'SDV package','APEX v1','k2'],ba:[1,30,'Climate','bundle','k1'],bb:[1,96,'Sensors','bundle','k1'],
  i1:[2,14,'core · Climate','process','k4',42],i2:[2,66,'core · Sensors','process','k4',42],i3:[2,118,'zone · Sensors','process','k4',42],
  orch:[1,196,'Orchestrator','per VM','k3'],lm:[2,196,'Lifecycle Mgr','runs processes','k3']},
 edges:{pa:['pkg','ba',{dy:0}],pb:['pkg','bb'],a1:['ba','i1',{dy:0}],b2:['bb','i2',{dy:-6}],b3:['bb','i3',{dy:6}],ol:['orch','lm'],li:['lm','i3']},
 info:{pkg:'An SDV package is one APEX from one publisher: the smallest updatable unit.',ba:'A service bundle is the unit of deployment and authorization. Permissions are granted per bundle.',bb:'One bundle can run as several instances, even on different VMs.',i1:'Each instance is one Linux process. Its FQIN is vm.package.bundle.instance.',i2:'Units inside the bundle share this process.',i3:'The same bundle on another VM: a separate instance with its own lifecycle.',orch:'The Orchestrator decides which instances should run, based on modes.',lm:'The Lifecycle Manager starts and stops the processes and reports crashes.'},
 sc:[{t:'Boot',s:[
  {say:'Power comes on. The Orchestrator evaluates its rules and decides which instances should run.',go:['ol'],c:'k3'},
  {say:'The Lifecycle Manager starts each instance as its own process.',go:['li'],c:'k3',set:{i1:['started','ok'],i2:['started','ok'],i3:['started','ok']}}]},
 {t:'Update the package',s:[
  {say:'Package v2 arrives: the whole APEX is replaced.',set:{pkg:['APEX v2','on']}},
  {say:'Both bundles update together. Want independent releases? Split them into separate packages.',go:['pa','pb'],c:'k2',set:{ba:['v2','on'],bb:['v2','on']}},
  {say:'The core VM restarts its instances on v2. The zone VM can keep running v1 for now.',go:['a1','b2'],c:'k2',set:{i1:['v2','ok'],i2:['v2','ok'],i3:['v1','bad']}},
  {say:'v1 and v2 now talk to each other. That is why protobuf field numbers must never change.'}]}]},
codegen:{h:194,
 nodes:{cat:[0,30,'Catalog','.proto · .vsidl','k2'],vs:[1,30,'vsidlc','validate · generate','k3'],gen:[2,30,'generated/','bindings','k2'],
  rs:[2,128,'main.rs','your Rust','k1'],img:[1,128,'Image','packages · m','k3'],cf:[0,128,'Cuttlefish','sdv-cf','k4']},
 edges:{e1:['cat','vs'],e2:['vs','gen'],e3:['gen','rs'],e4:['rs','img'],e5:['img','cf']},
 info:{cat:'The catalog: messages and services in .proto, bundles in architecture.vsidl, and an Android.bp listing every file.',vs:'vsidlc validates the catalog (bad references fail here) and generates the middleware.',gen:'Generated bindings. Never edit them; regenerate instead.',rs:'Your business logic. Re-running vsidlc writes main.rs.new rather than overwriting it.',img:'The APEX, VSIDL config and orchestration modules go into PRODUCT_PACKAGES, then m.',cf:'Boot with sdv-cf, then start bundles with sdv_service_bundle or let the Orchestrator do it.'},
 sc:[{t:'First build',s:[
  {say:'vsidlc reads the catalog and validates every reference.',go:['e1'],c:'k3',set:{vs:['valid','ok']}},
  {say:'It generates the Rust bindings, the APEX and the VM configs.',go:['e2'],c:'k2'},
  {say:'You write your logic in main.rs.',go:['e3'],c:'k1',set:{rs:['edited','on']}},
  {say:'Add the modules to PRODUCT_PACKAGES and build the image with m.',go:['e4'],c:'k3'},
  {say:'Boot it on Cuttlefish and start the bundle.',go:['e5'],c:'ok',set:{cf:['running','ok']}}]},
 {t:'Fast loop',s:[
  {say:'You changed only Rust logic.',set:{rs:['edited','on']}},
  {say:'Rebuild just the APEX module, not the whole image.',go:['e4'],c:'k3',set:{img:['APEX only','on']}},
  {say:'Push it and reboot. Seconds instead of a full build.',go:['e5'],c:'ok',set:{cf:['updated','ok']}}]}]},
modes:{h:262,
 nodes:{vpm:[0,40,'VPM','power · vehicle','k2'],cm:[0,150,'Diag bundle','other VM','k2'],orch:[1,95,'Orchestrator','evaluates rules','k3'],lm:[1,190,'Lifecycle Mgr','transitions','k3'],
  diag:[2,40,'diag','destroyed','k4',46],ota:[2,115,'ota','destroyed','k4',46],media:[2,190,'media','destroyed','k4']},
 edges:{v:['vpm','orch'],c:['cm','orch'],o:['orch','lm'],l:['lm','media']},
 info:{vpm:'VPM reports power and vehicle modes. Until a mode is reported, conditions on it are Undefined, which counts as false.',cm:'A bundle can set a custom mode. Custom modes are global across VMs.',orch:'Rules: power == ON → start media · vehicle == PARKED → start ota · diag-session == ACTIVE → start diag. Re-evaluated on every mode update.',lm:'The Lifecycle Manager performs the transitions the Orchestrator asks for.',diag:'Started only while diag-session == ACTIVE.',ota:'Started only while the vehicle is parked.',media:'Started while power is ON.'},
 sc:[{t:'Power on',s:[
  {say:'Boot: no modes reported yet, so every condition is false and nothing runs.'},
  {say:'VPM reports power ON.',go:['v'],c:'k2',set:{vpm:['power ON','on']}},
  {say:'Rule power == ON is now true. The Orchestrator asks for media to start.',go:['o'],c:'k3'},
  {say:'The Lifecycle Manager starts media. ota and diag stay destroyed: their modes are still Undefined.',go:['l'],c:'ok',set:{media:['started','ok']}}]},
 {t:'Park the car',s:[
  {say:'VPM reports vehicle PARKED.',go:['v'],c:'k2',set:{vpm:['PARKED','on']}},
  {say:'Every rule is re-evaluated. vehicle == PARKED is true, so ota should start.',go:['o'],c:'k3',set:{ota:['started','ok']}},
  {say:'Drive away and the rule turns false. With no active rule, ota is destroyed: nothing keeps its state by default.',set:{ota:['destroyed','bad']}}]},
 {t:'Custom mode',s:[
  {say:'A bundle on another VM sets diag-session=ACTIVE. Only modes listed in its custom_mode are accepted.',go:['c'],c:'k2',set:{cm:['ACTIVE','on']}},
  {say:'Custom modes are global, so this VM\'s Orchestrator sees it and starts diag.',go:['o'],c:'k3',set:{diag:['started','ok']}}]}]},
recovery:{h:204,
 nodes:{orch:[0,40,'Orchestrator','target: started','k3'],lm:[1,40,'Lifecycle Mgr','runs ops','k3'],inst:[2,40,'Instance','retries 0/3','k1'],hm:[1,140,'Health Monitor','operational','k2']},
 edges:{ol:['orch','lm',{dy:-8}],li:['lm','inst',{dy:-8}],err:['inst','lm',{dy:8,resp:1}],back:['lm','orch',{dy:8,resp:1}],oh:['orch','hm']},
 info:{orch:'The Orchestrator sets each instance\'s target state and decides on retries by error class.',lm:'The Lifecycle Manager runs the operation and reports errors back.',inst:'retries comes from VSIDL (max_retries in textproto). The counter resets after success or a new mode.',hm:'Health Monitor sees each instance\'s intended state and recovery state: operational, retrying or failed.'},
 sc:[{t:'Transient error',s:[
  {say:'The Orchestrator asks the Lifecycle Manager to start the instance.',go:['ol','li'],c:'k3'},
  {say:'Start fails with OPERATION_FAILED: a transient error.',go:['err','back'],c:'bad',set:{lm:['transient error','bad']}},
  {say:'Transient errors get a plain retry. Health Monitor sees "retrying".',go:['oh'],c:'k2',set:{inst:['retry 1/3','on'],hm:['retrying','on']}},
  {say:'The retry succeeds. The counter resets to 0.',go:['ol','li'],c:'ok',set:{lm:['ok','ok'],inst:['started','ok'],hm:['operational','ok']}}]},
 {t:'Corrupted state',s:[
  {say:'Start fails with VALUE_CORRUPTED: a persistent error.',go:['ol','li','err'],c:'bad',set:{lm:['persistent error','bad']}},
  {say:'The process state isn\'t trusted: the instance is killed first, then retried.',set:{inst:['killed · retry 1/3','bad']}},
  {say:'Fresh process, clean state: it starts.',go:['li'],c:'ok',set:{inst:['started','ok'],lm:['ok','ok']}}]},
 {t:'Permission denied',s:[
  {say:'Start fails with PERMISSION_DENIED.',go:['ol','li','err','back'],c:'bad',set:{lm:['permanent error','bad']}},
  {say:'Permanent error: no retry, even with retries: 3. Fix the authorization policy, not the code.',go:['oh'],c:'bad',set:{inst:['not running','bad'],hm:['failed','bad']}}]}]}
}};

function mountFlow(el,def){
  const NS='http://www.w3.org/2000/svg',B={};
  for(const [id,n] of Object.entries(def.nodes))B[id]={x:typeof n[0]==='number'&&n[0]<3?FX[n[0]]:n[0],y:n[1],w:FW,h:n[5]||52,t:n[2],s:n[3],k:n[4]};
  const route=(a,b,o={})=>{const dy=o.dy||0,ay=a.y+a.h/2+dy,by=b.y+b.h/2+dy;
    if(b.x>=a.x+a.w+4){const sx=a.x+a.w,ex=b.x-3;if(Math.abs(ay-by)<1)return `M${sx} ${ay}L${ex} ${by}`;const mx=(sx+b.x)/2;return `M${sx} ${ay}L${mx} ${ay}L${mx} ${by}L${ex} ${by}`}
    if(b.x+b.w<=a.x-4){const sx=a.x,ex=b.x+b.w+3;if(Math.abs(ay-by)<1)return `M${sx} ${ay}L${ex} ${by}`;const mx=(sx+b.x+b.w)/2;return `M${sx} ${ay}L${mx} ${ay}L${mx} ${by}L${ex} ${by}`}
    const cx=(Math.max(a.x,b.x)+Math.min(a.x+a.w,b.x+b.w))/2+(o.dx||0);
    return b.y>a.y?`M${cx} ${a.y+a.h}L${cx} ${b.y-3}`:`M${cx} ${a.y}L${cx} ${b.y+b.h+3}`};
  const adj={};for(const [id,[f,t]] of Object.entries(def.edges)){(adj[f]=adj[f]||new Set).add(t);(adj[t]=adj[t]||new Set).add(f)}
  let svg=`<svg viewBox="0 0 380 ${def.h}" role="img" aria-label="${T('Interactive diagram','Diagramă interactivă')}"><defs><marker id="fa-${def.h}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M2 1L8 5L2 9" class="fam"/></marker></defs>`;
  for(const [y,l] of def.sec||[])svg+=`<text class="fsec" x="14" y="${y}">${esc(l)}</text>`;
  for(const [id,[f,t,o]] of Object.entries(def.edges))svg+=`<path class="fe${o&&o.resp?' resp':''}" data-e="${id}" data-f="${f}" data-t="${t}" d="${route(B[f],B[t],o||{})}" marker-end="url(#fa-${def.h})"/>`;
  for(const [id,b] of Object.entries(B))svg+=`<g class="fn ${b.k}" data-n="${id}" tabindex="0" role="button" aria-label="${esc(b.t)}"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10"/><text class="ft" x="${b.x+b.w/2}" y="${b.y+(b.s?b.h/2-7:b.h/2)}">${esc(b.t)}</text>${b.s!=null?`<text class="fs" x="${b.x+b.w/2}" y="${b.y+b.h/2+9}">${esc(b.s)}</text>`:''}</g>`;
  svg+=`<g class="fdots"></g></svg>`;
  el.innerHTML=`<div class="flow"><div class="fscs">${def.sc.map((s,i)=>`<button type="button" class="fsc" data-s="${i}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg><span>${esc(s.t)}</span></button>`).join('')}</div>${svg}<p class="vnote finfo" aria-live="polite">${T('Tap a box to see its role, or pick a scenario above.','Atinge o casetă ca să-i vezi rolul sau alege un scenariu de mai sus.')}</p><div class="vctl" hidden><div class="vprog"><div class="vbar"><span></span></div><span class="ctr"></span></div><button type="button" class="vbtn pri fnext"></button></div></div>`;
  const root=$('.flow',el),S2=root.querySelector(':scope>svg'),dots=$('.fdots',root),info=$('.finfo',root),ctl=$('.vctl',root),nx=$('.fnext',root);
  const nodes=[...S2.querySelectorAll('.fn')],edges=[...S2.querySelectorAll('.fe')];
  const sub=id=>S2.querySelector(`[data-n="${id}"] .fs`);
  function focus(id){nodes.forEach(g=>g.classList.toggle('dim',!!id&&g.dataset.n!==id&&!(adj[id]&&adj[id].has(g.dataset.n))));edges.forEach(e=>e.classList.toggle('dim',!!id&&e.dataset.f!==id&&e.dataset.t!==id))}
  function reset(){nodes.forEach(g=>{g.classList.remove('st-on','st-ok','st-bad','dim');const b=B[g.dataset.n],s=sub(g.dataset.n);if(s)s.textContent=b.s});edges.forEach(e=>e.classList.remove('dim','lit'));dots.innerHTML=''}
  nodes.forEach(g=>{const act=()=>{if(busy)return;focus(g.dataset.n);info.textContent=def.info[g.dataset.n]||''};g.addEventListener('click',act);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}})});
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function travel(ids,cls){return Promise.all(ids.map(raw=>new Promise(res=>{const rev=raw[0]==='-',p=S2.querySelector(`[data-e="${rev?raw.slice(1):raw}"]`);if(!p)return res();p.classList.add('lit');
    const c=document.createElementNS(NS,'circle');c.setAttribute('r',5.5);c.setAttribute('class','fdot '+cls);dots.appendChild(c);const L=p.getTotalLength(),t0=performance.now(),dur=reduce?1:750;
    (function f(t){const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,pt=p.getPointAtLength(L*(rev?1-e:e));c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y);if(k<1)requestAnimationFrame(f);else{c.remove();p.classList.remove('lit');res()}})(t0)})))}
  let cur=null,k=0,busy=false;
  function drawCtl(){const n=cur.s.length;$('.ctr',root).textContent=k===0?T(`${n} steps`,`${n} pași`):T(`Step ${k} of ${n}`,`Pasul ${k} din ${n}`);$('.vbar span',root).style.width=(k/n*100)+'%';nx.innerHTML=k>=n?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>'+T('Replay','Din nou')+'</span>':`<span>${k===0?T('Start','Pornește'):T('Next','Înainte')}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;nx.classList.toggle('again',k>=n)}
  root.querySelectorAll('.fsc').forEach(b=>b.onclick=()=>{if(busy)return;root.querySelectorAll('.fsc').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));cur=def.sc[+b.dataset.s];k=0;reset();ctl.hidden=false;info.textContent=cur.t+': tap Start to run it step by step.';drawCtl()});
  nx.onclick=async()=>{if(busy||!cur)return;if(k>=cur.s.length){k=0;reset();info.textContent=cur.t+': tap Start to run it step by step.';drawCtl();return}
    const st=cur.s[k];busy=true;nx.disabled=true;info.textContent=st.say;nodes.forEach(g=>g.classList.remove('dim'));
    if(st.go)await travel(st.go,st.c||'k1');
    for(const [id,[txt,cls]] of Object.entries(st.set||{})){const g=S2.querySelector(`[data-n="${id}"]`),s=sub(id);if(s)s.textContent=txt;g.classList.remove('st-on','st-ok','st-bad');g.classList.add('st-'+(cls||'on'))}
    k++;busy=false;nx.disabled=false;drawCtl()};
}

/* Romanian overlay for the flows (RO is defined earlier; missing pieces stay English) */
if(typeof LANG!=='undefined'&&LANG==='ro'&&RO.flows)for(const c in RO.flows)for(const id in RO.flows[c]){const f=FLOWS[c]&&FLOWS[c][id],r=RO.flows[c][id];if(!f)continue;
  if(r.sec&&f.sec)r.sec.forEach((t,i)=>{if(f.sec[i]&&t)f.sec[i][1]=t});
  if(r.info)for(const k in r.info)if(f.info&&f.info[k]!=null)f.info[k]=r.info[k];
  (r.sc||[]).forEach((s,i)=>{const e=f.sc&&f.sc[i];if(!e)return;if(s.t)e.t=s.t;(s.s||[]).forEach((x,j)=>{if(e.s[j]&&x)e.s[j].say=x})})}
