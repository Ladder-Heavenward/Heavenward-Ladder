/* 21·meas9 How Are the Highest Pressures Measured? (measuring instruments, rung 21). Techniques: seal-and-prop, fixed-ladder,
   diamond-cell, ruby, shock. Numbers only from the page: face over ring 20² over (20² − 8²); the bore stretched round by
   p (b² + a²)/(b² − a²) (b = 3a: 1.25 p); a piston holds the weight over its area; manganin rises about 2.4% a gigapascal
   (0.75 GPa on 100 Ω: 1.80 Ω); the back of a diamond sees (back over point)² less; the ruby line's small-shift slope 0.36 nm a GPa;
   same metal both sides: the matter speed is half the plate's (2.0 to 1.0 km/s); P = ρ₀ U u (copper 8930 kg/m³). Aluminium's
   2.70 g/cm³ is a textbook constant (also on 21·meas8); seal widths, wall ratios, piston areas, coil resistances, diamond sizes
   and shock speeds in links are made-up cases.
   All techniques linked (the ruby's power law, with its 7.665, only by its small-shift slope; the diamond's force over a point
   area carries π, so only the back's share is linked). */
//@st
const B_r21meas9=BigInt, PR_r21meas9=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21meas9={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21meas9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21meas9){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21meas9[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21meas9[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21meas9(Math.round(v.p)), d=B_r21meas9(v.q); if(k>=0) n*=B_r21meas9(10)**B_r21meas9(k); else d*=B_r21meas9(10)**B_r21meas9(-k); if(n%d!==B_r21meas9(0)) continue; const t=n/d; if(t>=B_r21meas9(10)&&t<B_r21meas9(10000)) return true; } return false; };
const V_r21meas9=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas9(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21meas9=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21meas9(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21meas9=(a,b)=>qa(a,qn(b)), gt_r21meas9=(a,b)=>a.p*b.q>b.p*a.q;
/* seal-and-prop: the ring is pressed harder than the fluid by the face over the ring, the squares of the widths */
const EW_r21meas9=(p,x)=>V_r21meas9(qm(x,Q(p.D*p.D,p.D*p.D-p.d*p.d)),[[qm(x,Q(p.D,p.D-p.d)),'the widths are not squared'],[qm(x,Q(p.D*p.D,p.d*p.d)),'the stem’s area is used for the ring'],[x,'the ring is taken to be pressed as hard as the oil'],[qm(x,Q(p.D*p.D-p.d*p.d,p.D*p.D)),'the share is turned over, ring over face']],'gigapascals');
T('21·meas9.seal','21·meas9','gigapascals','gigapascals','the seal-and-prop technique',
  q=>PK_r21meas9([{D:20,d:8},{D:10,d:6},{D:6,d:4},{D:6,d:2},{D:12,d:8},{D:15,d:5}],(p,x)=>qm(x,Q(p.D*p.D,p.D*p.D-p.d*p.d)),EW_r21meas9,'gigapascals',q),
  p=>'that is the pressure of oil on the face of a plug '+p.D+' mm across, which passes its force to a soft ring round a stem '+p.d+' mm across, over the face less the stem: find the pressure on the ring in gigapascals',
  (p,x)=>qm(x,Q(p.D*p.D,p.D*p.D-p.d*p.d)), EW_r21meas9);
/* seal-and-prop: a thick wall is stretched round at its bore by p (b² + a²)/(b² − a²) */
const LW_r21meas9=(p,x)=>V_r21meas9(qm(x,Q(1000*(p.k*p.k+1),p.k*p.k-1)),[[qm(x,Q(1000)),'the bore is taken to be stretched by the pressure alone'],[qm(x,Q(p.k*p.k+1,p.k*p.k-1)),'the gigapascals are left as megapascals'],[qm(x,Q(1000,p.k-1)),'the thin-pipe rule, pressure times radius over thickness, is used']],'megapascals round the wall');
T('21·meas9.wall','21·meas9','gigapascals','megapascals round the wall','the seal-and-prop technique',
  q=>PK_r21meas9([{k:2},{k:3},{k:5},{k:7}],(p,x)=>qm(x,Q(1000*(p.k*p.k+1),p.k*p.k-1)),LW_r21meas9,'megapascals round the wall',q),
  p=>'that is the pressure in a one-piece steel vessel whose outside radius is '+p.k+' times its bore’s; the layer at the bore is stretched round by the pressure times (b² + a²) over (b² − a²), and a gigapascal is a thousand megapascals: find that stretch in megapascals',
  (p,x)=>qm(x,Q(1000*(p.k*p.k+1),p.k*p.k-1)), LW_r21meas9);
/* fixed-ladder: a piston gauge holds the weight over its area; a newton on a square millimetre is a megapascal */
const PW_r21meas9=(p,x)=>V_r21meas9(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the weight is multiplied by the area'],[qd(x,Q(1000*p.A)),'the answer is taken as gigapascals and written in megapascals'],[qd(x,Q(2*p.A)),'the area is counted at both ends of the piston'],[qd(qm(x,Q(1000)),Q(p.A)),'the answer in kilopascals is written as megapascals']],'megapascals');
T('21·meas9.piston','21·meas9','newtons','megapascals','the fixed-ladder technique',
  q=>PK_r21meas9([{A:5},{A:10},{A:20},{A:25},{A:50}],(p,x)=>qd(x,Q(p.A)),PW_r21meas9,'megapascals',q),
  p=>'that is the weight a piston gauge carries on a piston of '+p.A+' square millimetres, turned slowly to free it of rubbing; it holds the pressure at the weight over the area, and a newton on a square millimetre is a megapascal: find the pressure in megapascals',
  (p,x)=>qd(x,Q(p.A)), PW_r21meas9);
/* fixed-ladder: a manganin coil rises 2.4% of itself for each gigapascal (walked back, the share over 2.4% gives the pressure) */
const MW_r21meas9=(p,x)=>V_r21meas9(qm(x,Q(24*p.R,1000)),[[qm(x,Q(24,1000)),'the share is given, the coil’s own resistance forgotten'],[qm(x,Q(24*p.R,100)),'the 2.4% is read as 24%'],[qd(x,Q(24*p.R,1000)),'the pressure is divided by the rise a gigapascal gives'],[qm(x,Q(24*p.R,10000)),'the 2.4% is read as 0.24%'],[qm(x,Q(p.R)),'the percent is left out']],'ohms');
T('21·meas9.coil','21·meas9','gigapascals','ohms','the fixed-ladder technique',
  q=>gt_r21meas9(Q(11),q.v)?PK_r21meas9([{R:50},{R:100},{R:200}],(p,x)=>qm(x,Q(24*p.R,1000)),MW_r21meas9,'ohms',q):null,
  p=>'that is the pressure in a vessel holding a manganin coil of '+p.R+' ohms, whose resistance rises 2.4% of itself for each gigapascal and hardly changes with warmth: find how far its resistance rises, in ohms',
  (p,x)=>qm(x,Q(24*p.R,1000)), MW_r21meas9);
/* diamond-cell: the diamond's large back sees the point's pressure over (back over point)² */
const DW_r21meas9=(p,x)=>V_r21meas9(qd(qm(x,Q(1000)),Q(p.r*p.r)),[[qd(qm(x,Q(1000)),Q(p.r)),'the widths are not squared'],[qm(x,Q(1000)),'the back is taken to see the whole pressure'],[qd(x,Q(p.r*p.r)),'the gigapascals are left as megapascals']],'megapascals');
T('21·meas9.seat','21·meas9','gigapascals','megapascals','the diamond-cell technique',
  q=>PK_r21meas9([{r:10,a:'3',b:'0.3'},{r:12,a:'3.6',b:'0.3'},{r:10,a:'2',b:'0.2'}],(p,x)=>qd(qm(x,Q(1000)),Q(p.r*p.r)),DW_r21meas9,'megapascals',q),
  p=>'that is the pressure on a diamond’s small flat point '+p.b+' mm across; its large flat back is '+p.a+' mm across and carries the same force, so it sees less by the square of the widths’ ratio: find the pressure on the seat in megapascals',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.r*p.r)), DW_r21meas9);
/* ruby: for small shifts the line moves 0.36 nm a gigapascal */
const YW_r21meas9=(p,x)=>V_r21meas9(qm(x,Q(25,9)),[[qm(x,Q(9,25)),'the shift is multiplied by the slope'],[qm(x,Q(5,18)),'the slope is read as 3.6 nm a gigapascal'],[qm(x,Q(250,9)),'the slope is read as 0.036 nm a gigapascal'],[qm(x,Q(5,2)),'the slope is rounded to 0.4 nm a gigapascal'],[x,'the shift in nanometres is read as the pressure']],'gigapascals');
T('21·meas9.ruby','21·meas9','nanometres','gigapascals','the ruby technique',
  q=>gt_r21meas9(Q(31),q.v)?PK_r21meas9([{}],(p,x)=>qm(x,Q(25,9)),YW_r21meas9,'gigapascals',q):null,
  p=>'that is how far a ruby speck’s brightest red line has moved to longer waves in a diamond cell, the zero read at the same temperature; for small shifts the line moves 0.36 nm for each gigapascal: find the pressure in gigapascals',
  (p,x)=>qm(x,Q(25,9)), YW_r21meas9);
/* shock: plate and sample of one metal, the matter behind the front moves at half the plate's speed */
const HW_r21meas9=(p,x)=>V_r21meas9(qd(x,Q(2)),[[x,'the matter is taken to move at the plate’s full speed'],[qd(x,Q(4)),'the half is taken twice'],[qm(x,Q(2)),'the speed is doubled, as for the back face when the shock arrives']],'kilometres a second');
T('21·meas9.half','21·meas9','kilometres a second','kilometres a second','the shock technique',
  q=>PK_r21meas9([{}],(p,x)=>qd(x,Q(2)),HW_r21meas9,'kilometres a second',q),
  p=>'that is the speed of a flat plate that strikes a sample of the same metal square on; the two sides share the blow, so the matter behind the shock moves at half the plate’s speed: find that speed in kilometres a second',
  (p,x)=>qd(x,Q(2)), HW_r21meas9);
/* shock: P = ρ₀ U u; g/cm³ times km/s times km/s is gigapascals */
const SW_r21meas9=(p,x)=>V_r21meas9(qm(qm(x,p.r),Q(p.U)),[[qm(qm(x,p.r),x),'the matter’s speed is used for the shock’s'],[qm(p.r,Q(p.U)),'the matter’s speed is left out'],[qd(qm(qm(x,p.r),Q(p.U)),Q(2)),'the push is halved, as if for energy']],'gigapascals');
T('21·meas9.shock','21·meas9','kilometres a second','gigapascals','the shock technique',
  q=>PK_r21meas9([{s:'copper',r:Q(893,100),U:4},{s:'copper',r:Q(893,100),U:5},{s:'aluminium',r:Q(27,10),U:6},{s:'aluminium',r:Q(27,10),U:8}].filter(p=>gt_r21meas9(Q(p.U),qm(q.v,Q(2)))),(p,x)=>qm(qm(x,p.r),Q(p.U)),SW_r21meas9,'gigapascals',q),
  p=>'that is the speed of the '+p.s+' behind a shock front running at '+p.U+' km/s into '+p.s+' of '+(p.r.p/p.r.q)+' g a cubic centimetre; the push is the momentum given each second, density times shock speed times matter speed, and g/cm³ times (km/s)² is a gigapascal: find the pressure in gigapascals',
  (p,x)=>qm(qm(x,p.r),Q(p.U)), SW_r21meas9);
//@src
S('21·meas9.s_oil','21·meas9','gigapascals','oil in a press',()=>{ const n=pk([1,2]), w=pk(WHO); return {v:Q(n),story:w+' squeezes oil in a thick steel vessel at '+AT()+' to '+n+' gigapascal'+(n===1?'':'s')+'.'}; });
S('21·meas9.s_ruby','21·meas9','nanometres','a ruby line’s shift',()=>{ const n=pk([Q(9,10),Q(9,5),Q(18,5),Q(27,5),Q(36,5),Q(9)]), w=pk(WHO); return {v:n,story:w+' reads a ruby speck’s red line in a diamond cell at '+AT()+': it has moved '+(n.p/n.q)+' nm.'}; });
S('21·meas9.s_cell','21·meas9','gigapascals','a diamond cell’s squeeze',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' squeezes a speck of rock in a diamond cell at '+AT()+' to '+n+' gigapascals.'}; });
S('21·meas9.s_plate','21·meas9','kilometres a second','a flying plate',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' times a flat plate between laser beams at '+AT()+': it flies at '+n+' kilometre'+(n===1?'':'s')+' a second.'}; });
