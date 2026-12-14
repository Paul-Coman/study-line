/* ---------- select to explain ---------- */
let XSEL=null,XCTRL=null;
function xHide(){const b=$('#xbtn');if(b)b.hidden=true;const n=$('#nbtn');if(n)n.hidden=true}
function selInfo(){
  const sel=window.getSelection();if(!sel||sel.isCollapsed)return null;
  const txt=sel.toString().replace(/\s+/g,' ').trim();if(txt.length<2||txt.length>700)return null;
  let n=sel.anchorNode;if(n&&n.nodeType===3)n=n.parentElement;if(!n||!n.closest('#app')||n.closest('textarea,.sheet,button'))return null;
  if(!parseHash().l)return null;
  const blk=n.closest('p,li,td,dd,.msg,.vnote,.fb,.hint,.q,pre,.box')||n;
  return {txt,ctx:blk.textContent.replace(/\s+/g,' ').trim().slice(0,700)};
}
let xT=null;
document.addEventListener('selectionchange',()=>{clearTimeout(xT);xT=setTimeout(()=>{const i=selInfo();const b=$('#xbtn');if(!b)return;if(i){XSEL=i;b.querySelector('span').textContent=T('Explain','Explică');b.hidden=false;$('#nbtn').hidden=false}else if(!$('#sheet').classList.contains('on'))xHide()},220)});
function openSheet(){
  const i=XSEL;if(!i)return;xHide();
  const lid=parseHash().l,l=L[lid];if(!l)return;
  const sh=$('#sheet');sh.classList.add('on');sh.setAttribute('aria-hidden','false');
  $('#sq').textContent=i.txt;
  const out=$('#sans');out.textContent='';
  const nz=x=>x.toLowerCase().replace(/[.:;!?"'“”]+$/,'').trim(),sv=nz(i.txt);const g=(TERMS[CID][lid]||[]).concat(...Object.values(TERMS[CID])).find(([t])=>{const f=nz(t),h=nz(t.split(',')[0]);return f===sv||h===sv||h.split(' (')[0]===sv});
  $('#sgl').innerHTML=g?`<div class="sg"><b>${esc(g[0])}</b>${esc(g[1])}</div>`:'';
  $('#sfu').onclick=()=>{closeSheet();const ta=$('#ask textarea');if(ta){ta.value=T(`About "${i.txt}": `,`Despre „${i.txt}”: `);ta.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>ta.focus(),350)}};
  if(!SAMPLE){out.textContent=g?'':T('This term isn\'t in the key terms, and the AI coach is only available when you open Study Line in Claude.','Termenul nu e în glosar, iar antrenorul AI e disponibil doar când deschizi Study Line în Claude.');return}
  out.textContent=T('Thinking…','Mă gândesc…');
  if(XCTRL)XCTRL.abort();XCTRL=new AbortController();
  const plain=document.createElement('div');plain.innerHTML=l.cards;
  const prompt=`${COACH}\n\nThis is an EXPLANATION request, not an exercise: explain fully and directly (the no-solution rule does not apply, but do not solve any exercise or quiz on the page).\nLesson: "${l.t}".\nLesson text (reference): ${plain.textContent.replace(/\s+/g,' ').trim().slice(0,2500)}\n\nThe student highlighted: "${i.txt}"\nIt appears in: "${i.ctx}"\n\nExplain what the highlighted text means here. Start with one plain-language sentence, then why it matters in this lesson, then one tiny concrete example (${CID==='dsa'?'numbers or a few lines of Kotlin':'an automotive or AOSP example'}). Under 150 words, plain text, no headings.`;
  SAMPLE(prompt,{modelTier:'default',signal:XCTRL.signal,onText:({text})=>{out.textContent=text}}).then(r=>{out.textContent=r.text}).catch(e=>{if(e&&e.name==='AbortError')return;out.textContent=e&&e.code==='rate_limited'?T('The coach is rate-limited. Try again in a minute.','Antrenorul e limitat momentan. Încearcă peste un minut.'):T('The coach did not answer. Try again.','Antrenorul n-a răspuns. Încearcă din nou.')});
}
function closeSheet(){const sh=$('#sheet');sh.classList.remove('on');sh.setAttribute('aria-hidden','true');if(XCTRL){XCTRL.abort();XCTRL=null}}
