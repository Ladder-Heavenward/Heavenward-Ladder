/* 13·space2 How Does a Station Recycle Its Air and Water? (spacecraft, rung 13). Techniques: loop, swing-bed, water-loop,
   weightless-splitting, back-to-water. Numbers only from the page: 0.84 kg of oxygen and 3.5 kg of water a person a day, 1 kg of
   carbon dioxide breathed out a person a day; water loop closure 0.98 (0.28 kg a day, 50 kg a half year for a crew of four);
   a bed holding 0.4 kg run for its capacity over the crew's rate (2.4 h); urine 1.5 kg a person a day, the still stopping at 0.85,
   boiling 2260 J a gram; two moles of water split for each mole of oxygen, water 18 grams a mole; the reactor's hydrogen limits,
   4 moles of hydrogen to 2 of water, half the water split back again. Other closures, crews, stays and capacities are cases.
   No number link: every technique here works on amounts with units, so all are stations. The limiting step on carbon dioxide
   (4000 ÷ 44 runs) is not exact, so only the hydrogen side, which limits, is linked. */
//@st
const OK_r13space2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],litres:[-3,0],seconds:[-9,0]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13space2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13space2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13space2=(a,b)=>qa(a,qn(b)), D_r13space2=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* loop: what the crew use each day to what must be sent each day, use × (1 − closure) */
T('13·space2.send','13·space2','kilograms a day','kilograms a day','the loop technique',
  q=>{ const c=pk([Q(49,50),Q(9,10),Q(17,20),Q(3,4),Q(1,2)].filter(c=>OK_r13space2(qm(q.v,S_r13space2(Q(1),c)),'kilograms'))); return c?{c}:null; },
  p=>'that is how much of one supply a station’s crew use each day, and the loop that wins it back from what they give back has a closure of '+D_r13space2(p.c)+', the share of the use that comes back round; the slope of what must be sent up is the use times one less the closure: find it in kilograms a day',
  (p,x)=>qm(x,S_r13space2(Q(1),p.c)),
  (p,x)=>V_r13space2(qm(x,S_r13space2(Q(1),p.c)),'kilograms',[[qm(x,p.c),'the closure is taken as the share that must be sent'],[S_r13space2(x,p.c),'the closure is taken off as if it were kilograms'],[qd(x,S_r13space2(Q(1),p.c)),'the use is divided by one less the closure'],[x,'a closed loop is taken to need nothing sent, or everything']]));
/* loop: what must be sent each day to what a stay of d days needs, at a steady slope */
T('13·space2.stay','13·space2','kilograms a day','kilograms','the loop technique',
  q=>{ const d=pk([30,60,90,180,360].filter(d=>OK_r13space2(qm(q.v,Q(d)),'kilograms'))); return d?{d}:null; },
  p=>'that is what must be sent up to a station each day for one thing its crew use, a steady slope, use less return; the stay lasts '+p.d+' days: find what must be sent for the whole stay, in kilograms',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r13space2(qm(x,Q(p.d)),'kilograms',[[qd(x,Q(p.d)),'the daily amount is divided by the days'],[qm(x,Q(p.d*24)),'the days are counted as hours'],[qm(x,Q(p.d,7)),'the stay is counted in weeks, not days'],[qa(x,Q(p.d)),'the days are added to the daily amount']]));
/* swing-bed: what one bed holds to how long it may run, capacity over the crew's rate of n kg a day */
T('13·space2.bed','13·space2','kilograms','hours','the swing-bed technique',
  q=>{ const n=pk([2,3,4,6].filter(n=>OK_r13space2(qd(qm(q.v,Q(24)),Q(n)),'hours')&&q.v.p*24/(q.v.q*n)<=48)); return n?{n}:null; },
  p=>'that is the carbon dioxide one dried bed of crystal can hold before it is swapped; a crew of '+p.n+' breathe out about 1 kilogram of it each a day, a steady slope, and a bed may run for its capacity over that rate: find how long it may run, in hours',
  (p,x)=>qd(qm(x,Q(24)),Q(p.n)),
  (p,x)=>V_r13space2(qd(qm(x,Q(24)),Q(p.n)),'hours',[[qd(qm(x,Q(p.n)),Q(24)),'the rate is turned over'],[qm(x,Q(24)),'the crew is taken as one person'],[qd(x,Q(p.n)),'the days are not turned into hours'],[qm(x,Q(12)),'only half the day is counted']]));
