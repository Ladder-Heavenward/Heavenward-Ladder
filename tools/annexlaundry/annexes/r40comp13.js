/* 40·comp13 Can a Program Be Built From Folds and Pipes? (computing, rung 40). Techniques: pipe, fusing, put-off, lifting,
   fresh-order, redo-only.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: keep even, each squared, fold by + (3, 4, 1, 6 to 52); take 3 ∘ keep(> 50) ∘ each(sq) on 0, 1, 2, …
   works 0 to 10 and no more; every free name made an input when a function is lifted; B twice A and C = A + B, A from 5 to 6 gives
   12 and 18 in order, the stale mix 16; a book from twenty chapters, one changed, its pages and the book redone, the rest kept.
   No link: fusing rewrites two passes as one with the same answer, so the count it would carry comes back unchanged (filler). */
//@nl
const W_r40comp13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r40comp13=n=>{ let s=0; while((s+1)*(s+1)<=n) s++; return s; };
/* pipe: total ∘ each(sq) ∘ keep(even) on the list 1, 2, …, n */
nl('40·comp13.pipe',{cite:'the pipe technique',mk:()=>({}),
  say:(p,x,nm)=>'the list 1, 2, 3, … up to '+nm+' goes through the pipe keep even, then each squared, then fold by + from 0; give what comes out',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>17) return null; let t=0; for(let i=2;i<=n;i+=2) t+=i*i; return Q(t); },
  w:x=>{ const n=wh(x); let t=0, a=0, e=0, c=0; for(let i=1;i<=n;i++){ a+=i*i; if(i%2===0){ t+=i*i; e+=i; c++; } } return W_r40comp13(Q(t),[['the keep step is skipped, so every number is squared',a],['the squaring is skipped',e],['the fold is made before the squaring, so the even total is squared',e*e],['the kept items are counted, not added',c],['the odd ones are kept instead',a-t]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=2;i<=n;i+=2) a.push(i+'²'); return a.join(' + ')+' = '+r; }});
/* put-off: take 3 ∘ keep(> T) ∘ each(sq) on 0, 1, 2, … works ⌊√T⌋ + 1 numbers that fail, then the 3 that pass */
nl('40·comp13.lazy',{cite:'the put-off technique',mk:()=>({}),
  say:(p,x,nm)=>'the pipe take 3 ∘ keep(above the bar) ∘ each(sq) runs on the endless list 0, 1, 2, …, each step working an item only when the next asks for one, and the bar is '+nm+'; give how many whole numbers are ever worked',
  f:x=>{ const T=wh(x); return T!==null&&T>=2&&T<=999?Q(SQ_r40comp13(T)+4):null; },
  w:x=>{ const T=wh(x), s=SQ_r40comp13(T); return W_r40comp13(Q(s+4),[['0 is forgotten at the start of the list',s+3],['only the three kept are counted',3],['the three kept are left out',s+1],['every number up to the bar is taken to be worked',T+3]]); },
  ln:(x,p,r)=>{ const s=SQ_r40comp13(wh(x)); return '0 to '+s+' square to '+qs(x)+' or less: '+(s+1)+' passed over, then 3 kept: '+r; }});
/* lifting: every free name of a nested function becomes an extra input */
nl('40·comp13.lift',{cite:'the lifting technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a function nested inside a routine takes '+nm+' inputs and uses '+p.k+' '+(p.k===1?'name that is':'names that are')+' free in it, names of the call that made it; it is lifted to the top: give how many inputs it takes then',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp13(Q(n+p.k),[['the free names are left out, as if lifting added no inputs',n],['only the free names are counted',p.k],['the code’s address is counted as an input too',n+p.k+1],['each free name is taken to replace an input',n>p.k?n-p.k:null],['each free name is counted twice, as a name and as an input',n+2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* fresh-order: B = 2A and C = A + B; A changed from a to x, redone in the order A, B, C */
nl('40·comp13.fresh',{cite:'the fresh-order technique',mk:()=>({a:pick([2,3,4,5,7,9])}),
  say:(p,x,nm)=>'a sheet has B twice A and C equal to A plus B, with A at '+p.a+'; A is changed to '+nm+': give C once every cell is fresh',
  f:(x,p)=>{ const v=wh(x); return v!==null&&v>=1&&v!==p.a&&v<=300?Q(3*v):null; },
  w:(x,p)=>{ const v=wh(x); return W_r40comp13(Q(3*v),[['C is worked first, from the new A and the old B',v+2*p.a],['C keeps its old value',3*p.a],['B is given, not C',2*v],['C is worked from the old A and the new B',p.a+2*v]]); },
  ln:(x,p,r)=>'B = 2 × '+qs(x)+', then C = '+qs(x)+' + 2 × '+qs(x)+' = '+r});
/* redo-only: n chapters, each to its pages, the pages to the book; k chapters changed, so their pages and the book are redone, the rest kept */
nl('40·comp13.redo',{cite:'the redo-only technique',mk:()=>({k:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a book is built from '+nm+' chapter files, each made into its pages, and the pages into the book; the builder keeps a record of reads, and '+p.k+' '+(p.k===1?'chapter changes':'chapters change')+': give how many results it keeps without redoing, counting each chapter’s pages and the book',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n<=200?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp13(Q(n-p.k),[['the book is counted as kept',n-p.k+1],['the results redone are given, not those kept',p.k+1],['only the book is taken to be redone',n],['the changed chapters are taken off twice',n-2*p.k],['the book is taken off twice',n-p.k-1],['each unchanged chapter is counted twice, as file and as pages',2*(n-p.k)]]); },
  ln:(x,p,r)=>'('+qs(x)+' pages + the book) − ('+p.k+' pages + the book) = '+r});
sd('40·comp13.counts','40·comp13','list lengths, bars, inputs and chapters',()=>pick([2,3,4,5,6,8,10,12,16,20,30,50,60,100]));
