/* 29·math4 What Can Cross-Ratios Measure? (mathematics, rung 29). Techniques: chord-distance, angle-ratio, star-map, bent-plane,
   line-number, two-view.
   Numbers from the page: P = 0, Q = 0.8 on a diameter, four-point ratio 1.8 × 1 over 1 × 0.2 = 9; the disc point ρ goes to 2ρ/(1 + ρ²)
   (0.5 to 0.8); the corner ratio at (0, 0) from slopes 0, 3/5, 5/2, −2; Sarah's bent lines, slope m left of the upright axis and 2m right;
   line 1 along (1, 0, 0) at height 2, m = (0, 2, 0), line 2 with d = (0, 2, 2), m = (−4, −2, 2), test sum −4 + 4 = 0; cameras 0.1 m
   apart, places 0.05 and 0.03, depth 0.1/0.02 = 5 m. Other heights, gaps and shifts are made-up cases.
   No link: the angle-ratio technique gives a complex ratio and an angle with π in it, never an exact rational. */
//@nl
const W_r29math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const B_r29math4=x=>x&&x.p>0&&x.p<x.q;
/* chord-distance: P at the centre and Q at x along a diameter with ends −1 and 1: the four-point ratio |AQ||PB|/(|AP||QB|) = (1 + x)/(1 − x) */
nl('29·math4.ratio',{cite:'the chord-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'in the chord plane inside a circle of radius 1, P is the centre and Q lies '+nm+' from it along a diameter with ends A and B; give the four-point ratio |AQ| |PB| / (|AP| |QB|), whose half log is the distance from P to Q',
  f:x=>B_r29math4(x)?qd(qa(Q(1),x),qsub(Q(1),x)):null,
  w:x=>B_r29math4(x)?W_r29math4(qd(qa(Q(1),x),qsub(Q(1),x)),[['the ratio is taken upside down',qd(qsub(Q(1),x),qa(Q(1),x))],['|PQ| is used for |AQ|, the flat length along the chord',qd(x,qsub(Q(1),x))],['the half meant for the log is put on the ratio',qd(qa(Q(1),x),qm(Q(2),qsub(Q(1),x)))]]):[],
  ln:(x,p,r)=>'(1 + '+qs(x)+') · 1 / (1 · (1 − '+qs(x)+')) = '+r});
/* chord-distance: the map w = 2z/(1 + |z|²) carries a disc-plane point at ρ from the centre to the chord-plane point at 2ρ/(1 + ρ²) */
nl('29·math4.lift',{cite:'the chord-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'a point of the disc plane lies '+nm+' from the centre; the map w = 2z/(1 + |z|²) carries the disc plane onto the chord plane: give how far from the centre the point lands',
  f:x=>B_r29math4(x)?qd(qm(Q(2),x),qa(Q(1),qm(x,x))):null,
  w:x=>B_r29math4(x)?W_r29math4(qd(qm(Q(2),x),qa(Q(1),qm(x,x))),[['the 1 + |z|² below is left out',qm(Q(2),x)],['the 2 on top is left off',qd(x,qa(Q(1),qm(x,x)))],['1 − |z|² is used below, as in the disc ruler',qd(qm(Q(2),x),qsub(Q(1),qm(x,x)))]]):[],
  ln:(x,p,r)=>'2 · '+qs(x)+' / (1 + '+qs(x)+'²) = '+r});
/* star-map: the corner ratio at a corner, the four-point ratio of slopes 0, t, 5/2, −2 of the lines to the other corners */
const CR_r29math4=(a,b,c,d)=>qd(qm(qsub(a,c),qsub(b,d)),qm(qsub(b,c),qsub(a,d)));
nl('29·math4.corner',{cite:'the star-map technique',mk:()=>({}),
  say:(p,x,nm)=>'the lines from one corner of a pentagon to the other four have slopes 0, '+nm+', 5/2 and −2 in order; give the corner ratio (t₁ − t₃)(t₂ − t₄)/((t₂ − t₃)(t₁ − t₄)), which a painter’s move keeps',
  f:x=>x.p>0&&qlt(x,Q(5,2))?CR_r29math4(Q(0),x,Q(5,2),Q(-2)):null,
  w:x=>{ if(!(x.p>0&&qlt(x,Q(5,2)))) return []; const a=Q(0),b=x,c=Q(5,2),d=Q(-2); return W_r29math4(CR_r29math4(a,b,c,d),[['the ratio is taken upside down',qd(qm(qsub(b,c),qsub(a,d)),qm(qsub(a,c),qsub(b,d)))],['the second and third slopes are swapped',CR_r29math4(a,c,b,d)],['the third and fourth slopes are swapped',CR_r29math4(a,b,d,c)],['the minus in −2 is dropped',CR_r29math4(a,b,c,Q(2))]]); },
  ln:(x,p,r)=>'(0 − 5/2)('+qs(x)+' + 2) / (('+qs(x)+' − 5/2)(0 + 2)) = '+r});
