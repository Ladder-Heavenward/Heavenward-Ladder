/* 4·eng12 How Is a Fault Traced to Its Cause? (design methods, rung 4: whole numbers, powers of two as the page uses them).
   Techniques: suspect, middle-test, order, both-sides. No amount with a real unit on the page, so no stations and no sources:
   number links on the counts the page works with. Numbers only from the page: 16 lamps and 16 joints, 32 suspects; 2⁴ = 16 lamps
   in 4 tests, 2¹⁰ = 1024 in 10; n yes or no questions settle 2 to the n; water at tap 3, none at tap 7, the leak after the third
   joint and at or before the seventh. */
//@nl
const W_r04eng12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* suspect: a string of n lamps, each with its own joint: lamps and joints are separate piles */
nl('4·eng12.suspects',{cite:'the suspect technique',mk:()=>({}),
  say:(p,x,nm)=>'a string of '+nm+' lamps is joined one after another, each lamp with its own joint, and all of it goes dark at once; give how many suspects there are',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r04eng12(Q(2*n),[['the joints are left off the list',n],['lamps and joints are multiplied, not added as separate piles',n*n],['the joints are counted only between lamps',2*n-1]]); },
  ln:(x,p,r)=>'lamps + joints = '+qs(x)+' + '+qs(x)+' = '+r});
/* middle-test: n suspects need the k with 2 to the k at least n */
const K_r04eng12=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return k; };
nl('4·eng12.halve',{cite:'the middle-test technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain holds '+nm+' suspects, the fault showing only at its end; give the fewest middle tests that are sure to find the one at fault',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(K_r04eng12(n)):null; },
  w:x=>{ const n=wh(x), k=K_r04eng12(n); return W_r04eng12(Q(k),[['the suspects are tested one by one',n],['the first test is taken to halve the chain and the rest tested one by one',Math.ceil(n/2)],['the search is stopped with two suspects left',k-1],['the count is taken past the next power of two',k+1]]); },
  ln:(x,p,r)=>{ const k=K_r04eng12(wh(x)); return qs(x)+' is more than 2 to the '+(k-1)+' = '+Math.pow(2,k-1)+' and at most 2 to the '+k+' = '+Math.pow(2,k)+': tests = '+r; }});
/* order: n yes or no questions, each splitting the suspects left in half, settle 2 to the n */
nl('4·eng12.questions',{cite:'the order technique',mk:()=>({}),
  say:(p,x,nm)=>'each yes or no question about a property splits the suspects still left in half; give how many suspects '+nm+' such questions can settle',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r04eng12(Q(Math.pow(2,n)),[['each question is taken to settle two suspects',2*n],['the count of questions is squared',n*n],['each question is taken to throw away one suspect',n+1],['one question is left out of the doubling',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' = '+r});
/* both-sides: good at tap g, bad at tap b: the joints after g and at or before b */
nl('4·eng12.bounds',{cite:'the both-sides technique',mk:()=>({g:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'along a buried hose with a tap at every joint, water flows at tap '+p.g+' and not at tap '+nm+'; give how many joints are still suspects, after the last good tap and at or before the first bad one',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.g+2&&n<=999?Q(n-p.g):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng12(Q(n-p.g),[['only the bad bound is used',n],['the first bad joint is left out',n-p.g-1],['the last good joint is kept in',n-p.g+1]]); },
  ln:(x,p,r)=>'suspects = bad bound − good bound = '+qs(x)+' − '+p.g+' = '+r});
sd('4·eng12.counts','4·eng12','counts of lamps, suspects and taps',()=>pick([pick([8,16,20,32,50,100]),pick([5,6,7,9,10,12])]));
