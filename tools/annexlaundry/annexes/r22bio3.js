/* 22·bio3 Are the Animals Scattered at Random? (ecology, rung 22). Techniques: spread-ratio, neighbour, fence, spread-line, grain.
   Numbers from the page: limpets mean 3, variance 7.5 (2.5); nests mean 2, variance 0.6 (0.3); 40 nests on a hectare, 10,000 m²,
   ρ = 0.004 a square metre, mean distance 1/(2√ρ); fence corners in hundreds of metres, shoelace 91, 45.5 hectares; aphid means
   0.5, 2, 8, 32 and variances 0.7, 5.7, 45, 360, a fourfold mean giving about an eightfold variance, slope 1.5; n = variance over
   (share × mean)², 71 plants at mean 8 and a tenth; atlas squares 32, 16, 8 km: 12, 30, 70 held, occupied area = squares × area.
   The neighbour station takes only ground per nest that is a perfect square, so 1/(2√ρ) is exact. The spread-line and grain slopes
   are logs of ratios, linked only where both ratios are powers of one number, so the slope is an exact fraction.
   No link: the middle distance √(ln 2/(πρ)) holds π and a log, never exact. */
//@nl
const W_r22bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const LG_r22bio3=(x,b)=>{ let a=0, v=1; while(v<x&&a<20){ v*=b; a++; } return v===x?a:null; };
/* spread-ratio: variance of counts in squares over their mean */
nl('22·bio3.ratio',{cite:'the spread-ratio technique',mk:()=>({m:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'counts of one animal in many equal squares have a mean of '+p.m+' and a variance of '+nm+'; give the spread ratio, about 1 for random scatter, well above for clumps and well below for spacing',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r22bio3(qd(x,Q(p.m)),[['the mean is put over the variance',qd(Q(p.m),x)],['the mean is taken off the variance',qa(x,Q(-p.m))],['the variance is set against the square of the mean',qd(x,Q(p.m*p.m))]]),
  ln:(x,p,r)=>'variance ÷ mean = '+qs(x)+' ÷ '+p.m+' = '+r});
/* spread-line: the slope b on log scales when the mean grows k-fold and the variance grows x-fold, both powers of one base */
nl('22·bio3.slope',{cite:'the spread-line technique',mk:()=>pick([{b:2,c:2,k:4},{b:2,c:3,k:8},{b:2,c:4,k:16},{b:3,c:2,k:9}]),
  say:(p,x,nm)=>'from one place to another the mean count of an insect a plant grows '+p.k+'-fold and the variance of the counts grows '+nm+'-fold; give the slope b of the log of the variance against the log of the mean, the power in variance = a · mean to the b',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const a=LG_r22bio3(n,p.b); return a?Q(a,p.c):null; },
  w:(x,p)=>{ const n=wh(x), a=LG_r22bio3(n,p.b); return W_r22bio3(Q(a,p.c),[['the logs are turned over, the mean’s over the variance’s',Q(p.c,a)],['the growths are divided, not their logs',Q(n,p.k)],['the logs are taken away, not divided',a>p.c?Q(a-p.c):null],['the growth of the variance is taken as the slope',Q(n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'b = log '+n+' ÷ log '+p.k+' = '+LG_r22bio3(n,p.b)+' ÷ '+p.c+' = '+r; }});
/* spread-line: the fewest units to count for the mean to a share 1/k of itself, variance ÷ (mean ÷ k)², rounded up */
nl('22·bio3.plan',{cite:'the spread-line technique',mk:()=>({m:pick([2,4,5,8,10]),k:pick([5,10])}),
  say:(p,x,nm)=>'counts a unit have a mean of '+p.m+' and a variance of '+nm+'; the mean of n units has the units’ variance over n, so to know the mean to a share 1/'+p.k+' of itself takes n = variance ÷ (mean ÷ '+p.k+')²: give the fewest whole units to count',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,Q(p.k*p.k)),Q(p.m*p.m)); return Q(Math.ceil(v.p/v.q)); },
  w:(x,p)=>{ const v=qd(qm(x,Q(p.k*p.k)),Q(p.m*p.m)), r=Q(Math.ceil(v.p/v.q)), a=qd(qm(x,Q(p.k)),Q(p.m)), b=qd(qm(x,Q(p.k*p.k)),Q(p.m)); return W_r22bio3(r,[['the share is not squared',Q(Math.ceil(a.p/a.q))],['the mean is not squared',Q(Math.ceil(b.p/b.q))],['the count is rounded down, leaving the mean a little short',v.q>1?Q(Math.floor(v.p/v.q)):null]]); },
  ln:(x,p,r)=>'n = '+qs(x)+' ÷ ('+p.m+' ÷ '+p.k+')² = '+qs(qd(qm(x,Q(p.k*p.k)),Q(p.m*p.m)))+', rounded up: '+r});
/* fence: shoelace area of the range fence (0,0), (x,0), (a,b), (0,c) in hundreds of metres, in hectares */
nl('22·bio3.fence',{cite:'the fence technique',mk:()=>{ const c=pick([3,4,5]); return {a:pick([2,3,4,5]),b:c+pick([1,2,3]),c}; },
  say:(p,x,nm)=>'a fox’s marks are wrapped in a fence with no dents whose corners, in hundreds of metres from a post, are (0, 0), ('+nm+', 0), ('+p.a+', '+p.b+') and (0, '+p.c+'); a square a hundred metres a side is a hectare: give the range in hectares by the shoelace',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),qa(x,Q(1)))?qd(qa(qm(x,Q(p.b)),Q(p.a*p.c)),Q(2)):null,
  w:(x,p)=>W_r22bio3(qd(qa(qm(x,Q(p.b)),Q(p.a*p.c)),Q(2)),[['the cross products are not halved',qa(qm(x,Q(p.b)),Q(p.a*p.c))],['the corners are paired wrongly in the cross products',qd(qa(qm(x,Q(p.c)),Q(p.a*p.b)),Q(2))],['only the first cross product is kept',qd(qm(x,Q(p.b)),Q(2))]]),
  ln:(x,p,r)=>'½ ('+qs(x)+' × '+p.b+' − '+p.a+' × 0 + '+p.a+' × '+p.c+' − 0 × '+p.b+') = '+r});
