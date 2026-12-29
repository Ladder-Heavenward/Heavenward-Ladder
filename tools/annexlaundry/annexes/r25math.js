/* 25·math What Happens When You Turn a Circle Inside Out? (mathematics, rung 25). Techniques: self-swap, equal-product,
   square-crossing, end-point, row, ring, fourth-circle, three-circle, product-oval, level-curve.
   Numbers only from the page: a point's product d² − r² (5² − 3² = 16, so 2 goes to 16/2 = 8); the equal-product line of
   x² + y² = 25 and (x − 10)² + y² = 9 at x = 116/20; circles cross square when d² = r₁² + r₂²; the n-th circle of a chain is n
   diameters up; radii in the ratio 3 to 1 hold a ring of six; the circle at p/q has diameter 1/q², and the one in the gap of two
   that touch has bend 2(q + s)²; a product oval meets the line of its foci at x² = a² ± b².
   Other radii, products, chain steps and focus distances are made-up cases.
   No link: the end-point technique and the three-circle technique are constructions (maps and swaps), not amounts; the level-curve
   technique tells where loops join, and its levels are |p(w)| at roots of the slope, read from a drawn curve. */
//@nl
const W_r25math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* self-swap: the centre's product for a circle of radius r whose centre is d away, ρ² = d² − r² */
nl('25·math.power',{cite:'the self-swap technique',mk:()=>({r:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a circle of radius '+p.r+' has its centre '+nm+' from a point c outside it; the swap about c that sends the circle onto itself has ρ² equal to c’s product, the distance squared less the radius squared: give ρ²',
  f:(x,p)=>x.p>0&&qlt(Q(p.r),x)?qsub(qm(x,x),Q(p.r*p.r)):null,
  w:(x,p)=>W_r25math(qsub(qm(x,x),Q(p.r*p.r)),[['the radius is taken off before squaring',qm(qsub(x,Q(p.r)),qsub(x,Q(p.r)))],['the squares are added, not taken away',qa(qm(x,x),Q(p.r*p.r))],['the distance and radius are taken away without squaring',qsub(x,Q(p.r))],['the radius is not squared',qsub(qm(x,x),Q(p.r))]]),
  ln:(x,p,r)=>'ρ² = '+qs(x)+'² − '+p.r+'² = '+r});
/* self-swap: the swap with ρ² = k sends the near end of the circle, d from c, to the far end, k/d from c */
nl('25·math.swap',{cite:'the self-swap technique',mk:()=>({k:pick([16,12,24,36,48])}),
  say:(p,x,nm)=>'the swap about a point c with ρ² = '+p.k+' sends a circle onto itself, and the line through c meets the circle first '+nm+' from c; the swap trades that near point with the far one, on the same ray at distance ρ² over the near distance: give the far distance',
  f:(x,p)=>x.p>0?qd(Q(p.k),x):null,
  w:(x,p)=>W_r25math(qd(Q(p.k),x),[['ρ² is multiplied by the near distance, not divided',qm(Q(p.k),x)],['the near distance is squared first',qd(Q(p.k),qm(x,x))],['the two distances are taken to add to ρ²',qsub(Q(p.k),x)],['the near distance is divided by ρ²',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'far = ρ² ÷ near = '+p.k+' ÷ '+qs(x)+' = '+r});
/* equal-product: x² + y² = R² and (x − D)² + y² = r² have equal products along x = (D² + R² − r²)/(2D) */
nl('25·math.equal',{cite:'the equal-product technique',mk:()=>pick([{R:25,r:9},{R:16,r:4},{R:9,r:1},{R:36,r:16},{R:25,r:16}]),
  say:(p,x,nm)=>'two circles are x² + y² = '+p.R+' and (x − D)² + y² = '+p.r+', with centres D = '+nm+' apart; subtract the two equations to find the line of equal products: give where it crosses the line of centres, x',
  f:(x,p)=>x.p>0?qd(qa(qm(x,x),Q(p.R-p.r)),qm(Q(2),x)):null,
  w:(x,p)=>W_r25math(qd(qa(qm(x,x),Q(p.R-p.r)),qm(Q(2),x)),[['the line is put midway between the centres',qd(x,Q(2))],['the two radii squared are taken the wrong way round',qd(qa(qm(x,x),Q(p.r-p.R)),qm(Q(2),x))],['the 2 is left out of the bottom',qd(qa(qm(x,x),Q(p.R-p.r)),x)],['D² is left out',qd(Q(p.R-p.r),qm(Q(2),x))]]),
  ln:(x,p,r)=>'x = ('+qs(x)+'² + '+p.R+' − '+p.r+') ÷ (2 · '+qs(x)+') = '+r});
/* square-crossing: two circles cross square when d² = r₁² + r₂² */
nl('25·math.square',{cite:'the square-crossing technique',mk:()=>({s:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'two circles of radii '+nm+' and '+p.s+' cross square, their radii square to each other at a crossing point; give the square of the distance between their centres',
  f:(x,p)=>x.p>0?qa(qm(x,x),Q(p.s*p.s)):null,
  w:(x,p)=>W_r25math(qa(qm(x,x),Q(p.s*p.s)),[['the radii are added before squaring',qm(qa(x,Q(p.s)),qa(x,Q(p.s)))],['the radii are added and not squared',qa(x,Q(p.s))],['the squares are taken away, as if one circle held the other',qlt(Q(p.s),x)?qsub(qm(x,x),Q(p.s*p.s)):qsub(Q(p.s*p.s),qm(x,x))]]),
  ln:(x,p,r)=>'d² = '+qs(x)+'² + '+p.s+'² = '+r});
/* row: the circle n steps up a chain, the one on the base line counted 0, has its centre n diameters up */
nl('25·math.row',{cite:'the row technique',mk:()=>({n:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a chain of circles fills the gap between two circles that touch, each touching the last; the one '+p.n+(p.n===1?' step':' steps')+' up from the circle on the base line, counted as 0, has diameter '+nm+': give the height of its centre above the base line',
  f:(x,p)=>x.p>0?qm(x,Q(p.n)):null,
  w:(x,p)=>W_r25math(qm(x,Q(p.n)),[['the circle on the base line is counted as 1',qm(x,Q(p.n+1))],['the radius is used, not the diameter',qm(x,Q(p.n,2))],['the steps are counted one short',p.n>1?qm(x,Q(p.n-1)):null],['the diameters are added to the step count',qa(x,Q(p.n))]]),
  ln:(x,p,r)=>'height = '+p.n+' · '+qs(x)+' = '+r});
/* ring: six equal circles fit between two circles with one centre when sin(π/6) = 1/2 = (R − r)/(R + r), so R = 3r */
nl('25·math.ring',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of six equal circles fits between two circles with one centre, the inner of radius '+nm+', exactly when (R − r)/(R + r) = sin(π/6) = 1/2: give the outer radius R',
  f:x=>x.p>0?qm(x,Q(3)):null,
  w:x=>W_r25math(qm(x,Q(3)),[['(R − r)/R is set to 1/2',qm(x,Q(2))],['(R − r)/r is set to 1/2',qm(x,Q(3,2))],['the six circles are counted into the radius',qm(x,Q(6))]]),
  ln:(x,p,r)=>'R − '+qs(x)+' = (R + '+qs(x)+')/2, so R = 3 · '+qs(x)+' = '+r});
/* fourth-circle: circles on the number line at fractions with denominators q and s touch; the one in their gap has bend 2(q + s)² */
nl('25·math.ford',{cite:'the fourth-circle technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'on the number line, a circle of diameter 1/q² stands at each fraction p/q in lowest terms; two of them that touch have denominators '+nm+' and '+p.s+', and with the line’s bend 0 the circle in their gap has bend 2(q + s)²: give its bend',
  f:(x,p)=>{ const q=wh(x); return q&&q>=1&&(q!==p.s||q===1)?Q(2*(q+p.s)*(q+p.s)):null; },
  w:(x,p)=>{ const q=wh(x); return q?W_r25math(Q(2*(q+p.s)*(q+p.s)),[['the two circles’ bends 2q² and 2s² are added',Q(2*q*q+2*p.s*p.s)],['the 2 is left out',Q((q+p.s)*(q+p.s))],['the sum of the denominators is not squared',Q(2*(q+p.s))]]):[]; },
  ln:(x,p,r)=>'bend = 2('+qs(x)+' + '+p.s+')² = '+r});
/* product-oval: |z − a||z + a| = b² meets the line of the foci farthest out at x² = a² + b² */
nl('25·math.oval',{cite:'the product-oval technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a product oval has focus points −a and a with a = '+nm+', and the distances to them multiply to '+p.b+'²; it meets the line of the foci farthest out where x² = a² + b²: give that x²',
  f:(x,p)=>x.p>0?qa(qm(x,x),Q(p.b*p.b)):null,
  w:(x,p)=>W_r25math(qa(qm(x,x),Q(p.b*p.b)),[['a and b are added, not their squares',qa(x,Q(p.b))],['the inner crossing a² − b² is given',qlt(Q(p.b),x)?qsub(qm(x,x),Q(p.b*p.b)):null],['a and b are added before squaring',qm(qa(x,Q(p.b)),qa(x,Q(p.b)))],['b’s square is counted twice',qa(qm(x,x),Q(2*p.b*p.b))]]),
  ln:(x,p,r)=>'x² = '+qs(x)+'² + '+p.b+'² = '+r});
sd('25·math.sizes','25·math','distances, radii and denominators',()=>pick([1,2,3,4,5,6,7,8,9,10,Q(1,2),Q(1,3),Q(3,2),Q(5,2)]));
