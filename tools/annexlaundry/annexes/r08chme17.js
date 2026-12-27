/* 8·chme17 How Big Must a Relief Valve, Bursting Disc or Flare Be? (plant safety, rung 8). Techniques: worst-case, nozzle, disc,
   foaming-vent, flare, flare-distance. Numbers only from the page: set 1000 kPa, a tenth over (a fifth in a fire), the air's 101 kPa;
   a pool fire drives about 22 kW through each wetted m²; 300 kJ to boil each kg (400 for the batch); about 2.7 kg/s through each m²
   for each kPa absolute (other tabled figures are dealt as cases); a disc band ±50 on 1000 kPa, run at 0.9 of the band's bottom;
   2.5 kJ a kg a degree, warming 2 °C a minute; 46 000 kJ a kg, a fifth shining out; heat falls as one over the distance squared.
   No link: the flare technique (headers, catch drum, water seal, let-down to half in a quarter hour) has only the halving, which
   is filler; the flare distance itself needs a square root of 184 000 ÷ 20.2, which is not exact, so the inverse-square rule is linked. */
//@nl
const W3_r08chme17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* flare-distance: the heat falling on each square metre goes as one over the distance squared */
nl('8·chme17.inv',{cite:'the flare-distance technique',mk:()=>pick([{k:Q(2)},{k:Q(3)},{k:Q(1,2)},{k:Q(4)}]),
  say:(p,x,nm)=>'the heat from a flare falling on each square metre at some distance from the flame’s middle is '+nm+' kW; give it, in kW, at '+(p.k.q===1?qs(p.k)+' times':'half')+' that distance',
  f:(x,p)=>qpos(x)?qd(x,qm(p.k,p.k)):null,
  w:(x,p)=>W3_r08chme17(qd(x,qm(p.k,p.k)),[['the heat is taken to fall in proportion to the distance',qd(x,p.k)],['the square is put the wrong way up',qm(x,qm(p.k,p.k))],['the heat is taken to fall as the cube of the distance',qd(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.k)+'² = '+r});
sd('8·chme17.heats','8·chme17','heat falling on each square metre, in kW',()=>pick([Q(4),Q(8),Q(16),Q(36),Q(8,5),Q(1),Q(9),Q(64)]));
//@st
const V3_r08chme17=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* worst-case: wetted wall in a pool fire to the heat driven in, about 22 kW a square metre */
T('8·chme17.fire','8·chme17','square metres','kilowatts','the worst-case technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=400&&nice(qm(q.v,Q(22)))?{}:null; },
  p=>'that is the wall of a drum wetted by liquid, and a standard’s rule says a pool fire under a drum with drains and fire water drives about 22 kW through each square metre of it: find the heat driven in, in kilowatts',
  (p,x)=>qm(x,Q(22)),
  (p,x)=>V3_r08chme17(qm(x,Q(22)),[[qd(x,Q(22)),'the wall is divided by the rule’s figure'],[qa(x,Q(22)),'the figure is added to the wall'],[qm(x,Q(44)),'the wall is counted on both faces']]));
/* worst-case: heat into a boiling liquid to the vapour made, heat over the heat to boil each kilogram */
T('8·chme17.boil','8·chme17','kilowatts','kilograms a second','the worst-case technique',
  q=>{ const f=q.v.p/q.v.q; if(f>20000) return null; const k=pk([300,400].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the heat going into a liquid at its boiling point, and each kilogram of it takes '+p.k+' kJ to boil: find the vapour made, the heat over the heat to boil, in kilograms a second',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r08chme17(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the heat is multiplied by the heat to boil'],[qd(x,Q(p.k*60)),'the kilowatts are taken as kilojoules a minute'],[qd(x,Q(p.k===300?400:300)),'the other liquid’s heat to boil is used']]));
/* nozzle: a set pressure to the absolute relieving pressure, a tenth (a fifth in a fire) over, plus the air's 101 kPa */
T('8·chme17.abs','8·chme17','kilopascals','kilopascals','the nozzle technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<100||q.v.p>5000) return null; return pk([{o:Q(11,10),w:'a tenth, as for a blocked outlet'},{o:Q(6,5),w:'a fifth, as in a fire'}]); },
  p=>'that is the set pressure of a relief valve, read on a gauge, and the pressure may rise '+p.w+', above it while the valve opens; the gas rate goes with the absolute pressure, the air’s 101 kPa added: find the absolute relieving pressure in kilopascals',
  (p,x)=>qa(qm(x,p.o),Q(101)),
  (p,x)=>V3_r08chme17(qa(qm(x,p.o),Q(101)),[[qm(x,p.o),'the air’s 101 kPa is left out, as if the gauge read absolute'],[qa(x,Q(101)),'the rise allowed is left out'],[qm(qa(x,Q(101)),p.o),'the rise is taken on the air’s pressure as well'],[qa(qm(x,p.o.q===5?Q(11,10):Q(6,5)),Q(101)),'the other case’s rise is used']]));
/* nozzle: a gas's sizing rate to the nozzle area, the rate over (tabled figure × absolute pressure), in square centimetres */
T('8·chme17.nozzle','8·chme17','kilograms a second','square centimetres','the nozzle technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f>200) return null; const m=pk([[Q(27,10),1000],[Q(5,2),1000],[Q(5,2),2000],[Q(2),1000],[Q(2),1250],[Q(5,2),800]].filter(([k,P])=>nice(qd(qm(q.v,Q(10000)),qm(k,Q(P)))))); return m?{k:m[0],P:m[1]}:null; },
  p=>'that is the rate a gas relief valve must carry, and its tables give '+(p.k.q===1?qs(p.k):(p.k.p/p.k.q).toString())+' kg/s through each square metre for each kPa of the absolute relieving pressure, here '+p.P.toLocaleString('en-US')+' kPa: find the nozzle area, the rate over the mass each square metre passes, in square centimetres',
  (p,x)=>qd(qm(x,Q(10000)),qm(p.k,Q(p.P))),
  (p,x)=>{ const r=qd(qm(x,Q(10000)),qm(p.k,Q(p.P))); return V3_r08chme17(r,[[qd(r,Q(100)),'square metres are turned to square centimetres by a hundred'],[qd(qm(x,Q(10000)),Q(p.P)),'the tabled figure is left out, as if the pressure alone gave the mass a square metre'],[qd(qm(x,Q(10000)),p.k),'the pressure is left out, as if the tabled figure alone gave the mass a square metre'],[qm(r,Q(2)),'the rate is counted twice, as if two failures came at once']]); });
/* disc: a disc's marked pressure, a band of ±b about it, to the highest running pressure, 0.9 of the band's bottom */
T('8·chme17.disc','8·chme17','kilopascals','kilopascals','the disc technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<200||q.v.p>8000) return null; const b=pk([25,50,100].filter(b=>b*8<=q.v.p)); return b?{b}:null; },
  p=>'that is the marked pressure of a bursting disc, which bursts within '+p.b+' kPa either side of it, and the running pressure is kept at 0.9 of the band’s bottom so the disc does not tire: find the highest running pressure in kilopascals',
  (p,x)=>qm(Q(9,10),qa(x,Q(-p.b))),
  (p,x)=>V3_r08chme17(qm(Q(9,10),qa(x,Q(-p.b))),[[qm(Q(9,10),x),'the band is forgotten and the margin taken off the marked pressure'],[qa(x,Q(-p.b)),'the margin is left off the band’s bottom'],[qm(Q(9,10),qa(x,Q(p.b))),'the band’s top is used instead of its bottom']]));
/* foaming-vent: a self-heating batch's mass to the heat it makes, mass × 2.5 kJ a kg a degree × warming a minute ÷ 60 */
T('8·chme17.runaway','8·chme17','kilograms','kilowatts','the foaming-vent technique',
  q=>{ const f=q.v.p/q.v.q; if(f<50||f>20000) return null; const r=pk([1,2,3,6].filter(r=>nice(qm(q.v,Q(5*r,120))))); return r?{r}:null; },
  p=>'that is a batch whose heat-giving change runs faster as it warms; each kilogram takes 2.5 kJ to warm a degree, and a test cell that loses no heat finds it warming '+p.r+' °C a minute at the vent’s set pressure: find the heat it makes in kilowatts',
  (p,x)=>qm(x,Q(5*p.r,120)),
  (p,x)=>V3_r08chme17(qm(x,Q(5*p.r,120)),[[qm(x,Q(5*p.r,2)),'the warming a minute is used as if it were a second'],[qm(x,Q(p.r,60)),'the heat to warm each kilogram a degree is left out'],[qm(x,Q(p.r,150)),'the mass is divided by the heat to warm a kilogram, not multiplied']]));
/* flare-distance: gas burned to the heat shining out, 46 000 kJ a kilogram and a fifth of it as radiation */
T('8·chme17.shine','8·chme17','kilograms a second','kilowatts','the flare-distance technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=10&&nice(qm(q.v,Q(9200)))?{}:null; },
  p=>'that is the gas a flare burns, each kilogram giving 46 000 kJ, and about a fifth of the heat released leaves as heat shining outward: find the heat shining out in kilowatts',
  (p,x)=>qm(x,Q(9200)),
  (p,x)=>V3_r08chme17(qm(x,Q(9200)),[[qm(x,Q(46000)),'the fifth is left out, so all the heat is taken to shine'],[qm(x,Q(4600)),'a tenth is taken instead of a fifth'],[qm(x,Q(46,5)),'the 46 000 kJ is read as 46'],[qd(Q(46000),qm(x,Q(5))),'the heat a kilogram is divided by the gas']]));
//@src
S('8·chme17.s_wall','8·chme17','square metres','a drum’s wetted wall',()=>{ const n=pk([50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' works out the fire case for a drum at '+AT()+': '+n+' square metres of its wall are wetted by liquid.'}; });
S('8·chme17.s_set','8·chme17','kilopascals','a relief valve’s set pressure',()=>{ const n=pk([500,800,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads a relief valve’s nameplate at '+AT()+': it is set to open at '+n.toLocaleString('en-US')+' kPa on the gauge.'}; });
S('8·chme17.s_flare','8·chme17','kilograms a second','gas sent to a flare',()=>{ const c=pk([[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' reads the flow to a small flare at '+AT()+' during a let-down: '+c[1]+' kg of gas a second.'}; });
