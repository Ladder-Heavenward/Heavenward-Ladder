/* 27·phys8 How Does Rock Decide Which Way to Break? (physics, rung 27). Techniques: overburden, upright-squeeze, taper, tilted-trio,
   first-motion, floating-beam, cut-and-weld.
   Numbers from the page: water 29 MPa at 3,000 m (9.8 kPa a metre) and the overburden about 22 kPa a metre; splitting at
   p + ν/(1 − ν)(σ_v − p), ν = 0.25 giving a third (29 + (65 − 29)/3 = 41); the slip plane at 45° − φ/2 to the largest squeeze, so
   faults dip 45° + φ/2 where the land is stretched and 45° − φ/2 where it is squeezed (φ about 30°); K = (1 + sin φ)/(1 − sin φ), 3 at
   30°; taper α + β = (μ_b + β)/K (0.45 and 0.1 on the page); D = Δρ g α⁴/4, the fourth power of the arch distance;
   p = ε* ÷ (1/(3K) + 1/(4G)), K = 50 and G = 30 GPa, ε* = a thousandth, giving about 67 MPa. Other ν, pore pressures and stiffnesses
   are made-up cases.
   No link: the tilted trio's up part has a √3 and its turn back is a grid of roots; first motions are signs in four quarters, read
   from a picture; the overburden with closing pores needs e^(−z/L). */
