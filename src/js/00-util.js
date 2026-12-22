const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K=s=>`<pre><code>${esc(s.trim())}</code></pre>`;
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const DOCS='https://source.android.com/docs/automotive/sdv';
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const B=(id,b,s)=>({id,b,s});
/* iOS: the app adds no browser history entries, so the system edge swipe has nothing to go back to. In-app Back buttons use our own stack.
   Elsewhere (Android) history stays, because the system Back button needs it. */
const NO_HIST=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function goTo(h){if(NO_HIST)location.replace(h);else location.hash=h}
function goBack(){if(!NO_HIST){history.back();return}location.replace(HSTACK.length>1?HSTACK[HSTACK.length-2]:'#home')}
const IN_CLAUDE=!!(window.claude&&window.claude.use);
