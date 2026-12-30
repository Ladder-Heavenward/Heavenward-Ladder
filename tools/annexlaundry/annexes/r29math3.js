/* 29·math3 How Does an Arrow Turn on a Curved Surface? (mathematics, rung 29). Techniques: true-angle, raise-lower, surface-spread,
   carried-arrow, ladder, second-number, fit.
   No amount with a real unit is worked on the page (its rates and lengths are in letters), so no stations and no sources: number links only.
   Numbers from the page: the disc ruler's scale 2/(1 − |z|²) and the half-plane's 1/y; a map divides the scale by |f′|; the uphill arrow g⁻¹(f_u, f_v), whose length
   by the ruler is the greatest rate; the griddle f = r², spread (1/r)(r f_r)_r = 4; one lap round a circle of latitude turns a carried
   arrow by 2π sin φ, a share sin φ of a whole turn; the flat ladder X₁ = 2M − A; ρ sin θ kept on a spun surface; the bend check
   (LN − M²)/(EG − F²). The sines 1/2, 3/5, 4/5 and the partial slopes (3, 4) are made-up cases.
   All techniques linked. */
//@nl
const W_r29math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const B_r29math3=x=>x&&x.p>0&&x.p<x.q;
/* true-angle: the scale of the disc ruler λ²(du² + dv²), λ = 2/(1 − |z|²), at a point a distance r from the centre, or of the half-plane ruler, λ = 1/y */
nl('29·math3.disc',{cite:'the true-angle technique',mk:()=>({h:pick([0,1])}),
  say:(p,x,nm)=>p.h?'a point of the half-plane, whose ruler is λ²(du² + dv²) with λ = 1/y, lies at height y = '+nm+'; give the scale λ there, what a short step on the chart is worth'
    :'a point of the disc plane, drawn in the unit disc with the ruler λ²(du² + dv²) and λ = 2/(1 − |z|²), lies '+nm+' from the centre; give the scale λ there, what a short step on the chart is worth',
  f:(x,p)=>p.h?(x.p>0?qd(Q(1),x):null):(B_r29math3(x)?qd(Q(2),qsub(Q(1),qm(x,x))):null),
  w:(x,p)=>p.h?(x.p>0?W_r29math3(qd(Q(1),x),[['the height is taken as the scale',x],['the ruler’s factor 1/y² is taken as the scale',qd(Q(1),qm(x,x))],['the disc ruler’s 2 is carried over',qd(Q(2),x)]]):[])
    :(B_r29math3(x)?W_r29math3(qd(Q(2),qsub(Q(1),qm(x,x))),[['|z| is not squared',qd(Q(2),qsub(Q(1),x))],['the 2 on top is left off',qd(Q(1),qsub(Q(1),qm(x,x)))],['the minus is read as a plus',qd(Q(2),qa(Q(1),qm(x,x)))],['the scale is taken to be the same as the flat one',Q(1)]]):[]),
  ln:(x,p,r)=>p.h?'λ = 1/y, y = '+qs(x)+': λ = '+r:'λ = 2/(1 − '+qs(x)+'²) = '+r});
/* true-angle: a map with complex slope of size k carries true-angle coordinates to true-angle ones, the scale divided by k */
nl('29·math3.map',{cite:'the true-angle technique',mk:()=>({k:pick([2,3,4,Q(1,2)])}),
  say:(p,x,nm)=>'true-angle coordinates have scale '+nm+' at a point, and a map w = f(z) whose complex slope there has size '+qs(Q(p.k))+' carries them to new true-angle coordinates; give the new scale',
  f:(x,p)=>x.p>0?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r29math3(qd(x,Q(p.k)),[['the scale is multiplied by |f′|, not divided',qm(x,Q(p.k))],['the ruler’s factor λ² is divided, and taken as the scale',qd(x,qm(Q(p.k),Q(p.k)))],['the map is taken to keep the scale, since it keeps angles',x]]),
  ln:(x,p,r)=>'λ/|f′| = '+qs(x)+' ÷ '+qs(Q(p.k))+' = '+r});
/* raise-lower: on the ruler λ²(du² + dv²) the uphill arrow is (f_u, f_v)/λ², and its length by the ruler, the greatest rate, is c/λ */
nl('29·math3.uphill',{cite:'the raise-lower technique',mk:()=>pick([{a:3,b:4,c:5},{a:6,b:8,c:10},{a:5,b:12,c:13}]),
  say:(p,x,nm)=>'a function has partial slopes ('+p.a+', '+p.b+') at a point of true-angle coordinates whose scale there is '+nm+'; raise the slopes by the undone ruler and give the length of the uphill arrow by the ruler, the greatest rate of change per unit length',
  f:(x,p)=>x.p>0?qd(Q(p.c),x):null,
  w:(x,p)=>W_r29math3(qd(Q(p.c),x),[['the partial slopes are taken as the uphill arrow, as on a flat ruler',Q(p.c)],['the arrow is raised but its length is read flat, not by the ruler',qd(Q(p.c),qm(x,x))],['the slopes are lowered, multiplied by the ruler, instead of raised',qm(Q(p.c),x)]]),
  ln:(x,p,r)=>'|∇f| = λ · √('+p.a+'² + '+p.b+'²)/λ² = '+p.c+'/'+qs(x)+' = '+r});
