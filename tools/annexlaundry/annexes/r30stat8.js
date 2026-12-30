/* 30·stat8 How Do You Summarise Data Without Trusting the Bell? (describing data, rung 30). Techniques: pair-average, beating,
   reference-score, sorted-list, pooled-rise. Numbers from the page: five cucumbers give 10 pairs, S² = 37.5 and v̂ = 750/25 = 30, so
   v̂ = S²(n − 1)/n; route times rank sum 22 less 1 + 2 + 3 + 4 + 5 = 7 pairs of 25; reference scores share below plus half own share
   (0.05, 0.20, 0.50, 0.80, 0.95); ℓ₂ is half the average gap within sorted pairs (55), and raising the top of 5 flows by 450 raises
   ℓ₂ by 450/5; pooling 0.35 and 0.25 to 0.30. Group sizes, shares, gaps and steps are made-up cases; the page gives no unit for the
   creek's flows, so the pull link takes cubic metres a second as a case.
   All techniques linked. */
//@nl
const W_r30stat8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* pair-average: n readings make n(n − 1)/2 pairs of different readings */
nl('30·stat8.pairs',{cite:'the pair-average technique',mk:()=>({}),
  say:(p,x,nm)=>'a pair average is taken over a list of '+nm+' readings; give how many pairs of different readings it averages over',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r30stat8(Q(n*(n-1)/2),[['every reading is paired with every one, itself too, both ways round',Q(n*n)],['each pair is counted twice, once each way',Q(n*(n-1))],['each reading is also paired with itself',Q(n*(n+1)/2)]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* pair-average: S² over n readings to v̂, which also pairs each reading with itself: S²(n − 1)/n */
nl('30·stat8.vhat',{cite:'the pair-average technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a list of '+p.n+' readings has sample spread S² = '+nm+', the pair average of half the square gap; give the spread found when each reading is also paired with itself, which divides by '+p.n+' instead of '+(p.n-1),
  f:(x,p)=>qpos(x)?qm(x,Q(p.n-1,p.n)):null,
  w:(x,p)=>W_r30stat8(qm(x,Q(p.n-1,p.n)),[['the factor is turned over',qm(x,Q(p.n,p.n-1))],['the zero gaps are taken to change nothing',x],['the spread is divided by the count again',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' × '+(p.n-1)+'/'+p.n+' = '+r});
/* beating: rank sum R of the first group less n₁(n₁ + 1)/2, over n₁n₂, the share of cross pairs where its member is larger */
nl('30·stat8.beat',{cite:'the beating technique',mk:()=>{ const g=pick([[2,4],[2,5],[2,6],[3,3],[3,4]]); return {a:g[0],b:g[1]}; },
  say:(p,x,nm)=>'all '+(p.a+p.b)+' readings of two groups, '+p.a+' and '+p.b+' strong, are ranked from smallest together, and the first group’s ranks add to '+nm+'; give the share of cross-group pairs in which the first group’s member is the larger',
  f:(x,p)=>{ const R=wh(x), m=p.a*(p.a+1)/2; if(!R) return null; const u=R-m; return u>=1&&u<=p.a*p.b?Q(u,p.a*p.b):null; },
  w:(x,p)=>{ const u=wh(x)-p.a*(p.a+1)/2, v=Q(u,p.a*p.b); return W_r30stat8(v,[['the least rank sum is not taken away',Q(wh(x),p.a*p.b)],['the share is read the wrong way round',qsub(Q(1),v)],['the count is put over the readings, not the pairs',Q(u,p.a+p.b)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+(p.a*(p.a+1)/2)+') ÷ ('+p.a+' × '+p.b+') = '+r});
/* reference-score: a grade's score is the reference's share below it plus half its own share */
nl('30·stat8.ref',{cite:'the reference-score technique',mk:()=>({b:pick([Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(1,2),Q(3,5)])}),
  say:(p,x,nm)=>'in a reference group a share '+qs(p.b)+' have grades below a given grade, and a share '+nm+' have that grade; give the grade’s reference score',
  f:(x,p)=>qpos(x)&&qlt(qa(x,p.b),Q(1))||qpos(x)&&qe(qa(x,p.b),Q(1))?qa(p.b,qd(x,Q(2))):null,
  w:(x,p)=>W_r30stat8(qa(p.b,qd(x,Q(2))),[['the whole own share is added',qa(p.b,x)],['only the share below is taken',p.b],['the share below is left out',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(p.b)+' + '+qs(x)+' ÷ 2 = '+r});
/* pooled-rise: an out-of-order pair is pooled to its average */
nl('30·stat8.pool',{cite:'the pooled-rise technique',mk:()=>({d:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'in a list that should never fall, a reading of '+nm+' is followed by one '+qs(p.d)+' smaller; give the level both take when pooled',
  f:(x,p)=>qpos(x)&&qlt(p.d,x)?qsub(x,qd(p.d,Q(2))):null,
  w:(x,p)=>W_r30stat8(qsub(x,qd(p.d,Q(2))),[['the first reading is left as it is',x],['the lower reading is taken for both',qsub(x,p.d)],['the two are added, not averaged',qsub(qm(x,Q(2)),p.d)]]),
  ln:(x,p,r)=>'('+qs(x)+' + ('+qs(x)+' − '+qs(p.d)+')) ÷ 2 = '+r});
sd('30·stat8.counts','30·stat8','list sizes, rank sums, shares and spreads',()=>pick([pick([3,4,5,6,10]),pick([5,6,7,8,9]),pick([Q(1,10),Q(1,5),Q(2,5),Q(1,2),Q(3,10)]),pick([Q(7,10),Q(3,5),Q(4,5)]),pick([30,36,60])]));
//@st
const OK_r30stat8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sorted-list: the average gap within sorted pairs to ℓ₂, half of it */
T('30·stat8.ltwo','30·stat8','centimetres','centimetres','the sorted-list technique',
  q=>OK_r30stat8(qd(q.v,Q(2)))&&qf(q.v)<=500?{}:null,
  ()=>'that is the average gap between the larger and the smaller of every pair of readings in a list; the sorted-list spread ℓ₂ is half the average gap: find ℓ₂ in centimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r30stat8(qd(x,Q(2)),[[x,'the average gap itself is given'],[qm(x,Q(2)),'the gap is doubled, not halved'],[qd(x,Q(3)),'the third meant for ℓ₃ is used']]));
/* sorted-list: raising the largest of n readings raises ℓ₂ by the change over n */
T('30·stat8.pull','30·stat8','cubic metres a second','cubic metres a second','the sorted-list technique',
  q=>{ const n=pk([4,5,6,8,10].filter(n=>OK_r30stat8(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is how much the largest of '+p.n+' yearly peak flows is raised; the top reading sits in '+(p.n-1)+' of the sorted pairs, so ℓ₂ rises by the change over '+p.n+': find the rise in ℓ₂ in cubic metres a second',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r30stat8(qd(x,Q(p.n)),[[x,'ℓ₂ is taken to rise by the whole change'],[qd(x,Q(p.n-1)),'the change is shared over the pairs the top sits in'],[qd(x,Q(2*p.n)),'the half is taken twice']]));
//@src
S('30·stat8.s_gap','30·stat8','centimetres','the average gap of cucumber lengths',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' measures cucumbers at '+AT()+': two of them differ in length by '+n+' centimetres on average, over every pair.'}; });
S('30·stat8.s_flow','30·stat8','cubic metres a second','a corrected peak flow',()=>{ const n=pk([100,200,300,450,600]), w=pk(WHO); return {v:Q(n),story:w+' corrects a creek’s largest yearly flow at '+AT()+': it was '+n+' cubic metres a second too low.'}; });
