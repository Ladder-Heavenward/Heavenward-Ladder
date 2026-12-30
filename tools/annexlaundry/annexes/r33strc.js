/* 33·strc Why Do Corners Crack? (structural, rung 33). Techniques: round-shaft, corner-stress, grid-corner, round-hole, stress-axes,
   bent-beam, finite-element, fatigue. Already in the live web: the number link 33·strc.cut (I = bh³/12), the law 33·strc.sag and the
   station 33·strc.ahole (shear 2τ|cos θ| round a hole), so those are not linked again.
   Numbers only from the page: φ = (R² − r²)/2 in a round shaft; φ ∝ r^(π/α) at a corner of opening α; the grid's corner reading grows
   by 2^(1/3) at each halving of the gap (so by 2 over three halvings); a round hole doubles a sliding sheet's stress and triples a
   stretched sheet's; the greatest pull from a symmetric stress grid; σ = Eε with steel at 200 GPa (2 m, 1 cm², 10 kN: 100 MPa, 1 mm);
   the sag grows as the fourth power of the span; pieces of stiffness k in a row each stretch F/k; σ = σ_f(2N)^(−0.1).
   Other loads, lengths and sizes are cases. */
//@nl
const W_r33strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* corner-stress: a corner of opening α degrees has the shape φ = r^(π/α) sin(πθ/α); its power is 180/α */
const CW_r33strc=x=>{ const r=qd(Q(180),x); return [r,W_r33strc(r,[['the angle over π is used, the power turned upside down',qd(x,Q(180))],['the stress’s power, one less, is given',qsub(r,Q(1))],['a full turn, 2π, is put on top in place of π',qd(Q(360),x)],['half a turn too few: π/2 on top',qd(Q(90),x)]])]; };
nl('33·strc.corner',{cite:'the corner-stress technique',mk:()=>({}),
  say:(p,x,nm)=>'steel fills a wedge whose corner opens '+nm+' degrees, and near the tip the stress potential is a balanced function that is 0 on both faces; give the power of the distance it goes as, π/α',
  f:x=>{ const n=wh(x); if(!n||n<10||n>360) return null; const [r,w]=CW_r33strc(x); return r.q<=12&&w.length===3?r:null; },
  w:x=>CW_r33strc(x)[1],
  ln:(x,p,r)=>'π/α = 180/'+qs(x)+' = '+r});
/* grid-corner: next to an inside corner of 3π/2 the reading grows by 2^(1/3) each halving, so by 2 every three halvings */
nl('33·strc.halving',{cite:'the grid-corner technique',mk:()=>({k:pick([3,6])}),
  say:(p,x,nm)=>'a grid reads the stress next to the inside corner of an L-shaped bar as '+nm+'; give the reading after the gap is halved '+p.k+' more times',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k===3?2:4)):null,
  w:(x,p)=>W_r33strc(qm(x,Q(p.k===3?2:4)),[['the reading is taken to settle, as it does away from the corner',x],['each halving is taken to double the reading',qm(x,Q(Math.pow(2,p.k)))],['the finer grid is taken to shrink the reading',qd(x,Q(p.k===3?2:4))]]),
  ln:(x,p,r)=>qs(x)+' × (2^(1/3))^'+p.k+' = '+qs(x)+' × '+(p.k===3?2:4)+' = '+r});
/* round-shaft: φ = (R² − r²)/2, so at the centre R²/2 */
nl('33·strc.round',{cite:'the round-shaft technique',mk:()=>({}),
  say:(p,x,nm)=>'a round shaft of radius '+nm+' is twisted, its stress potential obeying Δφ = −2 inside and φ = 0 on the edge; give φ at the centre',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(x,x),Q(2)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r33strc(qd(qm(x,x),Q(2)),[['the half is left off',qm(x,x)],['the shear at the skin, R, is given',x],['the radius is halved before squaring',qd(qm(x,x),Q(4))]]),
  ln:(x,p,r)=>'φ(0) = R²/2 = '+qs(x)+'²/2 = '+r});
