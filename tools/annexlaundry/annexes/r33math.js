/* 33·math How Do You Prove a Field Equation Has One Solution? (mathematics, rung 33). Techniques: slope-swap, positive-ratio,
   grip, path, time-step.
   No amount with a unit on the page, so no stations and no sources: number links on what the page computes. Numbers only from
   the page: u = (1 − r²)/4 on the unit disc with energy π/8 (here a disc of radius R, u = (R² − r²)/4, energy πR⁴/8, given as
   a multiple of π); the ratio bound (R − ρ)/(R + ρ) to (R + ρ)/(R − ρ), 10 at the centre giving 10/3 to 30 halfway; the size
   bound ‖u‖ ≤ ‖ℓ‖/k₀; at most C‖L₁ − L₀‖ + 1 steps along a path; the undo-ahead map multiplies a shape fading at rate μ by
   1/(λ + μ), at most 1/λ. Other radii, readings and rates are cases.
   No link: the sealed-rim balance of slope-swap needs π for the rim's length; the fading numbers e^(−κλₙt) and (1 + 1/n)^(−n)
   are not small exact rationals. */
//@nl
const W_r33math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* slope-swap: the energy ∬|∇u|² of u = (R² − r²)/4 on a disc of radius R, as a multiple of π: R⁴/8 */
nl('33·math.energy',{cite:'the slope-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a round plate of radius '+nm+', warmed evenly with −Δu = 1 inside and u = 0 on the rim, has the answer u = (R² − r²)/4, so |∇u| = r/2; give its energy ∬|∇u|², which equals ∬u · 1, as a multiple of π',
  f:x=>{ if(!(x.p>0)) return null; return qd(qpow(x,4),Q(8)); },
  w:x=>W_r33math(qd(qpow(x,4),Q(8)),[['the radius is squared, not taken to the fourth power',qd(qm(x,x),Q(8))],['the 2 of 2π is left out of the ring sum',qd(qpow(x,4),Q(16))],['the r of r dr is left out',qd(qpow(x,3),Q(6))],['|∇u| is taken as r, not r/2',qd(qpow(x,4),Q(2))]]),
  ln:(x,p,r)=>'2π ∫₀^R (r²/4) r dr = πR⁴/8, R = '+qs(x)+': '+r+' π'});
/* positive-ratio: the largest a still state never below 0 can be at a point s of the way to the rim */
nl('33·math.upper',{cite:'the positive-ratio technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(1,5),Q(3,5),Q(1,4)])}),
  say:(p,x,nm)=>'a still state never below 0 on a disc reads '+nm+' at its centre; give the largest value the ratio bound allows at a point '+qs(p.s)+' of the way to the rim',
  f:(x,p)=>{ if(!(x.p>0)) return null; return qm(x,qd(qa(Q(1),p.s),qsub(Q(1),p.s))); },
  w:(x,p)=>W_r33math(qm(x,qd(qa(Q(1),p.s),qsub(Q(1),p.s))),[['the lower factor is used',qm(x,qd(qsub(Q(1),p.s),qa(Q(1),p.s)))],['the reading is multiplied by 1 + s alone',qm(x,qa(Q(1),p.s))],['the reading is divided by 1 − s alone',qd(x,qsub(Q(1),p.s))],['the bound is taken to be the centre’s reading, as for a constant',x]]),
  ln:(x,p,r)=>'(R + ρ)/(R − ρ) · u(w) = (1 + '+qs(p.s)+')/(1 − '+qs(p.s)+') · '+qs(x)+' = '+r});
