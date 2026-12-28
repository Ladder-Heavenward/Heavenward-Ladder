/* 14·phys5 How Much Work Can a Small Temperature Difference Give? (physics, rung 14). Techniques: reading, cap, most-power,
   thermoelectric, geothermal. Numbers only from the page: the cap 1 − Tc/Th in kelvin (290 and 295; 298 and 838); the most-power
   share 1 − √(Tc/Th); a module of 0.05 V a kelvin, 2 Ω, across 60 K, most power V²/(4r); the factor (√(1 + ZT) − 1)/(√(1 + ZT) + Tc/Th);
   water at 4.18 kJ a kg a K, 100 kg a second cooled by 80 K; rock at 0.8 kJ a kg a K cooled by 50 K; a borehole gives 50 W a metre.
   Other temperatures, flows, voltages and merits are made-up cases.
   No link: the reading technique (naming hot side, cold side, fluid and which way the work goes is a judgement, not an amount). */
//@nl
const W_r14phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r14phys5=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* cap: no engine's share passes 1 − Tc/Th, both in kelvin */
const CC_r14phys5=x=>{ if(!qpos(x)) return 300; const c=[300,290,280,250,270,320,240,200].find(c=>qlt(Q(c),x)&&qsub(Q(1),qd(Q(c),x)).q<=12); return c||300; };
const CM_r14phys5=x=>{ if(!qpos(x)) return 300; const c=[300,225,400,256,324,196,288,200,100].find(c=>qlt(Q(c),x)&&SQ_r14phys5(qd(Q(c),x))); return c||300; };
nl('14·phys5.cap',{cite:'the cap technique',mk:()=>({}),
  say:(p,x,nm)=>'a heat engine takes heat in at '+nm+' kelvin and gives it out at '+CC_r14phys5(x)+' kelvin: give the cap on its share, the most of the heat it can turn into work',
  f:(x,p)=>qpos(x)&&qlt(Q(CC_r14phys5(x)),x)&&qlt(x,Q(5000))?qsub(Q(1),qd(Q(CC_r14phys5(x)),x)):null,
  w:(x,p)=>{ const r=qsub(Q(1),qd(Q(CC_r14phys5(x)),x)), h=qsub(x,Q(273)), c=Q(CC_r14phys5(x)-273); return W_r14phys5(r,[['the cold over the hot is given, not one less it',qd(Q(CC_r14phys5(x)),x)],['the difference is taken over the cold temperature',qd(qsub(x,Q(CC_r14phys5(x))),Q(CC_r14phys5(x)))],['the temperatures are put in as degrees Celsius',qpos(h)&&qlt(c,h)&&c.p>0?qsub(Q(1),qd(c,h)):null],['the most-power share is given, half the cap',qd(r,Q(2))]]); },
  ln:(x,p,r)=>'1 − '+CC_r14phys5(x)+' ÷ '+qs(x)+' = '+r});
/* most-power: an engine fed through a wall gives most power at a share of 1 − √(Tc/Th) */
nl('14·phys5.most',{cite:'the most-power technique',mk:()=>({}),
  say:(p,x,nm)=>'a heat engine fed through a wall from a source at '+nm+' kelvin gives its waste to a cold side at '+CM_r14phys5(x)+' kelvin: give the share it turns into work when run for most power',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(CM_r14phys5(x)),x)||!qlt(x,Q(5000))) return null; const s=SQ_r14phys5(qd(Q(CM_r14phys5(x)),x)); return s?qsub(Q(1),s):null; },
  w:(x,p)=>{ const s=SQ_r14phys5(qd(Q(CM_r14phys5(x)),x)); return W_r14phys5(qsub(Q(1),s),[['the cap is given, run as if no wall held the heat back',qsub(Q(1),qd(Q(CM_r14phys5(x)),x))],['the one is forgotten: the root itself is given',s],['half the cap is taken, which holds only for a small difference',qd(qsub(Q(1),qd(Q(CM_r14phys5(x)),x)),Q(2))]]); },
  ln:(x,p,r)=>'1 − √('+CM_r14phys5(x)+' ÷ '+qs(x)+') = '+r});
/* thermoelectric: the factor on the cap, (√(1 + ZT) − 1)/(√(1 + ZT) + Tc/Th) */
nl('14·phys5.factor',{cite:'the thermoelectric technique',mk:()=>({r:pick([Q(3,4),Q(5,6),Q(4,5),Q(1,2),Q(2,3)])}),
  say:(p,x,nm)=>'a thermoelectric module has a merit ZT of '+nm+' and works with its cold side at '+qs(p.r)+' of its hot side’s temperature in kelvin: give the factor on the cap, (√(1 + ZT) − 1) over (√(1 + ZT) + Tc/Th)',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(200))) return null; const s=SQ_r14phys5(qa(Q(1),x)); return s?qd(qsub(s,Q(1)),qa(s,p.r)):null; },
  w:(x,p)=>{ const s=SQ_r14phys5(qa(Q(1),x)); return W_r14phys5(qd(qsub(s,Q(1)),qa(s,p.r)),[['the cold over hot is taken as 1',qd(qsub(s,Q(1)),qa(s,Q(1)))],['the cold over hot is left out',qd(qsub(s,Q(1)),s)],['the root is not taken',qd(x,qa(qa(Q(1),x),p.r))],['the cap itself is given',qsub(Q(1),p.r)]]); },
  ln:(x,p,r)=>{ const s=SQ_r14phys5(qa(Q(1),x)); return '√(1 + '+qs(x)+') = '+qs(s)+': ('+qs(s)+' − 1) ÷ ('+qs(s)+' + '+qs(p.r)+') = '+r; }});