//@nl
const W_r27phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27phys8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* taper: the side push over the upright load at failure inside, K = (1 + sin φ)/(1 − sin φ) */
nl('27·phys8.side',{cite:'the taper technique',mk:()=>({}),
  say:(p,x,nm)=>'sand inside a wedge is everywhere about to slip, its stress circle touching a grip line whose angle has sine '+nm+'; give K, the side push over the upright load, (1 + sin φ)/(1 − sin φ)',
  f:x=>x.p>0&&x.p<x.q?G_r27phys8(qd(qa(Q(1),x),qsub(Q(1),x))):null,
  w:x=>W_r27phys8(qd(qa(Q(1),x),qsub(Q(1),x)),[['the ratio is turned over, as for the side push when the wedge pulls apart',qd(qsub(Q(1),x),qa(Q(1),x))],['the bottom 1 − sin φ is left out',qa(Q(1),x)],['the sine is taken as K',qi(x)],['2 sin φ is put on top in place of 1 + sin φ',qd(qm(Q(2),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'K = (1 + '+qs(x)+') ÷ (1 − '+qs(x)+') = '+r});
/* taper: the top slope a wedge keeps over a base of grip μ_b dipping at β, with K = 3 (grip angle 30°) */
nl('27·phys8.taper',{cite:'the taper technique',mk:()=>pick([{b:Q(0),t:'0, a level base'},{b:Q(1,10),t:'0.1'},{b:Q(1,20),t:'0.05'}]),
  say:(p,x,nm)=>'sand with a grip angle of 30°, so K = 3, is pushed into a wedge over a base of grip '+nm+' whose dip β is '+p.t+'; for small angles the taper is α + β = (μ_b + β)/K: give the top slope α',
  f:(x,p)=>{ if(!(x.p>0)) return null; const a=qsub(qd(qa(x,p.b),Q(3)),p.b); return a.p>0?G_r27phys8(a):null; },
  w:(x,p)=>W_r27phys8(qsub(qd(qa(x,p.b),Q(3)),p.b),[['the whole taper α + β is given, not the top slope',qd(qa(x,p.b),Q(3))],['the climb up the dipping base is left out of the grip',qsub(qd(x,Q(3)),p.b)],['the grip is multiplied by K',qsub(qm(qa(x,p.b),Q(3)),p.b)],['the base’s grip is taken as the top slope',x]]),
  ln:(x,p,r)=>'α = ('+qs(x)+' + '+qs(p.b)+') ÷ 3 − '+qs(p.b)+' = '+r});
/* floating-beam: D = Δρ g α⁴/4, so the stiffness goes as the fourth power of the arch's distance */
nl('27·phys8.stiff',{cite:'the floating-beam technique',mk:()=>({}),
  say:(p,x,nm)=>'the arch beyond one island chain’s moat lies '+nm+' times as far out as the arch beyond another, on the same rock below; since D = Δρ g α⁴/4, give how many times as stiff the first plate is',
  f:x=>x.p>0&&!qe(x,Q(1))?G_r27phys8(qm(qm(x,x),qm(x,x))):null,
  w:x=>W_r27phys8(qm(qm(x,x),qm(x,x)),[['the stiffness is taken to grow as the square of the distance',qm(x,x)],['the stiffness is taken to grow as the cube, as a plate’s thickness does',qm(x,qm(x,x))],['the 4 of the fourth power is taken as a factor',qm(Q(4),x)],['the stiffness is taken to grow as the distance',x]]),
  ln:(x,p,r)=>'D goes as α⁴: ('+qs(x)+')⁴ = '+r});
/* cut-and-weld: the even squeeze inside a ball swelling by a thousandth, p = ε* ÷ (1/(3K) + 1/(4G)), in MPa for K and G in GPa */
nl('27·phys8.misfit',{cite:'the cut-and-weld technique',mk:()=>({G:pick([15,20,30,45])}),
  say:(p,x,nm)=>'a ball of rock deep in the crust warms and would swell by a thousandth in every direction; its bulk stiffness K is '+nm+' GPa and the cooler rock round it has slide stiffness G = '+p.G+' GPa; with p = ε* ÷ (1/(3K) + 1/(4G)), give the even squeeze inside in megapascals',
  f:(x,p)=>x.p>0?G_r27phys8(qi(qa(qi(qm(Q(3),x)),Q(1,4*p.G)))):null,
  w:(x,p)=>W_r27phys8(qi(qa(qi(qm(Q(3),x)),Q(1,4*p.G))),[['the hole’s wall is taken not to give',qm(Q(3),x)],['the ball is taken not to shrink',Q(4*p.G)],['the 3 and the 4 are left out',qi(qa(qi(x),Q(1,p.G)))],['the two stiffnesses are added, not their reciprocals',qa(qm(Q(3),x),Q(4*p.G))]]),
  ln:(x,p,r)=>'p = 1 ÷ (1/(3 × '+qs(x)+') + 1/(4 × '+p.G+')) = '+r});
sd('27·phys8.inputs','27·phys8','grips, sines, ratios and stiffnesses',()=>pick([Q(1,2),Q(1,3),Q(3,5),Q(1,4),Q(9,20),Q(3,5),Q(2),Q(3),Q(3,2),25,50,40,60]));
//@st
const S4_r27phys8=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r27phys8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r27phys8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r27phys8=(a,b)=>qa(a,qn(b));
/* overburden: metres of depth to kilopascals, by the water column where pores drain or the rock column above */
T('27·phys8.column','27·phys8','metres','kilopascals','the overburden technique',
  q=>{ const c=pk([[Q(49,5),'the pore pressure where the pores drain to the surface, the water column, 9.8 kilopascals a metre',Q(22),'the overburden is used'],[Q(22),'the overburden through sand and clay, about 22 kilopascals a metre averaged as in a well 3,000 m deep',Q(49,5),'the water column is used']].filter(c=>{ const v=qm(q.v,c[0]); return nice(v)&&S4_r27phys8(v)&&qf(q.v)>=10&&qf(q.v)<=6000; })); return c?{k:c[0],t:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is a depth in a well; the push there is '+p.t+': find it in kilopascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r27phys8(qm(x,p.k),[[qm(x,p.o),p.ow+' in place of the one asked for'],[qm(x,Q(10)),'the push is taken as 10 kilopascals a metre whatever the rock'],[qd(qm(x,p.k),Q(2)),'the depth is halved, as if the push were averaged down the hole'],[qm(x,qm(p.k,Q(2))),'the rock and the water are both counted']]));
/* overburden: the overburden in megapascals to the pressure that splits the rock, p + ν/(1 − ν)(σ_v − p) (affine, not walked back) */
T('27·phys8.split','27·phys8','megapascals','megapascals','the overburden technique',
  (q,c0)=>{ const P=[10,20,25,29,30,40].filter(p=>qf(q.v)>p+5&&qf(q.v)<=400); const N=[[Q(1,4),'0.25',Q(1,3)],[Q(1,5),'0.2',Q(1,4)],[Q(1,3),'1/3',Q(1,2)]]; const cs=[]; P.forEach(p=>N.forEach(n=>{ const v=qa(Q(p),qm(n[2],M_r27phys8(q.v,Q(p)))); if(nice(v)&&S4_r27phys8(v)) cs.push({p,nu:n[0],t:n[1],r:n[2]}); })); return cs.length?pk(cs):null; },
  p=>'that is the overburden at the foot of a well where the pore pressure is '+p.p+' megapascals; the rock is held from bulging sideways and its narrowing share ν is '+p.t+', so it splits when the mud passes the pore pressure plus ν/(1 − ν) times the grain load: find the splitting pressure in megapascals',
  (p,x)=>qa(Q(p.p),qm(p.r,M_r27phys8(x,Q(p.p)))),
  (p,x)=>V_r27phys8(qa(Q(p.p),qm(p.r,M_r27phys8(x,Q(p.p)))),[[qm(p.r,x),'the pore pressure is left out, the share taken of the whole overburden'],[qa(Q(p.p),qm(p.nu,M_r27phys8(x,Q(p.p)))),'ν is used in place of ν/(1 − ν)'],[qa(Q(p.p),qm(p.r,x)),'the share is taken of the whole overburden, not the grain load'],[x,'the overburden is taken as the splitting pressure']]));
/* upright-squeeze: a grip angle in degrees to a fault's dip, 45° + φ/2 where the land is stretched, 45° − φ/2 where it is squeezed */
T('27·phys8.dip','27·phys8','degrees of angle','degrees of angle','the upright-squeeze technique',
  (q,c0)=>{ if(!(qf(q.v)>=10&&qf(q.v)<=50)||!nice(qd(q.v,Q(2)))) return null; return pk([{s:1,t:'the land is stretched, so the largest squeeze stands upright'},{s:-1,t:'the land is squeezed, so the smallest squeeze stands upright'}]); },
  p=>'that is the grip angle of a rock where '+p.t+'; the slip plane lies at 45° − φ/2 to the largest squeeze: find how steeply the fault dips, in degrees',
  (p,x)=>qa(Q(45),qm(Q(p.s,2),x)),
  (p,x)=>V_r27phys8(qa(Q(45),qm(Q(p.s,2),x)),[[Q(45),'every fault is taken to dip 45°'],[qa(Q(45),qm(Q(-p.s,2),x)),'the dips for stretched and squeezed land are swapped'],[qa(Q(45),qm(Q(p.s),x)),'the whole grip angle is used, not half'],[M_r27phys8(Q(90),x),'the angle to the largest squeeze is taken from upright']]));
//@src
S('27·phys8.s_well','27·phys8','metres','a well’s depth',()=>{ const n=pk([500,1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' logs a well at '+AT()+': it reaches '+n.toLocaleString('en-US')+' metres down.'}; });
S('27·phys8.s_grip','27·phys8','degrees of angle','a rock’s grip angle',()=>{ const n=pk([24,28,30,32,36,40]), w=pk(WHO); return {v:Q(n),story:w+' tests cores of rock at '+AT()+' and finds a grip angle of '+n+' degrees.'}; });
