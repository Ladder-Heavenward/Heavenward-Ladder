/* 5·eng7 Why Change What Carries the Energy? (engineering, rung 5: fractions allowed). Techniques: limit, fluid-force, heat-carrier,
   signal-carrier. Numbers only from the page: pump piston 5 cm², press 250 cm², a push of 200 N gives 40 N a cm² and 10,000 N, the
   area ratio 50, the pump piston travelling 50 for each 1 the press rises; a kilopascal is a thousand newtons on a square metre, and
   kilopascals times litres are joules (15,000 kPa × 2 L = 30 kJ); each tonne of pebbles takes 400,000 kJ a trip, the gas needs
   6,000,000 kJ an hour, so 15 tonnes an hour; each change of carrier keeps 9/10, three changes keep (9/10)³.
   Other piston areas, pressures, ratios, shares kept and changes are stated cases.
   No link: the limit technique asks whether the carrier is what stands in the way, a judgement with nothing to count. */
//@nl
const W_r05eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* heat-carrier: the carrier's flow is the duty over what each unit of carrier takes across on a trip */
nl('5·eng7.pebbles',{cite:'the heat-carrier technique',mk:()=>({k:pick([2,4,4,5])}),
  say:(p,x,nm)=>'a gas must be given '+nm+' hundred thousand kilojoules of heat an hour, and each tonne of a moving heat carrier takes '+p.k+' hundred thousand kilojoules across on each trip round; give the tonnes of carrier that must pass each hour',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r05eng7(qd(x,Q(p.k)),[['the duty is multiplied by what each tonne takes, not divided',qm(x,Q(p.k))],['the division is turned upside down, carrier over duty',qd(Q(p.k),x)],['each tonne is taken to make the round trip twice an hour',qd(x,Q(2*p.k))],['each tonne is taken to carry a single hundred thousand kilojoules',x]]),
  ln:(x,p,r)=>'flow = duty ÷ what a tonne takes = '+qs(x)+' ÷ '+p.k+' = '+r});
/* signal-carrier: the shares kept at each change of carrier multiply */
nl('5·eng7.arrive',{cite:'the signal-carrier technique',mk:()=>({s:pick([Q(9,10),Q(1,2),Q(4,5),Q(3,4),Q(2,3)]),n:pick([2,3])}),
  say:(p,x,nm)=>'a signal sets out with a strength of '+nm+' units and changes carrier '+p.n+' times, each change keeping '+qs(p.s)+' of the strength that reaches it; give the strength that arrives',
  f:(x,p)=>qpos(x)?qm(x,qpow(p.s,p.n)):null,
  w:(x,p)=>{ const lost=qsub(Q(1),p.s); return W_r05eng7(qm(x,qpow(p.s,p.n)),[['only one change is counted',qm(x,p.s)],['the shares lost are added up and taken off once, not the shares kept multiplied',qm(x,qsub(Q(1),qm(lost,Q(p.n))))],['the share lost is multiplied at each change, not the share kept',qm(x,qpow(lost,p.n))],['the share kept is multiplied by the number of changes',qm(x,qm(p.s,Q(p.n)))]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.s)+')'+(p.n===2?'²':'³')+' = '+r});
sd('5·eng7.amounts','5·eng7','heat duties and signal strengths',()=>pick([8,12,16,20,24,40,60,100,1000]));
//@st
const V_r05eng7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fluid-force: newtons pushed on a pump piston to the pressure in the shut-in oil, in kilopascals */
T('5·eng7.pressure','5·eng7','newtons','kilopascals','the fluid-force technique',
  q=>{ const A=pk([2,4,5,5,8,10].filter(A=>{ const v=qm(q.v,Q(10,A)); return nice(v)&&qf(v)<=60000; })); return A?{A}:null; },
  p=>'that is the push on a pump piston of '+p.A+' square centimetres, pressing on oil shut in a hose; pressure is push per unit of area, a kilopascal is a thousand newtons on a square metre, and a square metre is 10,000 square centimetres: find the pressure in the oil, in kilopascals',
  (p,x)=>qm(x,Q(10,p.A)),
  (p,x)=>V_r05eng7(qm(x,Q(10,p.A)),[[qd(x,Q(p.A)),'the newtons on each square centimetre are taken as kilopascals'],[qm(x,Q(10*p.A)),'the push is multiplied by the area, not divided'],[qm(x,Q(1,p.A*100)),'the square centimetres are turned into square metres the wrong way']]));
/* fluid-force: the pressure in shut-in oil to the force on a press piston of A square centimetres */
T('5·eng7.ram','5·eng7','kilopascals','newtons','the fluid-force technique',
  q=>{ const A=pk([50,100,250,250,400].filter(A=>{ const v=qm(q.v,Q(A,10)); return nice(v)&&qf(v)<=60000; })); return A?{A}:null; },
  p=>'that is the pressure in oil shut in a hose, the same everywhere in it; it pushes on a press piston of '+p.A+' square centimetres, and a kilopascal is a thousand newtons on a square metre of 10,000 square centimetres: find the force on the press piston, in newtons',
  (p,x)=>qm(x,Q(p.A,10)),
  (p,x)=>V_r05eng7(qm(x,Q(p.A,10)),[[qm(x,Q(p.A)),'the kilopascals are taken as newtons on each square centimetre'],[qd(qm(x,Q(10)),Q(p.A)),'the pressure is divided by the area, not multiplied'],[x,'the pressure is taken as the force, as if the area did not count']]));
/* fluid-force: how far a press piston rises to how far the pump piston travels, in the opposite ratio to the areas */
T('5·eng7.travel','5·eng7','centimetres','centimetres','the fluid-force technique',
  q=>{ const k=pk([10,20,50,50].filter(k=>{ const v=qm(q.v,Q(k)); return nice(v)&&qf(v)<=5000; })); return k?{k}:null; },
  p=>'that is how far a press piston rises; the oil the pump piston sends is the oil the press piston takes, and the press piston’s area is '+p.k+' times the pump piston’s: find how far the pump piston travels in all, in centimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05eng7(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the distances are taken in the same ratio as the areas'],[x,'the small piston is taken to move as far as the large one'],[qm(x,Q(p.k*p.k)),'the area ratio is squared']]));
/* fluid-force: litres of oil pushed at a stated pressure to the energy carried, kilopascals times litres being joules */
T('5·eng7.stroke','5·eng7','litres','kilojoules','the fluid-force technique',
  q=>{ const P=pk([5000,10000,15000,15000,20000].filter(P=>{ const v=qm(q.v,Q(P,1000)); return nice(v)&&qf(v)<=60000; })); return P?{P}:null; },
  p=>'that is the volume of oil a pump pushes at '+p.P.toLocaleString('en-US')+' kilopascals, and a kilopascal times a litre is a joule: find the energy the oil carries, in kilojoules',
  (p,x)=>qm(x,Q(p.P,1000)),
  (p,x)=>V_r05eng7(qm(x,Q(p.P,1000)),[[qm(x,Q(p.P)),'the joules are not turned into kilojoules'],[qd(Q(p.P,1000),x),'the pressure is divided by the volume, not multiplied'],[qm(x,Q(p.P,1000000)),'the thousand is taken off twice']]));
//@src
S('5·eng7.s_push','5·eng7','newtons','a push on a pump handle',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' works the pump handle of an oil press at '+AT()+', pushing its small piston with '+n+' newtons.'}; });
S('5·eng7.s_oil','5·eng7','litres','oil in one stroke',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' reads the stroke of an oil pump at '+AT()+': it pushes '+n+' litre'+(n===1?'':'s')+' of oil.'}; });
