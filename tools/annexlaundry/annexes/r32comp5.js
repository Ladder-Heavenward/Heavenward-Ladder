/* 32·comp5 How Are Chips Printed, Measured and Counted Good? (computing, rung 32). Techniques: pass-band, pitch-splitting, stamp-copy,
   packed-sphere, oxide-growth, four-contact, good-die.
   Numbers from the page: the half pitch at least k times λ over the lens's reach, k = ½ straight on and ¼ with tilted light or flipped
   openings; side walls halve the pitch and walls on walls quarter it (cores at 80 nm give 40); a soft stamp shrinks about 1 in 100 on
   setting (20 mm comes 0.2 mm short); two metal triangles for every sphere; x² + Ax = Bt for the oxide, and once thick four times the time only doubles the layer; a layer's sheet resistance
   is the resistance of any square of it, so a strip of n squares has n times it; specks at D a square centimetre put DA on a die of
   area A on average (0.5 × 1). The light of 193 nm is the page's; 248 and 365 nm are textbook lamp lines. Lens reaches, oxide
   constants A and B, strip shapes and densities other than the page's are cases, said as cases.
   No link: the packed-sphere sizes D/√3 and (√3 − 3/2)D are not rational; the four-contact rule e^(−πR_A/R_s) + e^(−πR_B/R_s) = 1
   and R_s = πR/ln 2 carry π and logs; the good-die chance e^(−DA) and the die count's π are not rational; crossing beams' period
   λ/(2n sin θ) is exact only at 30° and 90°, where it gives back λ or λ/2 by itself. */
