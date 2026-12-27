/* 8·chme8 How Is Food Cooked by Squeezing, Baking, Frying or Pressure? (chemical engineering, rung 8). Techniques: proofing,
   oven, frying, extrusion-cooking, pressure-and-pulse. Numbers only from the page: 3000 loaves an hour proofed 50 minutes; band
   1.2 m a minute for 30 minutes; 2257 kJ to boil each kilogram of water; slices 80% water, crisps 2% water and 35% oil (dry 63%);
   2000 kg of oil held, 444 kg carried out an hour; die 3 mm, puff 9 mm; 90 kW for 600 kg an hour; a 300 L vessel filled 60%,
   6 minutes a cycle; 20 kV across 20 cm. Other times, speeds, shares and rates are made-up cases. All techniques linked. */
//@nl
const W_r08chme8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* proofing: loaves an hour times the proofing time in hours gives the places the proofer must hold */
nl('8·chme8.proof',{cite:'the proofing technique',mk:()=>({m:pick([30,40,45,50,60])}),
  say:(p,x,nm)=>'a bakery line makes '+nm+' loaves an hour and each must rise in the proofer for '+p.m+' minutes; give the places the proofer must hold',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&(n*p.m)%60===0?Q(n*p.m/60):null; },
  w:(x,p)=>W_r08chme8(Q(x.p*p.m,60),[['the minutes are used as if they were hours',Q(x.p*p.m)],['an hour’s loaves are taken as the room',x],['the rate is divided by the time, not multiplied',Q(x.p*60,p.m)],['the proofing minutes are given as the places',Q(p.m)],['the loaves made in a minute are given',Q(x.p,60)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.m+'/60 = '+r});
/* extrusion-cooking: the puff's cross-section grows as the square of the width ratio */
nl('8·chme8.puff',{cite:'the extrusion-cooking technique',mk:()=>({b:pick([6,8,9,12])}),
  say:(p,x,nm)=>'a melt leaves a die hole '+nm+' mm wide and puffs to a piece '+p.b+' mm wide; give how many times the cross-section has grown',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.b))?qm(qd(Q(p.b),x),qd(Q(p.b),x)):null,
  w:(x,p)=>{ const k=qd(Q(p.b),x); return W_r08chme8(qm(k,k),[['the width ratio is not squared',k],['the width ratio is cubed',qm(k,qm(k,k))],['the widths are taken away, not divided',qsub(Q(p.b),x)],['the width ratio is doubled, not squared',qm(k,Q(2))]]); },
  ln:(x,p,r)=>'('+p.b+' ÷ '+qs(x)+')² = '+r});
/* extrusion-cooking: the screw motor's kilowatts over the kilograms an hour, as watt hours a kilogram */
nl('8·chme8.work',{cite:'the extrusion-cooking technique',mk:()=>({m:pick([300,400,500,600,800,1000])}),
  say:(p,x,nm)=>'a cooking extruder’s screw motor draws '+nm+' kilowatts while it makes '+p.m+' kg an hour; give the work a kilogram, in watt hours',
  f:(x,p)=>qpos(x)?qm(x,Q(1000,p.m)):null,
  w:(x,p)=>W_r08chme8(qm(x,Q(1000,p.m)),[['the kilowatts are left as they are, not turned into watts',qd(x,Q(p.m))],['the power is read as the work a kilogram',x],['a factor of ten slips in turning kilowatts into watts',qm(x,Q(100,p.m))],['the mass rate is put over the power',qd(Q(p.m),x)]]),
  ln:(x,p,r)=>qs(x)+' × 1000 ÷ '+p.m+' = '+r});
