/* 29·math10 How Do You Solve a Triangle Drawn on a Ball? (mathematics, rung 29). Techniques: pole, neighbour, Lexell-circle, tilt,
   lit-share, third-off.
   Numbers from the page: the pole triangle's sides are π less the angles (a′ = π − A); with all three angles A, cos a =
   cos A/(1 − cos A), and taking cos(π − x) as cos x gives cos A/(1 + cos A) instead; the Lexell excess is π − 2x (x = 45°
   gives 90°); Mars at 1.52 from the sun, 1 from the earth, gives cos α = 0.76 and a lit share (1 + 0.76)/2 = 0.88, from
   cos α = (r² + Δ² − R²)/(2rΔ) with R = 1; each angle of a small survey triangle exceeds the flat one by a third of the excess
   (6.545″ gives 2.182″). Other distances and angles are made-up cases.
   No link: the neighbour technique's numbers are the π-less ones the pole station already carries, and its size and sum rules
   pick a candidate rather than giving an amount; the tilt technique's angles (42.73°, 36.35°) are not exact. */
//@nl
const W_r29math10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29math10=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* lit-share: the share of a planet's disc that is lit is (1 + cos α)/2 */
nl('29·math10.lit',{cite:'the lit-share technique',mk:()=>({}),
  say:(p,x,nm)=>'the lit angle at a planet, between the sun and the watcher, has cosine '+nm+'; give the share of the planet’s disc that is lit',
  f:x=>x.p>0&&!qlt(Q(1),x)?G_r29math10(qd(qa(Q(1),x),Q(2))):null,
  w:x=>W_r29math10(qd(qa(Q(1),x),Q(2)),[['the cosine itself is taken as the lit share',x],['the dark share is given',qsub(Q(1),qd(qa(Q(1),x),Q(2)))],['the half-ellipse is added but the sum not halved',qa(Q(1),x)],['only the cosine is halved, the lit half-disc left out',qd(x,Q(2))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+') ÷ 2 = '+r});
/* lit-share: the lit angle's cosine from the three distances, cos α = (r² + Δ² − R²)/(2rΔ), sun to watcher R = 1 */
nl('29·math10.angle',{cite:'the lit-share technique',mk:()=>({d:pick([Q(1),Q(1),Q(2),Q(3,2),Q(1,2)])}),
  say:(p,x,nm)=>'a watcher is 1 unit from the sun, and a planet is '+nm+' units from the sun and '+qs(p.d)+(qe(p.d,Q(1))?' unit':' units')+' from the watcher; give the cosine of the lit angle at the planet by the cosine-side technique',
  f:(x,p)=>{ if(!(x.p>0)||qe(x,Q(1))) return null; const v=qd(qsub(qa(qm(x,x),qm(p.d,p.d)),Q(1)),qm(Q(2),qm(x,p.d))); return v.p>0&&!qlt(Q(1),v)?G_r29math10(v):null; },
  w:(x,p)=>{ const v=qd(qsub(qa(qm(x,x),qm(p.d,p.d)),Q(1)),qm(Q(2),qm(x,p.d))); return W_r29math10(v,[['the 2 below is left out',qd(qsub(qa(qm(x,x),qm(p.d,p.d)),Q(1)),qm(x,p.d))],['the side facing the angle is added, not taken off',qd(qa(qa(qm(x,x),qm(p.d,p.d)),Q(1)),qm(Q(2),qm(x,p.d)))],['the angle at the sun is found instead',qd(qsub(qa(qm(x,x),Q(1)),qm(p.d,p.d)),qm(Q(2),x))],['the angle at the watcher is found instead',qd(qsub(qa(Q(1),qm(p.d,p.d)),qm(x,x)),qm(Q(2),p.d))]]); },
  ln:(x,p,r)=>'('+qs(x)+'² + '+qs(p.d)+'² − 1) ÷ (2 · '+qs(x)+' · '+qs(p.d)+') = '+r});
/* pole: a triangle with all three angles A has sides with cos a = cos A/(1 − cos A) */
nl('29·math10.equal',{cite:'the pole technique',mk:()=>({}),
  say:(p,x,nm)=>'a triangle on the unit sphere has all three angles equal, each with cosine '+nm+'; by the cosine rule for angles, cos A = −cos B cos C + sin B sin C cos a, give the cosine of a side',
  f:x=>x.p>0&&qlt(qm(Q(2),x),Q(1))?G_r29math10(qd(x,qsub(Q(1),x))):null,
  w:x=>W_r29math10(qd(x,qsub(Q(1),x)),[['cos(π − x) is taken as cos x, so the first term keeps its sign',qd(x,qa(Q(1),x))],['the side is taken to have the angle’s cosine',x],['the 1 + cos A is not cancelled',qd(x,qsub(Q(1),qm(x,x)))]]),
  ln:(x,p,r)=>'cos a = '+qs(x)+' ÷ (1 − '+qs(x)+') = '+r});
/* third-off: each angle of a small triangle on a sphere exceeds the flat one by a third of the excess */
nl('29·math10.third',{cite:'the third-off technique',mk:()=>({}),
  say:(p,x,nm)=>'a survey triangle with sides small against the earth’s radius has an excess of '+nm+' seconds of arc; give how many seconds of arc come off each measured angle before it is solved as flat',
  f:x=>x.p>0?G_r29math10(qd(x,Q(3))):null,
  w:x=>W_r29math10(qd(x,Q(3)),[['the whole excess is taken from each angle',x],['the excess is shared over two angles',qd(x,Q(2))],['a quarter is taken, from the quarter-excess rule',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r});
sd('29·math10.figures','29·math10','distances, cosines and excesses',()=>pick([Q(3,2),Q(2),Q(3),Q(1,4),Q(1,3),Q(2,5),Q(3,4),Q(6),Q(9),Q(12),Q(7,8),Q(1,5)]));
//@st
const SI_r29math10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r29math10=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r29math10(v);
const V_r29math10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29math10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r29math10=(a,b)=>qa(a,qn(b));
const F_r29math10=v=>v.p/v.q;
/* pole: an angle of a triangle on a sphere to the matching side of its pole triangle, π less it */
const WP_r29math10=x=>V_r29math10(M_r29math10(Q(180),x),[[x,'the pole triangle’s side is taken as the angle itself'],[F_r29math10(x)<90?M_r29math10(Q(90),x):null,'a right angle less is taken, not a straight one'],[M_r29math10(Q(360),x),'a whole turn less is taken']]);
T('29·math10.pole','29·math10','degrees of angle','degrees of angle','the pole technique',
  (q,c)=>{ const v=F_r29math10(q.v); return v>0&&v<180&&OK_r29math10(M_r29math10(Q(180),q.v))&&WP_r29math10(q.v).length===3?{}:null; },
  p=>'that is an angle of a triangle on a sphere; the side of its pole triangle that matches it is 180° less the angle: find that side in degrees',
  (p,x)=>M_r29math10(Q(180),x),
  (p,x)=>WP_r29math10(x));
/* Lexell-circle: the base angle at the circle's centre on A*B* to the excess of every triangle on the circle, π − 2x */
const WL_r29math10=x=>V_r29math10(M_r29math10(Q(180),qm(Q(2),x)),[[M_r29math10(Q(180),x),'the base angle is not doubled'],[qm(Q(2),x),'twice the base angle is given, not 180° less it'],[M_r29math10(Q(90),x),'a right angle less the base angle is taken'],[M_r29math10(Q(360),qm(Q(2),x)),'a whole turn less is taken']]);
T('29·math10.lexell','29·math10','degrees of angle','degrees of angle','the Lexell-circle technique',
  (q,c)=>{ const v=F_r29math10(q.v); return v>0&&v<90&&OK_r29math10(M_r29math10(Q(180),qm(Q(2),q.v)))&&WL_r29math10(q.v).length===3?{}:null; },
  p=>'that is the base angle, on the side A*B*, of the isosceles triangle that the centre of a Lexell circle makes with the points opposite a triangle’s base ends; every third corner on the circle gives the excess 180° less twice that angle: find the excess in degrees',
  (p,x)=>M_r29math10(Q(180),qm(Q(2),x)),
  (p,x)=>WL_r29math10(x));
