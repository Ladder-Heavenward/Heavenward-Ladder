/* cellar2 (Andrew 2026-11-29 01:41Z): in the cellar each heading is a toggle button that opens the section it heads; worked lines
   and proofs that are not allowed step through as slides. Loaded by the cellar screen and dressed by LadderCellar2.dress(el).
   The crisis interactive was removed with the whole crisis block (Andrew 2026-11-29 04:47Z). */
(function(){ 'use strict';
const KIND=t=>/not allowed|Wrong moves|Cannot be proved/i.test(t)?'wr':/names?$|Other ways/i.test(t)?'nm':/^Who said/.test(t)?'wh':'ot';
const el=(tag,cls,html)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; };
/* a worked line is cut at its top-level \text{...} runs: words are set as words, so they wrap on a phone; the mathematics between them is set by KaTeX */
function pieces(t){ const w=t.match(/^\\htmlClass\{new\}\{([\s\S]*)\}$/); if(w) t=w[1]; const out=[]; let i=0, buf='';
  while(i<t.length){ if(t.startsWith('\\text{',i)){ let d=1, j=i+6; while(j<t.length&&d>0){ if(t[j]==='{'&&t[j-1]!=='\\') d++; else if(t[j]==='}'&&t[j-1]!=='\\') d--; j++; }
      const inner=t.slice(i+6,j-1); if(d===0&&!/[\\${}]/.test(inner.replace(/\\[%&#_ ,]/g,''))){ if(buf.trim()) out.push(['m',buf]); buf=''; out.push(['t',inner.replace(/\\([%&#_])/g,'$1').replace(/\\[ ,]/g,' ')]); i=j; continue; }
      buf+=t.slice(i,j); i=j; continue; }
    buf+=t[i++]; }
  if(buf.trim()) out.push(['m',buf]); return out; }
const tex=(t,into)=>{ pieces(t).forEach(([k,v])=>{ if(k==='t'){ into.appendChild(document.createTextNode(v)); return; }
    const sp=document.createElement('span'); sp.className='cz-k'; if(window.katex){ try{ katex.render(v,sp,{throwOnError:false,strict:false,trust:true,displayMode:false}); }catch(e){ sp.textContent=v; } } else sp.textContent=v; into.appendChild(sp); }); };

/* slides: one line at a time, the lines before it kept above, dimmed */
function deck(label,slides){ const d=el('div','cz-deck'), n=slides.length; let at=0;
  d.innerHTML='<div class="cz-lab"></div><div class="cz-stage" role="button" tabindex="0" aria-label="next slide"></div><div class="cz-nav"><button type="button" class="cz-p" aria-label="the slide before">‹</button><span class="cz-at"></span><button type="button" class="cz-n" aria-label="the slide after">›</button></div>';
  d.querySelector('.cz-lab').textContent=label||''; const st=d.querySelector('.cz-stage');
  const rows=slides.map((s,i)=>{ const r=el('div','cz-row'+(s.bad?' cz-bad':'')), a=el('div','cz-tex'); if(s.tex!=null) tex(s.tex,a); else a.innerHTML=s.html; r.appendChild(a); if(s.note){ r.appendChild(el('div','cz-note',s.note)); } st.appendChild(r); return r; });
  const show=()=>{ rows.forEach((r,i)=>{ r.hidden=i>at; r.classList.toggle('cz-on',i===at); }); d.querySelector('.cz-at').textContent='slide '+(at+1)+' of '+n; d.querySelector('.cz-p').disabled=at<=0; d.querySelector('.cz-n').disabled=at>=n-1; };
  const go=k=>{ at=Math.max(0,Math.min(n-1,at+k)); show(); };
  d.querySelector('.cz-p').onclick=()=>go(-1); d.querySelector('.cz-n').onclick=()=>go(1); st.onclick=()=>go(at>=n-1?-at:1);
  st.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(at>=n-1?-at:1); } };
  show(); return d; }
function fromLines(pre){ const slides=pre.textContent.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{ const i=l.indexOf(' @@ '), t=i<0?l:l.slice(0,i), n=i<0?'':l.slice(i+4).trim(); return {tex:t,note:n,bad:/not allowed|false\b|outside the|out of (sequence|arrangement)/i.test(n)}; });
  return slides.length?deck(pre.getAttribute('data-label')||'',slides):null; }
/* a prose "proof" in quotation marks followed by "Not allowed: ..." steps through sentence by sentence, the verdict last */
function fromProof(p){ const m=p.textContent.trim().match(/^“([\s\S]+?)”\s*(Not allowed[\s\S]*)$/); if(!m) return null;
  const parts=m[1].match(/[^.;]+[.;]?/g).map(s=>s.trim()).filter(Boolean); if(parts.length<1) return null;
  const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const slides=parts.map((s,i)=>({html:esc(s),note:i===0?'the “proof” begins':''})); slides.push({html:esc(m[2]),bad:true,note:''});
  return deck('a “proof”, one step at a time',slides); }

function fill(pane){ if(pane.dataset.czf) return; pane.dataset.czf='1';
  pane.querySelectorAll('pre.lines').forEach(p=>{ const d=fromLines(p); if(d) p.replaceWith(d); });
  if(pane.dataset.kind==='wr') pane.querySelectorAll(':scope > p').forEach(p=>{ const d=fromProof(p); if(d) p.replaceWith(d); });
 }
/* no "already dressed" mark on root: the cellar screen keeps one body and refills it for each page (Andrew 2026-11-29 14:08Z: buttons vanished on switching pages) */
function dress(root){ if(!root) return; let pane=null, n=0;
  [...root.children].forEach(k=>{ if(k.tagName==='H3'){ const t=k.textContent.trim(), kind=KIND(t), w=el('div','cz cz-'+kind), b=el('button','cz-b aq-flb'), id='cz'+(++n)+Math.random().toString(36).slice(2,7);
      b.type='button'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',id); b.innerHTML='<span class="aq-fll"></span><span class="aq-flv" aria-hidden="true">▾</span>'; b.firstChild.textContent=t;
      pane=el('div','cz-pane'); pane.id=id; pane.hidden=true; pane.dataset.kind=kind;
      const P=pane; b.onclick=()=>{ const open=b.getAttribute('aria-expanded')!=='true'; b.setAttribute('aria-expanded',open?'true':'false'); b.classList.toggle('aq-won',open); P.hidden=!open; if(open) fill(P); };
      w.appendChild(b); w.appendChild(pane); root.insertBefore(w,k); k.remove(); }
    else if(pane) pane.appendChild(k); }); }
window.LadderCellar2={dress};
})();
