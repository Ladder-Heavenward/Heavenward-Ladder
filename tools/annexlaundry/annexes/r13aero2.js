/* 13·aero2 What Systems Keep an Airliner Running? (aircraft, rung 13). Techniques: strut, fuel-order, hydraulic, steady-frequency,
   ice-heat. Numbers only from the page: 64,000 kg sinking at 3 m/s, ½mv² = 288,000 J; stroke = energy ÷ (fill share × peak push),
   0.8 and 900,000 N → 0.40 m; two engines at 1,200 kg an hour, 6,000 kg in the centre tank → 2.5 h; gauges read every half hour,
   flow = drop ÷ time (1,200 kg in half an hour → 2,400 kg/h); an imbalance falls at both engines’ flow (600 ÷ 2,400); 21 MPa (and
   34.5 MPa), piston 40 cm² → 84 kN, flow = area × speed (0.10 m/s → 24 L/min), power = pressure × flow (8,400 W); 400 Hz from two
   pairs of poles → 12,000 turns a minute, drive ratio 12,000 ÷ 4,500 at idle; ice: 0.5 g a cubic metre × 130 m/s × 0.6 = 39 g/s a
   square metre, boiling 2260 J a gram (88 kW). Other masses, speeds, pushes, flows and catches are made-up cases of the same rules.
   New unit: grams a second (water caught on each square metre of a wing’s edge; nothing in the web means that), left by the boil link.
   No link: the current in each phase (the page’s 90 kVA over 3 × 115 V gives no exact small answer); the warming side of the
   ice-heat technique (4.18 J a gram a degree with the page’s catch gives no short exact answer; the boiling side is linked). */
