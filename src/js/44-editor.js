/* ---------- code editor: highlighting, line numbers, auto-close ---------- */
const KW={kotlin:'fun val var if else when for while do return in is as null true false class object interface data private override import package break continue throw try catch finally this super by until downTo step',
 rust:'fn let mut if else match for while loop return in as true false struct enum impl trait pub use mod async await move ref self Self const static where dyn crate super type unsafe',
 text:''};
function hl(src,lang){
  const kw=new Set((KW[lang]||'').split(' ').filter(Boolean));
  const re=lang==='text'?/(#[^\n]*)|("(?:[^"\\\n]|\\.)*"?)|(\b\d[\d_]*\b)|(\b[a-z_][a-z0-9_]*(?=\s*[:{]))/g
    :/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)'?)|(\b\d[\d_]*(?:\.\d+)?[LfuU]?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let out='',last=0,m;
  while((m=re.exec(src))){out+=esc(src.slice(last,m.index));const t=m[0];
    if(m[1])out+=`<i class="t-c">${esc(t)}</i>`;
    else if(m[2])out+=`<i class="t-s">${esc(t)}</i>`;
    else if(m[3])out+=`<i class="t-n">${esc(t)}</i>`;
    else if(lang==='text')out+=/\p{L}/u.test(src[m.index-1]||'')?esc(t):`<i class="t-k">${esc(t)}</i>`; /* \b splits words at diacritics */
    else if(kw.has(t))out+=`<i class="t-k">${esc(t)}</i>`;
    else if(/^[A-Z]/.test(t))out+=`<i class="t-t">${esc(t)}</i>`;
    else if(src[re.lastIndex]==='(')out+=`<i class="t-f">${esc(t)}</i>`;
    else out+=esc(t);
    last=re.lastIndex}
  return out+esc(src.slice(last))+'\n';
}
const PAIRS={'(':')','[':']','{':'}','"':'"'};
function enhanceEditor(ta,lang){
  if(!ta||ta.dataset.ed)return;ta.dataset.ed=1;
  const wrap=document.createElement('div');wrap.className='ed';ta.before(wrap);
  wrap.innerHTML='<div class="ed-gut" aria-hidden="true"></div><div class="ed-box"><pre class="ed-hl" aria-hidden="true"></pre></div>';
  const box=$('.ed-box',wrap),pre=$('.ed-hl',wrap),gut=$('.ed-gut',wrap);box.appendChild(ta);ta.classList.add('ed-ta');ta.setAttribute('wrap','off');
  let lastV=null;
  function refresh(){const v=ta.value;if(v===lastV)return;lastV=v;pre.innerHTML=hl(v,lang);
    const n=v.split('\n').length;if(gut.childElementCount!==n)gut.innerHTML=range(n,i=>`<span>${i+1}</span>`).join('');
    ta.style.height='0px';ta.style.width='0px';ta.style.height=Math.max(ta.scrollHeight,pre.scrollHeight,240)+'px';ta.style.width=Math.max(ta.scrollWidth,pre.scrollWidth,box.clientWidth)+'px'}
  const edit=(text,selFrom,selTo,caret)=>{ta.setRangeText(text,selFrom,selTo,'end');if(caret!=null)ta.setSelectionRange(caret,caret);ta.dispatchEvent(new Event('input',{bubbles:true}))};
  ta.addEventListener('beforeinput',e=>{
    const s=ta.selectionStart,en=ta.selectionEnd,v=ta.value,next=v[en]||'';
    if(e.inputType==='insertText'&&e.data&&e.data.length===1){const c=e.data;
      if((c===')'||c===']'||c==='}'||c==='"')&&s===en&&next===c){e.preventDefault();ta.setSelectionRange(s+1,s+1);return}
      if(PAIRS[c]&&!(c==='"'&&/\w/.test(v[s-1]||''))){e.preventDefault();const sel=v.slice(s,en);edit(c+sel+PAIRS[c],s,en,s+1+sel.length);return}}
    if(e.inputType==='deleteContentBackward'&&s===en&&s>0&&PAIRS[v[s-1]]===next&&next){e.preventDefault();edit('',s-1,s+1,s-1)}
  });
  ta.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const s=ta.selectionStart,v=ta.value;if(v[s-1]==='{'&&v[ta.selectionEnd]==='}'){e.preventDefault();e.stopImmediatePropagation();const ind=v.slice(0,s).split('\n').pop().match(/^\s*/)[0];edit('\n'+ind+M.indent+'\n'+ind,s,ta.selectionEnd,s+1+ind.length+M.indent.length)}},true);
  ta.addEventListener('input',refresh);
  const iv=setInterval(()=>{if(!document.body.contains(ta)){clearInterval(iv);return}refresh()},400);
  refresh();
}
const edLang=pid=>M.kind==='code'&&!P[pid].lang?'kotlin':/rust/i.test(P[pid].lang||'')?'rust':'text';
