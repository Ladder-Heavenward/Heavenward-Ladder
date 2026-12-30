/* 30·inde2 Why Does an Inspector Miss More Faults Late in a Shift? (industrial engineering, rung 30). Techniques: fall-off,
   stint-design, workload, gauge-placing, check-all. Numbers only from the page: panels pass at 600 an hour, about one in 200 flawed;
   hit shares by half hour 0.92, 0.85, 0.78, 0.74; misses add as faults passing times one less the hit share; half-hour stints keep every
   block at 0.92; five inspectors’ differences 12, 9, 6, 14, 3 add to 44, mean 44 ÷ 5 = 8.8; a perfect check pays above check cost over
   fault cost, 0.20 over 40, one part in 200. The other line rates and costs are made-up cases.
   No link: sensitivity and caution (d′, c) and the interval are read through z-values and roots, not exact; gauge-placing weighs
   0.02 × 0.98 × 13 against 0.10, hundredths and fiftieths that a card cannot show as a fraction of twelfths. */
//@nl
const W3_r30inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fall-off: misses in a block are the faults passing times one less the hit share of that block */
nl('30·inde2.misses',{cite:'the fall-off technique',mk:()=>pick([{h:'0.92',m:Q(2,25),b:'first'},{h:'0.85',m:Q(3,20),b:'second'},{h:'0.78',m:Q(11,50),b:'third'},{h:'0.74',m:Q(13,50),b:'fourth'}]),
  say:(p,x,nm)=>'in the '+p.b+' half hour of a stint, where the hit share is '+p.h+', '+nm+' flawed panels pass an inspector; give how many of them are missed, on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qm(x,p.m):null; },
  w:(x,p)=>W3_r30inde2(qm(x,p.m),[['the hits are counted, not the misses',qsub(x,qm(x,p.m))],['the first half hour’s share is used for every block',qm(x,Q(2,25))],['every flawed panel is taken as missed',x],['the miss share is doubled, one for each look',qm(x,qm(p.m,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+p.h+') = '+r});
/* workload: the mean of the five inspectors' differences in load score */
nl('30·inde2.mean',{cite:'the workload technique',mk:()=>({}),
  say:(p,x,nm)=>'five inspectors each rate two station designs, and their five differences in load score add to '+nm+'; give the mean difference, the first number of the small-sample test',
  f:x=>qpos(x)?qd(x,Q(5)):null,
  w:x=>W3_r30inde2(qd(x,Q(5)),[['the 4 of the spread’s n − 1 is used for the mean',qd(x,Q(4))],['the total is taken as the mean',x],['both designs’ scores are counted, ten in all',qd(x,Q(10))],['the total is multiplied by five',qm(x,Q(5))]]),
  ln:(x,p,r)=>'d̄ = '+qs(x)+' ÷ 5 = '+r});
/* check-all: with a perfect check, checking every part pays above the fault share check cost ÷ fault cost, one part in fault cost ÷ check cost */
nl('30·inde2.even',{cite:'the check-all technique',mk:()=>pick([{c:Q(1,5),s:'0.20'},{c:Q(1,10),s:'0.10'},{c:Q(1,4),s:'0.25'},{c:Q(1,2),s:'0.50'}]),
  say:(p,x,nm)=>'checking one part costs '+p.s+' and a faulty part passed on costs '+nm+' by the time it is found; with a perfect check, checking every part pays above the share check cost over fault cost: give that share as one part in how many',
  f:(x,p)=>qpos(x)?qd(x,p.c):null,
  w:(x,p)=>W3_r30inde2(qd(x,p.c),[['the two costs are multiplied',qm(x,p.c)],['the fault cost is read as the answer',x],['the check cost is counted twice, once to check and once to reject',qd(x,qm(p.c,Q(2)))],['the check cost is added to the fault cost',qa(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r+', so one part in '+r});
sd('30·inde2.counts','30·inde2','flawed panels, load totals and costs',()=>pick([25,50,75,100,20,40,44,60,30]));
//@st
const EQ_r30inde2=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30inde2(v)||EQ_r30inde2(v,r)||o.some(z=>EQ_r30inde2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fall-off: hours at an inspection station to the flawed panels that pass it, at a rate and a fault share */
const W_r30inde2_flaws=(p,x)=>V3_r30inde2(qm(x,Q(p.r,p.n)),[[qm(x,Q(p.r)),'every panel is counted, not only the flawed ones'],[qm(x,Q(p.n)),'the one in '+p.n+' is read as '+p.n+' flawed an hour'],[qm(x,Q(p.r,2*p.n)),'the hour is taken as one half-hour block'],[qd(Q(p.r,p.n),x),'the rate is divided by the hours']]);
T('30·inde2.flaws','30·inde2','hours','items','the fall-off technique',
  q=>{ const c=pk([[600,200],[400,100],[900,300],[1200,200]].filter(([r,n])=>{ const v=qm(q.v,Q(r,n)); return nice(v)&&OK_r30inde2(v)&&qf(v)>=1&&qf(v)<=500&&W_r30inde2_flaws({r,n},q.v).length===3; })); return c?{r:c[0],n:c[1]}:null; },
  p=>'that is how long panels pass an inspector, '+p.r.toLocaleString('en-US')+' an hour, and about one in '+p.n+' has a flaw in its paint: find how many flawed panels pass, the faults the inspector must call',
  (p,x)=>qm(x,Q(p.r,p.n)),W_r30inde2_flaws);
//@src
S('30·inde2.s_stint','30·inde2','hours','an inspection stint',()=>{ const n=pk([1,2,3,4,8]), w=pk(WHO); return {v:Q(n),story:w+' sets the stints at a paint inspection station at '+AT()+': '+n+' '+(n===1?'hour':'hours')+' at a time.'}; });
