// Content checks: run in CI. Exits non-zero on any problem.
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const rd=p=>fs.readFileSync(path.join(root,p),'utf8');
const files=fs.readdirSync(path.join(root,'src/js')).sort().filter(f=>/^(0|1|30-)/.test(f));
const LNG=process.env.CHECK_LANG||'en';
const src=files.map(f=>rd('src/js/'+f)).join('\n')+'\n;({DSA_C,SDV_C,TERMS,FLOWS,DRILLS,PATTERNS,RO})';
const ctx=vm.createContext({window:{},console,navigator:{language:'en'},localStorage:{getItem:k=>k==='sl-lang'?LNG:null,setItem(){}},document:{documentElement:{}},location:{}});
const {DSA_C,SDV_C,TERMS,FLOWS,DRILLS,PATTERNS,RO}=vm.runInContext(src,ctx);
const errs=[];const E=(c,m)=>errs.push(`[${c}] ${m}`);
// Romanian packs must line up with the English content they overlay.
let roL=0,roP=0,totL=0,totP=0;
for(const [c,C] of [['dsa',DSA_C],['sdv',SDV_C]]){const R=RO[c];totL+=Object.keys(C.L).length;totP+=Object.keys(C.P).length;
  for(const id in R.L){const l=C.L[id],r=R.L[id];if(!l){E(c,`RO lesson ${id}: no such lesson`);continue}roL++;
    if(r.quiz){if(!l.quiz||r.quiz.length!==l.quiz.length)E(c,`RO ${id}: quiz has ${r.quiz.length} questions, English has ${(l.quiz||[]).length}`);
      else r.quiz.forEach((q,i)=>{if(!q.q)E(c,`RO ${id} q${i+1}: missing question`);if(!q.o||q.o.length!==l.quiz[i].o.length)E(c,`RO ${id} q${i+1}: option count differs`);else q.o.forEach((o,j)=>{if(!o[0]||!o[1]||o[1].length<8)E(c,`RO ${id} q${i+1} option ${j+1}: missing text or explanation`)})})}}
  for(const id in (RO.terms[c]||{})){const en=TERMS[c][id],ro=RO.terms[c][id];if(!en)E(c,`RO terms ${id}: no such lesson`);else if(ro.length!==en.length)E(c,`RO terms ${id}: ${ro.length} entries, English has ${en.length}`);else ro.forEach((p,i)=>{if(!p[1]||p[1].length<15)E(c,`RO terms ${id} #${i+1}: definition missing`)})}
  for(const id in R.P){if(!C.P[id])E(c,`RO problem ${id}: no such problem`);else roP++;const r=R.P[id],p=C.P[id];if(p&&r.h&&r.h.length!==p.h.length)E(c,`RO problem ${id}: hint count differs`);if(p&&r.e&&r.e.length!==p.e.length)E(c,`RO problem ${id}: example count differs`)}}

const plain=h=>String(h||'').replace(/<[^>]+>/g,'');
function tags(c,where,html){ // rough balance check for common block tags
  for(const t of ['p','ul','ol','li','table','tr','td','th','details','summary','b','code','pre','div','i','small','em','a']){
    const o=(html.match(new RegExp(`<${t}[\\s>]`,'g'))||[]).length,cl=(html.match(new RegExp(`</${t}>`,'g'))||[]).length;
    if(o!==cl)E(c,`${where}: <${t}> opened ${o}, closed ${cl}`)}}
