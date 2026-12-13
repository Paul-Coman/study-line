/* Static shell text in Romanian. */
if(LANG==='ro'){const tx=(sel,t)=>{const e=$(sel);if(e)e.textContent=t},ar=(sel,t)=>{const e=$(sel);if(e)e.setAttribute('aria-label',t)};
  tx('#xbtn span','Explică');tx('#sheet .shd b','Explicație');tx('#sfu','Pune o întrebare în chatul lecției');ar('#sheet','Explicație');ar('#sx','Închide');ar('#csb','Alege cursul');ar('#csm','Cursuri');ar('.mark','Acasă');ar('#gear','Setări');$('#gear').title='Setări';
  const ld=$('#app .lead');if(ld)ld.textContent='Se încarcă…'}
/* ---------- boot ---------- */
{
  const btn=$('#csb'),menu=$('#csm'),ACC={dsa:'light-dark(#d98407,#f5b041)',sdv:'light-dark(#2c78e0,#5aa9ff)',sys:'light-dark(#6a55e8,#a594ff)'};
  const pctOf=id=>{let st={};if(id===CID)st=S;else{try{st=JSON.parse(localStorage.getItem(id+'-v1')||'{}')}catch(e){}}const ls=META[id].C.UNITS.flatMap(u=>u.ls);const d=ls.filter(x=>st.done&&st.done[x]).length;return ls.length?Math.round(d/ls.length*100):0};
  const plainTitle=t=>{const d=document.createElement('div');d.innerHTML=t;return d.textContent};
  function render(){menu.innerHTML=Object.values(META).map(m=>`<button type="button" class="csi" role="option" data-c="${m.id}" aria-selected="${m.id===CID}"><span class="dt" style="background:${ACC[m.id]||'var(--acc)'}"></span><span><b>${esc(m.name)}</b><small>${esc(plainTitle(m.title))}</small></span><span class="pc">${pctOf(m.id)}%</span></button>`).join('')}
  function openM(){render();menu.hidden=false;btn.setAttribute('aria-expanded','true');const cur=menu.querySelector('[aria-selected=true]')||menu.firstElementChild;cur&&cur.focus()}
  function closeM(focus){if(menu.hidden)return;menu.hidden=true;btn.setAttribute('aria-expanded','false');if(focus)btn.focus()}
  btn.onclick=()=>menu.hidden?openM():closeM();
  menu.onclick=e=>{const b=e.target.closest('.csi');if(!b)return;closeM(true);const c=b.dataset.c;if(c!==CID||parseHash().l)location.hash='#'+c};
  menu.onkeydown=e=>{const items=[...menu.querySelectorAll('.csi')],i=items.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus()}
    if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus()}
    if(e.key==='Escape'){e.preventDefault();closeM(true)}
    if(e.key==='Tab')closeM()};
  btn.onkeydown=e=>{if(e.key==='ArrowDown'&&menu.hidden){e.preventDefault();openM()}};
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.cs'))closeM()});
  window.addEventListener('hashchange',()=>closeM());
}
/* Screen transitions: slide forward into a lesson or tool, back out to the map. */
const depthOf=h=>/^#(?:[a-z]+-)?drill-/.test(h)?3:/^#[a-z]+-l-|^#(?:[a-z]+-)?(review|stats|settings|drills|mock|story)$|^#setup$/.test(h)?2:/^#[a-z]+$/.test(h)&&!/^#setup$/.test(h)?1:1;
let DEPTH=depthOf(location.hash);
window.addEventListener('hashchange',()=>{const d=depthOf(location.hash),back=d<DEPTH;DEPTH=d;
  if(document.startViewTransition&&PREF.mo!=='reduce'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.toggle('back',back);VT=true;const t=document.startViewTransition(()=>route());t.finished.finally(()=>{VT=false})}
  else route()});
{const xb=$('#xbtn');xb.addEventListener('pointerdown',ev=>ev.preventDefault());xb.addEventListener('click',openSheet);$('#sx').onclick=closeSheet;document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeSheet()})}
route();
if(IN_CLAUDE){(async()=>{
  claude.use('sample').then(x=>{SAMPLE=x||null;SAMPLE_DONE=true}).catch(()=>{SAMPLE_DONE=true});
  try{const db=await claude.use('db');if(!db){setSync(T('Saved on this device','Salvat pe acest dispozitiv'));return}DB=db;attachRemote()}catch(e){setSync(T('Not synced: saved on this device','Nesincronizat: salvat pe acest dispozitiv'))}
})()}
else{connect();if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}

/* Native feel: no long-press context menu except where text can be edited or selected. */
document.addEventListener('contextmenu',e=>{if(!e.target.closest('textarea,input,[contenteditable]')&&!(document.body.classList.contains('is-lesson')&&e.target.closest('.part p,.part li,.part td,.part pre,.part code')))e.preventDefault()});
document.addEventListener('dragstart',e=>{if(!e.target.closest||!e.target.closest('textarea,input'))e.preventDefault()});
try{if(localStorage.getItem('sl-debug'))window.__sl={playScene,pickHero,celebrate,closeScene,STORY,duneArt}}catch(e){}
