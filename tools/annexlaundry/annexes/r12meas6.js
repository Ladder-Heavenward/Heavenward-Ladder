/* 12·meas6 How Do You Test Insulation, Earthing and Parts? (measuring instruments, rung 12). Techniques: insulation-tester,
   time-reading, continuity, loop-test, fall-of-voltage, LCR. Numbers only from the page: the tester shows voltage over current; insulation
   and a surface path side by side, R·S/(R + S); the time ratio, ten minutes over one (1200 over 400); resistance halving for each 10
   degrees warmer; half of C·V² (0.2 μF at 1000 V); copper 0.0172 Ω for a metre of one square millimetre; leads zeroed at 0.18 Ω; a crossed
   ring reads a quarter of the two wires' sum; the loop's sag over the test current, the current the loaded voltage over the resistor;
   the fault current the supply over the loop; the middle spike at 62 per cent of the way; the quality figure, opposition over wire
   resistance (62.8 over 2.5). Other microamps, surface paths, capacitances, areas, test resistors and supplies are made-up cases.
   No link: the reversing current's (forward − reversed) ÷ (2 × current) needs two readings at once; the LCR size from the opposition
   needs 2π; the open-clips subtraction would need a new unit (picofarads) with no way out. */
//@nl
const D_r12meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* time-reading: the time ratio, the reading after ten minutes over the reading after one */
nl('12·meas6.ratio',{cite:'the time-reading technique',mk:()=>({a:pick([100,200,250,400,500])}),
  say:(p,x,nm)=>'an insulation tester held on a motor’s windings reads '+p.a+' megohms after one minute and '+nm+' megohms after ten; give the time ratio',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(p.a))) return null; const r=qd(x,Q(p.a)); return sm(r)&&!qe(r,Q(1))?r:null; },
  w:(x,p)=>D_r12meas6(qd(x,Q(p.a)),[['the ratio is turned over',qd(Q(p.a),x)],['the readings are taken one from the other',qa(x,Q(-p.a))],['the ratio is divided by the ten minutes as well',qd(x,Q(10*p.a))],['the ratio is taken over the nine minutes between',qd(x,Q(9*p.a))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.a+' = '+r});
/* LCR: a coil's quality figure, its opposition over its wire's resistance */
nl('12·meas6.quality',{cite:'the LCR technique',mk:()=>pick([{r:Q(2),t:'2'},{r:Q(5,2),t:'2.5'},{r:Q(4),t:'4'},{r:Q(5),t:'5'}]),
  say:(p,x,nm)=>'an LCR meter finds a coil’s opposition at its rate to be '+nm+' ohms, and the coil’s wire resists '+p.t+' ohms; give the quality figure it shows beside the size',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,p.r); return sm(r)&&!qlt(r,Q(2))?r:null; },
  w:(x,p)=>D_r12meas6(qd(x,p.r),[['the capacitor’s loss figure is taken, resistance over opposition',qd(p.r,x)],['the resistance is taken off the opposition',qa(x,qm(p.r,Q(-1)))],['the opposition is multiplied by the resistance',qm(x,p.r)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('12·meas6.counts','12·meas6','readings in megohms and ohms',()=>pick([400,500,600,800,1000,1200,20,25,50,60,100]));
//@st
const OK_r12meas6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas6=a=>a.p/a.q;
/* insulation-tester: the voltage it applies to the insulation's resistance, over a current of k microamps */
T('12·meas6.tester','12·meas6','volts','ohms','the insulation-tester technique',
  q=>{ const v=F_r12meas6(q.v); if(v<50||v>5000) return null; const k=pk([1,2,4,5,10].filter(k=>OK_r12meas6(qm(q.v,Q(1000000,k)),'ohms'))); return k?{k}:null; },
  p=>'that is the voltage an insulation tester actually puts across a winding’s insulation, and the current it reads is '+p.k+' microamp'+(p.k===1?'':'s')+'; it shows their ratio: find the insulation’s resistance, in ohms',
  (p,x)=>qm(x,Q(1000000,p.k)),
  (p,x)=>V_r12meas6(qm(x,Q(1000000,p.k)),'ohms',[[qm(x,Q(1000,p.k)),'the microamps are taken as milliamps'],[qm(x,Q(1,p.k)),'the microamps are taken as amps'],[qm(x,Q(p.k,1000000)),'the voltage is multiplied by the current'],[qm(x,Q(10000000,p.k)),'a microamp is taken as a tenth of a millionth of an amp']]));
/* insulation-tester: the insulation proper to the reading with no guard, a surface path of 1/k of it side by side */
T('12·meas6.guard','12·meas6','ohms','ohms','the insulation-tester technique',
  q=>{ if(F_r12meas6(q.v)<1000) return null; const k=pk([[1,'the same resistance as'],[3,'a third of the resistance of'],[4,'a quarter of the resistance of'],[9,'a ninth of the resistance of']].filter(k=>OK_r12meas6(qm(q.v,Q(1,k[0]+1)),'ohms'))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the resistance of a motor winding’s insulation proper, and current also creeps across its dusty terminal block along a surface path with '+p.t+' the insulation; with no guard the two are read side by side, their product over their sum: find the reading with no guard, in ohms',
  (p,x)=>qm(x,Q(1,p.k+1)),
  (p,x)=>V_r12meas6(qm(x,Q(1,p.k+1)),'ohms',[[qm(x,Q(p.k+1,p.k)),'the two are added as if in a row'],[x,'the creeping current is taken to count only with a guard'],[qm(x,Q(1,p.k)),'only the surface path is read'],[qm(x,Q(1,p.k+2)),'the surface path is counted twice']]));
/* time-reading: a reading at T °C put back to 20 °C, the resistance halving for each 10 degrees warmer */
T('12·meas6.warm','12·meas6','ohms','ohms','the time-reading technique',
  q=>{ const c=pk([[30,Q(2)],[40,Q(4)],[10,Q(1,2)],[50,Q(8)]].filter(c=>OK_r12meas6(qm(q.v,c[1]),'ohms'))); return c?{T:c[0],k:c[1]}:null; },
  p=>'that is an insulation reading taken at '+p.T+' °C, and the working rule takes insulation’s resistance to halve for each 10 degrees warmer: find the reading put back to 20 °C, in ohms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r12meas6(qm(x,p.k),'ohms',[[qd(x,p.k),'the correction is made the wrong way'],[qm(x,Q(p.T,20)),'the reading is scaled by the ratio of the temperatures'],[x,'the reading is compared with no correction'],[qm(x,qm(p.k,p.k)),'each 10 degrees is taken to halve it twice']]));
/* time-reading: the test voltage to the energy left on the part, half of C·V² */
T('12·meas6.drain','12·meas6','volts','joules','the time-reading technique',
  (q,c)=>{ const v=F_r12meas6(q.v); if(v<50||v>5000) return null; const C=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1']].filter(C=>OK_r12meas6(qm(qm(C[0],Q(1,2000000)),qm(q.v,q.v)),'joules'))); return C?{C:C[0],t:C[1]}:null; },
  p=>'that is the voltage held across a motor’s windings and frame, which act as a capacitor of '+p.t+' μF; when the test ends the charge left holds half of C times V squared: find the energy to be drained, in joules',
  (p,x)=>qm(qm(p.C,Q(1,2000000)),qm(x,x)),
  (p,x)=>V_r12meas6(qm(qm(p.C,Q(1,2000000)),qm(x,x)),'joules',[[qm(qm(p.C,Q(1,1000000)),qm(x,x)),'the half is left off'],[qm(qm(p.C,Q(1,2000000)),x),'the voltage is not squared'],[qm(qm(p.C,Q(1,2000)),qm(x,x)),'the microfarads are taken as millifarads']]));
/* continuity: a copper wire's length to its resistance, 0.0172 Ω for a metre of one square millimetre */
T('12·meas6.wire','12·meas6','metres','ohms','the continuity technique',
  q=>{ if(F_r12meas6(q.v)>200) return null; const a=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(5,2),'2.5'],[Q(4),'4'],[Q(6),'6']].filter(a=>OK_r12meas6(qd(qm(q.v,Q(172,10000)),a[0]),'ohms'))); return a?{A:a[0],t:a[1]}:null; },
  p=>'that is the length of an earth bonding wire of copper '+p.t+' mm² in area, and copper one metre long and one square millimetre across resists 0.0172 Ω: find the resistance to expect, in ohms',
  (p,x)=>qd(qm(x,Q(172,10000)),p.A),
  (p,x)=>V_r12meas6(qd(qm(x,Q(172,10000)),p.A),'ohms',[[qm(qm(x,Q(172,10000)),p.A),'the area is multiplied in, not divided'],[qd(qm(x,Q(172,1000)),p.A),'the copper’s figure is read a place out'],[qd(qm(x,Q(344,10000)),p.A),'the wire is counted there and back']]));
/* continuity: a reading to the wire's own resistance, the zeroed leads taken off */
T('12·meas6.zero','12·meas6','ohms','ohms','the continuity technique',
  (q,c)=>{ const v=F_r12meas6(q.v); if(v>50) return null; const z=pk([[Q(18,100),'0.18'],[Q(12,100),'0.12'],[Q(1,4),'0.25']].filter(z=>v>2*F_r12meas6(z[0])&&OK_r12meas6(qa(q.v,qm(z[0],Q(-1))),'ohms'))); return z?{z:z[0],t:z[1]}:null; },
  p=>'that is what a continuity tester reads across an earth bonding wire, the mean of the current one way and the other; its leads clipped together read '+p.t+' Ω: find the wire’s own resistance, in ohms',
  (p,x)=>qa(x,qm(p.z,Q(-1))),
  (p,x)=>V_r12meas6(qa(x,qm(p.z,Q(-1))),'ohms',[[x,'the leads are left in the reading'],[qa(x,p.z),'the leads are added, not taken off'],[qa(x,qm(p.z,Q(-2))),'the zero is taken off twice, once for each lead']]),{par:1});
/* continuity: a ring's wires end to end (live and neutral the same) to the reading at every socket once the ends are crossed */
T('12·meas6.ring','12·meas6','ohms','ohms','the continuity technique',
  q=>F_r12meas6(q.v)<=5&&OK_r12meas6(qm(q.v,Q(1,2)),'ohms')?{}:null,
  ()=>'that is the end-to-end resistance of each of a ring’s live and neutral wires, the two the same; their ends are crossed, live’s first to neutral’s second, and the reading between live and neutral at every socket is a quarter of the two wires’ sum: find that reading, in ohms',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r12meas6(qm(x,Q(1,2)),'ohms',[[qm(x,Q(1,4)),'the quarter is taken of one wire, not of the two'],[qm(x,Q(2)),'the two wires are added end to end'],[x,'one route round the ring is taken as the reading']]));
/* loop-test: the supply's sag when a resistor is joined to the loop's resistance, sag over the test current */
T('12·meas6.loop','12·meas6','volts','ohms','the loop-test technique',
  q=>{ const v=F_r12meas6(q.v); if(v>40) return null; const c=pk([[220,11],[225,9],[224,14],[230,23],[200,10]].filter(c=>OK_r12meas6(qd(q.v,Q(c[0],c[1])),'ohms'))); return c?{V:c[0],R:c[1],I:Q(c[0],c[1])}:null; },
  p=>'that is how far the voltage at a socket sags when a loop tester joins '+(p.R===11?'an ':'a ')+p.R+' Ω resistor from live to earth for a moment, reading '+p.V+' V while loaded; the test current is the loaded voltage over the resistor, and the loop’s resistance is the sag over that current: find it in ohms',
  (p,x)=>qd(x,p.I),
  (p,x)=>V_r12meas6(qd(x,p.I),'ohms',[[qd(x,Q(p.R)),'the sag is divided by the resistor, not by the current'],[qm(x,p.I),'the sag is multiplied by the current'],[qd(x,Q(p.V)),'the sag is divided by the loaded voltage']]));
/* loop-test: the loop's resistance to the current a fault would draw, the supply over the loop */
T('12·meas6.fault','12·meas6','ohms','amps','the loop-test technique',
  q=>{ const v=F_r12meas6(q.v); if(v>5) return null; const V=pk([230,240].filter(V=>OK_r12meas6(qd(Q(V),q.v),'amps'))); return V?{V}:null; },
  p=>'that is the resistance of a fault loop read at a socket, where the supply is '+p.V+' V: find the current a fault from live to earth would draw, in amps',
  (p,x)=>qd(Q(p.V),x),
  (p,x)=>V_r12meas6(qd(Q(p.V),x),'amps',[[qm(Q(p.V),x),'the supply is multiplied by the loop'],[qd(x,Q(p.V)),'the loop is put over the supply'],[qd(Q(p.V),qm(x,Q(2))),'the loop is counted twice, out and back']]));
/* fall-of-voltage: the far spike's distance to where the middle spike is read, 62 per cent of the way */
T('12·meas6.spike','12·meas6','metres','metres','the fall-of-voltage technique',
  q=>{ const v=F_r12meas6(q.v); return v>=10&&v<=200&&OK_r12meas6(qm(q.v,Q(31,50)),'metres')?{}:null; },
  ()=>'that is how far from an earth rod the far spike of an earth tester goes in, and for soil the same all through the middle spike is read at 62 per cent of the way from the rod: find its distance from the rod, in metres',
  (p,x)=>qm(x,Q(31,50)),
  (p,x)=>V_r12meas6(qm(x,Q(31,50)),'metres',[[qm(x,Q(1,2)),'the spike is put halfway'],[qm(x,Q(19,50)),'the 62 per cent is measured from the far spike'],[qm(x,Q(1,10)),'the tenth either side is taken as the place to read']]));
//@src
S('12·meas6.s_loopr','12·meas6','ohms','a fault loop reading',()=>{ const c=pk([['0.4',Q(2,5)],['0.5',Q(1,2)],['0.6',Q(3,5)],['0.8',Q(4,5)],['1.2',Q(6,5)]]), w=pk(WHO); return {v:c[1],story:w+' reads a fault loop at a kitchen socket at '+AT()+': '+c[0]+' ohms.'}; });
S('12·meas6.s_ins','12·meas6','ohms','an insulation reading',()=>{ const n=pk([100,200,400,500,600,1000]), w=pk(WHO); return {v:Q(n*1000000),story:w+' reads the insulation of a motor’s windings at '+AT()+': '+n.toLocaleString('en-US')+' megohms.'}; });
S('12·meas6.s_test','12·meas6','volts','an insulation test',()=>{ const n=pk([250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' sets an insulation tester to '+n.toLocaleString('en-US')+' V to test a rewound pump motor at '+AT()+'.'}; });
S('12·meas6.s_bond','12·meas6','metres','a bonding wire',()=>{ const n=pk([10,12,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' measures an earth bonding wire from the main terminal to a metal sink at '+AT()+': '+n+' metres.'}; });
S('12·meas6.s_sag','12·meas6','volts','a live loop test',()=>{ const n=pk([10,11,12,14,15,16]), w=pk(WHO); return {v:Q(n),story:w+' plugs a loop tester into a socket at '+AT()+': the voltage sags by '+n+' V when its resistor is joined.'}; });
