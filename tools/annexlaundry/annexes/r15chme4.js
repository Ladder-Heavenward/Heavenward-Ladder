/* 15·chme4 How Long Does a Rotary or Tray Dryer Take? (chemical engineering, rung 15). Techniques: steady-period, slow-period,
   drum-dryer, rotary-dryer, grain-drying, kiln. Numbers only from the page: trays loaded 20 kg of dry solids a square metre, X from 0.40
   to the turning moisture 0.20 at a steady 1.5 kg/m² an hour; about 990 W/m² of air heat, 2,400 kJ to boil a kilogram; the slow period's
   rate falling in a straight line to 0.375 at X = 0.05, three strips 0.05 wide giving about 0.194 and 3.9 h; drum wall and film 300 W/m²
   a degree, steam at 150 °C on a film boiling at 100 °C; a rotary drum holding about 7 t against about 19 t an hour, some 20 minutes;
   grain 25% to 15% on the wet basis; a column dryer burns about 5 MJ a kilogram of water; pine at 60% to 10% on the dry basis.
   Other loads, moistures, flows and steam warmths are made-up cases.
   All techniques linked (the slow period as a number link on the page's own strips). */
//@nl
const W_r15chme4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slow-period: L kg of dry solids a square metre times the strip area under one over a rate falling in a straight line from R at X = 0.20
   to R/4 at X = 0.05; one over the rate at 0.05, 0.10, 0.15, 0.20 is (4, 2, 4/3, 1) over R, three straight-topped strips 0.05 wide: 7/24 ÷ R */
nl('15·chme4.slow',{cite:'the slow-period technique',mk:()=>pick([{R:Q(3,2),s:'1.5'},{R:Q(1),s:'1'},{R:Q(2),s:'2'},{R:Q(3),s:'3'}]),
  say:(p,x,nm)=>'a tray holds '+nm+' kg of dry solids a square metre, and below the turning moisture 0.20 its drying rate falls in a straight line from '+p.s+' kg/m² an hour to a quarter of that at 0.05; add the area under one over the rate in three straight-topped strips 0.05 wide and give the slow period’s time, in hours',
  f:(x,p)=>{ const L=wh(x); return L&&L>=1&&L<=200?qd(qm(x,Q(7,24)),p.R):null; },
  w:(x,p)=>W_r15chme4(qd(qm(x,Q(7,24)),p.R),[['the water is divided by the rate at the turning moisture, as if the steady rate went on',qd(qm(x,Q(3,20)),p.R)],['the water is divided by the last rate, at 0.05',qd(qm(x,Q(3,5)),p.R)],['the area is not multiplied by the dry solids a square metre',qd(Q(7,24),p.R)],['each strip is taken at its height at the drier end, not the mean of its two ends',qd(qm(x,Q(11,30)),p.R)]]),
  ln:(x,p,r)=>qs(x)+' × 0.05 × ((4 + 2)/2 + (2 + 4/3)/2 + (4/3 + 1)/2) ÷ '+p.s+' = '+qs(x)+' × 7/24 ÷ '+p.s+' = '+r});
