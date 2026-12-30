/* 33·phys2 Which Coordinates and Transforms Crack a Field Equation? (electricity and magnetism, rung 33). Techniques: split,
   fresh-start, fitted-coordinates, ring-transform, half-line. Numbers only from the page: E = (ax − by, ay + bx, 0) has spread 2a and
   swirl 2b, φ = −(a/2)(x² + y²); a fresh start adds the source at each instant (on a whole string the height is 1/(2c) times the total
   of the push over the triangle that can reach the place, which for an even steady push F from rest is F t²/2); two wires of radius R,
   centres D apart, sit at cosh τ₀ = D/(2R) (D/(2R) = 8 on the page); above a round electrode the pattern V₀a/√(r² + (z + a)²) on glass
   of thickness z keeps its shape with a + z in place of a, its peak falling by a/(a + z); the current at a sheet’s edge grows as one over
   the root of the distance from the edge. Electrode widths and wire radii are made-up cases.
   No link: the steady warmth QL²/(κπ²) and the cable’s τ₀ = cosh⁻¹8 are not exact. */
//@nl
const W_r33phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r33phys2=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
const SQ_r33phys2=x=>{ if(!x||!(x.p>0)) return null; const a=RT_r33phys2(x.p), b=RT_r33phys2(x.q); return a&&b?Q(a,b):null; };
/* split: the spread of E = (ax − by, ay + bx, 0) is 2a, all of it in the pushing part */
nl('33·phys2.split',{cite:'the split technique',mk:()=>({b:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a probe reads the field E = (ax − by, ay + bx, 0) with a = '+nm+' and b = '+p.b+'; split it into a pushing part with no swirl and a circling part with no spread: give the spread of the pushing part',
  f:x=>x.p>0?qm(x,Q(2)):null,
  w:(x,p)=>W_r33phys2(qm(x,Q(2)),[['the 2 from the two directions is forgotten',x],['the swirl 2b is given in place of the spread',Q(2*p.b)],['the spread is put in the circling part, leaving the pushing part none, and the swirl is given',Q(2*p.b)],['the spread and swirl are added',qa(qm(x,Q(2)),Q(2*p.b))],['the potential’s factor a/2 is given',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'∇·E = ∂(ax − by)/∂x + ∂(ay + bx)/∂y = '+qs(x)+' + '+qs(x)+' = '+r});
/* fresh-start: a steady even push F a unit mass on a whole string from rest; the height is F t²/2 */
nl('33·phys2.push',{cite:'the fresh-start technique',mk:()=>({F:pick([1,2,4,6])}),
  say:(p,x,nm)=>'a long string starts flat and at rest, and an even steady push of '+p.F+' for each unit of mass acts along it; the height is 1/(2c) times the push totalled over the triangle of places and times that can reach a point: give the height after '+nm+' units of time',
  f:(x,p)=>x.p>0?qm(Q(p.F,2),qm(x,x)):null,
  w:(x,p)=>W_r33phys2(qm(Q(p.F,2),qm(x,x)),[['the 1/2 is left off',qm(Q(p.F),qm(x,x))],['the triangle’s area is taken as base times height, not half',qm(Q(p.F),qm(x,x))],['the time is not squared',qm(Q(p.F,2),x)],['each fresh start is taken to give one unit of height',qm(Q(p.F),x)]]),
  ln:(x,p,r)=>'u = (1/2c) · F · (2c·t · t)/2 = '+p.F+' · '+qs(x)+'² ÷ 2 = '+r});
/* fitted-coordinates: two wires of radius R, centres D apart, sit at cosh τ₀ = D/(2R) */
nl('33·phys2.wires',{cite:'the fitted-coordinates technique',mk:()=>({R:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'two round wires of radius '+p.R+' mm have their centres '+nm+' mm apart; in coordinates of circles round two lines of charge each wire’s surface is one value τ₀, with cosh τ₀ = D/(2R): give cosh τ₀',
  f:(x,p)=>x.p>0&&x.p>2*p.R*x.q?qd(x,Q(2*p.R)):null,
  w:(x,p)=>W_r33phys2(qd(x,Q(2*p.R)),[['the 2 is left off, as if D were measured from the middle',qd(x,Q(p.R))],['the gap between the wires is used in place of the distance between centres',qd(qa(x,Q(-2*p.R)),Q(2*p.R))],['the fraction is turned over',qd(Q(2*p.R),x)],['the radius is doubled twice',qd(x,Q(4*p.R))]]),
  ln:(x,p,r)=>'cosh τ₀ = '+qs(x)+' ÷ (2 · '+p.R+') = '+r});
/* ring-transform: the peak on top of glass z thick falls by a/(a + z); z given in electrode widths a */
nl('33·phys2.peak',{cite:'the ring-transform technique',mk:()=>({}),
  say:(p,x,nm)=>'a round voltage pattern V₀a/√(r² + a²) lies under glass '+nm+' times as thick as its width a; each ring pattern fades as e^(−kz), so on top the shape is the same with a + z in place of a: give the share of the peak that reaches the top',
  f:x=>x.p>0?qi(qa(Q(1),x)):null,
  w:x=>W_r33phys2(qi(qa(Q(1),x)),[['the share is taken as a/z, the 1 left out',qi(x)],['the share that is lost is given',qd(x,qa(Q(1),x))],['the fall is squared, as for a point source’s pull',qi(qm(qa(Q(1),x),qa(Q(1),x)))],['the share is taken to fall by half the thickness',qi(qa(Q(1),qm(x,Q(1,2))))]]),
  ln:(x,p,r)=>'a/(a + z) = 1/(1 + '+qs(x)+') = '+r});
/* half-line: the current near the edge goes as one over the root of the distance from the edge */
nl('33·phys2.edge',{cite:'the half-line technique',mk:()=>({}),
  say:(p,x,nm)=>'on a sheet with a straight edge, struck by a wave, J₊ falls as 1/√α far out, so the current grows as one over the root of the distance from the edge; the current at one place is '+nm+' times weaker than at another: give how many times farther from the edge it lies',
  f:x=>x.p>x.q?qm(x,x):null,
  w:x=>W_r33phys2(qm(x,x),[['the current is taken to fall as one over the distance',x],['the root is taken instead of the square',SQ_r33phys2(x)],['the place is taken to lie nearer the edge',qi(qm(x,x))],['the square is squared again',qm(qm(x,x),qm(x,x))],['the factor is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'current ∝ 1/√d, so d ∝ 1/current²: '+qs(x)+'² = '+r});
sd('33·phys2.seed','33·phys2','field sizes, distances and times',()=>pick([pick([1,2,3,4,Q(1,2),Q(3,2)]),pick([4,9,16,25,36,49,Q(9,4),Q(25,4),Q(16,9)]),pick([12,16,20,24,30,40])]));
//@st
const OK_r33phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ring-transform: millimetres of glass to the width of the pattern on top, a + z */
const RW_r33phys2=(x,a)=>V_r33phys2(qa(x,Q(a)),[[x,'the electrode’s own width is left out'],[Q(a),'the pattern is taken to reach the top unchanged'],[qa(x,Q(2*a)),'the width is counted twice'],[qm(x,Q(a)),'the thickness and the width are multiplied']]);
T('33·phys2.ring','33·phys2','millimetres','millimetres','the ring-transform technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>40*q.v.q) return null; const a=pk([1,2,3,4,5,6,8,10].filter(a=>OK_r33phys2(qa(q.v,Q(a)))&&RW_r33phys2(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is the thickness of glass over a round electrode whose voltage pattern is V₀a/√(r² + a²) with a = '+p.a+' mm; each ring pattern J₀(kr) fades as e^(−kz), so on top of the glass the shape is the same with a + z in place of a: find the new width a + z in millimetres',
  (p,x)=>qa(x,Q(p.a)),
  (p,x)=>RW_r33phys2(x,p.a),{par:1});
//@src
S('33·phys2.s_glass','33·phys2','millimetres','glass over a touch pad',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures the glass over a touch pad at '+AT()+': '+n+' mm thick.'}; });
