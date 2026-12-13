/* ---------- language ----------
   UI text is written inline as T('English','Română'). Course content stays in the course
   modules (English); Romanian packs (RO.*) overlay it at startup, falling back to English
   for anything not translated yet. Technical terms deliberately stay in English. */
const LANG_PREF=(()=>{try{return localStorage.getItem('sl-lang')||'system'}catch(e){return 'system'}})();
const LANG=LANG_PREF==='ro'||(LANG_PREF==='system'&&/^ro\b/i.test(navigator.language||''))?'ro':'en';
document.documentElement.lang=LANG;
const LOC=LANG==='ro'?'ro-RO':undefined;
const T=(en,ro)=>LANG==='ro'&&ro!=null?ro:en;
const _T=T; // used inside visual generators, some of which have a local T (target)
const RO={dsa:{L:{},P:{},U:{},W:[]},sdv:{L:{},P:{},U:{},W:[]},sys:{L:{},P:{},U:{},W:[]},terms:{},drills:{},story:{},flows:{}};
function setLang(v){try{localStorage.setItem('sl-lang',v)}catch(e){}location.reload()}