sd('33·strc.cases','33·strc','corner angles in degrees, grid readings and radii',()=>pick([pick([60,90,120,135,240,270,300,360]),pick([1,2,3,4,5,6,8,10])]));
//@st
const B_r33strc={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0],pascals:[-3,9],newtons:[-6,9]};
const OK_r33strc=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const m=/^([a-z]+)/.exec(String(u||'')); if(!m) return false;
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B_r33strc[b]) continue; const [lo,hi]=B_r33strc[b];
    for(let E=-9;E<=9;E+=3){ if(E<lo||E>hi) continue; const k=e-E+1, T=BigInt(10); let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r33strc=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33strc(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bent-beam (stress): kilonewtons on a rod of A square centimetres to megapascals, 10 kN on 1 cm² being 100 MPa */
const PW_r33strc=(x,A)=>V_r33strc(qm(x,Q(10,A)),'megapascals',[[qd(x,Q(A)),'the kilonewtons a square centimetre are taken as megapascals, ten times too few'],[qm(x,Q(1000,A)),'the square centimetres are taken as square millimetres'],[qm(x,Q(10*A)),'the pull is multiplied by the area'],[qm(x,Q(5,A)),'the pull is shared between the rod’s two ends']]);
T('33·strc.pull','33·strc','kilonewtons','megapascals','the bent-beam technique',
  q=>{ const A=pk([1,2,4,5,10].filter(A=>{ const r=qm(q.v,Q(10,A)); return OK_r33strc(r,'megapascals')&&qf(r)<=400&&PW_r33strc(q.v,A).length===3; })); return A?{A}:null; },
  p=>'that pull acts along a steel rod '+p.A+' square centimetre'+(p.A===1?'':'s')+' across, and the stress is the push per area across a cut, a megapascal being a newton a square millimetre: find the stress in megapascals',
  (p,x)=>qm(x,Q(10,p.A)),
  (p,x)=>PW_r33strc(x,p.A));
/* bent-beam (strain): megapascals in a steel rod of L metres to its stretch in millimetres, ΔL = σL/E with E = 200 GPa */
const SW_r33strc=(x,L)=>V_r33strc(qm(x,Q(L,200)),'millimetres',[[qd(x,Q(200)),'the strain, in thousandths, is given as the stretch'],[qm(x,Q(L,400)),'the stretch is shared between the two ends'],[qm(x,Q(L,20)),'the 200 GPa is taken as 20 GPa, a nought dropped'],[qd(x,Q(200*L)),'the length divides instead of multiplying']]);
T('33·strc.stretch','33·strc','megapascals','millimetres','the bent-beam technique',
  q=>{ const L=pk([2,3,4,5].filter(L=>{ const r=qm(q.v,Q(L,200)); return qf(q.v)<=400&&OK_r33strc(r,'millimetres')&&SW_r33strc(q.v,L).length===3; })); return L?{L}:null; },
  p=>'that is the stress in a steel rod '+p.L+' m long, and while the steel springs back σ = Eε, with E about 200 GPa, the strain ε being the stretch per unit of length: find how far the rod stretches in millimetres',
  (p,x)=>qm(x,Q(p.L,200)),
  (p,x)=>SW_r33strc(x,p.L));
/* round-hole: the far stress to the peak beside a round hole, twice for a sheet that slides, three times for one stretched */
const HW_r33strc=(x,k)=>V_r33strc(qm(x,Q(k)),'megapascals',[[x,'the hole is taken to change nothing'],[qm(x,Q(5-k)),k===2?'the factor 3 of a stretched sheet is used for a sliding one':'the factor 2 of a sliding sheet is used for a stretched one'],[qd(x,Q(k)),'the hole is taken to ease the stress, as if less steel carried less'],[qm(x,Q(2*k)),'both sides of the hole are added']]);
T('33·strc.peak','33·strc','megapascals','megapascals','the round-hole technique',
  q=>{ const k=pk([2,3].filter(k=>qf(q.v)<=300&&OK_r33strc(qm(q.v,Q(k)),'megapascals')&&HW_r33strc(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the stress far from a round hole in a wide sheet '+(p.k===2?'that slides along itself, a shear':'that is stretched, a pull')+'; '+(p.k===2?'a round hole doubles a sliding sheet’s stress beside it':'the measured factor at a round hole in a stretched sheet is 3')+', whatever its size: find the greatest stress at the hole’s edge in megapascals',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>HW_r33strc(x,p.k));
/* stress-axes: a shear τ with straight stresses c + d and c − d gives the greatest pull c + √(d² + τ²) (cases where the root is whole) */
const AW_r33strc=(x,c,d,R)=>V_r33strc(Q(c+R),'megapascals',[[qa(Q(c+d),x),'the shear is added to the larger straight stress'],[Q(R),'the middle stress c is left out'],[Q(c+d),'the larger straight stress is taken, as if the shear changed nothing'],[qa(Q(c),x),'the shear alone is taken as the swing about the middle']]);
T('33·strc.axes','33·strc','megapascals','megapascals','the stress-axes technique',
  (q,c)=>{ const t=q.v.q===1?q.v.p:null; if(!t||t>200) return null; const ds=[]; for(let d=1;d<=150;d++){ const R=Math.round(Math.sqrt(d*d+t*t)); if(R*R===d*d+t*t) ds.push([d,R]); } const g=pk(ds); if(!g) return null; const [d,R]=g, m=pk([d,d+10,2*d,d+50]);
    return OK_r33strc(Q(m+R),'megapascals')&&AW_r33strc(q.v,m,d,R).length===3?{c:m,d,R}:null; },
  p=>'that is the shear τ at a point of a sheet whose straight stresses are '+(p.c+p.d)+' megapascals across and '+(p.c-p.d)+' megapascals up, the stress grid symmetric; its axes carry no shear, and the greatest pull is the middle stress plus √(half the difference² + τ²): find it in megapascals',
  (p,x)=>Q(p.c+p.R),
  (p,x)=>AW_r33strc(x,p.c,p.d,p.R),{par:1});
/* bent-beam (span): millimetres of sag to the sag of a span k times as long, k⁴ */
const GW_r33strc=(x,k)=>V_r33strc(qm(x,qm(qm(k,k),qm(k,k))),'millimetres',[[qm(x,k),'the sag is taken to grow as the span'],[qm(x,qm(k,k)),'the span is squared, as for the bending moment alone'],[qm(x,qm(k,qm(k,k))),'the span is cubed, as in the depth rule for I']]);
T('33·strc.span','33·strc','millimetres','millimetres','the bent-beam technique',
  q=>{ const k=pk([Q(2),Q(3,2),Q(1,2)].filter(k=>{ const r=qm(q.v,qm(qm(k,k),qm(k,k))); return qf(q.v)<=100&&OK_r33strc(r,'millimetres')&&qf(r)<=1000&&GW_r33strc(q.v,k).length===3; })); return k?{k}:null; },
  p=>'that is how far an evenly loaded beam sags at the middle; the same beam under the same load per metre over a span '+qs(p.k)+' times as long sags (5/384)wL⁴/(EI): find the new sag in millimetres',
  (p,x)=>qm(x,qm(qm(p.k,p.k),qm(p.k,p.k))),
  (p,x)=>GW_r33strc(x,p.k));
/* finite-element: kilonewtons pulling the end of n pieces in a row, each of stiffness k kN/mm, to the end's move nF/k */
const EW_r33strc=(x,n,k)=>V_r33strc(qm(x,Q(n,k)),'millimetres',[[qd(x,Q(k)),'only the last piece is counted'],[qd(x,Q(n*k)),'the pieces are taken side by side, sharing the pull'],[qm(x,Q(n+1,k)),'the wall is counted as one more piece'],[qm(x,Q(n,2*k)),'each piece is taken to carry half the pull']]);
T('33·strc.pieces','33·strc','kilonewtons','millimetres','the finite-element technique',
  q=>{ const g=pk([[2,10],[2,20],[3,10],[4,20],[4,50],[5,100]].filter(([n,k])=>OK_r33strc(qm(q.v,Q(n,k)),'millimetres')&&EW_r33strc(q.v,n,k).length===3)); return g?{n:g[0],k:g[1]}:null; },
  p=>'that pull acts at the free end of a bar fixed at a wall and split into '+p.n+' equal pieces in a row, each pushing back with stiffness '+p.k+' kN per millimetre, k = EA/ℓ; each piece stretches F/k: find how far the free end moves in millimetres',
  (p,x)=>qm(x,Q(p.n,p.k)),
  (p,x)=>EW_r33strc(x,p.n,p.k));
/* fatigue: the strength σ_f to the stress a part survives for N cycles, σ_f(2N)^(−0.1); 2N = 2¹⁰ halves it, 2N = 10¹⁰ divides by 10 */
const FW_r33strc=(x,k)=>V_r33strc(qd(x,Q(k)),'megapascals',[[qm(x,Q(k)),'the minus sign on the power is lost'],[qd(x,Q(k*k)),'the power is taken as −0.2'],[x,'the stress is taken not to fall with the cycles'],[qd(x,Q(2*k)),'the 2 in 2N is put outside the power']]);
T('33·strc.fatigue','33·strc','megapascals','megapascals','the fatigue technique',
  q=>{ const k=pk([2,10].filter(k=>qf(q.v)<=3000&&OK_r33strc(qd(q.v,Q(k)),'megapascals')&&FW_r33strc(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the stress σ_f of a steel’s fatigue line, σ = σ_f(2N)^(−0.1); a part is to last '+(p.k===2?'512 cycles, so 2N is 2 to the power 10':'five thousand million cycles, so 2N is 10 to the power 10')+': find the stress it can take at each cycle, in megapascals',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>FW_r33strc(x,p.k));
//@src
S('33·strc.s_rod','33·strc','kilonewtons','a pull on a steel rod',()=>{ const n=pk([5,10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' hangs a load from a steel rod at '+AT()+': it pulls with '+n+' kilonewtons.'}; });
S('33·strc.s_shear','33·strc','megapascals','a sheet in shear',()=>{ const n=pk([20,40,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads a gauge on a steel sheet at '+AT()+': it carries a shear of '+n+' megapascals far from any hole.'}; });
