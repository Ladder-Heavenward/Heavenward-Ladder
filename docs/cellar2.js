/* cellar2 (Andrew 2026-11-29 01:41Z): in the cellar each heading is a toggle button that opens the section it heads; worked lines
   and proofs that are not allowed step through as slides; a crisis workup carries an interactive: how near the crisis was to not
   happening, and how far its result reached. Loaded by the cellar screen (rung.js cellarnav) and dressed by LadderCellar2.dress(el). */
(function(){ 'use strict';
const KIND=t=>/^The failure behind the crisis/.test(t)?'cr':/not allowed|Wrong moves|Cannot be proved/i.test(t)?'wr':/names?$|Other ways/i.test(t)?'nm':/^Who said/.test(t)?'wh':'ot';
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

/* crisis: one slider for the amount, against the three marks; the four answers; and how far the result reaches */
const ZW=0.30, ZR=0.52, ZF=0.74, POS={edge:0.78,past:0.88,far:0.97};
function crisis(box){ let D; try{ D=JSON.parse(box.getAttribute('data-cz')); }catch(e){ return; } if(!D||!D.reach) return; box.removeAttribute('data-cz');
  const real=POS[D.pos]||POS.past, N=D.reach.length;
  box.innerHTML='<div class="cz-lab">how near, and how far</div>'
   +'<div class="cz-q"></div>'
   +'<div class="cz-bar"><span class="cz-z z0" style="width:'+ZW*100+'%"></span><span class="cz-z z1" style="width:'+(ZR-ZW)*100+'%"></span><span class="cz-z z2" style="width:'+(ZF-ZR)*100+'%"></span><span class="cz-z z3" style="width:'+(1-ZF)*100+'%"></span>'
   +'<i class="cz-m" style="left:'+ZW*100+'%"><b>working</b></i><i class="cz-m" style="left:'+ZR*100+'%"><b>rated</b></i><i class="cz-m" style="left:'+ZF*100+'%"><b>failing</b></i><i class="cz-real" style="left:'+real*100+'%" title="where it stood"></i></div>'
   +'<input type="range" class="cz-s" min="0" max="1000" step="1" aria-label="the amount">'
   +'<div class="cz-v" aria-live="polite"></div><div class="cz-d"></div>'
   +'<ol class="cz-reach"></ol>'
   +'<div class="cz-foot"><button type="button" class="cz-back">put it where it stood</button><span>The marks are placed for reading, not to scale. Amounts where it stood are from the record; those on the way there are drawn in proportion.</span></div>';
  box.querySelector('.cz-q').textContent='Slide '+D.q+'.';
  /* a link of the chain is words, or {t:'{n} of the 2 walkways fall',n:2,dp:0}: n is the amount where it stood, and it grows in proportion as the slider goes in */
  const R=D.reach.map(r=>typeof r==='string'?{t:r}:r), ol=box.querySelector('.cz-reach'); R.forEach(()=>ol.appendChild(el('li')));
  const start=i=>ZF+(real-ZF)*i/N, fmt=(v,dp)=>{ const k=Math.pow(10,dp||0); return (Math.round(v*k)/k).toLocaleString('en-US'); };
  const say=(r,i,x)=>{ if(r.n==null) return r.t; /* a link not yet reached reads as the record has it (unlit); past where it stood the amount does not grow, since nothing is on record there */
    const f=Math.min(1,(x-start(i))/Math.max(0.005,real-start(i))); let v=r.n*f; if(x<start(i)) v=r.n; else if(!r.dp) v=Math.max(1,v); if(Math.abs(x-real)<0.012) v=r.n; return r.t.replace('{n}',fmt(v,r.dp)); };
  const s=box.querySelector('.cz-s'), v=box.querySelector('.cz-v'), d=box.querySelector('.cz-d');
  const upd=()=>{ const x=s.value/1000, z=x<ZW?0:x<ZR?1:x<ZF?2:3; box.setAttribute('data-z',z);
    v.innerHTML='Does the crisis happen? <b>'+['no (safe)','no (unlikely)','yes (likely)','yes (disaster)'][z]+'</b>';
    [...ol.children].forEach((li,i)=>{ li.textContent=say(R[i],i,x); li.classList.toggle('cz-lit',z===3&&x>=start(i)-1e-9); li.classList.toggle('cz-act',!!R[i].act); li.classList.toggle('cz-strain',(z===1||z===2)&&i===0); });
    const atReal=Math.abs(x-real)<0.012;
    d.textContent=atReal?D.stood:z===0?'Here nothing gives. From where it stood, the amount had to come back this far.':z===1?'Past the working mark the first part is strained, and holds.':z===2?'Past the rated mark the first part is likely to give, and the rest still stands.':x<real?'Past the failing mark the first part gives, and the result spreads inward, link by link.':'Further than it went.'; };
  s.oninput=upd; box.querySelector('.cz-back').onclick=()=>{ s.value=Math.round(real*1000); upd(); }; s.value=Math.round(real*1000); upd(); }

function fill(pane){ if(pane.dataset.czf) return; pane.dataset.czf='1';
  pane.querySelectorAll('pre.lines').forEach(p=>{ const d=fromLines(p); if(d) p.replaceWith(d); });
  if(pane.dataset.kind==='wr') pane.querySelectorAll(':scope > p').forEach(p=>{ const d=fromProof(p); if(d) p.replaceWith(d); });
  pane.querySelectorAll('.cz-crisis[data-cz]').forEach(crisis); }
function dress(root){ if(!root||root.dataset.cz) return; root.dataset.cz='1'; let pane=null, n=0;
  [...root.children].forEach(k=>{ if(k.tagName==='H3'){ const t=k.textContent.trim(), kind=KIND(t), w=el('div','cz cz-'+kind), b=el('button','cz-b aq-flb'), id='cz'+(++n)+Math.random().toString(36).slice(2,7);
      b.type='button'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',id); b.innerHTML='<span class="aq-fll"></span><span class="aq-flv" aria-hidden="true">▾</span>'; b.firstChild.textContent=t;
      pane=el('div','cz-pane'); pane.id=id; pane.hidden=true; pane.dataset.kind=kind;
      const P=pane; b.onclick=()=>{ const open=b.getAttribute('aria-expanded')!=='true'; b.setAttribute('aria-expanded',open?'true':'false'); b.classList.toggle('aq-won',open); P.hidden=!open; if(open) fill(P); };
      w.appendChild(b); w.appendChild(pane); root.insertBefore(w,k); k.remove(); }
    else if(pane) pane.appendChild(k); }); }
window.LadderCellar2={dress};
})();