//@nl
const W_r32comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32comp5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* packed-sphere: metal triangles form at the gap centres, two for every sphere */
nl('32·comp5.tri',{cite:'the packed-sphere technique',mk:()=>({}),
  say:(p,x,nm)=>'a single layer of '+nm+' equal spheres, each touching six, is used as a mask and metal is laid through the gaps; give about how many metal triangles it leaves, edges aside',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp5(Q(2*n),[['one triangle is counted for each sphere',n],['one triangle is counted for each touching pair, six to a sphere',6*n],['each gap is counted once for each of its three spheres',3*n]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* good-die: specks at D a square centimetre put DA on a die of area A, on average */
nl('32·comp5.specks',{cite:'the good-die technique',mk:()=>({D:pick([Q(1,2),Q(1,4),Q(1,10),Q(1),Q(1,5),Q(2)])}),
  say:(p,x,nm)=>'specks that spoil a die fall at random, '+qs(p.D)+' a square centimetre on average, and a die has area '+nm+' cm²; give the average number of specks on one die',
  f:(x,p)=>x.p>0?G_r32comp5(qm(x,p.D)):null,
  w:(x,p)=>W_r32comp5(qm(x,p.D),[['the area is divided by the density',qd(x,p.D)],['the density is taken as specks a die',p.D],['the area is squared',qm(qm(x,x),p.D)]]),
  ln:(x,p,r)=>qs(p.D)+' · '+qs(x)+' = '+r});
/* oxide-growth: once the layer is much thicker than A it grows as √(Bt), so k² times the time gives k times the layer */
nl('32·comp5.late',{cite:'the oxide-growth technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'an oxide layer grown on bare silicon by x² + Ax = Bt is '+nm+' μm thick, already much thicker than A, so it grows about as √(Bt); give about its thickness after '+(p.k*p.k)+' times as long in all, in micrometres',
  f:(x,p)=>x.p>0&&x.p<=60*x.q?G_r32comp5(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r32comp5(qm(x,Q(p.k)),[['the layer is taken to grow in proportion to the time',qm(x,Q(p.k*p.k))],['the time ratio is squared, not square-rooted',qm(x,Q(p.k*p.k*p.k*p.k))],['the layer is taken to stop growing',x],['the time is halved, not square-rooted',qm(x,Q(p.k*p.k,2))]]),
  ln:(x,p,r)=>qs(x)+' · √'+(p.k*p.k)+' = '+qs(x)+' · '+p.k+' = '+r});
sd('32·comp5.vals','32·comp5','counts of spheres, areas and hours',()=>pick([pick([6,10,12,20,50,100]),pick([1,2,4,Q(1,2),3]),pick([1,2,3,4])]));
//@st
const ok_r32comp5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const EQ_r32comp5=(a,b)=>a.p*b.q===b.p*a.q;
const V_r32comp5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r32comp5(v)||!nice(v)||EQ_r32comp5(v,r)||o.some(z=>EQ_r32comp5(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pass-band: nanometres of wavelength to nanometres of the finest half pitch, k λ over the lens's reach */
const WH_r32comp5=(p,x)=>V_r32comp5(qd(qm(x,p.k),p.a),[[qd(qm(x,p.k.q===2?Q(1,4):Q(1,2)),p.a),p.k.q===2?'the quarter of tilted light is used, though the light comes straight on':'the half of straight-on light is used, though the light is tilted'],[qm(qm(x,p.k),p.a),'the reach multiplies instead of dividing'],[qm(x,p.k),'the reach is left out'],[qd(x,p.a),'the factor k is left out']]);
T('32·comp5.half','32·comp5','nanometres','nanometres','the pass-band technique',
  q=>{ const c=pk([Q(1,2),Q(3,4),Q(1),Q(5,4),Q(1,4)].flatMap(a=>[{a,k:Q(1,2)},{a,k:Q(1,4)}]).filter(c=>{ const r=qd(qm(q.v,c.k),c.a); return qf(q.v)>=100&&qf(q.v)<=600&&nice(r)&&ok_r32comp5(r)&&WH_r32comp5(c,q.v).length===3; })); return c||null; },
  p=>'that is the wavelength of the light that prints rows of lines through a lens of reach '+qs(p.a)+', taken as a case, with the light '+(p.k.q===2?'straight on, so that speed 0 and both first turnings must pass':'tilted, so that speed 0 and one first turning, a reach apart, need pass')+': find the finest half pitch it prints in nanometres',
  (p,x)=>qd(qm(x,p.k),p.a),WH_r32comp5);
/* pitch-splitting: nanometres of core pitch to nanometres of line pitch, halved by side walls, quartered by walls on walls */
const WP_r32comp5=(p,x)=>V_r32comp5(qd(x,Q(p.s)),[[x,'the pitch of the cores is kept'],[qd(x,Q(p.s===2?4:2)),p.s===2?'the walls are taken as grown on walls':'the second set of walls is forgotten'],[qm(x,Q(2)),'the walls are taken to double the pitch'],[qd(x,Q(3)),'each core is taken to leave three lines']]);
T('32·comp5.walls','32·comp5','nanometres','nanometres','the pitch-splitting technique',
  q=>{ const s=pk([2,4].filter(s=>{ const r=qd(q.v,Q(s)); return qf(q.v)>=20&&qf(q.v)<=800&&nice(r)&&ok_r32comp5(r)&&WP_r32comp5({s},q.v).length===3; })); return s?{s}:null; },
  p=>'that is the pitch of printed cores, coated with a film as thick as a quarter of it and etched flat until only the side walls are left, the cores then removed'+(p.s===4?', and the same done again on the walls':'')+': find the pitch of the lines left in nanometres',
  (p,x)=>qd(x,Q(p.s)),WP_r32comp5);
/* stamp-copy: millimetres of a soft stamp to micrometres it comes short, a shrink of 1 in 100 on setting */
const WS_r32comp5=(p,x)=>V_r32comp5(qm(x,Q(10)),[[qd(x,Q(100)),'the shortfall is left in millimetres'],[qm(x,Q(1000)),'the whole length is turned into micrometres, not the shortfall'],[qm(x,Q(100)),'the shrink is taken as 1 in 10'],[qm(x,Q(1)),'the shrink is taken as 1 in 1000']]);
T('32·comp5.shrink','32·comp5','millimetres','micrometres','the stamp-copy technique',
  q=>{ const r=qm(q.v,Q(10)); return qf(q.v)>=1&&qf(q.v)<=99&&nice(r)&&ok_r32comp5(r)&&WS_r32comp5({},q.v).length===3?{}:null; },
  ()=>'that is a length on a master, cast in liquid silicone rubber that shrinks about 1 part in 100 as it sets: find how far short the stamp’s copy of it comes, in micrometres',
  (p,x)=>qm(x,Q(10)),WS_r32comp5);
/* oxide-growth: micrometres of oxide to hours in steam, t = (x² + Ax)/B with A and B a case */
const OX_r32comp5=[{A:Q(1,2),B:Q(1,4)},{A:Q(1,5),B:Q(1,2)},{A:Q(1,4),B:Q(1,2)},{A:Q(1),B:Q(1,2)}];
const WO_r32comp5=(p,x)=>V_r32comp5(qd(qa(qm(x,x),qm(p.A,x)),p.B),[[qd(qm(p.A,x),p.B),'the layer is taken to grow in proportion to the time however thick'],[qd(qm(x,x),p.B),'A is left out, as if the crossing alone held it back'],[qm(qa(qm(x,x),qm(p.A,x)),p.B),'B multiplies instead of dividing'],[qd(qa(x,p.A),p.B),'the thickness is not squared']]);
T('32·comp5.oxide','32·comp5','micrometres','hours','the oxide-growth technique',
  (q,c)=>{ const o=pk(OX_r32comp5.filter(o=>{ const r=qd(qa(qm(q.v,q.v),qm(o.A,q.v)),o.B); return qf(q.v)>=0.1&&qf(q.v)<=4&&nice(r)&&ok_r32comp5(r)&&qf(r)<=100&&WO_r32comp5(o,q.v).length===3; })); return o?{A:o.A,B:o.B}:null; },
  p=>'that is the thickness of oxide wanted on a bare silicon wafer in a furnace where, as a case, A = '+qs(p.A)+' μm and B = '+qs(p.B)+' square micrometres an hour, the layer growing by x² + Ax = Bt: find the hours it takes',
  (p,x)=>qd(qa(qm(x,x),qm(p.A,x)),p.B),WO_r32comp5);
/* four-contact: ohms of sheet resistance to ohms of a strip n squares long */
const WF_r32comp5=(p,x)=>V_r32comp5(qm(x,p.n),[[qd(x,p.n),'the squares divide instead of multiplying'],[x,'the strip is taken as one square'],[qm(x,qm(p.n,p.n)),'the length and width are each counted as squares'],[qm(x,qa(p.n,Q(1))),'the end contacts are counted as one more square']]);
T('32·comp5.sheet','32·comp5','ohms','ohms','the four-contact technique',
  q=>{ const n=pk([Q(2),Q(3),Q(4),Q(5),Q(10),Q(1,2),Q(3,2)].filter(n=>{ const r=qm(q.v,n); return nice(r)&&ok_r32comp5(r)&&qf(r)<=60000&&WF_r32comp5({n},q.v).length===3; })); return n?{n}:null; },
  p=>'that is a doped layer’s sheet resistance, found from four contacts on its edge; a strip of the layer is '+qs(p.n)+' times as long as it is wide, and every square of it, of any size, has that same resistance end to end: find the strip’s resistance end to end in ohms',
  (p,x)=>qm(x,p.n),WF_r32comp5);
//@src
S('32·comp5.s_light','32·comp5','nanometres','light for printing chips',()=>{ const n=pk([193,248,365,193]), w=pk(WHO); return {v:Q(n),story:w+' sets up a chip printer at '+AT()+' with light of '+n+' nanometres.'}; });
S('32·comp5.s_core','32·comp5','nanometres','printed cores',()=>{ const n=pk([80,120,160,200,240]), w=pk(WHO); return {v:Q(n),story:w+' prints a row of cores at '+AT()+' on a pitch of '+n+' nanometres.'}; });
S('32·comp5.s_master','32·comp5','millimetres','a master for a stamp',()=>{ const n=pk([10,20,25,30,50]), w=pk(WHO); return {v:Q(n),story:w+' measures a channel on a master at '+AT()+': '+n+' mm long.'}; });
S('32·comp5.s_sheet','32·comp5','ohms','a doped test piece',()=>{ const n=pk([20,40,60,80,100,150]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet resistance of a doped test piece at '+AT()+': '+n+' ohms.'}; });
S('32·comp5.s_oxide','32·comp5','micrometres','an oxide layer wanted',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2']]), w=pk(WHO); return {v:n[0],story:w+' is asked for an oxide layer on a bare wafer at '+AT()+': '+n[1]+' micrometres.'}; });
