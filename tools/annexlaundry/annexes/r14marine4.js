/* 14·marine4 How Is a Craft Powered Under Water? (boats and ships, rung 14). Techniques: one-atmosphere, compensated, thruster,
   umbilical-power, tether-manager, dive-budget, runaway. Numbers only from the page: wall = push × radius ÷ strength × 1.5 (60 MPa,
   0.2 m, 830 MPa); oil squeezed about 4 percent at 600 bar and 1.3 percent more from 20 °C to 2 °C; thrust as the turns squared;
   copper 0.017 ohms a metre of one square millimetre, there and back, 16 mm², 6.4 ohms; most power V²/(4R), heat I²R; cable 20 N a
   metre in water; drag half of 1025 × speed² × width × 1.2 (0.5 m/s, 0.035 m and 0.025 m); dive loads as power times hours (3 kW
   for 9.5 h, 6 kW for 4 h), three tenths kept in reserve, 0.25 kg of diesel a kilowatt-hour. Other radii, strengths, sections,
   resistances, cable weights, speeds and widths are made-up cases.
   No link: the runaway technique compares the heat made with the heat lost, read off a table, and computes no amount. */
//@st
const PS_r14marine4=u=>{ const BS={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); if(!m) return null; for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['centi',-2],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS[b]&&w!=='centi') return {e,lo:BS[b][0],hi:BS[b][1]}; } return null; };
const OK_r14marine4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const P=PS_r14marine4(u); if(!P) return !!nice(v);
  for(const E of [9,6,3,0,-3,-6,-9]){ if(E<P.lo||E>P.hi) continue; const k=P.e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r14marine4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14marine4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r14marine4=a=>a.p/a.q;
/* one-atmosphere: megapascals of sea push to the wall a dry tube needs, push × radius ÷ strength × 1.5 */
T('14·marine4.wall','14·marine4','megapascals','millimetres','the one-atmosphere technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>120) return null; const c=pk([[200,600],[100,500],[150,450],[200,800],[250,750]].filter(([r,s])=>OK_r14marine4(qm(q.v,Q(3*r,2*s)),'millimetres'))); return c?{r:c[0],s:c[1]}:null; },
  p=>'that is the sea’s push on a tube that keeps a battery dry at the push of air; the tube is '+p.r+' mm in radius, of a metal good to '+p.s+' megapascals, and its wall must be the push times the radius over the strength, times a safety factor of 1.5: find the wall’s thickness in millimetres',
  (p,x)=>qm(x,Q(3*p.r,2*p.s)),
  (p,x)=>V_r14marine4(qm(x,Q(3*p.r,2*p.s)),'millimetres',[[qm(x,Q(p.r,p.s)),'the safety factor is left out'],[qm(x,Q(3*p.r,p.s)),'the diameter is used for the radius'],[qm(x,Q(p.r,3*p.s/2)),'the safety factor divides instead of multiplies'],[qm(x,Q(2*p.s,3*p.r)),'the radius and the strength are turned over']]));
/* compensated: litres of oil to the stroke the compensator must take up, by the squeeze and the cold */
T('14·marine4.oil','14·marine4','litres','litres','the compensated technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>500) return null; const c=pk([[Q(1,25),'the squeeze of 600 bar, about 4 percent'],[Q(13,1000),'cooling from 20 °C on deck to 2 °C in the deep, about 1.3 percent'],[Q(53,1000),'the squeeze of 600 bar, about 4 percent, and the cooling from 20 °C to 2 °C, about 1.3 percent more']].filter(c=>OK_r14marine4(qm(q.v,c[0]),'litres')&&V_r14marine4(qm(q.v,c[0]),'litres',[[qm(q.v,qm(c[0],Q(10))),''],[qm(q.v,qd(c[0],Q(10))),''],[qm(q.v,qa(Q(1),qn(c[0]))),''],[qm(q.v,Q(1,25)),''],[qm(q.v,Q(13,1000)),'']]).length===3)); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is the oil filling a battery box held at the sea’s push by a compensator; the compensator must have room for the oil’s shrinking under '+p.t+': find the stroke it needs, in litres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r14marine4(qm(x,p.k),'litres',[[qm(x,qm(p.k,Q(10))),'the percent is read as tenths'],[qm(x,qd(p.k,Q(10))),'the percent is read as thousandths'],[qm(x,qa(Q(1),qn(p.k))),'the oil left is given, not the shrinking'],[qm(x,Q(1,25)),'only the squeeze is counted'],[qm(x,Q(13,1000)),'only the cold is counted']]));
/* thruster: newtons of thrust to the thrust at k times the turns, as the turns squared */
T('14·marine4.thrust','14·marine4','newtons','newtons','the thruster technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([Q(2),Q(3,2),Q(1,2),Q(3),Q(4,3)].filter(k=>OK_r14marine4(qm(q.v,qm(k,k)),'newtons')&&V_r14marine4(qm(q.v,qm(k,k)),'newtons',[[qm(q.v,k),''],[qd(q.v,qm(k,k)),''],[qm(q.v,qm(k,Q(2))),''],[qd(q.v,k),'']]).length===3)); return k?{k}:null; },
  p=>'that is the thrust of an underwater thruster, a brushless motor turning a propeller in a duct; its thrust grows as its turns squared: find the thrust at '+({'2':'twice','3':'three times','1/2':'half'}[qs(p.k)]||qs(p.k)+' times')+' the turns, in newtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r14marine4(qm(x,qm(p.k,p.k)),'newtons',[[qm(x,p.k),'the thrust is taken to grow as the turns'],[qd(x,qm(p.k,p.k)),'the square divides the thrust'],[qm(x,qm(p.k,Q(2))),'the turns are doubled, not squared'],[qd(x,p.k),'the turns divide the thrust']]));
/* umbilical-power: metres of umbilical to ohms of copper there and back, 0.017 × twice the length ÷ section */
T('14·marine4.ohms','14·marine4','metres','ohms','the umbilical-power technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>20000) return null; const a=pk([16,10,25,20,35].filter(a=>OK_r14marine4(qm(q.v,Q(17,500*a)),'ohms'))); return a?{a}:null; },
  p=>'that is the length of an umbilical; its copper runs there and back, '+p.a+' square millimetres in section, and copper gives 0.017 ohms for each metre of one square millimetre: find the resistance there and back, in ohms',
  (p,x)=>qm(x,Q(17,500*p.a)),
  (p,x)=>V_r14marine4(qm(x,Q(17,500*p.a)),'ohms',[[qm(x,Q(17,1000*p.a)),'the copper is counted one way only'],[qm(x,Q(17*p.a,500)),'the section multiplies instead of divides'],[qm(x,Q(2,p.a)),'the 0.017 for copper is left out'],[qm(x,Q(17,1000)),'the section is left out and one way counted']]));
/* umbilical-power: volts sent to the most power that can arrive, V² ÷ 4R */
T('14·marine4.most','14·marine4','volts','watts','the umbilical-power technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>10000) return null; const R=pk([[Q(4),'4'],[Q(5),'5'],[Q(8),'8'],[Q(10),'10'],[Q(32,5),'6.4']].filter(R=>OK_r14marine4(qd(qm(q.v,q.v),qm(Q(4),R[0])),'watts'))); return R?{R:R[0],t:R[1]}:null; },
  p=>'that is the push sent down an umbilical of '+p.t+' ohms there and back; the power arriving, the push times the current less the current squared times the resistance, is greatest when the current is the push over twice the resistance, and is then the push squared over four times the resistance: find that most power in watts',
  (p,x)=>qd(qm(x,x),qm(Q(4),p.R)),
  (p,x)=>V_r14marine4(qd(qm(x,x),qm(Q(4),p.R)),'watts',[[qd(qm(x,x),p.R),'the 4 is left out'],[qd(qm(x,x),qm(Q(2),p.R)),'the power sent at that current is given, not the power arriving'],[qd(x,qm(Q(4),p.R)),'the push is not squared'],[qd(qm(x,x),qm(Q(4),qm(p.R,p.R))),'the resistance is squared too']]));
/* umbilical-power: amps down the cable to the watts of heat in its copper, I²R */
T('14·marine4.heat','14·marine4','amps','watts','the umbilical-power technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>200) return null; const R=pk([[Q(4),'4'],[Q(5),'5'],[Q(8),'8'],[Q(10),'10'],[Q(32,5),'6.4']].filter(R=>OK_r14marine4(qm(qm(q.v,q.v),R[0]),'watts'))); return R?{R:R[0],t:R[1]}:null; },
  p=>'that is the current down an umbilical of '+p.t+' ohms there and back; the heat lost in its copper is the current squared times the resistance: find that heat in watts',
  (p,x)=>qm(qm(x,x),p.R),
  (p,x)=>V_r14marine4(qm(qm(x,x),p.R),'watts',[[qm(x,p.R),'the current is not squared'],[qd(qm(x,x),p.R),'the resistance divides'],[qm(qm(x,x),qd(p.R,Q(2))),'only one way of the copper is counted'],[qm(x,qm(p.R,p.R)),'the resistance is squared, not the current']]));
/* tether-manager: metres of armoured cable to its own weight in water at the top */
T('14·marine4.hang','14·marine4','metres','newtons','the tether-manager technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>10000) return null; const c=pk([[20,'an armoured umbilical'],[8,'a lighter armoured cable'],[12,'a slimmer umbilical']].filter(c=>OK_r14marine4(qm(q.v,Q(c[0])),'newtons'))); return c?{w:c[0],t:c[1]}:null; },
  p=>'that is the length of '+p.t+' hanging from a ship and weighing '+p.w+' newtons a metre in water; the top holds the weight in water of all that hangs: find the cable’s own weight at the top, in newtons',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V_r14marine4(qm(x,Q(p.w)),'newtons',[[qm(x,Q(p.w,2)),'only half the length is taken to hang'],[qd(x,Q(p.w)),'the length is divided by the weight a metre'],[qm(x,Q(2*p.w)),'the cable is counted there and back, as its copper is'],[qm(x,Q(p.w,10)),'the weight a metre is taken in tens']]));
/* tether-manager: metres of cable in a current to newtons of drag, half of 1025 × speed² × width × 1.2 on each metre */
T('14·marine4.drag','14·marine4','metres','newtons','the tether-manager technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>10000) return null; const c=pk([[Q(1,2),Q(7,200),'0.5','0.035'],[Q(1,2),Q(1,40),'0.5','0.025'],[Q(1),Q(1,50),'1','0.02'],[Q(1),Q(1,25),'1','0.04'],[Q(1,2),Q(1,25),'0.5','0.04']].filter(c=>OK_r14marine4(qm(q.v,qm(Q(615),qm(qm(c[0],c[0]),c[1]))),'newtons'))); return c?{v:c[0],d:c[1],vt:c[2],dt:c[3]}:null; },
  p=>'that is the length of a cable '+p.dt+' m wide across a current of '+p.vt+' m/s; the water pushes on each metre with half its density, 1025 kilograms a cubic metre, times the speed squared times the width, times a figure of 1.2: find the drag on the whole length, in newtons',
  (p,x)=>qm(x,qm(Q(615),qm(qm(p.v,p.v),p.d))),
  (p,x)=>V_r14marine4(qm(x,qm(Q(615),qm(qm(p.v,p.v),p.d))),'newtons',[[qm(x,qm(Q(615),qm(p.v,p.d))),'the speed is not squared'],[qm(x,qm(Q(1230),qm(qm(p.v,p.v),p.d))),'the half is left out'],[qm(x,qm(Q(1025,2),qm(qm(p.v,p.v),p.d))),'the figure of 1.2 is left out'],[qm(Q(615),qm(qm(p.v,p.v),p.d)),'one metre’s drag is given, not the whole length’s']]));
/* dive-budget: kilowatts of a load to its kilowatt-hours on one dive */
T('14·marine4.load','14·marine4','kilowatts','kilowatt-hours','the dive-budget technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>500) return null; const h=pk([[Q(19,2),'9.5'],[Q(4),'4'],[Q(6),'6'],[Q(3,2),'1.5'],[Q(8),'8']].filter(h=>OK_r14marine4(qm(q.v,h[0]),'kilowatt-hours'))); return h?{h:h[0],t:h[1]}:null; },
  p=>'that is the power of one load on a submersible’s dive, running for '+p.t+' hours; its share of the dive budget is its power times its hours: find it in kilowatt-hours',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r14marine4(qm(x,p.h),'kilowatt-hours',[[qd(x,p.h),'the power is divided by the hours'],[qa(x,p.h),'the hours are added to the power'],[qm(x,qm(p.h,Q(60))),'the hours are taken as minutes'],[qm(x,qd(p.h,Q(2))),'the load is taken to run half the time']]));
/* dive-budget: kilowatt-hours summed over the loads to the battery with three tenths in reserve */
T('14·marine4.reserve','14·marine4','kilowatt-hours','kilowatt-hours','the dive-budget technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>2000) return null; return OK_r14marine4(qm(q.v,Q(13,10)),'kilowatt-hours')?{}:null; },
  ()=>'that is a dive budget summed over every load; three tenths of it is added as a reserve for a dive that runs long: find the energy the battery must hold, in kilowatt-hours',
  (p,x)=>qm(x,Q(13,10)),
  (p,x)=>V_r14marine4(qm(x,Q(13,10)),'kilowatt-hours',[[qm(x,Q(3,10)),'only the reserve is given'],[qm(x,Q(7,10)),'the reserve is taken off'],[qm(x,Q(4)),'three whole budgets are added for the reserve, not three tenths'],[qm(x,Q(10,7)),'the budget is divided by seven tenths']]));
/* dive-budget: kilowatt-hours made by the generator to kilograms of diesel, 0.25 kg each */
T('14·marine4.fuel','14·marine4','kilowatt-hours','kilograms','the dive-budget technique',
  q=>{ if(!(q.v.p>0)||F_r14marine4(q.v)>40000) return null; return OK_r14marine4(qm(q.v,Q(1,4)),'kilograms')?{}:null; },
  ()=>'that is the energy a submersible’s diesel generator makes to recharge it, at 0.25 kg of diesel for each kilowatt-hour: find the diesel burnt, in kilograms',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>V_r14marine4(qm(x,Q(1,4)),'kilograms',[[qm(x,Q(4)),'the energy is divided by 0.25'],[qm(x,Q(25)),'0.25 is read as 25'],[qm(x,Q(1,40)),'0.25 is read as 0.025'],[qm(x,Q(9,40)),'the charging share of 9 parts in 10 is put on the fuel too']]));
//@src
S('14·marine4.s_oil','14·marine4','litres','the oil in a battery box',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' fills a deep battery box with oil at '+AT()+': '+n+' litres.'}; });
S('14·marine4.s_cable','14·marine4','metres','an umbilical paid out',()=>{ const n=pk([500,1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads the length of umbilical paid out from a ship’s winch at '+AT()+': '+n.toLocaleString('en-US')+' metres.'}; });
S('14·marine4.s_load','14·marine4','kilowatts','a load on a dive',()=>{ const n=pk([2,3,4,6,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a submersible’s thruster load on a dive from its log at '+AT()+': '+n+' kilowatts.'}; });
S('14·marine4.s_depth','14·marine4','megapascals','the sea’s push at a planned depth',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the sea’s push at a craft’s planned working depth at '+AT()+': '+n+' megapascals.'}; });
