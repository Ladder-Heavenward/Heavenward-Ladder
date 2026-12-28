/* 17·inde2 How Much Force Squeezes Metal Through a Die? (industrial engineering, rung 17). Techniques: shrink-ratio, billet-or-die,
   drawing, rim-and-blow, press-sizing. Numbers only from the page: ram force = pressure × billet face (0.025 m²); wall drag = half
   the flow stress × skin area (0.56 m round, 0.7 m long); each die keeps about 3/4 of the section, wire speeds up by each die's ratio
   (8 mm rod to 2 mm wire, 16 times); rim pressure = σ(1 + w/t) (9 mm wide, 3 mm thick); a hammer brings m g h (1000 kg, 1.5 m);
   ram area = force ÷ 25 MPa, pump power = 25 MPa × area × ram speed (10 mm/s). Aluminium 40 MPa and steel 100 MPa flow stresses.
   Other faces, lengths and ratios are cases.
   No link: the shrink-ratio pressure σ ln R and σ(0.8 + 1.5 ln R) are never rational for a rational ratio, so the shrink-ratio
   link takes the pressure as given and finds the ram force. The oil's stored energy (0.8 m³ ÷ 64) gives 5 figures. */
//@nl
const W3_r17inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* drawing: the fewest dies, each keeping a share of the section, for a whole shrink of nm */
nl('17·inde2.dies',{cite:'the drawing technique',mk:()=>pick([{s:Q(1,4),k:Q(3,4)},{s:Q(1,3),k:Q(2,3)},{s:Q(2,5),k:Q(3,5)}]),
  say:(p,x,nm)=>'a rod’s section must shrink '+nm+' times, and each die takes '+qs(p.s)+' of the section that reaches it; give the fewest dies',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(2),x)||qlt(Q(1000),x)) return null; let n=0, v=Q(1); while(qlt(v,x)&&n<40){ v=qd(v,p.k); n++; } return n>=2?Q(n):null; },
  w:(x,p)=>{ let n=0, v=Q(1); while(qlt(v,x)&&n<40){ v=qd(v,p.k); n++; } const sh=qd(qsub(Q(1),qd(Q(1),x)),p.s); return W3_r17inde2(Q(n),[['the log is rounded down, so the last die is left out',n-1],['the shares are added, as if each die took a share of the first section',Math.ceil(sh.p/sh.q)],['one die is added for the rod itself',n+1],['the shrink is divided by the die’s ratio, not its log',Math.ceil((x.p/x.q)*(p.k.p/p.k.q))]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log '+qs(qd(Q(1),p.k))+', rounded up = '+r});
sd('17·inde2.counts','17·inde2','shrink ratios',()=>pick([4,9,16,16,25,40,64,100]));
//@st
const OK_r17inde2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17inde2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17inde2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17inde2=(r,u,c)=>OK_r17inde2(r,u)&&V_r17inde2(r,u,c).length>=3;
/* shrink-ratio: megapascals on the ram to kilonewtons of ram force, pressure × the billet's face */
T('17·inde2.ram','17·inde2','megapascals','kilonewtons','the shrink-ratio technique',
  q=>{ if(!(q.v.p>0)) return null; const A=pk([Q(1,40),Q(1,50),Q(1,20),Q(1,10)].filter(A=>qf(q.v)<=1000&&G_r17inde2(qm(q.v,qm(A,Q(1000))),'kilonewtons',[[qm(q.v,A),''],[qm(q.v,Q(5,8)),''],[qm(q.v,qm(A,Q(1000000))),''],[qd(q.v,qm(A,Q(1000))),'']]))); return A?{A}:null; },
  p=>'that is the pressure a ram must put on a billet to push it through an extrusion die, and the billet’s face is '+qs(p.A)+' m²: find the ram force, in kilonewtons',
  (p,x)=>qm(x,qm(p.A,Q(1000))),
  (p,x)=>V_r17inde2(qm(x,qm(p.A,Q(1000))),'kilonewtons',[[qm(x,p.A),'megapascals times square metres is taken as kilonewtons, not meganewtons'],[qm(x,Q(5,8)),'the shape’s section, 625 mm², is used for the billet’s face'],[qm(x,qm(p.A,Q(1000000))),'meganewtons are taken as millions of kilonewtons'],[qd(x,qm(p.A,Q(1000))),'the pressure is divided by the face']]));
/* billet-or-die: megapascals of flow stress to kilonewtons of wall drag, half the flow stress × the skin's area */
T('17·inde2.drag','17·inde2','megapascals','kilonewtons','the billet-or-die technique',
  q=>{ if(!(q.v.p>0)) return null; const C=pk([[Q(14,25),Q(7,10)],[Q(14,25),Q(1,2)],[Q(1,2),Q(1,2)],[Q(3,5),Q(1)],[Q(1,2),Q(4,5)]].filter(([C,L])=>qf(q.v)<=200&&G_r17inde2(qm(q.v,qm(qm(C,L),Q(500))),'kilonewtons',[[qm(q.v,qm(qm(C,L),Q(1000))),''],[qm(q.v,qm(qm(C,L),Q(250))),''],[qm(q.v,Q(25,2)),''],[qm(q.v,qm(qm(C,L),Q(1,2))),'']]))); return C?{C:C[0],L:C[1]}:null; },
  p=>'that is the flow stress of a hot billet pushed along its container toward a fixed die; its skin, '+qs(p.C)+' m round and '+qs(p.L)+' m long, sticks and shears at half the flow stress: find the wall drag at the start, in kilonewtons',
  (p,x)=>qm(x,qm(qm(p.C,p.L),Q(500))),
  (p,x)=>V_r17inde2(qm(x,qm(qm(p.C,p.L),Q(500))),'kilonewtons',[[qm(x,qm(qm(p.C,p.L),Q(1000))),'the skin is taken to shear at the whole flow stress'],[qm(x,qm(qm(p.C,p.L),Q(250))),'the drag is averaged over the stroke, though it peaks at the start'],[qm(x,Q(25,2)),'the billet’s face is used for the skin'],[qm(x,qm(qm(p.C,p.L),Q(1,2))),'megapascals times square metres is taken as kilonewtons']]));
/* drawing: metres a second of wire leaving the last die to the rod's speed going in, over the section ratio (D/d)² */
T('17·inde2.capstan','17·inde2','metres a second','metres a second','the drawing technique',
  q=>{ if(!(q.v.p>0)) return null; const C=pk([[8,2],[6,2],[8,4],[6,3],[9,3],[10,5]].filter(([D,d])=>qf(q.v)<=100&&G_r17inde2(qd(q.v,Q(D*D,d*d)),'metres a second',[[qd(q.v,Q(D,d)),''],[qm(q.v,Q(D*D,d*d)),''],[qd(q.v,Q(2*D*D,d*d)),''],[qd(q.v,Q(D-d)),'']]))); return C?{D:C[0],d:C[1]}:null; },
  p=>'that is the speed of copper wire '+p.d+' mm across leaving a row of drawing dies fed with rod '+p.D+' mm across; the metre’s volume is kept, so the wire runs faster by the shrink in section: find the rod’s speed going in, in metres a second',
  (p,x)=>qd(x,Q(p.D*p.D,p.d*p.d)),
  (p,x)=>V_r17inde2(qd(x,Q(p.D*p.D,p.d*p.d)),'metres a second',[[qd(x,Q(p.D,p.d)),'the diameters’ ratio is used, not the sections’'],[qm(x,Q(p.D*p.D,p.d*p.d)),'the rod is taken to run faster than the wire'],[qd(x,Q(2*p.D*p.D,p.d*p.d)),'the shrink is counted twice'],[qd(x,Q(p.D-p.d)),'the diameters’ difference is used']]));
/* rim-and-blow: megapascals of flow stress to megapascals at the cavity's edge, σ(1 + w/t) */
T('17·inde2.rim','17·inde2','megapascals','megapascals','the rim-and-blow technique',
  q=>{ if(!(q.v.p>0)) return null; const C=pk([[9,3],[6,3],[6,2],[8,2],[10,5],[4,2],[12,3]].filter(([w,t])=>qf(q.v)<=250&&G_r17inde2(qm(q.v,Q(t+w,t)),'megapascals',[[qm(q.v,Q(w,t)),''],[qm(q.v,Q(w+t,w)),''],[qa(q.v,Q(w,t)),''],[qm(q.v,Q(2*w+t,t)),'']]))); return C?{w:C[0],t:C[1]}:null; },
  p=>'that is the flow stress of hot metal squeezed between closed dies whose rim gap is '+p.t+' mm thick and '+p.w+' mm wide; sticking to both faces, the pressure climbs across the rim by the flow stress times the width over the gap: find the pressure at the cavity’s edge, in megapascals',
  (p,x)=>qm(x,Q(p.t+p.w,p.t)),
  (p,x)=>V_r17inde2(qm(x,Q(p.t+p.w,p.t)),'megapascals',[[qm(x,Q(p.w,p.t)),'the flow stress at the rim’s outer edge is left out'],[qm(x,Q(p.w+p.t,p.w)),'the width and the gap are swapped'],[qa(x,Q(p.w,p.t)),'the ratio is added to the stress, not multiplied'],[qm(x,Q(2*p.w+p.t,p.t)),'the climb is counted from both faces']]));
/* rim-and-blow: kilograms of hammer ram to kilojoules a blow, m × 9.8 × h */
T('17·inde2.hammer','17·inde2','kilograms','kilojoules','the rim-and-blow technique',
  q=>{ if(!(q.v.p>0)) return null; const h=pk([Q(1),Q(3,2),Q(2),Q(1,2)].filter(h=>qf(q.v)<=5000&&G_r17inde2(qm(q.v,qm(h,Q(49,5000))),'kilojoules',[[qm(q.v,qm(h,Q(1,1000))),''],[qm(q.v,qm(h,Q(49,10000))),''],[qm(q.v,qm(h,Q(49,500))),''],[qm(q.v,Q(49,5000)),'']]))); return h?{h}:null; },
  p=>'that is the ram of a drop hammer, lifted '+qs(p.h)+' m before each blow, with gravity 9.8 newtons a kilogram: find the energy each blow brings, in kilojoules',
  (p,x)=>qm(x,qm(p.h,Q(49,5000))),
  (p,x)=>V_r17inde2(qm(x,qm(p.h,Q(49,5000))),'kilojoules',[[qm(x,qm(p.h,Q(1,1000))),'gravity is left out, kilograms taken as newtons'],[qm(x,qm(p.h,Q(49,10000))),'the blow is taken as a triangle, half the energy'],[qm(x,qm(p.h,Q(49,500))),'the height is counted up and down again'],[qm(x,Q(49,5000)),'the height is left out']]));
/* press-sizing: kilonewtons of peak force with margin to square centimetres of main ram at 25 MPa (a kilonewton over a megapascal is 10 cm²) */
T('17·inde2.area','17·inde2','kilonewtons','square centimetres','the press-sizing technique',
  q=>q.v.p>0&&qf(q.v)<=20000&&G_r17inde2(qm(q.v,Q(2,5)),'square centimetres',[[qd(q.v,Q(25)),''],[qm(q.v,Q(4)),''],[qm(q.v,Q(1,5)),''],[qm(q.v,Q(25)),'']])?{}:null,
  ()=>'that is the force a press’s main ram must give, margin included, and its pumps work at 25 MPa, the force being the pressure times the ram’s area: find the ram’s area, in square centimetres',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V_r17inde2(qm(x,Q(2,5)),'square centimetres',[[qd(x,Q(25)),'kilonewtons over megapascals is taken as square centimetres, not tens of them'],[qm(x,Q(4)),'the pressure is taken as 2.5 MPa'],[qm(x,Q(1,5)),'the area is halved, as if the two side cylinders shared the pressing force'],[qm(x,Q(25)),'the force is multiplied by the pressure']]));
/* press-sizing: square metres of main ram to kilowatts of pump power, 25 MPa × area × ram speed */
T('17·inde2.pump','17·inde2','square metres','kilowatts','the press-sizing technique',
  q=>{ if(!(q.v.p>0)) return null; const v=pk([10,5,20,4].filter(v=>qf(q.v)<=4&&G_r17inde2(qm(q.v,Q(25*v)),'kilowatts',[[qm(q.v,Q(25000*v)),''],[qm(q.v,Q(v)),''],[qd(qm(q.v,Q(25*v)),Q(2)),''],[qm(q.v,Q(25*v*40)),'']]))); return v?{v}:null; },
  p=>'that is the area of a press’s main ram, its pumps working at 25 MPa and moving it at '+p.v+' mm/s, the flow being the speed times the area: find the pumps’ power, pressure times flow, in kilowatts',
  (p,x)=>qm(x,Q(25*p.v)),
  (p,x)=>V_r17inde2(qm(x,Q(25*p.v)),'kilowatts',[[qm(x,Q(25000*p.v)),'the speed is used in mm/s as if it were m/s'],[qm(x,Q(p.v)),'the pressure is left out'],[qd(qm(x,Q(25*p.v)),Q(2)),'the power is halved, as for a triangle under pressure against volume'],[qm(x,Q(25*p.v*40)),'the shape’s exit speed is used for the ram’s, forty times faster']]));
//@src
S('17·inde2.s_flow','17·inde2','megapascals','hot metal’s flow stress',()=>{ const m=pk([['aluminium at about 480 °C',40],['steel at about 1150 °C',100]]), w=pk(WHO); return {v:Q(m[1]),story:w+' looks up the flow stress of '+m[0]+' at '+AT()+': about '+m[1]+' megapascals.'}; });
S('17·inde2.s_ram','17·inde2','kilograms','a drop hammer’s ram',()=>{ const n=pk([250,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the ram of a drop hammer at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