/* bent-plane: a climbing line keeps slope m left of the upright axis and has slope 2m right of it */
nl('29·math4.bent',{cite:'the bent-plane technique',mk:()=>({a:pick([1,2,3]),b:pick([1,2,3])}),
  say:(p,x,nm)=>'in a plane whose climbing lines bend at the upright axis, a line climbs with slope '+nm+' on the left and crosses the axis at height '+p.b+'; on the right its slope doubles: give its height at across-place '+p.a,
  f:(x,p)=>x.p>0?qa(qm(Q(2*p.a),x),Q(p.b)):null,
  w:(x,p)=>W_r29math4(qa(qm(Q(2*p.a),x),Q(p.b)),[['the line is taken as straight, as in the flat plane',qa(qm(Q(p.a),x),Q(p.b))],['the height where it crosses the axis is left out',qm(Q(2*p.a),x)],['the slope is halved, not doubled',qa(qd(qm(Q(p.a),x),Q(2)),Q(p.b))]]),
  ln:(x,p,r)=>'y = 2 · '+qs(x)+' · '+p.a+' + '+p.b+' = '+r});
/* line-number: line 1 along (1, 0, 0) through (0, 0, h) has m₁ = (0, h, 0); line 2 has d₂ = (0, 2, 2), m₂ = (−4, −2, 2); test sum −4 + 2h */
nl('29·math4.test',{cite:'the line-number technique',mk:()=>({}),
  say:(p,x,nm)=>'one washing line runs along (1, 0, 0) at height '+nm+' above the point (0, 0, 0), so its turning part is m₁ = P × d = (0, '+'h, 0) with h that height; another has d₂ = (0, 2, 2) and m₂ = (−4, −2, 2); give the test sum d₁ · m₂ + d₂ · m₁, which is 0 only when they touch',
  f:x=>{ if(!(x.p>0)) return null; const r=qsub(qm(Q(2),x),Q(4)); return r.p>0?r:null; },
  w:x=>W_r29math4(qsub(qm(Q(2),x),Q(4)),[['d₁ · m₂ is left out',qm(Q(2),x)],['d₁ · m₂ is added as +4',qa(qm(Q(2),x),Q(4))],['d₂ is taken as (0, 1, 1)',qsub(x,Q(4))]]),
  ln:(x,p,r)=>'(1, 0, 0) · (−4, −2, 2) + (0, 2, 2) · (0, '+qs(x)+', 0) = −4 + 2 · '+qs(x)+' = '+r});
sd('29·math4.nums','29·math4','places and heights',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(4,5),Q(3,5),1,2,3,4,5]));
//@st
const S4_r29math4=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* two-view: centimetres between two cameras side by side to metres of depth, z = B/(u − u′) */
T('29·math4.depth','29·math4','centimetres','metres','the two-view technique',
  (q,c)=>{ const s=pk([Q(1,50),Q(1,100),Q(1,20),Q(1,10),Q(1,25),Q(1,40)].filter(s=>{ const z=qd(q.v,qm(Q(100),s)); return nice(z)&&S4_r29math4(z)&&qf(z)>=1&&qf(z)<=900; })); return s?{s}:null; },
  p=>'that is the gap between two cameras side by side, facing the same way, each a picture window at distance 1; a point shows '+qs(p.s)+' further across in the left picture than in the right, on the same row, and its depth is the gap over that shift: find the depth in metres',
  (p,x)=>qd(x,qm(Q(100),p.s)),
  (p,x)=>[[qd(x,p.s),'the gap is left in centimetres'],[qd(qm(x,p.s),Q(100)),'the gap is multiplied by the shift, not divided'],[qd(x,qm(Q(200),p.s)),'the gap is halved, as if each camera sat half of it from the middle']]);
//@src
S('29·math4.s_rig','29·math4','centimetres','two cameras for depth',()=>{ const n=pk([5,6,8,10,12,20,30]), w=pk(WHO); return {v:Q(n),story:w+' sets two cameras side by side for a depth rig at '+AT()+': they are '+n+' cm apart.'}; });
