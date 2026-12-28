/* 16·mech Why Does a Pipe Split Along Its Length? (pumps and fluid machines, rung 16). Techniques: thin-wall, sphere (a ball is best),
   station-wall, water-test, wall-thickness. The thin-wall technique itself (pr/t round, pr/2t along) is already in the live web
   (16·mech.round, .along, .hoop, .across): this file adds the others. Numbers only from the page: a sphere pulled pr/2t every way;
   sea water about 10 kilopascals a metre of depth (ρgd ≈ 1025 × 9.8 × 1000 ≈ 10⁷ Pa at 1000 m, the page's own rounding); a tank proved
   at one and a half times its working pressure; design pressure 1.1 times the working one; t = pr/σ plus rust (2.2 MPa, 300 mm, 138 MPa,
   + 3 mm). Other radii, walls, stresses and rust allowances are made-up cases.
   No link: the water-test's energies need the area under 1/V (logs, rung 17); the station and suit (pr/σ) is the wall-thickness link. */
//@st
const F_r16mech=a=>a.p/a.q;
const SI_r16mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16mech=v=>nice(v)&&SI_r16mech(v);
const V_r16mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16mech(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sphere: sea depth in metres to the pressure across a hull, about 10 kilopascals a metre */
T('16·mech.deep','16·mech','metres','kilopascals across the hull','the sphere technique',
  q=>{ const v=qm(q.v,Q(10)); return F_r16mech(q.v)>=10&&F_r16mech(q.v)<=11000&&OK_r16mech(v)?{}:null; },
  ()=>'that is how deep a sealed hull dives in the sea, with the air inside it at about the pressure of the surface; sea water presses ρgd, about 1025 × 9.8 × the depth, which the page rounds to 10 kilopascals for every metre: find the pressure across the hull in kilopascals',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r16mech(qm(x,Q(10)),[[qm(x,Q(100)),'100 kilopascals, the air’s whole pressure, is taken for every metre'],[x,'one kilopascal is taken for every metre'],[qa(qm(x,Q(10)),Q(100)),'the air’s 100 kilopascals is added, though the air inside pushes back as much'],[qd(x,Q(10)),'the depth is divided by 10, not multiplied']]));
/* sphere: kilopascals across a ball's hull to megapascals of pull in its wall, pr/2t every way (r in m, t in mm gives MPa) */
T('16·mech.ball','16·mech','kilopascals across the hull','megapascals round the wall','the sphere technique',
  q=>{ const c=pk([[1,10],[1,20],[2,25],[1,30],[2,40],[3,50],[1,5]].filter(([r,t])=>OK_r16mech(qd(qm(q.v,Q(r)),Q(2*t))))); return c?{r:c[0],t:c[1]}:null; },
  p=>'that is the pressure across the wall of a hollow steel ball of radius '+p.r+' m with a wall '+p.t+' mm thick; cut it through its middle and the push on the flat cut is held by a ring of wall, so the wall is pulled pr/2t every way: find that pull in megapascals',
  (p,x)=>qd(qm(x,Q(p.r)),Q(2*p.t)),
  (p,x)=>V_r16mech(qd(qm(x,Q(p.r)),Q(2*p.t)),[[qd(qm(x,Q(p.r)),Q(p.t)),'a pipe’s round pull, pr/t, is used for the ball'],[qd(qm(x,Q(p.r)),Q(4*p.t)),'the half is taken twice, as if the ring were two rings'],[qd(qm(x,Q(2*p.r)),Q(p.t)),'the 2 is put on top instead of below']]));
/* water-test: the working pressure to the proof pressure, one and a half times it */
T('16·mech.proof','16·mech','kilopascals','kilopascals','the water-test technique',
  q=>{ const v=qm(q.v,Q(3,2)); return F_r16mech(q.v)>=50&&OK_r16mech(v)?{}:null; },
  ()=>'that is the working pressure of a new tank, which is proved full of water before use, pumped to one and a half times its working pressure: find the test pressure in kilopascals',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r16mech(qm(x,Q(3,2)),[[qm(x,Q(1,2)),'only the extra half is given'],[qm(x,Q(2)),'the test is taken at twice the working pressure'],[qd(x,Q(3,2)),'the working pressure is divided by one and a half']]));
/* wall-thickness: the working pressure to the design pressure, 1.1 times it for surges */
T('16·mech.surge','16·mech','kilopascals','kilopascals','the wall-thickness technique',
  q=>{ const v=qm(q.v,Q(11,10)); return F_r16mech(q.v)>=50&&OK_r16mech(v)?{}:null; },
  ()=>'that is the working pressure in a steel pipe, and its wall is designed for 1.1 times it, to leave room for surges: find the design pressure in kilopascals',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r16mech(qm(x,Q(11,10)),[[qm(x,Q(1,10)),'only the extra tenth is given'],[qa(x,Q(11,10)),'1.1 is added to the pressure'],[qd(x,Q(11,10)),'the pressure is divided by 1.1']]));
/* wall-thickness: the design pressure in kilopascals to the wall to order in mm, p r ÷ σ plus rust (r in mm, σ in MPa: ÷ 1000) */
T('16·mech.wall','16·mech','kilopascals','millimetres','the wall-thickness technique',
  (q,c)=>{ if(F_r16mech(q.v)<100||F_r16mech(q.v)>20000) return null; const o=pk([].concat(...[[100,100],[150,125],[200,100],[300,150],[250,125],[120,120],[300,100],[400,200]].map(([r,s])=>[1,2,3].map(k=>[r,s,k]))).filter(([r,s,k])=>{ const v=qa(qd(qm(q.v,Q(r)),Q(1000*s)),Q(k)); return OK_r16mech(v)&&F_r16mech(v)<=60; })); return o?{r:o[0],s:o[1],k:o[2]}:null; },
  p=>'that is the design pressure inside a steel pipe of radius '+p.r+' mm, whose steel may be pulled '+p.s+' megapascals round the wall with its margin, and '+p.k+' mm more is added for the metal rust will eat: find the wall thickness, the design pressure times the radius over the allowed pull plus the rust, in millimetres (a kilopascal times a millimetre over a megapascal is a thousandth of a millimetre)',
  (p,x)=>qa(qd(qm(x,Q(p.r)),Q(1000*p.s)),Q(p.k)),
  (p,x)=>V_r16mech(qa(qd(qm(x,Q(p.r)),Q(1000*p.s)),Q(p.k)),[[qd(qm(x,Q(p.r)),Q(1000*p.s)),'the metal for rust is left off'],[qa(qd(qm(x,Q(p.r)),Q(2000*p.s)),Q(p.k)),'the pull along the pipe, pr/2t, is used, so the wall comes out half as thick'],[qa(qd(qm(x,Q(2*p.r)),Q(1000*p.s)),Q(p.k)),'the width of the pipe is used in place of its radius'],[qa(qd(qm(x,Q(p.r)),Q(1000*p.s)),Q(2*p.k)),'the rust is added on both faces']]));
//@src
S('16·mech.s_main','16·mech','kilopascals','a water main’s working pressure',()=>{ const n=pk([400,500,600,800,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the working pressure of a new steel water main at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('16·mech.s_dive','16·mech','metres','a deep dive',()=>{ const n=pk([100,200,500,1000,2000,4000]), w=pk(WHO); return {v:Q(n),story:w+' plans a dive for a small research sub at '+AT()+': '+n.toLocaleString('en-US')+' metres down.'}; });
S('16·mech.s_hull','16·mech','kilopascals across the hull','a deep craft’s hull',()=>{ const n=pk([2000,4000,5000,6000,10000]), w=pk(WHO); return {v:Q(n),story:w+' reads the design sheet of a deep diving craft at '+AT()+': its crew ball must hold '+n.toLocaleString('en-US')+' kilopascals across the hull.'}; });
