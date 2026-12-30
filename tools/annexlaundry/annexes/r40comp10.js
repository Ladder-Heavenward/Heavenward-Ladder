/* 40·comp10 How Does a Compiler Make a Program Faster? (computing, rung 40). Techniques: block-map, in-block, loop-and-call,
   value-number, every-path, loop-order, shared-cell, slice.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: a loop doing t ← y × y and j ← i × 4 each turn, the first moved before the loop and the second made an
   add of 4, two multiplies a turn becoming one in all; a body copied four times, one test for four turns; pointers each starting in a
   class of their own, every copy of one pointer to another merging two classes for good.
   No link: block-map, value-number, every-path and slice find sets of blocks, values and lines, whose sizes depend on the whole
   program and not on one count; in-block's rewrites are judged step by step on a given block, with no count to carry. */
//@nl
const W_r40comp10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* loop-and-call: n turns of two multiplies become one multiply in all, so 2n − 1 are saved */
nl('40·comp10.hoist',{cite:'the loop-and-call technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop runs '+nm+' turns, each working out t ← y × y, though nothing in the loop writes y, and j ← i × 4; y × y is moved before the loop and the multiply by 4 is made an add of 4 each turn: give how many multiplies the rewrite saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=500?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r40comp10(Q(2*n-1),[['the one multiply left before the loop is forgotten',2*n],['the multiply by 4 is taken to stay in the loop',n-1],['only one multiply a turn is counted as saved',n],['the multiplies left are given, not those saved',1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' before, 1 after: 2 × '+qs(x)+' − 1 = '+r});
/* loop-order: a body copied four times gives one test for four turns */
nl('40·comp10.unroll',{cite:'the loop-order technique',mk:()=>({k:pick([2,4,4])}),
  say:(p,x,nm)=>'a loop of '+nm+' turns has its body copied '+p.k+' times, so that one test of the loop’s end serves '+p.k+' turns; give how many tests run',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.k&&n%p.k===0&&n<=999?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp10(Q(n/p.k),[['a test is still counted for every turn',n],['the copies are taken to need a test each, on top of the turns',n*p.k],['one test too many is counted',n/p.k+1],['the tests saved are given, not those that run',n-n/p.k],['the last test, which ends the loop, is forgotten',n/p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* shared-cell: n pointers in a class each; k copies between different classes each merge two classes into one */
nl('40·comp10.classes',{cite:'the shared-cell technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a program has '+nm+' pointers, each pointing at a cell of its own and so each in a class of its own; then '+p.k+' '+(p.k===1?'copy of one pointer to another joins':'copies of one pointer to another each join')+' two classes not yet joined: give how many classes are left',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n<=200?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp10(Q(n-p.k),[['a copy is taken to change nothing, as if merges were undone',n],['each copy is taken to remove two classes',n-2*p.k],['each copy is taken to make a new class',n+p.k],['the merged classes are counted, not those left',p.k],['one class too few is left, as if the first pointer’s class went too',n-p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
sd('40·comp10.counts','40·comp10','loop turns and pointers',()=>pick([4,6,8,10,12,16,20,24,40,100]));
