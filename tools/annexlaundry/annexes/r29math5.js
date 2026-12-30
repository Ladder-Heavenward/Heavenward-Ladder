/* 29·math5 What Does Curvature Say About a Closed Curve? (mathematics, rung 29). Techniques: three-peg, bend-rebuild, offset,
   four-vertex, counting-tops, shrinking.
   Numbers from the page: pegs at (−60, 20), (0, 0), (60, 20) m, area 1200, bend 4K/(abc) = 1/100, radius 100 m; an easing curve with
   bend s/A², heading s²/(2A²); a router bit of radius d on a bend of radius 50 cm runs on 50 − d inside or 50 + d outside, and an offset
   has bend κ/(1 − dκ); tops and bottoms take turns, so an even number, at least four; total bend = 2π × average tops, tops half of
   tops and bottoms; a circle shrinking at its bend has r² = r₀² − 2t and lasts r₀²/2. The 3-4-5 triangle of pegs, the pegs' rises
   other than 20 m and the bit sizes are made-up cases.
   All techniques linked; the lengths L ± 2πd of an offset loop carry π, so only the bend and the radius of the offset are linked. */
//@nl
const W_r29math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* three-peg: pegs making a triangle with sides 3s, 4s, 5s: area 6s², bend 4K/(abc) = 2/(5s) */
nl('29·math5.peg',{cite:'the three-peg technique',mk:()=>({}),
  say:(p,x,nm)=>'three pegs make a right triangle with sides 3, 4 and 5 times '+nm+'; give the bend of the circle through them, four times the triangle’s area over the product of its sides',
  f:x=>x.p>0?qd(Q(2),qm(Q(5),x)):null,
  w:x=>W_r29math5(qd(Q(2),qm(Q(5),x)),[['the area is doubled, not taken four times',qd(Q(1),qm(Q(5),x))],['the radius is given, not the bend',qd(qm(Q(5),x),Q(2))],['the half is left out of the area',qd(Q(4),qm(Q(5),x))]]),
  ln:(x,p,r)=>'4 · ½ · 3s · 4s / (3s · 4s · 5s) = 2/(5 · '+qs(x)+') = '+r});
/* bend-rebuild: an easing curve with bend s/A² has heading s²/(2A²) at distance s */
nl('29·math5.heading',{cite:'the bend-rebuild technique',mk:()=>({a:pick([2,3,4,6,8])}),
  say:(p,x,nm)=>'an easing curve has bend s/A² with A² = '+p.a+', and starts heading along the x axis; give its heading in radians at distance '+nm+' along it, the total of its bend so far',
  f:(x,p)=>x.p>0?qd(qm(x,x),Q(2*p.a)):null,
  w:(x,p)=>W_r29math5(qd(qm(x,x),Q(2*p.a)),[['the bend at the end is taken for the whole way, s · s/A²',qd(qm(x,x),Q(p.a))],['the bend at the point is given, not its total',qd(x,Q(p.a))],['the first term of the offset, s³/(6A²), is given',qd(qm(x,qm(x,x)),Q(6*p.a))]]),
  ln:(x,p,r)=>'φ = s²/(2A²) = '+qs(x)+'²/(2 · '+p.a+') = '+r});
/* offset: an offset at distance d on the left has bend κ/(1 − dκ), while dκ is below 1 */
nl('29·math5.offbend',{cite:'the offset technique',mk:()=>({d:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(1,6)])}),
  say:(p,x,nm)=>'a curve bending left has bend '+nm+' at a point, and its offset is taken '+qs(p.d)+' to the left, on the inside, where 1 − dκ stays above 0; give the offset’s bend there',
  f:(x,p)=>{ if(!(x.p>0)) return null; const g=qsub(Q(1),qm(p.d,x)); return g.p>0?qd(x,g):null; },
  w:(x,p)=>{ const g=qsub(Q(1),qm(p.d,x)); if(!(g.p>0)) return []; return W_r29math5(qd(x,g),[['the plus sign of the outer side is used',qd(x,qa(Q(1),qm(p.d,x)))],['the bend is multiplied by 1 − dκ, not divided',qm(x,g)],['d is taken off the bend, not off the radius',qsub(x,p.d)]]); },
  ln:(x,p,r)=>qs(x)+' / (1 − '+qs(p.d)+' · '+qs(x)+') = '+r});
/* four-vertex: tops and bottoms of the bend take turns round a loop, so the vertices are twice the tops */
nl('29·math5.vertex',{cite:'the four-vertex technique',mk:()=>({}),
  say:(p,x,nm)=>'the bend of a closed loop with no dents has '+nm+' tops; tops and bottoms take turns round a loop: give how many vertices it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>W_r29math5(qm(Q(2),x),[['the bottoms are not counted',x],['one more bottom than tops is counted, as on an arc with ends',qa(x,Q(1))],['four is taken as the count for every oval',Q(4)]]),
  ln:(x,p,r)=>qs(x)+' tops and '+qs(x)+' bottoms: 2 · '+qs(x)+' = '+r});
