/* 40·comp12 What Does a Language Do Behind Your Back? (computing, rung 40). Techniques: job-table, stand-in, merge-order, copy,
   throw, hand-over, event-loop, allocation, reach.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: a call by the value's kind pays two reads before it jumps; sizes rounded up to powers of 2 (10 to 16),
   a block of 64 split to 32 + 32 and 32 to 16 + 16, a block's pair found by flipping one bit of its address (0 and 16).
   No link: stand-in and merge-order give orders of kinds, copy and throw say what is shared or undone, hand-over and event-loop say
   which routine runs when, and reach says which cells are live: none of these has a count to carry. */
//@nl
const W_r40comp12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L_r40comp12=n=>{ let k=0; while((1<<(k+1))<=n) k++; return k; };
const UP_r40comp12=n=>{ let s=1; while(s<n) s*=2; return s; };
/* job-table: each call chosen by the value's kind reads the table's address, then the job's address */
nl('40·comp12.reads',{cite:'the job-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a line that asks each shape for its area runs '+nm+' times, each call reading the job table’s address from the shape and then the job’s address from row 0 of the table before it jumps; give how many such reads the calls make',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r40comp12(Q(2*n),[['only the table’s row is counted, one read a call',n],['the jump is counted as a third read',3*n],['the table is taken to be read once for all the calls',n+1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* allocation: a request of n cells is served from a block of the next power of 2 */
nl('40·comp12.round',{cite:'the allocation technique',mk:()=>({}),
  say:(p,x,nm)=>'a request for '+nm+' cells is served by halving blocks whose sizes are powers of 2; give the size of the block it gets',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=255&&(n&(n-1))!==0?Q(UP_r40comp12(n)):null; },
  w:x=>{ const n=wh(x), s=UP_r40comp12(n); return W_r40comp12(Q(s),[['the size is rounded down, so the block is too small',s/2],['the request is taken as it is',n],['the size is rounded up a step too far',2*s],['the size is doubled, not rounded up',2*n]]); },
  ln:(x,p,r)=>'the least power of 2 not below '+qs(x)+' is '+r});
/* allocation: the cells left unused in that block, wasted in rounding up */
nl('40·comp12.waste',{cite:'the allocation technique',mk:()=>({}),
  say:(p,x,nm)=>'a request for '+nm+' cells is served from a block rounded up to a power of 2; give how many cells of the block lie unused',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=500&&(n&(n-1))!==0?Q(UP_r40comp12(n)-n):null; },
  w:x=>{ const n=wh(x), s=UP_r40comp12(n); return W_r40comp12(Q(s-n),[['the block’s size is given, not the cells left over',s],['the size is rounded down and the difference given',n-s/2],['half the block is taken as wasted',s/2],['the next power above the block is used',2*s-n]]); },
  ln:(x,p,r)=>UP_r40comp12(wh(x))+' − '+qs(x)+' = '+r});
/* allocation: a block of s cells at address a has its pair at a with the s bit flipped */
nl('40·comp12.pair',{cite:'the allocation technique',mk:()=>({s:pick([2,4,4,8,16])}),
  say:(p,x,nm)=>'a free block of '+p.s+' cells, split from a block twice its size, sits at address '+nm+'; give the address of its pair, which differs from it only in the '+p.s+'s bit',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a%p.s===0&&a!==p.s&&a<=960?Q(a^p.s):null; },
  w:(x,p)=>{ const a=wh(x); return W_r40comp12(Q(a^p.s),[['the pair is taken to be the next block always',a+p.s],['the pair is taken to be the block before always',a-p.s],['the bit of twice the size is flipped',a^(2*p.s)],['the bit of half the size is flipped',a^(p.s/2)],['the pair is taken two blocks on',a+2*p.s]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+'; flip the '+p.s+'s bit: '+r});
/* allocation: a request served from a free block of B cells, halved until the least power of 2 that holds it */
nl('40·comp12.splits',{cite:'the allocation technique',mk:()=>({B:pick([256,512,1024])}),
  say:(p,x,nm)=>'a request for '+nm+' cells is served from a free block of '+p.B+' cells, split in halves, and one half split again, down to the least power of 2 that holds it; give how many splits that takes',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||4*n>p.B) return null; return Q(L_r40comp12(p.B/UP_r40comp12(n))); },
  w:(x,p)=>{ const n=wh(x), s=UP_r40comp12(n), k=L_r40comp12(p.B/s); return W_r40comp12(Q(k),[['the blocks of '+s+' cells the free block would hold are counted',p.B/s],['one split too many is counted',k+1],['the last split, which makes the block, is left out',k-1],['the request is rounded down, not up',L_r40comp12(p.B/(s/2))],['the halvings are counted down to one cell',L_r40comp12(p.B)]]); },
  ln:(x,p,r)=>{ const s=UP_r40comp12(wh(x)); const a=[]; let m=p.B; while(m>=s){ a.push(m); m/=2; } return qs(x)+' rounds up to '+s+': '+a.join(' → ')+', '+r+' splits'; }});
sd('40·comp12.counts','40·comp12','calls, requests, addresses and block sizes',()=>pick([5,6,10,12,20,24,40,48,64,96,100,128,256]));