/* grain: the slope of occupied area on log scales as the squares shrink k-fold in area and the area falls x-fold */
nl('22·bio3.grain',{cite:'the grain technique',mk:()=>pick([{c:2,k:4},{c:4,k:16},{c:6,k:64}]),
  say:(p,x,nm)=>'an atlas is remapped in squares with 1/'+p.k+' of the area, and the occupied area, squares held times the area of one, falls '+nm+'-fold; give the slope of the log of occupied area against the log of the square’s area, 1 for scattered points and 0 for solid patches',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>p.k) return null; const a=LG_r22bio3(n,2); return a?Q(a,p.c):null; },
  w:(x,p)=>{ const n=wh(x), a=LG_r22bio3(n,2); return W_r22bio3(Q(a,p.c),[['the logs are turned over',Q(p.c,a)],['the falls are divided, not their logs',Q(n,p.k)],['the slope is taken as one less the right one, solid and scattered swapped',a<p.c?Q(p.c-a,p.c):null],['the fall itself is taken as the slope',Q(n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'slope = log '+n+' ÷ log '+p.k+' = '+LG_r22bio3(n,2)+' ÷ '+p.c+' = '+r; }});
sd('22·bio3.counts','22·bio3','variances, growths and fence corners',()=>pick([2,3,4,6,8,9,16,27,32,45,Q(15,2),Q(3,5)]));
//@st
const OK_r22bio3=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r22bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r22bio3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r22bio3=a=>{ const s=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }; const p=s(a.p), q=s(a.q); return p===null||q===null?null:Q(p,q); };
/* neighbour: ground per nest (one over the density) to the mean distance to the nearest nest under random scatter, 1/(2√ρ) */
T('22·bio3.near','22·bio3','square metres','metres','the neighbour technique',
  (q,c)=>{ const r=RT_r22bio3(q.v); return r&&qf(r)>=1&&qf(r)<=200&&OK_r22bio3(qd(r,Q(2)))?{}:null; },
  ()=>'that is the ground a nest has to itself, the field’s area over its nests, one over the density; under random scatter the mean distance from a nest to the nearest other is 1/(2√ρ), half the square root of that ground: find the mean distance in metres',
  (p,x)=>qd(RT_r22bio3(x),Q(2)),
  (p,x)=>{ const r=RT_r22bio3(x); return V_r22bio3(qd(r,Q(2)),[[r,'the half is left off'],[qd(x,Q(2)),'the ground is halved without its root'],[qm(r,Q(2)),'the 2 is put on top']]); });
/* neighbour: a field's hectares to the ground per nest in square metres, for n nests */
T('22·bio3.ground','22·bio3','hectares','square metres','the neighbour technique',
  q=>{ const n=pk([16,25,40,100,400].filter(n=>OK_r22bio3(qd(qm(q.v,Q(10000)),Q(n)))&&qf(q.v)*10000/n>=4)); return n?{n}:null; },
  p=>'that is the area of a field holding '+p.n+' nests, mapped one by one; a hectare is 10,000 square metres, and the area over the nests is the ground a nest has to itself, one over the density ρ: find that ground in square metres',
  (p,x)=>qd(qm(x,Q(10000)),Q(p.n)),
  (p,x)=>V_r22bio3(qd(qm(x,Q(10000)),Q(p.n)),[[qm(x,Q(10000)),'the nests are left out'],[qd(qm(x,Q(100)),Q(p.n)),'a hectare is taken as 100 square metres'],[qd(qm(x,Q(1000)),Q(p.n)),'a nought is dropped from the 10,000']]));
//@src
S('22·bio3.s_field','22·bio3','hectares','a field of ant nests',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' maps the ant nests in a field at '+AT()+': the field covers '+n+' hectare'+(n===1?'':'s')+'.'}; });
