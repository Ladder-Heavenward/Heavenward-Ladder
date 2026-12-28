/* 14·auto2 Where Does a Car's Fuel Go on the Road? (road vehicles, rung 14). Techniques: road-load, shares, coastdown, steady-speed,
   cycle. Numbers only from the page: A 150 N, B 2 N for each m/s, C 0.40 N for each (m/s)²; 1,400 kg, a 3 percent grade, g 9.8;
   a newton is a joule a metre; air 1.2 kg a cubic metre, shape share 0.30 (0.27), front 2.2 m², tyre share 0.011; coastdown bands
   2 m/s wide, 1,600 kg and 50 kg of spinning parts; energy of motion ½mv² at 15 m/s.
   Other road-load numbers, grades, shares, masses and speeds are cases.
   No link: the steady-speed technique (its best speed solves a cubic by tangent steps, and turning joules a metre into litres by the
   32 MJ a litre leaves more figures than the rung-8 display takes, so such a link was never dealt); the cycle technique's shares of
   the fuel are one block's sums. */
//@st
const OK_r14auto2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14auto2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14auto2=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14auto2(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
/* road-load: steady speed to the pull-back, A + Bv + Cv² */
const F_r14auto2_load=(p,x)=>qa(qa(Q(p.A),qm(Q(p.B),x)),qm(p.C,qm(x,x))),
  X_r14auto2_load=(p,x)=>V_r14auto2(F_r14auto2_load(p,x),'newtons',[[qa(qa(Q(p.A),qm(Q(p.B),x)),qm(p.C,x)),'the speed is not squared in the air’s part'],[qa(qm(Q(p.B),x),qm(p.C,qm(x,x))),'the fixed part is left out'],[qa(Q(p.B),qm(qm(Q(2),p.C),x)),'the slope B + 2Cv is given, not the load'],[qa(Q(p.A),qm(Q(p.B),x)),'the air’s part is left out']]);
T('14·auto2.load','14·auto2','metres a second','newtons','the road-load technique',
  (q,c)=>qf(q.v)>=5&&qf(q.v)<=45?P_r14auto2([[150,2,Q(2,5)],[120,3,Q(3,10)],[200,4,Q(1,2)],[180,2,Q(9,20)],[160,1,Q(7,20)]].map(([A,B,C])=>({A,B,C})),F_r14auto2_load,X_r14auto2_load,'newtons',q.v):null,
  p=>'that is a car’s steady speed on a level road; its road-load numbers are '+p.A+' N, '+p.B+' N for each metre a second and '+qs(p.C)+' N for each metre a second squared, the pull-back being the first plus the second times the speed plus the third times the speed squared: find the road load, in newtons',
  F_r14auto2_load,X_r14auto2_load);
/* road-load: a car's mass to the extra pull-back of a grade, m × g × the rise per metre */
const F_r14auto2_grade=(p,x)=>qm(x,qm(Q(49,5),Q(p.k,100))),
  X_r14auto2_grade=(p,x)=>V_r14auto2(F_r14auto2_grade(p,x),'newtons',[[qm(x,Q(p.k,100)),'the mass is used as the weight, without g'],[qm(x,qm(Q(49,5),Q(p.k))),'the grade’s percent is used as a whole number'],[qm(x,Q(49,5)),'the whole weight is taken, not the rise per metre of it'],[qm(x,Q(p.k,10)),'g is taken as 10, not 9.8'],[qm(x,Q(49*p.k,1000)),'the grade’s percent is read as a rise per 10 metres']]);
T('14·auto2.grade','14·auto2','kilograms','newtons','the road-load technique',
  q=>qf(q.v)>=500&&qf(q.v)<=40000?P_r14auto2([1,2,3,4,5,6].map(k=>({k})),F_r14auto2_grade,X_r14auto2_grade,'newtons',q.v):null,
  p=>'that is the mass of a car climbing a steady grade of '+p.k+' percent, a rise of '+qs(Q(p.k,100))+' metres for each metre; the climb joins the road load as one more fixed part, the weight, mass times 9.8, times the rise per metre: find that part, in newtons',
  F_r14auto2_grade,X_r14auto2_grade);
/* road-load: the load in newtons is the joules each metre costs, so over d kilometres it is the load times d kilojoules */
const F_r14auto2_en=(p,x)=>qm(x,Q(p.d)),
  X_r14auto2_en=(p,x)=>V_r14auto2(F_r14auto2_en(p,x),'kilojoules',[[qm(x,Q(p.d,1000)),'the kilometres are not turned into metres, so the joules are read as kilojoules'],[qd(x,Q(p.d)),'the load is divided by the distance'],[x,'one kilometre’s energy is given for the whole distance']]);
T('14·auto2.energy','14·auto2','newtons','kilojoules','the road-load technique',
  q=>qf(q.v)<=20000?P_r14auto2([2,3,5,10,20,23].map(d=>({d})),F_r14auto2_en,X_r14auto2_en,'kilojoules',q.v):null,
  p=>'that is the road load of a car at a steady speed, and a newton is a joule for every metre, so it is the energy each metre costs at the wheels: find the energy the wheels must deliver over '+p.d+' km, in kilojoules',
  F_r14auto2_en,X_r14auto2_en);
/* shares: the tyres' number, the tyre share times the weight */
const F_r14auto2_tyre=(p,x)=>qm(x,qm(Q(49,5),p.c)),
  X_r14auto2_tyre=(p,x)=>V_r14auto2(F_r14auto2_tyre(p,x),'newtons',[[qm(x,p.c),'the mass is used as the weight, without g'],[qm(x,qm(Q(49,5),qm(p.c,Q(100)))),'the share is read as a percent and used whole'],[qm(x,qm(Q(98,5),p.c)),'the share is counted once for each axle'],[qm(x,qm(Q(10),p.c)),'g is taken as 10, not 9.8']]);
T('14·auto2.tyre','14·auto2','kilograms','newtons','the shares technique',
  q=>qf(q.v)>=500&&qf(q.v)<=40000?P_r14auto2([Q(1,100),Q(11,1000),Q(3,250),Q(9,1000),Q(1,125)].map(c=>({c})),F_r14auto2_tyre,X_r14auto2_tyre,'newtons',q.v):null,
  p=>'that is the mass of a car whose tyres have a tyre share of '+qf(p.c)+', the fixed part of the road load over the weight: find the tyres’ number A, the share times the weight (mass times 9.8), in newtons',
  F_r14auto2_tyre,X_r14auto2_tyre);
/* shares: front area to the air's pull-back at speed v, ½ × 1.2 × cd × A × v² */
const F_r14auto2_air=(p,x)=>qm(x,qm(qm(Q(3,5),p.cd),Q(p.v*p.v))),
  X_r14auto2_air=(p,x)=>V_r14auto2(F_r14auto2_air(p,x),'newtons',[[qm(x,qm(qm(Q(6,5),p.cd),Q(p.v*p.v))),'the half is left out'],[qm(x,qm(Q(3,5),Q(p.v*p.v))),'the shape share is left out, as if the car were a flat plate'],[qm(x,qm(qm(Q(3,5),p.cd),Q(p.v))),'the speed is not squared']]);
T('14·auto2.air','14·auto2','square metres','newtons','the shares technique',
  q=>qf(q.v)>=1&&qf(q.v)<=12?P_r14auto2([Q(3,10),Q(27,100),Q(1,4),Q(7,20)].flatMap(cd=>[10,20,25,30].map(v=>({cd,v}))),F_r14auto2_air,X_r14auto2_air,'newtons',q.v):null,
  p=>'that is a car’s front area; it pulls back on the air like a flat plate of '+qf(p.cd)+' of that area, and the air’s number C is half the air’s density, 1.2 kg a cubic metre, times that share times the area: find the air’s pull-back at '+p.v+' metres a second, C times the speed squared, in newtons',
  F_r14auto2_air,X_r14auto2_air);
/* coastdown: the time to slow through a band 2 m/s wide to the pull-back, (mass + spinning parts) × 2 ÷ time */
const F_r14auto2_coast=(p,x)=>qd(Q(2*(p.m+p.s)),x),
  X_r14auto2_coast=(p,x)=>V_r14auto2(F_r14auto2_coast(p,x),'newtons',[[qd(Q(2*p.m),x),'the spinning parts are left out of the mass'],[qd(Q(p.m+p.s),x),'the band of 2 m/s is left out'],[qm(Q(2*(p.m+p.s)),x),'the time multiplies instead of divides']]);
T('14·auto2.coast','14·auto2','seconds','newtons','the coastdown technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=40?P_r14auto2([[1600,50],[1400,50],[1200,40],[1800,60],[1000,40]].map(([m,s])=>({m,s})),F_r14auto2_coast,X_r14auto2_coast,'newtons',q.v):null,
  p=>'that is the time a coasting car of '+p.m.toLocaleString('en-US')+' kg takes to slow through a band of speed 2 m/s wide; its wheels, shafts and discs act like '+p.s+' kg more, and the pull-back is that whole mass times the band over the time: find the pull-back, in newtons',
  F_r14auto2_coast,X_r14auto2_coast);
/* cycle: a car's mass to the energy of motion each speeding-up adds, ½ m v² */
const F_r14auto2_kin=(p,x)=>qm(x,Q(p.v*p.v,2000)),
  X_r14auto2_kin=(p,x)=>V_r14auto2(F_r14auto2_kin(p,x),'kilojoules',[[qm(x,Q(p.v*p.v,1000)),'the half is left out'],[qm(x,Q(p.v,2000)),'the speed is not squared'],[qm(x,Q(p.v*p.v,2)),'the joules are read as kilojoules']]);
T('14·auto2.motion','14·auto2','kilograms','kilojoules','the cycle technique',
  q=>qf(q.v)>=200&&qf(q.v)<=40000?P_r14auto2([10,12,14,15,20,25].map(v=>({v})),F_r14auto2_kin,X_r14auto2_kin,'kilojoules',q.v):null,
  p=>'that is the mass of a car on a drive cycle that speeds up from rest to '+p.v+' metres a second; each speeding up adds the energy of motion, half the mass times the speed squared, and in town most of it is lost in the brakes: find that energy, in kilojoules',
  F_r14auto2_kin,X_r14auto2_kin);
//@src
S('14·auto2.s_load','14·auto2','newtons','a road load off a test sheet',()=>{ const n=pk([320,400,448,480,560,640]), w=pk(WHO); return {v:Q(n),story:w+' reads a car’s road load at a steady motorway speed off its test sheet at '+AT()+': '+n+' newtons.'}; });
S('14·auto2.s_speed','14·auto2','metres a second','a steady speed',()=>{ const n=pk([10,15,20,22,25,30]), w=pk(WHO); return {v:Q(n),story:w+' holds a car at a steady speed on a level road at '+AT()+': '+n+' metres a second.'}; });
S('14·auto2.s_mass','14·auto2','kilograms','a car on the scales',()=>{ const n=pk([1000,1200,1400,1500,1600,1800]), w=pk(WHO); return {v:Q(n),story:w+' weighs a car with its driver at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('14·auto2.s_band','14·auto2','seconds','a coastdown band',()=>{ const n=pk([[Q(8),'8'],[Q(10),'10'],[Q(12),'12'],[Q(15),'15'],[Q(16),'16'],[Q(11,2),'5.5']]), w=pk(WHO); return {v:n[0],story:w+' times a coasting car through one band of speed on a level track at '+AT()+': '+n[1]+' seconds.'}; });