sd('15·chme4.loads','15·chme4','dry solids a square metre of tray',()=>pick([6,12,18,20,24,30,36,48]));
//@st
const SIB_r15chme4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15chme4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15chme4[b]) continue; const [lo,hi]=SIB_r15chme4[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15chme4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15chme4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15chme4=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15chme4(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* steady-period: the air's heat on a wet surface to the steady rate, heat an hour over 2,400 kJ a kilogram */
const F_r15chme4_rate=(p,x)=>qm(x,Q(3,2000)),
  W_r15chme4_rate=(p,x)=>V_r15chme4(F_r15chme4_rate(p,x),'kilograms',[[qd(x,Q(40000)),'the heat is counted for a minute, not an hour'],[qm(x,Q(3,1000)),'the tray is taken to dry from both faces, top and bottom'],[qm(x,Q(9,250)),'the heat is counted for a day, not an hour'],[qd(x,Q(2400)),'the seconds are not turned to hours'],[qm(x,Q(2,3)),'the heat to boil is multiplied by, not divided into, the heat an hour']]);
T('15·chme4.rate','15·chme4','watts a square metre','kilograms','the steady-period technique',
  q=>C_r15chme4([{}],F_r15chme4_rate,W_r15chme4_rate,'kilograms',q),
  p=>'that is the heat air brings to each square metre of a solid whose surface stays wet, at its wet-surface warmth; an hour is 3,600 seconds and each kilogram of water takes about 2,400 kJ to boil off: find the water that leaves each square metre in an hour, the steady drying rate, in kilograms',
  F_r15chme4_rate,W_r15chme4_rate);
/* steady-period: the dry solids a square metre to the time down to the turning moisture, solids × fall in X ÷ the steady rate */
const F_r15chme4_steady=(p,x)=>qd(qm(x,p.d),p.R),
  W_r15chme4_steady=(p,x)=>V_r15chme4(F_r15chme4_steady(p,x),'hours',[[qd(qm(x,p.X),p.R),'the whole starting moisture is taken off, not the fall to the turning moisture'],[qm(qm(x,p.d),p.R),'the rate multiplies instead of divides'],[qd(qm(x,Q(1,5)),p.R),'the turning moisture is taken as the fall'],[qm(x,p.d),'the rate is left out']]);
T('15·chme4.steady','15·chme4','kilograms','hours','the steady-period technique',
  q=>qf(q.v)>=1&&qf(q.v)<=200&&C_r15chme4([[Q(3,2),'1.5'],[Q(1),'1'],[Q(2),'2'],[Q(5,4),'1.25']].flatMap(([R,rs])=>[[Q(2,5),'0.40',Q(1,5)],[Q(1,2),'0.50',Q(3,10)],[Q(3,10),'0.30',Q(1,10)]].map(([X,xs,d])=>({R,rs,X,xs,d}))),F_r15chme4_steady,W_r15chme4_steady,'hours',q),
  p=>'that is the dry solids laid on each square metre of a tray, whose moisture X, the water over the dry solids, must fall from '+p.xs+' to the turning moisture 0.20 while the surface stays wet and dries at a steady '+p.rs+' kg a square metre an hour: find the time of the steady period, in hours',
  F_r15chme4_steady,W_r15chme4_steady);
/* drum-dryer: the film-covered area to the heat through the wall, 300 W/m² a degree × (steam − 100 °C) */
const F_r15chme4_drum=(p,x)=>qm(x,Q(300*(p.s-100),1000)),
  W_r15chme4_drum=(p,x)=>V_r15chme4(F_r15chme4_drum(p,x),'kilowatts',[[qm(x,Q(300*p.s,1000)),'the steam’s own warmth is used, not the gap to the boiling film'],[qm(x,Q(3,10)),'the gap in warmth is left out'],[qm(x,Q(300*(p.s-100))),'the watts are not changed to kilowatts'],[qm(x,Q(p.s-100,1000)),'the coefficient of 300 is left out']]);
T('15·chme4.drum','15·chme4','square metres','kilowatts','the drum-dryer technique',
  q=>qf(q.v)<=60&&C_r15chme4([150,140,130,160].map(s=>({s})),F_r15chme4_drum,W_r15chme4_drum,'kilowatts',q),
  p=>'that is the face of a steam-heated drum covered by a thin film of paste boiling at 100 °C; steam inside is at '+p.s+' °C, and wall and film pass 300 W each square metre for each degree between them: find the heat through the covered face, in kilowatts',
  F_r15chme4_drum,W_r15chme4_drum);
/* rotary-dryer: the load held in the drum to the time inside, load ÷ flow */
const F_r15chme4_rot=(p,x)=>qm(qd(x,Q(p.F)),Q(60)),
  W_r15chme4_rot=(p,x)=>V_r15chme4(F_r15chme4_rot(p,x),'minutes',[[qd(x,Q(p.F)),'the hours are not changed to minutes'],[qm(qd(Q(p.F),x),Q(60)),'the flow is divided by the load, not the load by the flow'],[qm(x,Q(p.F)),'the load is multiplied by the flow'],[qm(qd(x,Q(p.F)),Q(100)),'an hour is taken as 100 minutes']]);
T('15·chme4.rot','15·chme4','tonnes','minutes','the rotary-dryer technique',
  q=>qf(q.v)<=40&&C_r15chme4([19,20,15,12,24,30].map(F=>({F})),F_r15chme4_rot,W_r15chme4_rot,'minutes',q),
  p=>'that is the load of sand a turning, sloping drum dryer holds, about an eighth of its volume, with '+p.F+' tonnes an hour passing through it: find the time the sand spends inside, in minutes',
  F_r15chme4_rot,W_r15chme4_rot);
/* grain-drying: wet-basis moistures; the dry matter stays, so water out = mass × (a − b) ÷ (1 − b) */
const F_r15chme4_grain=(p,x)=>qd(qm(x,qa(p.a,qn(p.b))),qa(Q(1),qn(p.b))),
  W_r15chme4_grain=(p,x)=>V_r15chme4(F_r15chme4_grain(p,x),'tonnes',[[qm(x,qa(p.a,qn(p.b))),'the drop in moisture is taken as a share of the harvest'],[qd(qm(x,qa(p.a,qn(p.b))),qa(Q(1),qn(p.a))),'the drop is divided by the dry share at harvest, not in store'],[qm(x,qa(Q(1),qn(p.a))),'the dry matter is given, not the water out'],[qd(qm(x,qm(qa(Q(1),qn(p.a)),p.b)),qa(Q(1),qn(p.b))),'the water left in store is given']]);
T('15·chme4.grain','15·chme4','tonnes','tonnes','the grain-drying technique',
  q=>C_r15chme4([[25,10],[20,10],[30,20],[28,10],[25,15]].map(([a,b])=>({a:Q(a,100),b:Q(b,100),as:a,bs:b})),F_r15chme4_grain,W_r15chme4_grain,'tonnes',q),
  p=>'that is the mass of a grain harvest at '+p.as+'% water on the wet basis, water over the whole mass, to be dried to '+p.bs+'%; its dry matter passes through unchanged: find the water to take out, in tonnes',
  F_r15chme4_grain,W_r15chme4_grain);
/* grain-drying: a column dryer burns about 5 MJ of fuel for each kilogram of water */
const F_r15chme4_fuel=(p,x)=>qm(x,Q(5000)),
  W_r15chme4_fuel=(p,x)=>V_r15chme4(F_r15chme4_fuel(p,x),'kilojoules of heat',[[qm(x,Q(2400)),'only the heat to boil the water is counted, not the fuel the dryer burns'],[qm(x,Q(5)),'the megajoules are not changed to kilojoules'],[qd(x,Q(5000)),'the water is divided by the fuel a kilogram'],[qm(x,Q(500)),'a megajoule is taken as 100 kilojoules']]);
T('15·chme4.fuel','15·chme4','kilograms','kilojoules of heat','the grain-drying technique',
  q=>C_r15chme4([{}],F_r15chme4_fuel,W_r15chme4_fuel,'kilojoules of heat',q),
  p=>'that is the water a hot-air column dryer takes out of grain, burning about 5 MJ of fuel for each kilogram of water: find the fuel’s heat, in kilojoules',
  F_r15chme4_fuel,W_r15chme4_fuel);
/* kiln: dry-basis moistures; water out = fully dry wood × (X1 − X2) */
const F_r15chme4_kiln=(p,x)=>qm(x,qa(p.a,qn(p.b))),
  W_r15chme4_kiln=(p,x)=>V_r15chme4(F_r15chme4_kiln(p,x),'kilograms',[[qm(x,p.a),'all the water is taken out, down to fully dry wood'],[qm(x,p.b),'the water left in the boards is given'],[qd(qm(x,qa(p.a,qn(p.b))),qa(Q(1),qn(p.b))),'the moistures are counted on the wet basis, as for grain'],[qm(x,qa(p.a,p.b)),'the two moistures are added']]);
T('15·chme4.kiln','15·chme4','kilograms','kilograms','the kiln technique',
  q=>C_r15chme4([[60,10],[80,10],[50,15],[70,20]].map(([a,b])=>({a:Q(a,100),b:Q(b,100),as:a,bs:b})),F_r15chme4_kiln,W_r15chme4_kiln,'kilograms',q),
  p=>'that is the fully dry wood in a kiln charge of boards at '+p.as+'% moisture on the dry basis, water over fully dry wood, to be dried to '+p.bs+'%: find the water to take out, in kilograms',
  F_r15chme4_kiln,W_r15chme4_kiln);
//@src
S('15·chme4.s_tray','15·chme4','kilograms','a tray of damp cake',()=>{ const n=pk([10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' loads the trays of a dryer at '+AT()+' with '+n+' kilograms of dry pigment on each square metre.'}; });
S('15·chme4.s_air','15·chme4','watts a square metre','air heat on a tray',()=>{ const n=pk([600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' finds that the air in a tray dryer at '+AT()+' brings '+n.toLocaleString('en-US')+' watts to each square metre of wet cake.'}; });
S('15·chme4.s_harvest','15·chme4','tonnes','a grain harvest',()=>{ const n=pk([50,60,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' brings in a maize harvest at '+AT()+': '+n+' tonnes.'}; });