//@nl
const D_r13aero2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fuel-order: the drop between two gauge readings to the flow, drop ÷ time between them (a chord slope, sign turned) */
nl('13·aero2.flow',{cite:'the fuel-order technique',mk:()=>({m:pick([30,15,20,60])}),
  say:(p,x,nm)=>'an airliner’s fuel gauges, read '+p.m+' minutes apart, show '+nm+' hundred kilograms less; give the flow, the chord slope with its sign turned, in hundreds of kilograms an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?Q(n*60,p.m):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13aero2(Q(n*60,p.m),[['the drop is taken as the flow an hour',n],['the drop is multiplied by the minutes and divided by 60',Q(n*p.m,60)],['the time is counted in minutes, not hours',Q(n,p.m)],['the drop is doubled, as if the readings were always half an hour apart',2*n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.m,60))+' h = '+r});
/* fuel-order: an imbalance between the wings to the hours a crossfeed takes, one tank feeding both engines */
nl('13·aero2.cross',{cite:'the fuel-order technique',mk:()=>({e:pick([6,8,10,12,5])}),
  say:(p,x,nm)=>'one wing holds '+nm+' hundred kilograms more fuel than the other, and each of two engines burns '+p.e+' hundred kilograms an hour; with the crossfeed open, the fuller wing feeds both engines and the other none: give the hours until they match',
  f:(x,p)=>{ const n=wh(x); return n&&n<=120?Q(n,2*p.e):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13aero2(Q(n,2*p.e),[['the gap is taken to fall at one engine’s flow',Q(n,p.e)],['the gap is halved first, as if each wing must move half',Q(n,4*p.e)],['the flows are multiplied, not divided',n*2*p.e]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (2 × '+p.e+') = '+r});
/* steady-frequency: the engine's turns to the drive ratio, fixed 12,000 turns a minute over the engine's */
nl('13·aero2.ratio',{cite:'the steady-frequency technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine’s gearbox turns '+nm+' hundred times a minute, and its generator must turn 12,000 times a minute for 400 Hz; give the drive’s ratio, the generator’s turns over the engine’s',
  f:x=>{ const n=wh(x); return n&&n>=30&&n<=150?Q(120,n):null; },
  w:x=>{ const n=wh(x); return D_r13aero2(Q(120,n),[['the ratio is turned over',Q(n,120)],['the hundreds are dropped from the engine’s turns',Q(12000,n)],['the generator’s turns are taken as 6,000, one pair of poles too few',Q(60,n)],['the generator’s turns a second, 200, are set over the engine’s a minute',Q(2,n)]]); },
  ln:(x,p,r)=>'12000 ÷ '+(wh(x)*100)+' = '+r});
sd('13·aero2.counts','13·aero2','gauge drops, imbalances and engine turns, in hundreds',()=>pick([pick([3,4,5,6,8,10,12]),pick([45,60,80,90,75,100])]));
//@st
SING['grams a second']='gram a second';
const OK_r13aero2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,6],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-6,9],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13aero2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13aero2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13aero2=a=>a.p/a.q, DS_r13aero2=a=>String(+(a.p/a.q).toFixed(4));
const G_r13aero2=(r,u,c)=>OK_r13aero2(r,u)&&V_r13aero2(r,u,c).length>=2;
/* strut: a landing mass to the energy of the sinking speed, ½ m v² */
const K_r13aero2=(p,x)=>qm(x,qd(qm(p.v,p.v),Q(2))), WK_r13aero2=(p,x)=>[[qm(x,qm(p.v,p.v)),'the half is left out'],[qm(x,qd(p.v,Q(2))),'the speed is not squared'],[qm(qm(x,Q(49,5)),qd(qm(p.v,p.v),Q(2))),'the weight in newtons is used for the mass']];
T('13·aero2.sink','13·aero2','kilograms','joules','the strut technique',
  q=>{ if(F_r13aero2(q.v)>400000) return null; const v=pk([Q(3),Q(2),Q(5,2),Q(3,2)].filter(v=>G_r13aero2(K_r13aero2({v},q.v),'joules',WK_r13aero2({v},q.v)))); return v?{v}:null; },
  p=>'that is an airliner’s mass as it lands, sinking at '+DS_r13aero2(p.v)+' m/s; the wing still carries its weight, so the legs need take only the energy of the sinking speed, half the mass times the speed squared: find it in joules',
  K_r13aero2,(p,x)=>V_r13aero2(K_r13aero2(p,x),'joules',WK_r13aero2(p,x)));
/* strut: the touchdown energy to the least stroke, energy ÷ (fill share × peak push) */
const S_r13aero2=(p,x)=>qd(x,qm(p.s,Q(p.P)));
T('13·aero2.stroke','13·aero2','joules','metres','the strut technique',
  q=>{ if(F_r13aero2(q.v)>5000000) return null; const c=pk([Q(4,5),Q(9,10),Q(3,4)].flatMap(s=>[900000,600000,800000,1200000,500000].map(P=>({s,P}))).filter(p=>G_r13aero2(S_r13aero2(p,q.v),'metres',[[qd(q.v,Q(p.P)),''],[qd(qm(q.v,p.s),Q(p.P)),''],[qd(S_r13aero2(p,q.v),Q(2)),'']])&&F_r13aero2(S_r13aero2(p,q.v))<=2)); return c||null; },
  p=>'that is the energy a landing leg must take at touchdown; its push may peak at '+p.P.toLocaleString('en-US')+' N, and its fill share, the energy over the peak push times the stroke, is '+DS_r13aero2(p.s)+': find the least stroke in metres',
  S_r13aero2,
  (p,x)=>V_r13aero2(S_r13aero2(p,x),'metres',[[qd(x,Q(p.P)),'the fill share is left out, as if the push stayed at its peak the whole way'],[qd(qm(x,p.s),Q(p.P)),'the energy is multiplied by the fill share instead of divided'],[qd(S_r13aero2(p,x),Q(2)),'the stroke is halved again, as if the push were shared by gas and oil']]));
/* fuel-order: a tank's fuel to the hours it lasts, fuel ÷ the flow it feeds */
T('13·aero2.tank','13·aero2','kilograms','hours','the fuel-order technique',
  q=>{ if(F_r13aero2(q.v)>100000) return null; const e=pk([1200,1000,1500,800,2000,600].filter(e=>G_r13aero2(qd(q.v,Q(2*e)),'hours',[[qd(q.v,Q(e)),''],[qd(q.v,Q(4*e)),''],[qm(qd(q.v,Q(2*e)),Q(60)),'']]))); return e?{e}:null; },
  p=>'that is the fuel in the centre tank of a twin-jet, burned first; its pumps feed both engines, each burning '+p.e.toLocaleString('en-US')+' kg an hour: find how long the tank lasts, in hours',
  (p,x)=>qd(x,Q(2*p.e)),
  (p,x)=>V_r13aero2(qd(x,Q(2*p.e)),'hours',[[qd(x,Q(p.e)),'only one engine’s flow is counted'],[qd(x,Q(4*p.e)),'the wing tanks are taken to feed at the same time'],[qm(qd(x,Q(2*p.e)),Q(60)),'the hours are turned into minutes but kept as hours']]));
/* hydraulic: a piston's area to the force it gives, pressure × area (a megapascal is a newton on each square millimetre) */
const H_r13aero2=(p,x)=>qd(qm(x,p.P),Q(10));
T('13·aero2.piston','13·aero2','square centimetres','kilonewtons','the hydraulic technique',
  q=>{ if(F_r13aero2(q.v)>2000) return null; const P=pk([Q(21),Q(69,2)].filter(P=>G_r13aero2(H_r13aero2({P},q.v),'kilonewtons',[[qm(q.v,P),''],[qd(qm(q.v,P),Q(100)),''],[qd(qm(q.v,P),Q(20)),'']]))); return P?{P}:null; },
  p=>'that is the area of a piston that moves a control surface, fed with oil held at '+DS_r13aero2(p.P)+' MPa, a megapascal being a newton on each square millimetre; the force is the pressure times the area: find the force in kilonewtons',
  H_r13aero2,
  (p,x)=>V_r13aero2(H_r13aero2(p,x),'kilonewtons',[[qm(x,p.P),'the square centimetres are used as square millimetres, and the newtons read as kilonewtons'],[qd(qm(x,p.P),Q(100)),'square centimetres are turned to square millimetres by ten, not a hundred, and the newtons by a thousand'],[qd(qm(x,p.P),Q(20)),'half the pressure is used, as if two pistons shared one system']]));
/* hydraulic: a piston's area to the flow it draws, area × fastest speed */
const L_r13aero2=(p,x)=>qm(x,qm(p.v,Q(6)));
T('13·aero2.flowrate','13·aero2','square centimetres','litres a minute','the hydraulic technique',
  q=>{ if(F_r13aero2(q.v)>1000) return null; const v=pk([Q(1,10),Q(1,5),Q(1,20),Q(3,20),Q(1,4)].filter(v=>G_r13aero2(L_r13aero2({v},q.v),'litres a minute',[[qm(q.v,qd(v,Q(10))),''],[qm(q.v,qm(v,Q(60))),''],[qm(q.v,qm(v,Q(600))),'']]))); return v?{v}:null; },
  p=>'that is the area of a piston that must move a control surface '+DS_r13aero2(p.v)+' m in one second; the flow is the area times the speed, a litre being a thousandth of a cubic metre: find the flow in litres a minute',
  L_r13aero2,
  (p,x)=>V_r13aero2(L_r13aero2(p,x),'litres a minute',[[qm(x,qd(p.v,Q(10))),'the flow is left in litres a second'],[qm(x,qm(p.v,Q(60))),'square centimetres are turned to square metres by a thousand, not ten thousand'],[qm(x,qm(p.v,Q(600))),'square centimetres are taken as hundredths of a square metre']]));
/* hydraulic: a flow to the power it takes at 21 MPa, pressure × flow */
T('13·aero2.power','13·aero2','litres a minute','watts','the hydraulic technique',
  q=>F_r13aero2(q.v)<=1000&&G_r13aero2(qm(q.v,Q(350)),'watts',[[qm(q.v,Q(21)),''],[qm(q.v,Q(21000)),''],[qm(q.v,Q(7,20)),'']])?{}:null,
  ()=>'that is the flow of oil a piston draws from a system held at 21 MPa; its power is the pressure times the flow in cubic metres a second: find the power in watts',
  (p,x)=>qm(x,Q(350)),
  (p,x)=>V_r13aero2(qm(x,Q(350)),'watts',[[qm(x,Q(21)),'the units are left as they are: litres a minute times megapascals'],[qm(x,Q(21000)),'the flow is taken a second, not a minute'],[qm(x,Q(7,20)),'the megapascals are taken as kilopascals']]));
/* steady-frequency: a generator's frequency to the turns a minute it needs, frequency ÷ pairs of poles × 60 */
T('13·aero2.gen','13·aero2','hertz','turns a minute','the steady-frequency technique',
  q=>{ if(F_r13aero2(q.v)>2000||q.v.q!==1) return null; const n=pk([1,2,3,4].filter(n=>G_r13aero2(Q(60*q.v.p,n),'turns a minute',[[Q(60*q.v.p*n),''],[Q(q.v.p,n),''],[Q(60*q.v.p),'']]))); return n?{n}:null; },
  p=>'that is the frequency a generator must give; its frequency is its pairs of poles, here '+p.n+', times its turns each second: find the turns a minute it must make',
  (p,x)=>qm(x,Q(60,p.n)),
  (p,x)=>V_r13aero2(qm(x,Q(60,p.n)),'turns a minute',[[qm(x,Q(60*p.n)),'the frequency is multiplied by the pairs of poles'],[qm(x,Q(1,p.n)),'the turns are left a second'],[p.n===1?null:qm(x,Q(60)),'the pairs of poles are left out']]));
/* ice-heat: an airliner's speed through cloud to the water each square metre of its edge catches, water a cubic metre × speed × share */
const I_r13aero2=(p,x)=>qm(x,qm(p.c,p.s));
T('13·aero2.catch','13·aero2','metres a second','grams a second','the ice-heat technique',
  q=>{ if(F_r13aero2(q.v)>300) return null; const c=pk([Q(1,2),Q(1,4),Q(3,10),Q(2,5)].flatMap(c=>[Q(3,5),Q(1,2),Q(4,5)].map(s=>({c,s}))).filter(p=>G_r13aero2(I_r13aero2(p,q.v),'grams a second',[[qm(q.v,p.c),''],[qm(q.v,qd(p.c,p.s)),''],[qm(p.c,p.s),'']]))); return c||null; },
  p=>'that is an airliner’s speed through cloud holding '+DS_r13aero2(p.c)+' g of chilled liquid water in each cubic metre, and its wing’s edge catches a share '+DS_r13aero2(p.s)+' of the drops in its path: find the water each square metre of edge catches, in grams a second',
  I_r13aero2,
  (p,x)=>V_r13aero2(I_r13aero2(p,x),'grams a second',[[qm(x,p.c),'every drop in the path is taken to be caught'],[qm(x,qd(p.c,p.s)),'the speed and water are divided by the share caught'],[qm(p.c,p.s),'the speed is left out']]));
/* ice-heat: water caught each second to the heat to boil it off, 2260 J a gram */
T('13·aero2.boil','13·aero2','grams a second','kilowatts','the ice-heat technique',
  q=>F_r13aero2(q.v)<=500&&G_r13aero2(qm(q.v,Q(113,50)),'kilowatts',[[qm(q.v,Q(2260)),''],[qm(q.v,Q(113,500)),''],[qm(q.v,Q(209,500)),'']])?{}:null,
  ()=>'that is the water each square metre of a wing’s edge catches in icing cloud; to leave none to run back and freeze, the hot air must boil it off, 2260 joules for each gram: find the heat each square metre needs, in kilowatts',
  (p,x)=>qm(x,Q(113,50)),
  (p,x)=>V_r13aero2(qm(x,Q(113,50)),'kilowatts',[[qm(x,Q(2260)),'the joules a second are not turned into kilowatts'],[qm(x,Q(113,500)),'the boiling heat is read a place out'],[qm(x,Q(209,500)),'the warming heat for a hundred degrees, 418 joules a gram, is used instead of the boiling heat']]));
//@src
S('13·aero2.s_land','13·aero2','kilograms','a landing airliner',()=>{ const n=pk([40000,50000,60000,64000,70000,80000]), w=pk(WHO); return {v:Q(n),story:w+' reads a twin-jet’s landing sheet at '+AT()+': it lands at '+n.toLocaleString('en-US')+' kilograms.'}; });
S('13·aero2.s_piston','13·aero2','square centimetres','an elevator’s piston',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' measures an elevator’s piston at '+AT()+': its area is '+n+' square centimetres.'}; });
S('13·aero2.s_catch','13·aero2','grams a second','a tunnel test of icing',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' runs a wing’s edge in an icing tunnel at '+AT()+': each square metre catches '+n+' grams of water a second.'}; });
S('13·aero2.s_climb','13·aero2','metres a second','a climb through cloud',()=>{ const n=pk([100,110,120,130,150]), w=pk(WHO); return {v:Q(n),story:w+' watches an airliner climb out of '+AT()+' through icy cloud at '+n+' metres a second.'}; });
