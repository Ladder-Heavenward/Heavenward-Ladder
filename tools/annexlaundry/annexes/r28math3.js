/* 28·math3 What Do Orbits of Plane Maps Draw? (mathematics, rung 28). Techniques: map-level, kept-curve, energy-gap, largest-kept-set,
   slow-curve, fold-edge.
   No amount with a unit on the page (time and angle are in units chosen to fit), so no stations and no sources: number links only.
   Numbers from the page: the ring keeps 0.9 of the wave, det J = 0.9² = 0.81, area shrinks by that each round; a real grid pulls in when
   |d| < 1 and |t| < 1 + d; the pushed wheel has det J = 1 and tr J = 2 + K cos θ, a saddle at (0, 0) with trace 2 + K; the pendulum's
   kept E = ½ω² − cos θ, dividing path E = 1; the slow curve a′ ≈ −a³, a falls like 1/√(2t); the fold edge a = −3x², b = 2x³.
   No link: the kept-curve technique's golden turn and the energy-gap technique's γ = 4c/π are not exact; the largest-kept-set technique
   reasons about which paths can stay on a line, not about an amount. */
//@nl
const W_r28math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28math3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* map-level (area): a ring that keeps a share k of the wave each round shrinks every patch of starts by det J = k² */
nl('28·math3.area',{cite:'the map-level technique',mk:()=>pick([{k:Q(1,2),c:'½'},{k:Q(1,3),c:'⅓'},{k:Q(2,3),c:'⅔'},{k:Q(3,4),c:'¾'}]),
  say:(p,x,nm)=>'a patch of starts of area '+nm+' goes once round a ring that keeps '+p.c+' of the wave and turns it by an angle that depends on its size alone, so the turn keeps area; give the patch’s area after one round',
  f:(x,p)=>x.p>0?G_r28math3(qm(x,qm(p.k,p.k))):null,
  w:(x,p)=>W_r28math3(qm(x,qm(p.k,p.k)),[['the share is taken once, not squared',qm(x,p.k)],['the turn is taken to keep the area too, so nothing changes',x],['the area is divided by the square, not multiplied',qd(x,qm(p.k,p.k))],['the share lost is taken, not the share kept',qm(x,qa(Q(1),qn(qm(p.k,p.k))))]]),
  ln:(x,p,r)=>'det J = '+p.c+'² = '+qs(qm(p.k,p.k))+': '+qs(x)+' · '+qs(qm(p.k,p.k))+' = '+r});
/* map-level (pull-in): a real grid with determinant d between 0 and 1 pulls in while its middle sum is below 1 + d in size */
nl('28·math3.trace',{cite:'the map-level technique',mk:()=>({}),
  say:(p,x,nm)=>'a level point of a plane map has a real slope grid with determinant 1 over '+nm+'; the stretch polynomial λ² − tλ + d must be above 0 at 1 and at −1: give the largest size of the middle sum t for which the point still pulls starts in',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n+1,n):null; },
  w:x=>{ const n=wh(x); return W_r28math3(Q(n+1,n),[['the bound is taken as 1 alone, as for one stretch',Q(1)],['the determinant is taken off, not added',Q(n-1,n)],['the bound is taken as 2, as for a map that keeps area',Q(2)],['the determinant is read as '+n+', not 1 over it',Q(n+1)]]); },
  ln:(x,p,r)=>'|t| < 1 + d = 1 + 1/'+qs(x)+' = '+r});
/* map-level (pushed wheel): the trace of J at (0, 0) is 2 + K, a saddle since above 2 */
nl('28·math3.kick',{cite:'the map-level technique',mk:()=>({}),
  say:(p,x,nm)=>'a wheel is pushed once a turn by K sin θ with K = '+nm+', so its slope grid is J = (1 + K cos θ, 1; K cos θ, 1); give the middle sum of J at the level point (0, 0)',
  f:x=>x.p>0?G_r28math3(qa(Q(2),x)):null,
  w:x=>W_r28math3(qa(Q(2),x),[['the trace at (π, 0), 2 − K, is given',qa(Q(2),qn(x))],['only the first entry is read',qa(Q(1),x)],['the determinant, 1, is given instead',Q(1)],['the push is left out, so only the two 1s are added',Q(2)],['only the push is read, the 1s left out',x]]),
  ln:(x,p,r)=>'tr J = 2 + K cos 0 = 2 + '+qs(x)+' = '+r});
/* dividing path: from the bottom at spin ω, the kept energy gives the squared spin at the top, ω² − 4 */
nl('28·math3.top',{cite:'the energy-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a frictionless weighted wheel obeys θ″ = −sin θ and keeps E = ½ω² − cos θ; it passes the bottom with spin '+nm+', above the dividing path’s 2: give the square of its spin as it passes the top',
  f:x=>x.p>2*x.q?G_r28math3(qa(qm(x,x),Q(-4))):null,
  w:x=>W_r28math3(qa(qm(x,x),Q(-4)),[['the 2 from the ½ is forgotten, so only 2 is taken off',qa(qm(x,x),Q(-2))],['the energy at the top is added, not taken off',qa(qm(x,x),Q(4))],['the spin is taken off, not its square',qa(x,Q(-2))]]),
  ln:(x,p,r)=>'½ω² − 1 = ½ω₀² + 1: ω₀² = '+qs(x)+'² − 4 = '+r});
/* slow-curve: on the slow curve a′ ≈ −a³, so from far out a falls like 1/√(2t) */
nl('28·math3.slow',{cite:'the slow-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'a marble in a dish of honey has on its slow curve the statement a′ = −a³, so a falls like 1 over the root of 2t; give a at time '+nm,
  f:x=>{ const n=wh(x); if(!(n>0)) return null; const r=Math.round(Math.sqrt(2*n)); return r*r===2*n&&r<=12?Q(1,r):null; },
  w:x=>{ const n=wh(x), r=Math.round(Math.sqrt(2*n)); return W_r28math3(Q(1,r),[['the root of 2t is given, not 1 over it',Q(r)],['the 2 is put on top: 2 over the root of 2t',Q(2,r)],['the root is not taken, so 1 over 2t',Q(1,2*n)],['the answer is halved again for the 2',Q(1,2*r)]]); },
  ln:(x,p,r)=>'a = 1/√(2 · '+qs(x)+') = '+r});
/* fold-edge: two rests meet where V′ = x³ + ax + b and V″ = 3x² + a vanish together: b = 2x³ */
nl('28·math3.fold',{cite:'the fold-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'an energy V = ¼x⁴ + ½ax² + bx has rests where V′ = x³ + ax + b = 0, and two meet and vanish where V″ = 3x² + a = 0 too; at the bow x = '+nm+', give the side push b where that happens',
  f:x=>x.p>0?G_r28math3(qm(Q(2),qm(x,qm(x,x)))):null,
  w:x=>W_r28math3(qm(Q(2),qm(x,qm(x,x))),[['the squeeze 3x² is given instead',qm(Q(3),qm(x,x))],['the 2 is lost: b = x³',qm(x,qm(x,x))],['the sign of a is lost, so b = −x³ + 3x³ is read as x³ + 3x³',qm(Q(4),qm(x,qm(x,x)))],['the bow is squared, not cubed',qm(Q(2),qm(x,x))]]),
  ln:(x,p,r)=>'a = −3x², b = −x³ − ax = 2x³, at x = '+qs(x)+': b = 2 · '+qs(x)+'³ = '+r});
sd('28·math3.counts','28·math3','gains, spins, times and bows',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),2,3,4,8,18,Q(5,2)]));