/* water-loop: urine fed to the still to the brine it must leave, at the 0.85 it stops at */
T('13·space2.brine','13·space2','kilograms','kilograms','the water-loop technique',
  q=>OK_r13space2(qm(q.v,Q(3,20)),'kilograms')?{}:null,
  ()=>'that is the urine a station’s spinning still is fed; past a share of 0.85 boiled off its salts would crust and clog it, so it stops there: find what it leaves as brine, in kilograms',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r13space2(qm(x,Q(3,20)),'kilograms',[[qm(x,Q(17,20)),'the water won back is given, not the brine'],[qm(x,Q(1,50)),'the whole loop’s 0.98 is used for the still'],[S_r13space2(x,Q(17,20)),'0.85 is taken off as kilograms']]));
/* water-loop: urine boiled to the heat it takes, 2260 joules a gram, if none came back through the wall */
T('13·space2.boil','13·space2','kilograms','kilojoules','the water-loop technique',
  q=>OK_r13space2(qm(q.v,Q(2260)),'kilojoules')?{}:null,
  ()=>'that is the water a still boils off in a day; boiling takes 2260 joules for each gram: find the heat it would take if none were given back through the still’s wall, in kilojoules',
  (p,x)=>qm(x,Q(2260)),
  (p,x)=>V_r13space2(qm(x,Q(2260)),'kilojoules',[[qm(x,Q(113,50)),'2260 joules a gram is taken as joules a kilogram'],[qm(x,Q(2260000)),'the joules are not turned into kilojoules'],[qd(qm(x,Q(2260)),Q(2)),'half the heat is taken to come back already']]));
/* weightless-splitting: moles of oxygen made to the water split for it, two moles of water a mole, 18 grams a mole */
T('13·space2.split','13·space2','moles','grams','the weightless-splitting technique',
  q=>OK_r13space2(qm(q.v,Q(36)),'grams')?{}:null,
  p=>'that is the oxygen a station’s cell makes, in moles, splitting two moles of water for each mole of oxygen across a solid sheet; water is 18 grams a mole: find the water drawn from the water loop, in grams',
  (p,x)=>qm(x,Q(36)),
  (p,x)=>V_r13space2(qm(x,Q(36)),'grams',[[qm(x,Q(18)),'one mole of water is taken for each mole of oxygen'],[qm(x,Q(32)),'the oxygen’s own 32 grams a mole are used'],[qm(x,Q(64)),'the oxygen’s mass a mole is used, and doubled'],[qm(x,Q(9)),'the two moles of water are shared, not doubled']]));
/* back-to-water: moles of hydrogen to moles of water made when hydrogen limits; runs = H₂ ÷ 4, two moles of water a run */
T('13·space2.sab','13·space2','moles','moles','the back-to-water technique',
  q=>OK_r13space2(qd(q.v,Q(2)),'moles')?{}:null,
  ()=>'that is the hydrogen from a station’s oxygen cell, joined with carbon dioxide over a hot catalyst, CO₂ + 4 H₂ → CH₄ + 2 H₂O, with carbon dioxide to spare so the hydrogen limits; runs are moles over the coefficient: find the water made, in moles',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r13space2(qd(x,Q(2)),'moles',[[qd(x,Q(4)),'the runs are taken as the water'],[qm(x,Q(2)),'the hydrogen’s coefficient of 4 is left out'],[x,'each mole of hydrogen is taken to give a mole of water']]));
//@src
S('13·space2.s_crew','13·space2','kilograms a day','what a crew uses',()=>{ const n=pk([2,3,4,6]), k=pk([['water',Q(7,2)],['oxygen',Q(21,25)]]), v=qm(Q(n),k[1]), w=pk(WHO); return {v,story:w+' works out at '+AT()+' what a station crew of '+n+' uses of '+k[0]+': '+D_r13space2(v)+' kilograms a day.'}; });
S('13·space2.s_cell','13·space2','moles','oxygen from the cell',()=>{ const n=pk([105,120,150,210,240]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' how much oxygen a station’s cell made in a day: '+n+' moles.'}; });
