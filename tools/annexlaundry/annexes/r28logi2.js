/* 28·logi2 How Does a Search Close In on the Best Point? (logic and search, rung 28). Techniques: fixed-share, prune-share, middle-path,
   fixed-grid, sweep-and-re-run. No amount with a unit that a station could carry (the belt’s 1 to 3 metres a second is a bracket, not
   an amount to turn), so number links only. Numbers from the page: tries keep a fixed share r and need the least n with rⁿ⁻¹ at most w/W;
   tries fixed ahead leave 1 over the list term in place n + 1 of 1, 1, 2, 3, 5, 8, 13 (3 tries 1/3, 4 tries 1/5); each round keeps 9/10
   so the work is at most 10 times the first round, or a quarter thrown away, 4 times; the gap is at most the number of limits times μ;
   two shoves to the 1 metre mark are 1/3 each. Shares of a half or a third kept, other μ and other counts are made-up cases.
   No link: the fixed-grid technique corrects a whole grid by a column times a row, not one number into one number. */
//@nl
const W_r28logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const F_r28logi2=n=>{ let a=1,b=1; for(let i=2;i<n;i++){ const c=a+b; a=b; b=c; } return n<=2?1:b; };
const K_r28logi2=(x,m)=>{ let k=0, v=1; while(v<x){ v*=m; k++; } return k; };
/* fixed-share: a search keeping 1/m of its bracket each try shrinks it by a factor x in the least n with mⁿ⁻¹ at least x */
nl('28·logi2.tries',{cite:'the fixed-share technique',mk:()=>({m:pick([2,3])}),
  say:(p,x,nm)=>'a search keeps '+(p.m===2?'half':'a third')+' of its bracket each try by using one old try again, and the bracket must shrink to 1 part in '+nm+' of its width; give the least number of tries n, with the share kept to the power n − 1 at most that part',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(K_r28logi2(n,p.m)+1):null; },
  w:(x,p)=>{ const k=K_r28logi2(wh(x),p.m); return W_r28logi2(Q(k+1),[['the first try is counted as already shrinking the bracket, so the power is taken as n',Q(k)],['two new tries are counted each round, as if no old try were used again',Q(2*k)],['the bracket is taken to lose one target width each try, a fixed amount, not a fixed share',Q(wh(x))],['one try too many is added at the end',Q(k+2)]]); },
  ln:(x,p,r)=>(p.m===2?'2':'3')+'^(n − 1) ≥ '+qs(x)+' first at n − 1 = '+K_r28logi2(wh(x),p.m)+', so n = '+r});
/* fixed-share: tries fixed ahead at list shares leave 1 over the list’s term in place n + 1 */
nl('28·logi2.list',{cite:'the fixed-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a search has '+nm+' tries fixed ahead, placed at shares from neighbours in the list 1, 1, 2, 3, 5, 8, 13, where each term is the two before added; give the share of the bracket left at the end',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(1,F_r28logi2(n+1)):null; },
  w:x=>{ const n=wh(x); return W_r28logi2(Q(1,F_r28logi2(n+1)),[['the list is read one place early',Q(1,F_r28logi2(n))],['the list is read one place late',Q(1,F_r28logi2(n+2))],['the share kept after the first drop is given',Q(F_r28logi2(n),F_r28logi2(n+1))],['the bracket is taken to be cut into n + 1 equal parts',Q(1,n+1)]]); },
  ln:(x,p,r)=>'term in place '+qs(x)+' + 1 of 1, 1, 2, 3, 5, 8 is '+F_r28logi2(wh(x)+1)+': share left = '+r});
/* prune-share: each round keeps at most a share k of what is left, so the work is at most the first round over 1 − k */
nl('28·logi2.prune',{cite:'the prune-share technique',mk:()=>pick([{k:Q(9,10),w:'nine tenths'},{k:Q(3,4),w:'three quarters'},{k:Q(1,2),w:'half'},{k:Q(2,3),w:'two thirds'}]),
  say:(p,x,nm)=>'a prune-and-search spends '+nm+' units of work on its first round, each round costs in proportion to what is left, and each keeps at most '+p.w+' of it; give the most the whole search can cost, by the endless ratio sum',
  f:(x,p)=>x.p>0?qd(x,qa(Q(1),qn(p.k))):null,
  w:(x,p)=>W_r28logi2(qd(x,qa(Q(1),qn(p.k))),[['the work is divided by the share kept, not the share thrown away',qd(x,p.k)],['only two rounds are added',qm(x,qa(Q(1),p.k))],['the first round is left out of the sum',qm(x,qd(p.k,qa(Q(1),qn(p.k))))]]),
  ln:(x,p,r)=>qs(x)+' · (1 + '+qs(p.k)+' + '+qs(p.k)+'² + …) = '+qs(x)+' ÷ (1 − '+qs(p.k)+') = '+r});
/* middle-path: the gap to the true best is at most the number of limits times μ */
nl('28·logi2.gap',{cite:'the middle-path technique',mk:()=>({mu:pick([Q(1,2),Q(1,4),Q(1,10),Q(1,12),Q(1,5)])}),
  say:(p,x,nm)=>'a plan has '+nm+' straight limits, and the search has reached the best point of the earnings plus '+qs(p.mu)+' times the sum of the logs of each limit’s room; give the most the earnings can still fall short of the best',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=999?qm(x,p.mu):null; },
  w:(x,p)=>W_r28logi2(qm(x,p.mu),[['μ is taken as the gap, whatever the number of limits',p.mu],['the number of limits is divided by μ',qd(x,p.mu)],['μ is added to the number of limits',qa(x,p.mu)]]),
  ln:(x,p,r)=>'gap ≤ m · μ = '+qs(x)+' · '+qs(p.mu)+' = '+r});
/* sweep-and-re-run: n shoves from 0 toward the 1 metre mark, each costing its square and the miss its square: each best shove is 1/(n + 1) */
nl('28·logi2.shoves',{cite:'the sweep-and-re-run technique',mk:()=>({}),
  say:(p,x,nm)=>'a trolley at the 0 mark on a straight rail gets '+nm+' shoves in turn; each adds its size to the place and costs its square in effort, and the miss from the 1 metre mark costs its square; sweep back from the end and run forward: give the size of each best shove, in metres',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r28logi2(Q(1,n+1),[['the miss is forced to zero, as if the end cost were a wall',Q(1,n)],['the stopping place is given, not each shove',Q(n,n+1)],['one shove too many is counted',Q(1,n+2)],['the last shove alone is given its due, half the gap',Q(1,2)]]); },
  ln:(x,p,r)=>'sweep back: '+(wh(x)===1?'the one shove':'each of the '+qs(x)+' shoves')+' is 1/('+qs(x)+' + 1) = '+r});
sd('28·logi2.counts','28·logi2','tries, rounds, limits and shoves',()=>pick([pick([2,3,4,5]),pick([10,20,30,100,200]),pick([12,40,60,100]),pick([1,2,3,4,6])]));
