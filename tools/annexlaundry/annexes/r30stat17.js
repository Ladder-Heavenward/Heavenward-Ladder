/* 30·stat17 After the Squares Split, Which Groups Differ? (statistics, rung 30). Techniques: range-bar, equal-spread,
   product-pattern, misfit, size.
   Numbers only from the page: scatter 2.5 per direction over 5 plots, width of one average √(2.5/5); spreads 12.5 and 0.5,
   ratio 25; Σ aᵢbⱼyᵢⱼ = 52, Σaᵢ² = Σbⱼ² = 8, share 2704/64 = 42.25; misfit 8 on 4 − 2 directions, repeats 2 on 4, F = 8;
   size (25 − 21)/√2.5. The made-up cases keep the roots exact and are said as cases.
   Kilograms, millimetres and centimetres appear only as readings to be split, so no stations: number links only.
   No link: the range bar's table entry 3.77 and the spread test's squares split need the held-in-trust tables; the plots needed,
   15.7 over the size squared, is not a small fraction. */
//@nl
const W_r30stat17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat17=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r30stat17=v=>{ if(!v||!(v.p>0)) return null; const a=isq(v.p), b=isq(v.q); return a&&b?Q(a,b):null; };
/* range-bar: the width of one group's average is the root of the within-groups scatter over the readings a group */
nl('30·stat17.width',{cite:'the range-bar technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'groups of '+p.n+' readings each leave a within-groups scatter of '+nm+' per direction; give the width of one group’s average',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=RT_r30stat17(qd(x,Q(p.n))); return OK_r30stat17(v)?v:null; },
  w:(x,p)=>{ const v=RT_r30stat17(qd(x,Q(p.n))); return W_r30stat17(v,[['the root is not taken',qd(x,Q(p.n))],['the scatter is not divided by the readings',RT_r30stat17(x)],['the readings divide the width after the root, not the scatter before it',RT_r30stat17(x)?qd(RT_r30stat17(x),Q(p.n)):null],['the readings multiply the scatter',RT_r30stat17(qm(x,Q(p.n)))]]); },
  ln:(x,p,r)=>'√('+qs(x)+' ÷ '+p.n+') = '+r});
/* equal-spread: the ratio of two sample spreads, the larger over the smaller, against F's table */
nl('30·stat17.ratio',{cite:'the equal-spread technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'one lathe’s rods have sample spread '+nm+' and another’s '+qs(p.a)+'; give the spread ratio, the larger over the smaller, to set against F’s table',
  f:(x,p)=>{ if(!qpos(x)||!qlt(p.a,x)) return null; const v=qd(x,p.a); return OK_r30stat17(v)?v:null; },
  w:(x,p)=>W_r30stat17(qd(x,p.a),[['the ratio is turned over',qd(p.a,x)],['the spreads are subtracted, not divided',qsub(x,p.a)],['the spreads are added',qa(x,p.a)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.a)+' = '+r});
/* product-pattern: the product's share of the leftover is (Σ aᵢbⱼyᵢⱼ)² over (Σaᵢ²)(Σbⱼ²) */
nl('30·stat17.product',{cite:'the product-pattern technique',mk:()=>({a:pick([2,6,8]),b:pick([2,6,8])}),
  say:(p,x,nm)=>'in a table with one reading a cell, row effect times column effect times reading adds to '+nm+' over the cells, the squared row effects add to '+p.a+' and the squared column effects to '+p.b+'; give the product pattern’s share of the leftover',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,x),Q(p.a*p.b)); return OK_r30stat17(v)?v:null; },
  w:(x,p)=>W_r30stat17(qd(qm(x,x),Q(p.a*p.b)),[['the sum is not squared',qd(x,Q(p.a*p.b))],['only the row sum of squares divides',qd(qm(x,x),Q(p.a))],['the two sums of squares are added, not multiplied',qd(qm(x,x),Q(p.a+p.b))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ ('+p.a+' × '+p.b+') = '+r});
/* misfit: with L levels, two readings each, F = (misfit/(L − 2)) over (repeats/L) */
nl('30·stat17.misfit',{cite:'the misfit technique',mk:()=>({R:pick([1,2,4]),L:pick([3,4,5])}),
  say:(p,x,nm)=>'readings at '+p.L+' input levels, two at each, give a best line whose misfit squares add to '+nm+' and whose repeats’ squares add to '+p.R+'; give F, the misfit per direction over the repeats per direction',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qd(x,Q(p.L-2)),Q(p.R,p.L)); return OK_r30stat17(v)?v:null; },
  w:(x,p)=>W_r30stat17(qd(qd(x,Q(p.L-2)),Q(p.R,p.L)),[['the directions are left out',qd(x,Q(p.R))],['the two counts of directions are swapped',qd(qd(x,Q(p.L)),Q(p.R,p.L-2))],['the readings, not the levels, are taken less two for the misfit',qd(qd(x,Q(2*p.L-2)),Q(p.R,p.L))]]),
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+(p.L-2)+') ÷ ('+p.R+' ÷ '+p.L+') = '+r});
/* size: the gap between two averages over the root of the pooled within-groups scatter */
nl('30·stat17.size',{cite:'the size technique',mk:()=>({s:pick([Q(4),Q(9),Q(1,4),Q(9,4),Q(16),Q(25)])}),
  say:(p,x,nm)=>'two group averages are '+nm+' apart and the pooled within-groups scatter is '+qs(p.s)+'; give the size of the difference in widths',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,RT_r30stat17(p.s)); return OK_r30stat17(v)?v:null; },
  w:(x,p)=>{ const t=RT_r30stat17(p.s); return W_r30stat17(qd(x,t),[['the scatter is not rooted',qd(x,p.s)],['the gap is multiplied by the root, not divided',qm(x,t)],['the gap is halved first, as for one group’s distance',qd(x,qm(t,Q(2)))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ √'+qs(p.s)+' = '+r});
sd('30·stat17.counts','30·stat17','gaps, scatters and sums',()=>pick([pick([2,4,8,12]),pick([20,45,52,40]),pick([Q(5,2),3,6,25]),pick([1,2,3])]));