sd('14·phys5.temps','14·phys5','hot temperatures and merits',()=>pick([pick([400,450,600,360,500,900,1200,840,320,480]),pick([3,8,15,24,Q(5,4)]),pick([576,400,729,484,900,625]),pick([400,900,1600,576])]));
//@st
const F_r14phys5=a=>a.p/a.q;
const SI_r14phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14phys5(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* thermoelectric: kelvin of difference across a module to its volts, S volts a kelvin */
T('14·phys5.volts','14·phys5','kelvin','volts','the thermoelectric technique',
  q=>{ if(F_r14phys5(q.v)>1000) return null; const s=pk([[Q(1,20),'0.05'],[Q(1,25),'0.04'],[Q(1,50),'0.02']].filter(s=>SI_r14phys5(qm(q.v,s[0])))); return s?{s:s[0],d:s[1]}:null; },
  p=>'that is the temperature difference across a thermoelectric module whose many pairs in a row give '+p.d+' volts for each kelvin of difference: find the voltage it gives, in volts',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r14phys5(qm(x,p.s),[[qd(x,p.s),'the difference is divided by the volts a kelvin'],[qm(qm(x,p.s),Q(1,2)),'half the voltage, the share left for a matched load, is given'],[x,'the volts a kelvin are left out']]));
/* thermoelectric: volts of a module to the most power it gives a load, V²/(4r) */
T('14·phys5.power','14·phys5','volts','watts','the thermoelectric technique',
  (q,c)=>{ if(F_r14phys5(q.v)>100) return null; const r=pk([1,2,3,4,5].filter(r=>SI_r14phys5(qd(qm(q.v,q.v),Q(4*r))))); return r?{r}:null; },
  p=>'that is the voltage a thermoelectric module gives across its pairs, with a hidden resistance of '+p.r+' ohm'+(p.r===1?'':'s')+'; most power goes into a load equal to its own resistance, V²/(4r): find that most power in watts',
  (p,x)=>qd(qm(x,x),Q(4*p.r)),
  (p,x)=>V_r14phys5(qd(qm(x,x),Q(4*p.r)),[[qd(qm(x,x),Q(p.r)),'the whole voltage is taken to fall across the load'],[qd(qm(x,x),Q(2*p.r)),'the load and the module are counted once, not as a sum squared'],[qd(x,Q(4*p.r)),'the voltage is not squared']]));
/* geothermal: kilograms a second of hot water to the kilowatts of heat it gives, flow × 4.18 × drop */
T('14·phys5.heat','14·phys5','kilograms a second','kilowatts','the geothermal technique',
  q=>{ if(F_r14phys5(q.v)>2000) return null; const d=pk([20,40,50,80].filter(d=>SI_r14phys5(qm(q.v,Q(209*d,50))))); return d?{d}:null; },
  p=>'that is the flow of hot water up a plant’s wells; it goes back down '+p.d+' K cooler, and water takes 4.18 kilojoules a kilogram for each kelvin: find the heat taken each second, in kilowatts',
  (p,x)=>qm(x,Q(209*p.d,50)),
  (p,x)=>V_r14phys5(qm(x,Q(209*p.d,50)),[[qm(x,Q(p.d)),'the specific heat is left out'],[qm(x,Q(209,50)),'the drop in temperature is left out'],[qm(x,Q(209*p.d*20)),'the 4.18 is taken as 4180 with the answer still in kilowatts']]));
/* geothermal: kilograms of rock to the heat in place, mass × 0.8 kJ a kg a K × the cooling allowed */
T('14·phys5.store','14·phys5','kilograms','kilojoules of heat','the geothermal technique',
  q=>{ if(F_r14phys5(q.v)>1e9) return null; const d=pk([50,20,10,25].filter(d=>SI_r14phys5(qm(q.v,Q(4*d,5))))); return d?{d}:null; },
  p=>'that is the mass of hot rock a set of wells draws on, rock taking 0.8 kilojoules a kilogram for each kelvin, and it may cool by '+p.d+' K: find the heat in place, in kilojoules',
  (p,x)=>qm(x,Q(4*p.d,5)),
  (p,x)=>V_r14phys5(qm(x,Q(4*p.d,5)),[[qm(x,Q(800*p.d)),'the 800 joules a kilogram are taken as kilojoules'],[qm(x,Q(p.d)),'the specific heat is left out'],[qm(x,Q(4,5)),'the cooling allowed is left out']]));
/* geothermal: kilowatts a house draws from the ground to metres of borehole, 50 watts a metre */
T('14·phys5.bore','14·phys5','kilowatts','metres','the geothermal technique',
  q=>F_r14phys5(q.v)<=500&&SI_r14phys5(qm(q.v,Q(20)))?{}:null,
  ()=>'that is the heat a house draws from the ground through a loop of pipe in a borehole, and rock gives a borehole about 50 watts for each metre: find the borehole’s length in metres',
  (p,x)=>qm(x,Q(20)),
  (p,x)=>V_r14phys5(qm(x,Q(20)),[[qd(x,Q(50)),'the kilowatts are not made watts'],[qm(x,Q(50)),'the 50 watts a metre multiply'],[qm(x,Q(1000)),'the 50 watts a metre are left out']]));
//@src
S('14·phys5.s_stove','14·phys5','kelvin','a stove fan’s difference',()=>{ const n=pk([20,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' measures a stove fan’s base and finned top at '+AT()+': they differ by '+n+' kelvin.'}; });
S('14·phys5.s_well','14·phys5','kilograms a second','hot water from wells',()=>{ const n=pk([10,20,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow of hot water up a plant’s wells at '+AT()+': '+n+' kilograms a second.'}; });
S('14·phys5.s_house','14·phys5','kilowatts','a house’s heat from the ground',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how much heat a house must draw from the ground in winter: '+n+' kilowatts.'}; });