/* counting-tops: total bend = 2π × average tops, and tops are half of the tops and bottoms */
nl('29·math5.tops',{cite:'the counting-tops technique',mk:()=>({}),
  say:(p,x,nm)=>'the heights of a closed loop in space have, on average over all directions, '+nm+' tops and bottoms together; give its total bend in whole turns',
  f:x=>x.p>0&&!qlt(x,Q(2))?qd(x,Q(2)):null,
  w:x=>W_r29math5(qd(x,Q(2)),[['the bottoms are counted as tops',x],['each top is taken as two turns',qm(x,Q(2))],['the sphere’s area 4π is divided once more',qd(x,Q(4))]]),
  ln:(x,p,r)=>'tops = '+qs(x)+' ÷ 2, total = 2π · tops: '+r+' turns'});
/* shrinking: a circle moving in at the speed of its bend has r² = r₀² − 2t, so it lasts r₀²/2 */
nl('29·math5.last',{cite:'the shrinking technique',mk:()=>({}),
  say:(p,x,nm)=>'a circle of radius '+nm+' shrinks with every point moving inward at a speed equal to its bend, so its area falls at 2π per unit of time; give how long it lasts',
  f:x=>x.p>0?qd(qm(x,x),Q(2)):null,
  w:x=>W_r29math5(qd(qm(x,x),Q(2)),[['the radius is halved, not its square',qd(x,Q(2))],['the area is divided by π, not 2π',qm(x,x)],['the radius is taken to fall at speed 1',x]]),
  ln:(x,p,r)=>'t = r₀²/2 = '+qs(x)+'²/2 = '+r});
sd('29·math5.nums','29·math5','bends, radii and counts',()=>pick([Q(1,2),1,2,3,4,5,6,8]));
//@st
const S4_r29math5=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const D_r29math5=(a,b)=>qa(a,qn(b));
/* three-peg: metres of half-span to metres of radius, pegs at (−h, k), (0, 0), (h, k): R = abc/(4K) = (h² + k²)/(2k) (not walked back) */
T('29·math5.pegs','29·math5','metres','metres','the three-peg technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const k=pk([1,2,4,5,10,20].filter(k=>{ if(!(qf(q.v)>k)) return false; const R=qd(qa(qm(q.v,q.v),Q(k*k)),Q(2*k)); return nice(R)&&S4_r29math5(R)&&qf(R)<=900; })); return k?{k}:null; },
  p=>'that is the half-span of three pegs on the edge of a curving road: the middle peg is where the edge runs level, and the end pegs stand that far to either side and '+p.k+' m off its line; the circle through three pegs has bend 4K/(abc), four times the area of their triangle over the product of its sides: find that circle’s radius in metres',
  (p,x)=>qd(qa(qm(x,x),Q(p.k*p.k)),Q(2*p.k)),
  (p,x)=>[[qd(qa(qm(x,x),Q(p.k*p.k)),Q(p.k)),'the bend is taken as 2K/(abc), not 4K/(abc)'],[qd(qm(x,x),Q(2*p.k)),'the rise is left out of the sides b and c'],[qd(qa(qm(x,x),Q(p.k*p.k)),Q(4*p.k)),'the half-span is used for the chord between the end pegs, not the whole span']]);
/* offset: centimetres of bend radius to centimetres of the radius a router bit's centre runs on, R − d inside or R + d outside */
T('29·math5.router','29·math5','centimetres','centimetres','the offset technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk([1,-1]); const d=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3)].filter(d=>qf(q.v)>2*qf(d)&&qf(q.v)<=500)); if(!d) return null; const r=qa(q.v,qm(Q(s),d)); return nice(r)&&S4_r29math5(r)?{d,s}:null; },
  p=>'that is the radius of a bend on the edge of a plywood shape, cut with a router bit of radius '+qs(p.d)+' cm whose centre runs '+qs(p.d)+' cm from the edge along the normal, on the '+(p.s<0?'inside':'outside')+' of the bend: find the radius the centre runs on, in centimetres',
  (p,x)=>qa(x,qm(Q(p.s),p.d)),
  (p,x)=>[[D_r29math5(x,qm(Q(p.s),p.d)),'the offset is put on the wrong side of the bend'],[qa(x,qm(Q(2*p.s),p.d)),'the bit’s width is used for its radius'],[x,'the centre is taken to run on the edge itself']],{par:1});
//@src
S('29·math5.s_road','29·math5','metres','pegs on a curving road',()=>{ const n=pk([20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' pegs the edge of a curving road at '+AT()+', setting the end pegs '+n+' m either side of the middle one.'}; });
S('29·math5.s_bend','29·math5','centimetres','a bend in a plywood shape',()=>{ const n=pk([10,20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' draws a plywood shape to cut at '+AT()+': one bend of its edge has radius '+n+' cm.'}; });