nl('33·math.lower',{cite:'the positive-ratio technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(1,5),Q(3,5),Q(1,4)])}),
  say:(p,x,nm)=>'a still state never below 0 on a disc reads '+nm+' at its centre; give the smallest value the ratio bound allows at a point '+qs(p.s)+' of the way to the rim',
  f:(x,p)=>{ if(!(x.p>0)) return null; return qm(x,qd(qsub(Q(1),p.s),qa(Q(1),p.s))); },
  w:(x,p)=>W_r33math(qm(x,qd(qsub(Q(1),p.s),qa(Q(1),p.s))),[['the upper factor is used',qm(x,qd(qa(Q(1),p.s),qsub(Q(1),p.s)))],['the reading is multiplied by 1 − s alone',qm(x,qsub(Q(1),p.s))],['the reading is divided by 1 + s alone',qd(x,qa(Q(1),p.s))],['the bound is taken to be the centre’s reading, as for a constant',x]]),
  ln:(x,p,r)=>'(R − ρ)/(R + ρ) · u(w) = (1 − '+qs(p.s)+')/(1 + '+qs(p.s)+') · '+qs(x)+' = '+r});
/* grip: the answer's size is at most the load's size over the grip k₀ */
nl('33·math.grip',{cite:'the grip technique',mk:()=>pick([{k:Q(2),K:5},{k:Q(3),K:6},{k:Q(4),K:10},{k:Q(5),K:8},{k:Q(1,2),K:3}]),
  say:(p,x,nm)=>'a two-slot reading B is bounded by '+p.K+'‖u‖‖v‖ and grips with B(v, v) ≥ '+qs(p.k)+'‖v‖², and the load is a bounded reading of size '+nm+'; give the largest size the one answer can have',
  f:(x,p)=>{ if(!(x.p>0)) return null; return qd(x,p.k); },
  w:(x,p)=>W_r33math(qd(x,p.k),[['the load is multiplied by the grip',qm(x,p.k)],['the bound K is used in place of the grip',qd(x,Q(p.K))],['the answer is taken to be the load’s size',x]]),
  ln:(x,p,r)=>'‖u‖ ≤ ‖ℓ‖ ÷ k₀ = '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* path: one bound C for the whole path, steps of one length, at most C‖L₁ − L₀‖ + 1 of them */
nl('33·math.steps',{cite:'the path technique',mk:()=>({d:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'one bound ‖u‖ ≤ C‖L_s u‖ holds with C = '+nm+' all along a path from an easy statement to a hard one that differ by ‖L₁ − L₀‖ = '+p.d+'; give the most steps of one length the walk needs',
  f:(x,p)=>{ const c=wh(x); return c>0&&c*p.d+1<=999?Q(c*p.d+1):null; },
  w:(x,p)=>{ const c=wh(x); if(!(c>0)) return []; return W_r33math(Q(c*p.d+1),[['the last part step is not counted',Q(c*p.d)],['C and the difference are added, not multiplied',Q(c+p.d+1)],['C is divided by the difference',qa(Q(c,p.d),Q(1))]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.d+' + 1 = '+r});
/* time-step: the undo-ahead map (λ − A)⁻¹ multiplies a shape fading at rate μ by 1/(λ + μ) */
nl('33·math.undo',{cite:'the time-step technique',mk:()=>({l:pick([1,2,3,4])}),
  say:(p,x,nm)=>'under a time-step family on a rod, the starting rate A stretches one shape by −μ, with μ = '+nm+'; give the number the undo-ahead map (λ − A)⁻¹ with λ = '+p.l+' multiplies that shape by',
  f:(x,p)=>{ const m=wh(x); return m>0?qd(Q(1),Q(p.l+m)):null; },
  w:(x,p)=>{ const m=wh(x); if(!(m>0)) return []; return W_r33math(Q(1,p.l+m),[['the bound 1/λ is given for the number itself',Q(1,p.l)],['λ is left out',Q(1,m)],['the map is not undone: λ + μ is given',Q(p.l+m)],['the rate is taken off λ, not added',m<p.l?Q(1,p.l-m):null]]); },
  ln:(x,p,r)=>'1 ÷ (λ + μ) = 1 ÷ ('+p.l+' + '+qs(x)+') = '+r});
sd('33·math.seed','33·math','radii, readings and rates',()=>pick([pick([1,2,3,4,Q(1,2)]),pick([6,10,12,15,20,30]),pick([1,2,3,4,5,6,8])]));
