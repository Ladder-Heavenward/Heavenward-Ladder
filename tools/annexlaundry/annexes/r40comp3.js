/* 40·comp3 How Do You Know the Compiler Is Right? (programming languages, rung 40). Techniques: second-opinion (already linked live
   as 40·comp3.twoways), shrinking.
   No amount with a unit worked on the page (lines of a compiler and runs have no stations in or out), so no stations and no sources:
   number links on the shrinking counts. Numbers from the page: 9,200 of 10,000 lines reached is 92%; one guilty line among 1,024 is
   found in log₂ 1,024 = 10 runs, each run halving the program. Compiler sizes and shares are cases.
   No new link for the second-opinion technique: it is a verdict, already a live word link. */
//@nl
const W_r40comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shrinking: tests reach a share of the lines; the lines never run are never tested */
nl('40·comp3.unreached',{cite:'the shrinking technique',mk:()=>({L:pick([100,200,300,400,500,800])}),
  say:(p,x,nm)=>'a set of tests reaches '+nm+' percent of the '+p.L+' lines of a small compiler; give how many of its lines are never run, and so never tested',
  f:(x,p)=>{ const n=wh(x); return n&&n<100?Q(p.L*(100-n)/100):null; },
  w:(x,p)=>{ const n=wh(x); return n&&n<100?W_r40comp3(Q(p.L*(100-n)/100),[['the lines reached are given, not the lines never run',p.L*n/100],['the share never run is given as a count of lines',100-n],['the percent is taken off the lines as if it were a count',p.L-n]]):[]; },
  ln:(x,p,r)=>p.L+' × (100 − '+qs(x)+') ÷ 100 = '+r});
/* shrinking: one guilty line among n = 2ᵏ, each run halving the program, is found in log₂ n runs */
nl('40·comp3.halve',{cite:'the shrinking technique',mk:()=>({}),
  say:(p,x,nm)=>'a random program that makes two compilers disagree is '+nm+' lines long, and one line is to blame; each run cuts away half and keeps the half that still disagrees: give the runs that bring it down to the one line',
  f:x=>{ const n=wh(x); if(!n||n<2||n>999||(n&(n-1))!==0) return null; let k=0; while((1<<k)<n) k++; return Q(k); },
  w:x=>{ const n=wh(x); if(!n) return []; let k=0; while((1<<k)<n) k++; return W_r40comp3(Q(k),[['the lines are cut away one at a time',n-1],['the lines cut away by the first run are counted as the runs',n/2],['the first run is counted twice, as if the whole program were run again',k+1],['the halving is taken to stop at two lines',k-1]]); },
  ln:(x,p,r)=>'each run halves '+qs(x)+' lines: log₂ '+qs(x)+' = '+r});
sd('40·comp3.counts','40·comp3','program lengths and shares in percent',()=>pick([pick([8,16,32,64,128,256,512]),pick([50,75,80,90,92,95])]));
