/* 17·chme10 How Does a Bed of Catalyst Behave Like a Boiling Liquid? (chemical engineering, rung 17). Techniques: bubbling-bed,
   fast-bed, cracker, growing-grain, boiling-cooling.
   Numbers only from the page: the push across a floating bed is its weight over the floor area (0.6 bar on 50 m², about 300 t, g
   taken as 10); contact time = riser length over the powder's speed (40 m at 10 m/s, 4 s); powder per kg of oil = heat needed over
   1.1 × (710 − 520) = 209 kJ a kg; gas per kg of plastic = 3400 kJ over 1.7 × 40 = 68 kJ a kg; heat of boiling about 350 kJ a kg.
   Other areas, speeds and temperature falls are made-up cases.
   All techniques linked; no number links, since every technique on the page carries an amount with a unit. */
//@st
const SI_r17chme10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme10=v=>nice(v)&&SI_r17chme10(v);
const V_r17chme10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme10(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bubbling-bed: kilopascals of push across a floating bed to tonnes of powder, push × floor area ÷ g */
T('17·chme10.bed','17·chme10','kilopascals','tonnes','the bubbling-bed technique',
  q=>{ const a=pk([50,20,10,5,2].filter(a=>OK_r17chme10(qm(q.v,Q(a,10)))&&qf(qm(q.v,Q(a,10)))<=999)); return a?{a}:null; },
  p=>'that is the push lost across a floating bed of catalyst powder, read between pressure taps at its foot and its top; once floating, the push is the bed’s weight over its floor area of '+p.a+' m², and g is taken as 10 newtons a kilogram: find the powder the bed holds, in tonnes',
  (p,x)=>qm(x,Q(p.a,10)),
  (p,x)=>V_r17chme10(qm(x,Q(p.a,10)),[[qm(x,Q(p.a)),'the kilonewtons are read as tonnes, g left out'],[qd(x,Q(10)),'the floor area is left out'],[qd(x,Q(10*p.a)),'the push is divided by the area, not multiplied'],[qm(x,Q(p.a,100)),'g is taken as 100']]));
/* fast-bed: metres of riser to seconds of contact, length over the powder's speed */
T('17·chme10.riser','17·chme10','metres','seconds','the fast-bed technique',
  q=>{ if(!(qf(q.v)>=5&&qf(q.v)<=200)) return null; const v=pk([10,8,5,20,15].filter(v=>OK_r17chme10(qd(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the height of the riser of a fast bed, up which the gas carries catalyst powder rising at '+p.v+' m/s before cyclones part them at the top: find how long the powder meets the gas, in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r17chme10(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the length is multiplied by the speed'],[qd(Q(p.v),x),'the speed is divided by the length'],[qd(qm(x,Q(2)),Q(p.v)),'the trip down the standpipe is counted as contact too']]));
/* cracker: kilojoules of heat the riser needs to kilograms of powder, heat over (heat capacity × fall) */
T('17·chme10.powder','17·chme10','kilojoules of heat','kilograms','the cracker technique',
  q=>{ const m=pk([[Q(11,10),190,710],[Q(11,10),200,720],[Q(1),200,720],[Q(11,10),180,700],[Q(6,5),200,720],[Q(5,4),200,720],[Q(1),180,700]].filter(m=>OK_r17chme10(qd(q.v,qm(m[0],Q(m[1])))))); return m?{c:m[0],d:m[1],t:m[2]}:null; },
  p=>'that is the heat a cracker’s riser needs to warm, boil and crack its oil, all brought by hot catalyst powder; each kilogram of powder has a heat capacity of '+qs(p.c)+' kJ a kilogram a degree and falls from the regenerator’s '+p.t+' °C to 520 °C at the riser’s top: find the powder needed, in kilograms',
  (p,x)=>qd(x,qm(p.c,Q(p.d))),
  (p,x)=>V_r17chme10(qd(x,qm(p.c,Q(p.d))),[[qd(x,Q(p.d)),'the heat capacity is left out'],[qd(x,qm(p.c,Q(p.t))),'the regenerator’s whole temperature is used, not the fall'],[qd(x,qm(p.c,Q(520))),'the riser’s top temperature is used as the fall'],[qd(x,p.c),'the fall is left out']]));
/* growing-grain: kilograms of plastic made to kilograms of gas sent round, 3400 kJ a kilogram over (1.7 × the warming) */
T('17·chme10.loop','17·chme10','kilograms','kilograms','the growing-grain technique',
  q=>{ const d=pk([[40,50],[20,100],[50,40],[25,80]].filter(d=>OK_r17chme10(qm(q.v,Q(d[1]))))); return d?{d:d[0],k:d[1]}:null; },
  p=>'that is the polyethylene a growing-grain bed makes; each kilogram made gives off about 3400 kJ, carried off by ethylene gas sent round the loop at 1.7 kJ a kilogram a degree, warmed by '+p.d+' degrees as it passes up the bed: find the gas that must be sent round, in kilograms',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme10(qm(x,Q(p.k)),[[qm(x,Q(2000)),'the warming is left out'],[qm(x,Q(3400,p.d)),'the heat capacity is left out'],[qd(x,Q(p.k)),'the heat is multiplied by the gas’s share, not divided'],[x,'one kilogram of gas is taken to carry one of plastic']]));
/* boiling-cooling: kilograms of liquid that boil in the bed to kilojoules of heat carried off, at about 350 kJ a kilogram */
T('17·chme10.boil','17·chme10','kilograms','kilojoules of heat','the boiling-cooling technique',
  q=>OK_r17chme10(qm(q.v,Q(350)))&&qf(q.v)<=2000?{}:null,
  ()=>'that is the liquid, such as isopentane, condensed from the returning gas and blown in under the grid, where it boils in the hot bed; each kilogram that boils carries off its heat of boiling, about 350 kJ: find the heat carried off by boiling, in kilojoules',
  (p,x)=>qm(x,Q(350)),
  (p,x)=>V_r17chme10(qm(x,Q(350)),[[qm(x,Q(68)),'the liquid is taken to carry only the gas’s warming, 68 kJ a kilogram'],[qd(x,Q(350)),'the mass is divided by the heat of boiling'],[qm(x,Q(418)),'the warming is counted on top of the boiling'],[qm(x,Q(35)),'the heat of boiling is read a tenfold short']]));
//@src
S('17·chme10.s_push','17·chme10','kilopascals','the push across a floating bed',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the pressure taps up the wall of a floating catalyst bed at '+AT()+': the push across the bed is '+n+' kilopascals.'}; });
S('17·chme10.s_heat','17·chme10','kilojoules of heat','heat a riser needs',()=>{ const n=pk([1100,1200,1320,2200,3400]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that each kilogram of oil fed to a cracker’s riser needs '+n.toLocaleString('en-US')+' kilojoules of heat.'}; });