/* pressure-and-pulse: a pulse's strength is the voltage over the gap */
nl('8·chme8.pulse',{cite:'the pressure-and-pulse technique',mk:()=>({g:pick([4,5,10,20])}),
  say:(p,x,nm)=>'potatoes pass between two electrodes '+p.g+' cm apart, pulsed at '+nm+' kilovolts; give the pulse’s strength, in kilovolts for each centimetre',
  f:(x,p)=>qpos(x)?qd(x,Q(p.g)):null,
  w:(x,p)=>W_r08chme8(qd(x,Q(p.g)),[['the gap is put over the voltage',qd(Q(p.g),x)],['the voltage is multiplied by the gap',qm(x,Q(p.g))],['the gap is taken in millimetres',qd(x,Q(10*p.g))],['the gap is left out',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.g+' = '+r});
sd('8·chme8.counts','8·chme8','line rates, die widths, powers and voltages',()=>pick([pick([12,60,120,240,360,600,900]),pick([2,3,4]),pick([60,90,120]),pick([10,20,40])]));
//@st
const F_r08chme8=a=>a.p/a.q;
const V_r08chme8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r08chme8(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* oven: minutes of baking to the tunnel's length, band speed times time */
T('8·chme8.band','8·chme8','minutes','metres','the oven technique',
  q=>{ const s=pk([Q(6,5),Q(4,5),Q(3,2),Q(2)].filter(s=>nice(qm(q.v,s))&&F_r08chme8(q.v)<=120)); return s?{s}:null; },
  p=>'that is how long a loaf must bake, riding a steel band through a tunnel oven at '+qs(p.s)+' metres a minute; the tunnel’s length is the band speed times the baking time: find it in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r08chme8(qm(x,p.s),[[qd(x,p.s),'the time is divided by the band speed'],[qm(qm(x,p.s),Q(60)),'the minutes are turned into seconds as well'],[qa(x,p.s),'the speed is added to the time']]));
/* oven: kilograms of water driven off as steam to the heat it costs, 2257 kJ a kilogram */
T('8·chme8.steam','8·chme8','kilograms','kilojoules of heat','the oven technique',
  q=>nice(q.v)&&F_r08chme8(q.v)<=44?{}:null,
  ()=>'that is the water a tunnel oven drives off as steam from its loaves, and each kilogram takes about 2257 kilojoules to boil: find the heat it costs, in kilojoules',
  (p,x)=>qm(x,Q(2257)),
  (p,x)=>V_r08chme8(qm(x,Q(2257)),[[qm(x,Q(100)),'the 100 °C of boiling is used for the heat a kilogram'],[qm(x,Q(2357)),'the 100 °C is added to the heat to boil'],[qm(x,Q(2157)),'the 100 °C is taken off the heat to boil'],[qd(x,Q(2257)),'the mass is divided by the heat to boil'],[qm(x,Q(2257,1000)),'the kilograms are taken as grams']]));
/* frying: kilograms of slices to kilograms of crisps, by a balance on the dry part */
T('8·chme8.fry','8·chme8','kilograms','kilograms','the frying technique',
  q=>{ const c=pk([[80,2,35],[80,2,38],[75,5,35],[80,2,48]].filter(([w,cw,o])=>nice(qm(q.v,Q(100-w,100-cw-o)))&&F_r08chme8(q.v)<=20000)); return c?{w:c[0],cw:c[1],o:c[2],d:100-c[1]-c[2]}:null; },
  p=>'that is the mass of potato slices fed to a fryer, '+p.w+'% water; the crisps come out '+p.cw+'% water and '+p.o+'% oil, so the dry part, which passes unchanged, is '+p.d+'% of a crisp: find the crisps made, in kilograms',
  (p,x)=>qm(x,Q(100-p.w,p.d)),
  (p,x)=>V_r08chme8(qm(x,Q(100-p.w,p.d)),[[qm(x,Q(100-p.w,100)),'the dry part is given, not the crisps it makes'],[qm(x,Q(p.d,100)),'the crisps’ dry share is taken of the slices'],[qm(x,Q(100-p.w,100-p.o)),'the oil is left out of the crisp']]));
/* frying: kilograms of oil a fryer holds to the oil turnover in hours */
T('8·chme8.turn','8·chme8','kilograms','hours','the frying technique',
  q=>{ const c=pk([100,200,250,400,500].filter(c=>nice(qd(q.v,Q(c)))&&F_r08chme8(qd(q.v,Q(c)))<=24&&F_r08chme8(qd(q.v,Q(c)))>=1/2)); return c?{c}:null; },
  p=>'that is the oil a fryer holds, and the crisps carry out '+p.c+' kg of oil an hour, made good with fresh oil; the oil turnover is the oil held over the oil carried out an hour: find it in hours',
  (p,x)=>qd(x,Q(p.c)),
  (p,x)=>V_r08chme8(qd(x,Q(p.c)),[[qd(Q(p.c),x),'the oil carried out is put over the oil held'],[qm(qd(x,Q(p.c)),Q(60)),'the hours are given as minutes'],[qd(x,Q(2*p.c)),'the fresh oil added is counted on top of the oil carried out']]));
/* pressure-and-pulse: a vessel's litres to the litres of juice it treats in an hour */
T('8·chme8.press','8·chme8','litres','litres','the pressure-and-pulse technique',
  q=>{ const c=pk([[60,6],[60,5],[50,6],[60,10],[50,4]].filter(([f,m])=>nice(qm(q.v,Q(f*60,100*m)))&&F_r08chme8(q.v)<=2000)); return c?{f:c[0],m:c[1]}:null; },
  p=>'that is the volume of a thick steel vessel that presses sealed bottles of juice in water; the bottles fill '+p.f+'% of it, the gaps between them the rest, and a cycle takes '+p.m+' minutes: find the litres of juice it treats in an hour',
  (p,x)=>qm(x,Q(p.f*60,100*p.m)),
  (p,x)=>V_r08chme8(qm(x,Q(p.f*60,100*p.m)),[[qm(x,Q(60,p.m)),'the gaps between the bottles are counted as juice'],[qm(x,Q(p.f,100)),'one cycle is given, not an hour'],[qm(x,Q(p.f*p.m,100)),'the cycle’s minutes are multiplied, not divided into the hour']]));
//@src
S('8·chme8.s_steam','8·chme8','kilograms','water baked out of a batch of loaves',()=>{ const n=pk([6,9,12,18,30]), w=pk(WHO); return {v:Q(n),story:w+' weighs a batch of dough before and after a tunnel oven at '+AT()+': '+n+' kg of water has gone as steam.'}; });
S('8·chme8.s_oil','8·chme8','kilograms','the oil a fryer holds',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads the oil held in a long fryer at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
S('8·chme8.s_slices','8·chme8','kilograms','potato slices for a fryer',()=>{ const n=pk([100,200,300,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the potato slices fed to a fryer at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
S('8·chme8.s_vessel','8·chme8','litres','a high-pressure vessel',()=>{ const n=pk([100,200,300,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the size of a high-pressure vessel for juice at '+AT()+': '+n+' litres.'}; });