/* surface-spread: in polar coordinates W = r, so f = r^k has spread (1/r)(r · k r^(k−1))_r = k² r^(k−2) */
nl('29·math3.spread',{cite:'the surface-spread technique',mk:()=>({k:pick([3,4])}),
  say:(p,x,nm)=>'a temperature on a flat griddle is f = r'+(p.k===3?'³':'⁴')+' in polar coordinates, whose ruler dr² + r² dθ² has W = r; give the spread of its uphill arrow, (1/W)(W f_r)_r, at the distance '+nm+' from the centre',
  f:(x,p)=>x.p>0?qm(Q(p.k*p.k),p.k===3?x:qm(x,x)):null,
  w:(x,p)=>{ const pw=p.k===3?x:qm(x,x); return W_r29math3(qm(Q(p.k*p.k),pw),[['only f_rr is taken, the W left out',qm(Q(p.k*(p.k-1)),pw)],['the 1/W in front is forgotten',qm(Q(p.k*p.k),qm(pw,x))],['only the first slope f_r is given',qm(Q(p.k),qm(pw,x))]]); },
  ln:(x,p,r)=>'(1/r)(r · '+p.k+'r'+(p.k===3?'²':'³')+')_r = '+(p.k*p.k)+'r'+(p.k===4?'²':'')+' = '+(p.k*p.k)+' · '+qs(x)+(p.k===4?'²':'')+' = '+r});
/* carried-arrow: one lap round a circle of latitude turns a carried arrow by 2π sin φ, a share sin φ of 360 degrees */
nl('29·math3.lap',{cite:'the carried-arrow technique',mk:()=>({s:pick([Q(1,2),Q(3,5),Q(4,5),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'an arrow on a sphere is carried round a circle of latitude where sin φ = '+qs(p.s)+', going round '+nm+' times; give the angle it comes home turned through against the coordinates, in degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=6?qm(Q(360*n),p.s):null; },
  w:(x,p)=>W_r29math3(qm(x,qm(Q(360),p.s)),[['the shortfall from whole turns, 1 − sin φ, is given',qm(x,qm(Q(360),qsub(Q(1),p.s)))],['only one lap is counted',qm(Q(360),p.s)],['each lap is taken as a whole turn',qm(x,Q(360))],['2π is read as half a turn',qm(x,qm(Q(180),p.s))]]),
  ln:(x,p,r)=>qs(x)+' · 360° · '+qs(p.s)+' = '+r});
/* ladder: on a flat sheet the rung closes: X₁ = 2M − A */
nl('29·math3.ladder',{cite:'the ladder technique',mk:()=>({a:pick([1,2,3])}),
  say:(p,x,nm)=>'on a flat sheet, with places read along one straight line, a path starts at A = '+p.a+' and the midpoint M of the string from the arrow’s tip to the next point of the path is at '+nm+'; run the string from A through M to twice the length of AM and give where it ends',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(qm(Q(2),x),Q(p.a)); return r.p>0?r:null; },
  w:(x,p)=>W_r29math3(qsub(qm(Q(2),x),Q(p.a)),[['A is taken at the start of the line',qm(Q(2),x)],['A is added, not taken off',qa(qm(Q(2),x),Q(p.a))],['the midpoint of A and M is given',qd(qa(x,Q(p.a)),Q(2))]]),
  ln:(x,p,r)=>'X₁ = 2M − A = 2 · '+qs(x)+' − '+p.a+' = '+r});
/* second-number: on a spun surface ρ sin θ is kept, so the string turns back where ρ = ρ₀ sin θ₀ */
nl('29·math3.reach',{cite:'the second-number technique',mk:()=>({s:pick([Q(1,2),Q(3,5),Q(4,5),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a taut string on a spun vase starts at reach '+nm+' from the axis, making an angle θ with sin θ = '+qs(p.s)+' with the spun curve; give the reach where the string turns back',
  f:(x,p)=>x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r29math3(qm(x,p.s),[['the reach is divided by sin θ, not multiplied',qd(x,p.s)],['1 − sin θ is used',qm(x,qsub(Q(1),p.s))],['sin² θ is used, the kept number of the second-number rule taken as the reach',qm(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>'ρ sin θ kept: '+qs(x)+' · '+qs(p.s)+' = '+r});
/* fit: the bend check (LN − M²)/(EG − F²) with E = G = 1, F = 0 */
nl('29·math3.check',{cite:'the fit technique',mk:()=>({n:pick([1,2,3]),m:pick([1,2])}),
  say:(p,x,nm)=>'a design for a bent sheet has the flat ruler, E = G = 1 and F = 0, and a bending grid with L = '+nm+', N = '+p.n+' and M = '+p.m+'; give the surface bend the grid claims, (LN − M²)/(EG − F²), which the ruler says must be 0',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(qm(x,Q(p.n)),Q(p.m*p.m)); return r.p>0?r:null; },
  w:(x,p)=>W_r29math3(qsub(qm(x,Q(p.n)),Q(p.m*p.m)),[['M² is added, not taken off',qa(qm(x,Q(p.n)),Q(p.m*p.m))],['M is left out',qm(x,Q(p.n))],['L and N are added, not multiplied',qsub(qa(x,Q(p.n)),Q(p.m*p.m))]]),
  ln:(x,p,r)=>'('+qs(x)+' · '+p.n+' − '+p.m+'²)/(1 · 1 − 0) = '+r});
sd('29·math3.nums','29·math3','scales, distances and laps',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),1,2,3,4,5,6]));
