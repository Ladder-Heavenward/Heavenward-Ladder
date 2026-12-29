/* 26·math3 What Else Can a Complex Slope Do? (mathematics, rung 26). Techniques: two-letter, floor-part, triangle-test, every-value,
   three-circle, three-line, polygon-map, spiral.
   No amount with a unit on the page, so no stations and no sources: number links only.
   Numbers from the page: the meeting point (w + v)/2; u = x² − y² + x gives f′ = 2z + 1; on the ring 1 ≤ |z| ≤ 4 with sizes 1 and 16
   the bound on |z| = 2 is 4, ln M under the line in ln r; the turning shares of a polygon add to 2, three of 2/3 for an equal triangle.
   No link: the triangle test and the every-value technique give no number to carry; the spiral's β = 1 + ln s/(2πi) carries π. */
//@nl
const W_r26math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26math3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const SQ_r26math3=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* two-letter: ∂/∂z̄ of |z − w|² + |z − v|² is (z − w) + (z − v), zero at the midpoint */
nl('26·math3.mid',{cite:'the two-letter technique',mk:()=>({v:pick([1,2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'two points lie on the floor at '+nm+' and '+p.v+'; set ∂/∂z̄ of |z − w|² + |z − v|² to 0, treating z as a constant, to find where the sum is least: give that point',
  f:(x,p)=>x.p>0?G_r26math3(qd(qa(x,Q(p.v)),Q(2))):null,
  w:(x,p)=>W_r26math3(qd(qa(x,Q(p.v)),Q(2)),[['the halving is forgotten',qa(x,Q(p.v))],['the points are taken away, not added',qsub(x,Q(p.v)).p>0?qd(qsub(x,Q(p.v)),Q(2)):qd(qsub(Q(p.v),x),Q(2))],['the rate is taken as 0 for every z, so the first point is kept',x]]),
  ln:(x,p,r)=>'(z − '+qs(x)+') + (z − '+p.v+') = 0: z = ('+qs(x)+' + '+p.v+')/2 = '+r});
/* floor-part: u = x² − y² + bx gives f′(z) = u_x(z, 0) − i u_y(z, 0) = 2z + b; read it at a point z on the floor */
nl('26·math3.floor',{cite:'the floor-part technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'u = x² − y² + '+p.b+'x is the floor part of a function with a complex slope; find f′ by the floor-part recipe and give f′ at z = '+nm,
  f:(x,p)=>x.p>0?G_r26math3(qa(qm(Q(2),x),Q(p.b))):null,
  w:(x,p)=>W_r26math3(qa(qm(Q(2),x),Q(p.b)),[['y = 0 is put in u itself, and that is given',qa(qm(x,x),qm(Q(p.b),x))],['the term in x is left out of the rate',qm(Q(2),x)],['the square’s rate is taken as z, not 2z',qa(x,Q(p.b))]]),
  ln:(x,p,r)=>'u_x = 2x + '+p.b+', u_y = −2y: f′(z) = 2z + '+p.b+' = 2 · '+qs(x)+' + '+p.b+' = '+r});
/* three-circle: on the ring 1 ≤ |z| ≤ 4 with sizes at most M₁ and M₂, ln 2 is halfway, so the bound on |z| = 2 is √(M₁M₂) */
nl('26·math3.ring',{cite:'the three-circle technique',mk:()=>({m:pick([1,1,4,9])}),
  say:(p,x,nm)=>'a function with a complex slope on the ring 1 ≤ |z| ≤ 4 has size at most '+p.m+' on the inner circle and at most '+nm+' on the outer; ln M lies under the line in ln r: give the bound on |z| = 2',
  f:(x,p)=>x.p>0?G_r26math3(SQ_r26math3(qm(x,Q(p.m)))):null,
  w:(x,p)=>{ const r=SQ_r26math3(qm(x,Q(p.m))); return W_r26math3(r,[['the sizes are averaged, not their logs',qd(qa(x,Q(p.m)),Q(2))],['the largest size on the ring is taken',x],['the bound is taken in proportion to r, half of M₂',qd(x,Q(2))]]); },
  ln:(x,p,r)=>'ln 2 is halfway from ln 1 to ln 4: M(2) ≤ √('+p.m+' · '+qs(x)+') = '+r});
/* polygon-map: the turning shares of a closed polygon add to 2, so an equal-sided one with n corners turns 2/n at each */
nl('26·math3.turn',{cite:'the polygon-map technique',mk:()=>({}),
  say:(p,x,nm)=>'the upper half plane is folded onto an equal-sided polygon with '+nm+' corners, f′ having a power −α at each; give each turning share α',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=24?Q(2,n):null; },
  w:x=>{ const n=wh(x); return W_r26math3(Q(2,n),[['the shares are taken to add to 1',Q(1,n)],['the inside angle, 1 − 2/n of a half turn, is given',n>2?Q(n-2,n):null],['a corner at infinity is counted as well, so 2 is shared by n + 1',Q(2,n+1)],['α is put upside down, n over 2',Q(n,2)]]); },
  ln:(x,p,r)=>'the αs add to 2: α = 2/'+qs(x)+' = '+r});
sd('26·math3.points','26·math3','points on the floor, sizes and corner counts',()=>pick([pick([1,2,3,4,5,6]),pick([4,9,16,25,36,64]),pick([3,4,5,6,8,12])]));