const kt=new Set(fs.readdirSync(path.join(root,'runner/playground')).map(f=>f.replace(/\.kt$/,'')));
const harn=new Set(fs.readdirSync(path.join(root,'runner/src/harness')).map(f=>f.replace(/^Harness_|\.java$/g,'')));
let nq=0,nl=0;
for(const [c,C] of [['dsa',DSA_C],['sdv',SDV_C]]){
  const {UNITS,L,P}=C,seen=new Set();
  UNITS.forEach((u,i)=>{if(u.n!==i+1)E(c,`unit ${u.t} has n=${u.n}, expected ${i+1}`);
    for(const id of u.ls){if(!L[id])E(c,`unit ${u.n} lists missing lesson "${id}"`);if(seen.has(id))E(c,`lesson "${id}" in two units`);seen.add(id)}
    if(u.ls.length&&!L[u.ls[u.ls.length-1]].check)E(c,`unit ${u.n} does not end with a checkpoint`);
    u.ls.forEach((id,k)=>{if(L[id]&&L[id].check&&k!==u.ls.length-1)E(c,`checkpoint "${id}" is not last in unit ${u.n}`)})});
  for(const [id,l] of Object.entries(L)){nl++;
    if(!seen.has(id))E(c,`lesson "${id}" is not in any unit`);
    if(!l.t)E(c,`lesson "${id}" has no title`);
    if(!l.cards||plain(l.cards).trim().length<80)E(c,`lesson "${id}" concept text is missing or too short`);else tags(c,`lesson ${id}`,l.cards);
    if(!l.check&&!(l.quiz&&l.quiz.length))E(c,`lesson "${id}" has no quiz`);
    (l.quiz||[]).forEach((q,i)=>{nq++;const w=`${id} q${i+1}`;
      if(!q.q||q.q.length<8)E(c,`${w}: question text too short`);
      if(!Array.isArray(q.o)||q.o.length<2)E(c,`${w}: needs at least 2 options`);
      const right=(q.o||[]).filter(o=>o[1]).length;if(right!==1)E(c,`${w}: ${right} correct options, need exactly 1`);
      (q.o||[]).forEach((o,j)=>{if(!o[0])E(c,`${w} option ${j+1}: empty`);if(!o[2]||o[2].length<8)E(c,`${w} option ${j+1}: missing explanation`)});
      const texts=(q.o||[]).map(o=>o[0]);if(new Set(texts).size!==texts.length)E(c,`${w}: duplicate options`)});
    if(l.prob){const p=P[l.prob];if(!p)E(c,`lesson "${id}" points to missing problem "${l.prob}"`);
      else{if(!p.t||!p.fn||!p.s)E(c,`problem ${l.prob}: missing t/fn/s`);if(!Array.isArray(p.h)||p.h.length<2)E(c,`problem ${l.prob}: needs at least 2 hints`);tags(c,`problem ${l.prob}`,p.s);
        if(c==='dsa'&&p.lang){if(!p.ref)E(c,`problem ${l.prob}: text problem needs ref`)}
        if(c==='dsa'&&!p.lang){if(!kt.has(l.prob))E(c,`problem ${l.prob}: no browser tests in runner/playground/${l.prob}.kt`);if(!harn.has(l.prob))E(c,`problem ${l.prob}: no server harness`);
          if(!fs.existsSync(path.join(root,`runner/test/${l.prob}.kt`)))E(c,`problem ${l.prob}: no reference solution in runner/test`)}}}
    const hrefs=[...String(l.cards).matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);for(const h of hrefs){const m=h.match(/^(dsa|sdv)-l-(.+)$/);if(m&&!(m[1]==='dsa'?DSA_C:SDV_C).L[m[2]])E(c,`lesson ${id}: link to missing lesson #${h}`)}}
  for(const id of Object.keys(TERMS[c]||{}))if(!L[id])E(c,`TERMS for missing lesson "${id}"`);
  for(const id of Object.keys(FLOWS[c]||{}))if(!L[id])E(c,`FLOWS for missing lesson "${id}"`);
  for(const [id,ts] of Object.entries(TERMS[c]||{}))ts.forEach(([t,d])=>{if(!t||!d||d.length<10)E(c,`TERMS ${id}: "${t}" has no real definition`)});
}
let nd=0;
for(const [c,D] of Object.entries(DRILLS)){const L=(c==='dsa'?DSA_C:SDV_C).L;
  for(const [kind,items] of Object.entries(D))items.forEach((it,i)=>{nd++;const w=`drill ${kind} #${i+1}`;
    if(it.l&&!L[it.l])E(c,`${w}: unknown lesson "${it.l}"`);
    if(kind==='pattern'){if(!PATTERNS.includes(it.a))E(c,`${w}: answer "${it.a}" not in PATTERNS`);(it.alt||[]).forEach(a=>{if(!PATTERNS.includes(a))E(c,`${w}: alt "${a}" not in PATTERNS`)});if(!it.p||!it.why)E(c,`${w}: needs p and why`)}
    if(kind==='order'){if(!it.code||it.code.length<4)E(c,`${w}: needs at least 4 lines`);const t=it.code.map(x=>x.trim());const uniq=new Set(it.code);if(uniq.size<3)E(c,`${w}: too few distinct lines`)}
    if(kind==='bug'){if(!(it.bug>=0&&it.bug<it.code.length))E(c,`${w}: bug index out of range`);if(!it.why||!it.fix)E(c,`${w}: needs why and fix`)}
    if(kind==='predict'){const r=(it.o||[]).filter(o=>o[1]).length;if(r!==1)E(c,`${w}: ${r} correct options`);(it.o||[]).forEach((o,j)=>{if(!o[2])E(c,`${w} option ${j+1}: no explanation`)})}
  })}
if(errs.length){console.error(errs.join('\n'));console.error(`\n${errs.length} problem(s)`);process.exit(1)}
for(const [c,C] of [['dsa',DSA_C],['sdv',SDV_C]]){const mL=Object.keys(C.L).filter(id=>!RO[c].L[id]),mP=Object.keys(C.P).filter(id=>!RO[c].P[id]);if(process.env.CHECK_MISSING&&(mL.length||mP.length))console.log(`[ro] ${c} untranslated: lessons ${mL.join(',')||'-'} | problems ${mP.join(',')||'-'}`)}
console.log(`[${LNG}] Romanian packs: ${roL}/${totL} lessons, ${roP}/${totP} problems. `+`content ok: ${nl} lessons, ${nq} quiz questions, ${nd} drill items`);
