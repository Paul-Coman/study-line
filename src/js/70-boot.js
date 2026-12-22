/* Static shell text in Romanian. */
if(LANG==='ro'){const tx=(sel,t)=>{const e=$(sel);if(e)e.textContent=t},ar=(sel,t)=>{const e=$(sel);if(e)e.setAttribute('aria-label',t)};
  tx('#xbtn span','Explică');tx('#sheet .shd b','Explicație');tx('#sfu','Pune o întrebare în chatul lecției');ar('#sheet','Explicație');ar('#sx','Închide');
  const ld=$('#app .lead');if(ld)ld.textContent='Se încarcă…'}
/* ---------- boot ---------- */
/* Screen transitions, like a native app: push and pop slide within a tab, switching tabs fades through. */
const HSTACK=[location.hash||'#home'];
function vtKind(from,to){
  if(tabOf(from)!==tabOf(to))return 'tab';
  if(HSTACK.length>1&&HSTACK[HSTACK.length-2]===to)return 'pop';
  const a=depthOf(from),b=depthOf(to);
  if(b<a)return 'pop';
  if(a===1&&b===1)return 'tab';
  return 'push';
}
/* Tab switches never stack in history: unwind to the base entry, then replace it. Swiping back on a tab root then does nothing, like a native tab bar. */
let TABGO=null;const SCRY={};try{history.scrollRestoration='manual'}catch(e){}
function tabGo(dest){const d=HSTACK.length-1;if(d>0){TABGO=dest;history.go(-d)}else location.replace(dest)}
/* iOS edge swipe back already animates with its own snapshot: skip our transition and entry animations then. */
let EDGE_T=0;document.addEventListener('touchstart',e=>{if(e.touches[0]&&e.touches[0].clientX<30)EDGE_T=Date.now()},{passive:true,capture:true});
/* A plain tap ends with touchend; the system gesture takes the touch over and we get touchcancel instead. */
document.addEventListener('touchend',()=>{EDGE_T=0},{passive:true,capture:true});
window.addEventListener('hashchange',e=>{
  if(TABGO){const d=TABGO;TABGO=null;HSTACK.splice(0,HSTACK.length,location.hash||'#home');location.replace(d);return}
  const to=location.hash||'#home',from=HSTACK[HSTACK.length-1],k=vtKind(from,to);
  const swiped=Date.now()-EDGE_T<2500;if(swiped)EDGE_T=0;
  SCRY[from]=window.scrollY;const back=k==='pop'||k==='tab',restore=()=>{if(back&&SCRY[to])window.scrollTo(0,SCRY[to])};
  if(k==='pop'&&HSTACK.length>1&&HSTACK[HSTACK.length-2]===to)HSTACK.pop();else if(k==='push')HSTACK.push(to);else HSTACK[HSTACK.length-1]=to;
  if(k==='tab')HSTACK.splice(0,HSTACK.length,to);
  NAVN=HSTACK.length-1;
  const anim=k!=='tab'&&!swiped&&document.startViewTransition&&PREF.mo!=='reduce'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.hidden;
  if(!anim){if(swiped)VT=true;route();restore();VT=false;return}
  document.documentElement.dataset.vt=k;VT=true;
  const t=document.startViewTransition(()=>{route();restore()});
  t.finished.finally(()=>{VT=false;delete document.documentElement.dataset.vt});
});
const _rs=history.replaceState.bind(history);history.replaceState=(s,t,u)=>{_rs(s,t,u);if(typeof u==='string'&&u.startsWith('#'))HSTACK[HSTACK.length-1]=u};
{const xb=$('#xbtn');xb.addEventListener('pointerdown',ev=>ev.preventDefault());xb.addEventListener('click',openSheet);$('#sx').onclick=closeSheet;document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeSheet()})}
route();
if(IN_CLAUDE){(async()=>{
  claude.use('sample').then(x=>{SAMPLE=x||null;SAMPLE_DONE=true}).catch(()=>{SAMPLE_DONE=true});
  try{const db=await claude.use('db');if(!db){setSync(T('Saved on this device','Salvat pe acest dispozitiv'));return}DB=db;attachRemote()}catch(e){setSync(T('Not synced: saved on this device','Nesincronizat: salvat pe acest dispozitiv'))}
})()}
else{SAMPLE_DONE=true;if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}

/* Native feel: no long-press context menu except where text can be edited or selected. */
document.addEventListener('contextmenu',e=>{if(!e.target.closest('textarea,input,[contenteditable]')&&!(document.body.classList.contains('is-lesson')&&e.target.closest('.part p,.part li,.part td,.part pre,.part code')))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(!e.target.closest||!e.target.closest('textarea,input'))e.preventDefault()});
try{if(localStorage.getItem('sl-debug'))window.__sl={celebrate,duneArt,openCourseSheet}}catch(e){}
