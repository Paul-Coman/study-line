/* ---------- apply Romanian packs over the English content (missing pieces stay English) ---------- */
(function(){
  if(LANG!=='ro')return;
  const quizMerge=(qs,rq)=>{if(!qs||!rq)return;rq.forEach((r,i)=>{const q=qs[i];if(!q||!r)return;if(r.q)q.q=r.q;if(r.c)q.c=r.c;
    (r.o||[]).forEach((ro,j)=>{const o=q.o[j];if(!o||!ro)return;if(ro[0]!=null)o[0]=ro[0];if(ro[1]!=null)o[2]=ro[1]})})};
  [['dsa',DSA_C],['sdv',SDV_C],['sys',SYS_C]].forEach(([k,C])=>{const R=RO[k];
    for(const id in R.L){const l=C.L[id],r=R.L[id];if(!l)continue;if(r.t)l.t=r.t;if(r.cards){const pre=l.cards.match(/<pre>[\s\S]*?<\/pre>/g)||[];l.cards=r.cards.replace(/\{\{K(\d+)\}\}/g,(_,n)=>pre[+n-1]||'')}quizMerge(l.quiz,r.quiz)}
    for(const id in R.P){const p=C.P[id],r=R.P[id];if(!p)continue;['t','s','c','e','h','ref'].forEach(f=>{if(r[f])p[f]=r[f]});if(r.fn&&p.lang){p.fnEn=p.fn;p.fn=r.fn}}
    C.UNITS.forEach(u=>{const r=R.U[u.n];if(r){if(r.t)u.t=r.t;if(r.k)u.k=r.k}});
    if(R.HOWTO)C.HOWTO=R.HOWTO;
    for(const k in (C.VIN||{}))(C.VIN[k].f||[]).forEach(f=>{if(RO.vin&&RO.vin[f[1]])f[1]=RO.vin[f[1]]});
    C.COACH+='\n\nThe learner uses the app in Romanian: reply in Romanian, but keep technical terms (and all code) in English.';
    C.REVIEW+='\n\nKeep the first VERDICT line exactly in English as specified. Write everything after it in Romanian; keep technical terms and code in English.';
  });
  for(const c in RO.terms)for(const id in RO.terms[c]){const en=TERMS[c]&&TERMS[c][id],ro=RO.terms[c][id];if(!en)continue;ro.forEach((p,i)=>{if(en[i]&&p){if(p[0])en[i][0]=p[0];if(p[1])en[i][1]=p[1]}})}
  for(const c in RO.drills)for(const kind in RO.drills[c]){const en=DRILLS[c]&&DRILLS[c][kind];if(!en)continue;
    RO.drills[c][kind].forEach((r,i)=>{const d=en[i];if(!d||!r)return;['p','why','t','fix'].forEach(f=>{if(r[f])d[f]=r[f]});if(r.q)d.q=r.q;if(r.o)quizMerge([d],[{o:r.o}])})}
})();
