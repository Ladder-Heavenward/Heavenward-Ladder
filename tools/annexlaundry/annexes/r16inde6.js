/* 16·inde6 How Much Plastic Does an Extruder Screw Push Out? (industrial engineering, rung 16). Techniques: drag, net-flow,
   operating-point, sizing, compounding, blown-film. Numbers only from the page: a channel 50 mm wide and 3 mm deep under a barrel
   speed of 0.18 m/s along it (½ W h V = 13.5 cm³/s); Q = 13.5 − 0.07 ΔP for 3 mm and 27 − 0.56 ΔP for 6 mm, ΔP in MPa; a die line of
   1.56 ΔP; melt at 750 and solid at 950 kg/m³; a feeder topping out at 3 kg a minute and half a minute late (1.5 kg short); a die gap
   of 1.5 mm, blown 2.5 times wider and pulled 20 times faster (0.03 mm). Other widths, depths, speeds, slopes, sheets, rates and ratios
   are made-up cases.
   The operating point is a number link: the screw's and die's slopes are plain numbers per MPa, and the pressure where the lines meet
   is the drag over their sum. */
//@nl
/* operating-point: the screw line Q_d − kΔP meets the die line gΔP at ΔP = Q_d ÷ (k + g) */
nl('16·inde6.meet',{cite:'the operating-point technique',mk:()=>pick([{k:Q(1,10),g:Q(3,2)},{k:Q(1,2),g:Q(3,2)},{k:Q(1,4),g:Q(1)},{k:Q(1,5),g:Q(4,5)},{k:Q(1,2),g:Q(1)},{k:Q(1,4),g:Q(3,4)}]),
  say:(p,x,nm)=>'an extruder screw drags '+nm+' cm³/s and loses '+qs(p.k)+' cm³/s for each MPa of pressure, while its die passes '+qs(p.g)+' cm³/s for each MPa across it; give the pressure, in MPa, where the screw’s line meets the die’s',
  f:(x,p)=>qpos(x)?qd(x,qa(p.k,p.g)):null,
  w:(x,p)=>[['the screw’s loss is left out, as if the die alone set the pressure',qd(x,p.g)],['only the screw’s line is used, run down to no output',qd(x,p.k)],['the drag is multiplied by the slopes, not divided',qm(x,qa(p.k,p.g))]],
  ln:(x,p,r)=>qs(x)+' − '+qs(p.k)+' ΔP = '+qs(p.g)+' ΔP, so ΔP = '+qs(x)+' ÷ ('+qs(p.k)+' + '+qs(p.g)+') = '+r});
