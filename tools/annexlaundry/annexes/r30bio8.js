/* 30·bio8 Is the Pattern on the Map Real? (biology, rung 30). Techniques: avoidance-score, fixed-totals, shared-weather,
   two-island.
   No amount with a real unit is worked on the page (islands, kinds and grids are counts; spreads and correlations are plain
   numbers), so no stations and no sources: number links only.
   Numbers from the page: a pair's avoidance count (r_i − S)(r_j − S), averaged over all pairs; the surprise chance is the share of
   grids keeping every total that score at least as high (60 of 1,860); the steady spread σ²/(1 − a²); two islands carrying shares
   a₁, a₂ settle to correlation ρ√((1 − a₁²)(1 − a₂²))/(1 − a₁a₂), equal to ρ when a₁ = a₂. Other counts and shares are cases;
   a₁ = 0 with a₂ = 3/5 or 4/5 keeps the root exact.
   No link: the two-island technique is a simulation, and its runs' correlations wander by chance. */
//@nl
const W_r30bio8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30bio8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* avoidance-score: a pair's count, (r_i − S)(r_j − S) */
nl('30·bio8.pair',{cite:'the avoidance-score technique',mk:()=>pick([{j:3,s:0},{j:4,s:1},{j:5,s:2},{j:4,s:0},{j:3,s:1},{j:6,s:2}]),
  say:(p,x,nm)=>'on a grid of islands one kind breeds on '+nm+' islands and another on '+p.j+', and '+(p.s===0?'they share none':'they share '+p.s+(p.s===1?' island':' islands'))+'; give the pair’s avoidance count, the islands holding the first but not the second times those holding the second but not the first',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=60?G_r30bio8(Q((n-p.s)*(p.j-p.s))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30bio8(Q((n-p.s)*(p.j-p.s)),[['the shared islands are not taken off',Q(n*p.j)],['the two counts are added, not multiplied',Q(n+p.j-2*p.s)],['the shared islands are taken off once, after multiplying',Q(n*p.j-p.s)],['the product is halved, as if each swap were counted twice',Q((n-p.s)*(p.j-p.s),2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.s+')('+p.j+' − '+p.s+') = '+r});
/* avoidance-score: the pairs the score averages over, k(k − 1)/2 */
nl('30·bio8.pairs',{cite:'the avoidance-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of species against sites holds '+nm+' kinds; give how many pairs of kinds the avoidance score averages over',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=44?Q(k*(k-1)/2):null; },
  w:x=>{ const k=wh(x); return W_r30bio8(Q(k*(k-1)/2),[['each pair is counted twice, once each way round',Q(k*(k-1))],['each kind is paired with itself too',Q(k*(k+1)/2)],['the kinds are squared',Q(k*k)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+'/2 = '+r});
/* fixed-totals: the surprise chance, the share of grids keeping every total that score at least as high */
nl('30·bio8.surprise',{cite:'the fixed-totals technique',mk:()=>({n:pick([12,24,36,48,60,120])}),
  say:(p,x,nm)=>'all the grids that keep every row total and every column total of a survey number '+p.n+', and '+nm+' of them score at least as high as the grid seen; give the surprise chance',
  f:(x,p)=>{ const k=wh(x); return k&&k>0&&k<p.n?G_r30bio8(Q(k,p.n)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r30bio8(Q(k,p.n),[['the share scoring lower is given',Q(p.n-k,p.n)],['the grids at least as high are set against the rest, as odds',Q(k,p.n-k)],['one grid in that many is taken',Q(1,k)]]); },
  ln:(x,p,r)=>qs(x)+'/'+p.n+' = '+r});
/* shared-weather: the steady spread of a departure, σ²/(1 − a²) */
nl('30·bio8.var',{cite:'the shared-weather technique',mk:()=>({a:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4)])}),
  say:(p,x,nm)=>'a population’s departure from rest becomes a·x + e each year with a = '+qs(p.a)+', and the weather’s push e, independent of the size and of other years, has spread '+nm+'; give the steady spread of the departure',
  f:(x,p)=>x&&x.p>0?G_r30bio8(qd(x,qa(Q(1),qn(qm(p.a,p.a))))):null,
  w:(x,p)=>W_r30bio8(qd(x,qa(Q(1),qn(qm(p.a,p.a)))),[['a is not squared',qd(x,qa(Q(1),qn(p.a)))],['the spread is multiplied by 1 − a², not divided',qm(x,qa(Q(1),qn(qm(p.a,p.a))))],['the carried share is added, 1 + a²',qd(x,qa(Q(1),qm(p.a,p.a)))],['the push alone is taken as the steady spread',x]]),
  ln:(x,p,r)=>qs(x)+'/(1 − '+qs(p.a)+'²) = '+r});
/* shared-weather: islands carrying different shares, a₁ = 0 and a₂ = 3/5 or 4/5, settle to ρ√(1 − a₂²) */
nl('30·bio8.corr',{cite:'the shared-weather technique',mk:()=>pick([{a:Q(3,5),c:Q(4,5)},{a:Q(4,5),c:Q(3,5)}]),
  say:(p,x,nm)=>'two islands that share no members are pushed by weather whose pushes have correlation '+nm+'; one carries none of its departure into the next year and the other carries a share '+qs(p.a)+'; give the correlation of their sizes, ρ√((1 − a₁²)(1 − a₂²))/(1 − a₁a₂)',
  f:(x,p)=>x&&x.p>0&&x.p<=x.q?G_r30bio8(qm(x,p.c)):null,
  w:(x,p)=>W_r30bio8(qm(x,p.c),[['the islands are taken to match the weather, as when they carry the same share',x],['the root is left off',qm(x,qm(p.c,p.c))],['the factor is turned over',qd(x,p.c)],['the carried share is taken off once',qm(x,qa(Q(1),qn(p.a)))]]),
  ln:(x,p,r)=>qs(x)+' · √(1 − '+qs(p.a)+'²) = '+qs(x)+' · '+qs(p.c)+' = '+r});
sd('30·bio8.counts','30·bio8','counts of islands, kinds and grids, spreads and correlations',()=>pick([pick([3,4,5,6,8,10,12]),pick([2,6,12,15,20,24,30,36]),pick([Q(1,2),Q(3,4),Q(1,4),Q(2,3),Q(5,6),Q(3,5)])]));