sd('16·inde6.drags','16·inde6','dragged flows, in cm³ a second',()=>pick([Q(27,2),8,10,12,16,20,24,27]));
//@st
const SIB_r16inde6={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde6[b]) continue; const [lo,hi]=SIB_r16inde6[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde6=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde6(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde6=x=>x.p/x.q;
/* drag: the barrel's speed along the channel to the dragged flow, the speed added up across the depth, ½ W h V */
const F_r16inde6_drag=(p,x)=>qm(x,Q(p.W*p.h,2)),
  W_r16inde6_drag=(p,x)=>V_r16inde6(F_r16inde6_drag(p,x),'cubic centimetres a second',[[qm(x,Q(p.W*p.h)),'every level is taken to move at the barrel’s speed, so the half is lost'],[qm(x,Q(p.W,2)),'the depth is left out'],[qm(x,Q(p.W*p.h*p.h,2)),'the depth is squared, as if this were the pushed-back flow'],[qm(x,Q(p.W*p.h*1000,2)),'the barrel speed is taken in millimetres a second as it stands in metres a second']]);
T('16·inde6.drag','16·inde6','metres a second','cubic centimetres a second','the drag technique',
  q=>N_r16inde6(q.v)>=0.01&&N_r16inde6(q.v)<=2?C_r16inde6([[50,3],[40,2],[60,4],[50,2],[60,3],[80,5]].map(([W,h])=>({W,h})),F_r16inde6_drag,W_r16inde6_drag,'cubic centimetres a second',q):null,
  p=>'that is the barrel’s speed along the metering channel of an extruder screw, a channel '+p.W+' mm wide and '+p.h+' mm deep; the melt’s speed falls evenly from the barrel’s at the top to nothing on the screw, and the flow is that speed added up across the depth: find the dragged flow in cubic centimetres a second',
  F_r16inde6_drag,W_r16inde6_drag);
/* net-flow: the die's pressure rise to the screw's output, the drag less the flow pushed back */
const NF_r16inde6=[{d:Q(27,2),k:Q(7,100),t:'in a channel 3 mm deep',o:[Q(27),Q(14,25)],ow:'the 6 mm channel’s line is used'},{d:Q(27),k:Q(14,25),t:'in a channel 6 mm deep',o:[Q(27),Q(7,50)],ow:'the pushed-back flow is taken to double with the depth, not to grow eight times'},
  {d:Q(20),k:Q(1,10),t:'in another screw’s channel'},{d:Q(30),k:Q(1,5),t:'in another screw’s channel'},{d:Q(16),k:Q(1,4),t:'in another screw’s channel'},{d:Q(24),k:Q(1,2),t:'in another screw’s channel'},{d:Q(12),k:Q(1,10),t:'in another screw’s channel'}];
const F_r16inde6_net=(p,x)=>qa(p.d,qn(qm(p.k,x))),
  W_r16inde6_net=(p,x)=>V_r16inde6(F_r16inde6_net(p,x),'cubic centimetres a second',[[p.d,'the drag alone is taken as the output'],[qa(p.d,qm(p.k,x)),'the pushed-back flow is added'],...(p.o?[[qa(p.o[0],qn(qm(p.o[1],x))),p.ow]]:[]),[qm(p.k,x),'the flow pushed back is given for the output']]);
T('16·inde6.net','16·inde6','megapascals','cubic centimetres a second','the net-flow technique',
  (q,c)=>N_r16inde6(q.v)>=1&&N_r16inde6(q.v)<=50?C_r16inde6(NF_r16inde6,F_r16inde6_net,W_r16inde6_net,'cubic centimetres a second',q):null,
  p=>'that is the pressure rise a die needs along an extruder’s metering zone; '+p.t+', the screw drags '+String(N_r16inde6(p.d))+' cm³/s and the pressure pushes '+String(N_r16inde6(p.k))+' cm³/s back for each MPa: find the output in cubic centimetres a second',
  F_r16inde6_net,W_r16inde6_net);
/* drag and net-flow lead on: a flow of melt to the plastic out in some hours, at the melt's 750 kg a cubic metre */
const F_r16inde6_melt=(p,x)=>qm(x,Q(27*p.T,10)),
  W_r16inde6_melt=(p,x)=>V_r16inde6(F_r16inde6_melt(p,x),'kilograms',[[qm(x,Q(342*p.T,100)),'the solid’s 950 kg a cubic metre is used for the melt'],[qm(x,Q(45*p.T,1000)),'an hour is taken as 60 seconds'],[qm(x,Q(2700*p.T)),'750 kg a cubic metre is taken as 750 grams a cubic centimetre'],[qm(x,Q(3*p.T,4)),'the seconds in an hour are forgotten'],[qm(x,Q(27,10)),'one hour is counted, whatever the running time']]);
T('16·inde6.melt','16·inde6','cubic centimetres a second','kilograms','the operating-point technique',
  q=>N_r16inde6(q.v)>=0.5&&N_r16inde6(q.v)<=200?C_r16inde6([1,2,4,8,10].map(T=>({T})),F_r16inde6_melt,W_r16inde6_melt,'kilograms',q):null,
  p=>'that is the melt an extruder pushes out at its operating point, melt being 750 kg a cubic metre; it runs for '+p.T+' hour'+(p.T===1?'':'s')+': find the plastic out, in kilograms',
  F_r16inde6_melt,W_r16inde6_melt);
/* sizing: the puller's speed to the plastic an hour, speed times cross-section times the solid's density */
const SZ_r16inde6=[{w:Q(1),t:2},{w:Q(1,2),t:2},{w:Q(1),t:4},{w:Q(2),t:1},{w:Q(1,2),t:4},{w:Q(1),t:1},{w:Q(1,2),t:1}];
const F_r16inde6_size=(p,x)=>qm(x,qm(p.w,Q(3600*950*p.t,1000))),
  W_r16inde6_size=(p,x)=>V_r16inde6(F_r16inde6_size(p,x),'kilograms',[[qm(x,qm(p.w,Q(3600*750*p.t,1000))),'the melt’s 750 kg a cubic metre is used for the solid sheet'],[qm(x,qm(p.w,Q(60*950*p.t,1000))),'an hour is taken as 60 seconds'],[qm(x,qm(p.w,Q(950*p.t,1000))),'the metres a second are not turned into an hour'],[qm(x,qm(p.w,Q(3600*950*p.t))),'the thickness is not turned into metres'],[qm(x,Q(3600*950*p.t,1000)),'the width is left out']]);
T('16·inde6.size','16·inde6','metres a second','kilograms','the sizing technique',
  q=>N_r16inde6(q.v)>=0.005&&N_r16inde6(q.v)<=2?C_r16inde6(SZ_r16inde6,F_r16inde6_size,W_r16inde6_size,'kilograms',q):null,
  p=>'that is the speed a puller draws a solid sheet '+String(N_r16inde6(p.w))+' m wide and '+p.t+' mm thick from an extruder, the plastic being 950 kg a cubic metre; the output is the puller’s speed times the cross-section times the density: find the plastic it takes in an hour, in kilograms',
  F_r16inde6_size,W_r16inde6_size);
/* compounding: a feeder's lag to the filler short, the area between the wanted and the late ramp once both have topped out */
const F_r16inde6_lag=(p,x)=>qm(x,qd(p.R,Q(60))),
  W_r16inde6_lag=(p,x)=>V_r16inde6(F_r16inde6_lag(p,x),'kilograms',[[qm(x,qd(p.R,Q(120))),'the area between the ramps is taken as a triangle, half the real band'],[qm(x,p.R),'the seconds are not turned into minutes'],[qm(qm(x,qd(p.R,Q(60))),Q(2)),'the gap is counted at both ends of the ramp']]);
T('16·inde6.lag','16·inde6','seconds','kilograms','the compounding technique',
  q=>N_r16inde6(q.v)>=1&&N_r16inde6(q.v)<=120?C_r16inde6([Q(3),Q(2),Q(4),Q(6),Q(3,2)].map(R=>({R})),F_r16inde6_lag,W_r16inde6_lag,'kilograms',q):null,
  p=>'that is how late a talc feeder starts at start-up; its rate should ramp up with the polymer’s to '+String(N_r16inde6(p.R))+' kg a minute, and it ramps the same way but late, so the talc short is the area between the two ramps: find it in kilograms',
  F_r16inde6_lag,W_r16inde6_lag);
/* blown-film: the die's gap to the film, the gap over the widening times the pull-out */
const F_r16inde6_film=(p,x)=>qd(qm(x,Q(1000)),qm(p.B,Q(p.D))),
  W_r16inde6_film=(p,x)=>V_r16inde6(F_r16inde6_film(p,x),'micrometres',[[qd(qm(x,Q(1000)),p.B),'the film is taken as the gap over the widening alone'],[qd(qm(x,Q(1000)),Q(p.D)),'the widening is left out'],[qd(qm(x,Q(1000)),qa(p.B,Q(p.D))),'the widening and the pull-out are added, not multiplied'],[qd(x,qm(p.B,Q(p.D))),'the gap’s millimetres are not turned into micrometres']]);
T('16·inde6.film','16·inde6','millimetres','micrometres','the blown-film technique',
  q=>N_r16inde6(q.v)>=0.2&&N_r16inde6(q.v)<=5?C_r16inde6([[Q(5,2),20],[Q(2),25],[Q(3),20],[Q(2),20],[Q(5,2),16],[Q(3),10]].map(([B,D])=>({B,D})),F_r16inde6_film,W_r16inde6_film,'micrometres',q):null,
  p=>'that is the gap of a film blowing ring die; the bubble is blown '+String(N_r16inde6(p.B))+' times wider than the die and pulled '+p.D+' times faster than the melt leaves it: find the film’s thickness in micrometres',
  F_r16inde6_film,W_r16inde6_film);
//@src
S('16·inde6.s_screw','16·inde6','metres a second','a screw’s barrel speed',()=>{ const c=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(2,5),'0.4']]), w=pk(WHO); return {v:c[0],story:w+' works out at '+AT()+' that an extruder’s barrel slides along its screw’s channel at '+c[1]+' metres a second.'}; });
S('16·inde6.s_die','16·inde6','megapascals','a die’s pressure',()=>{ const n=pk([10,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge before an extruder’s die at '+AT()+': the pressure rises '+n+' megapascals along the metering zone.'}; });
S('16·inde6.s_gap','16·inde6','millimetres','a film die’s gap',()=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' sets the gap of a film blowing ring die at '+AT()+' to '+c[1]+' mm.'}; });
S('16·inde6.s_pull','16·inde6','metres a second','a puller’s speed',()=>{ const c=pk([[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,25),'0.04'],[Q(1,50),'0.02']]), w=pk(WHO); return {v:c[0],story:w+' sets the puller of a sheet line at '+AT()+' to draw '+c[1]+' metres a second.'}; });
S('16·inde6.s_lag','16·inde6','seconds','a late feeder',()=>{ const n=pk([15,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' watches a compounding line start up at '+AT()+': the talc feeder starts '+n+' seconds after the polymer’s.'}; });
