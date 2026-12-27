/* 5·inde10 How Long Does It Take to Plate a Part? (industrial engineering, rung 5: fractions allowed). Techniques: plating-time,
   current-efficiency, throwing-power, rectifier, barrel-or-rack, tank-places. Numbers only from the page: about 1.10 g of nickel an
   ampere-hour; a nickel bath about 95% efficient, chromium from chromic acid 15 to 25%; distances 5 : 1, score (5 − m) ÷ (5 + m − 2);
   250 dm² at 4 A/dm² is 1,000 A, the bath, slabs and contacts about 6 volts, 6 kW; copper at 2 A a mm², 500 mm²; screws 10 g with
   0.5 dm² each, 30 kg a load, 3,000 screws, 1,500 dm², 0.5 A/dm² in a barrel, 750 A; nickel 15 minutes at a beat of 3, 5 places,
   400 racks in a twenty hour day. Other currents, densities, screws, beats and days are stated cases.
   New unit: square decimetres, the page's measure of plated area (no unit of the web means a part's surface in dm²); it leads out
   to amps. No link: the 12.3 micrometres per ampere-hour on each dm² is a rounded decimal whose times never come out exact. */
//@nl
const W_r05inde10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* throwing-power: plates at distances 5 : 1, the near one with m times the far one's metal, score (5 − m) ÷ (5 + m − 2) */
nl('5·inde10.throw',{cite:'the throwing-power technique',mk:()=>({}),
  say:(p,x,nm)=>'in a two-distance test one cathode plate stands 5 times as far from the slab as the other, and the near plate gets '+nm+' times the metal of the far one; give the bath’s throwing-power score, (5 − metal ratio) ÷ (5 + metal ratio − 2)',
  f:x=>qpos(x)&&!qlt(x,Q(1))&&qlt(x,Q(5))?qd(qsub(Q(5),x),qa(x,Q(3))):null,
  w:x=>W_r05inde10(qd(qsub(Q(5),x),qa(x,Q(3))),[['the metal ratio is put over the distance ratio',qd(x,Q(5))],['the 2 is left out below',qd(qsub(Q(5),x),qa(x,Q(5)))],['the difference is put over the distance ratio alone',qd(qsub(Q(5),x),Q(5))],['the 2 is added below instead of taken off',qd(qsub(Q(5),x),qa(x,Q(7)))]]),
  ln:(x,p,r)=>'(5 − '+qs(x)+') ÷ (5 + '+qs(x)+' − 2) = '+r});
/* tank-places: time in the tank over the line's beat, rounded up */
nl('5·inde10.places',{cite:'the tank-places technique',mk:()=>({b:pick([2,3,3,4,5])}),
  say:(p,x,nm)=>'a step of a plating line needs '+nm+' minutes in its tank, and the line passes one rack every '+p.b+' minutes; give the rack places the tank needs',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.b))&&x.p<=60*x.q?Q(Math.ceil(x.p/(x.q*p.b))):null,
  w:(x,p)=>{ const v=x.p/x.q, r=Math.ceil(v/p.b); return W_r05inde10(Q(r),[['the places are rounded down',Math.floor(v/p.b)],['one place is taken to be enough',1],['the time is multiplied by the beat',qm(x,Q(p.b))],['the beat is divided by the time',qd(Q(p.b),x)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+', rounded up = '+r});
/* tank-places: racks a day from the beat */
nl('5·inde10.racks',{cite:'the tank-places technique',mk:()=>({H:pick([20,20,24,16])}),
  say:(p,x,nm)=>'a plating line works to a beat of '+nm+' minutes, one rack leaving at each beat, through a '+p.H+'-hour day; give the racks it passes in the day',
  f:(x,p)=>{ const v=qpos(x)?qd(Q(60*p.H),x):null; return v&&v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>W_r05inde10(qd(Q(60*p.H),x),[['the hours are not turned into minutes',qd(Q(p.H),x)],['the minutes of the day are multiplied by the beat',qm(Q(60*p.H),x)],['the day is taken as 24 hours',qd(Q(1440),x)]]),
  ln:(x,p,r)=>p.H+' × 60 ÷ '+qs(x)+' = '+r});
sd('5·inde10.counts','5·inde10','minutes in a tank, beats and metal ratios',()=>pick([pick([2,3,4]),pick([3,5,6,10,12,15]),pick([2,3,4,5,6])]));
//@st
const V_r05inde10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['square decimetres']='square decimetre';
/* rectifier: square decimetres of parts to the tank's current, at a current density in amperes a square decimetre */
T('5·inde10.current','5·inde10','square decimetres','amps','the rectifier technique',
  q=>{ const j=pk([Q(4),Q(4),Q(2),Q(5),Q(1,2)].filter(j=>qf(q.v)<=20000&&nice(qm(q.v,j)))); return j?{j}:null; },
  p=>'that is the area of parts in a plating '+(qe(p.j,Q(1,2))?'barrel, whose tumbling heap is run at an average of 1/2':'tank, run at '+qs(p.j))+' amperes a square decimetre: find the current it takes, in amps',
  (p,x)=>qm(x,p.j),
  (p,x)=>V_r05inde10(qm(x,p.j),[[qd(x,p.j),'the area is divided by the current density'],[qm(qm(x,p.j),Q(6)),'the bath’s 6 volts are multiplied in'],[qa(x,p.j),'the current density is added to the area']]));
/* rectifier: a tank's current to its power, at the bath's 6 volts */
T('5·inde10.power','5·inde10','amps','watts','the rectifier technique',
  q=>qf(q.v)<=15000&&nice(qm(q.v,Q(6)))?{}:null,
  ()=>'that is the current through a plating tank whose bath, slabs and contacts take about 6 volts: find the power the tank draws, in watts',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>V_r05inde10(qm(x,Q(6)),[[qd(x,Q(6)),'the current is divided by the volts'],[qa(x,Q(6)),'the volts are added to the current'],[qm(x,Q(12)),'the rectifier’s rated 12 volts are used, not the tank’s']]));
/* rectifier: a bar's current to the copper it needs across, at 2 amperes a square millimetre */
T('5·inde10.bars','5·inde10','amps','square millimetres of copper','the rectifier technique',
  q=>qf(q.v)>=10&&qf(q.v)<=20000&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the current a copper bar carries from a rectifier to a plating tank, the bar sized at 2 amperes for each square millimetre across: find the copper it needs, in square millimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r05inde10(qd(x,Q(2)),[[qm(x,Q(2)),'the current is multiplied by the 2, not divided'],[x,'one square millimetre is given to each ampere'],[qd(x,Q(4)),'the current is split between the bar out and the bar back']]));
/* barrel-or-rack: kilograms of screws to their surface, from each screw's weight and surface */
T('5·inde10.screws','5·inde10','kilograms','square decimetres','the barrel-or-rack technique',
  q=>{ const m=pk([[10,Q(1,2)],[10,Q(1,2)],[5,Q(1,4)],[20,Q(1)]].filter(m=>qf(q.v)<=100&&nice(qm(q.v,qm(Q(1000,m[0]),m[1]))))); return m?{g:m[0],s:m[1]}:null; },
  p=>'that is a load of screws poured into a plating barrel, each screw weighing '+p.g+' grams with '+qs(p.s)+' square decimetre'+(p.s.p<=p.s.q?'':'s')+' of surface: find the surface in the load, in square decimetres',
  (p,x)=>qm(x,qm(Q(1000,p.g),p.s)),
  (p,x)=>V_r05inde10(qm(x,qm(Q(1000,p.g),p.s)),[[qm(x,p.s),'the kilograms are counted as screws'],[qm(x,Q(1000,p.g)),'the screws are counted, not their surface'],[qm(x,qm(Q(1000),p.s)),'each gram is taken as a screw']]));
/* plating-time: hours of a stated current to grams of nickel laid, about 1.10 g an ampere-hour if all the current lays metal */
T('5·inde10.grams','5·inde10','hours','grams','the plating-time technique',
  (q,c)=>{ const I=pk([10,20,50,100,100].filter(I=>qf(q.v)<=100&&nice(qm(q.v,Q(11*I,10))))); return I?{I}:null; },
  p=>'that is how long a current of '+p.I+' amps runs through a nickel tank, and each ampere-hour lays about 1.10 grams of nickel if every bit of the current lays metal: find the nickel laid, in grams',
  (p,x)=>qm(x,Q(11*p.I,10)),
  (p,x)=>V_r05inde10(qm(x,Q(11*p.I,10)),[[qm(x,Q(p.I)),'the 1.10 grams an ampere-hour are left out'],[qm(x,Q(10*p.I,11)),'the ampere-hours are divided by 1.10, not multiplied'],[Q(11*p.I,10),'the time is left out']]));
/* current-efficiency: grams the charge count gives to grams really laid, by the bath's current efficiency */
const EF_r05inde10=[['a nickel bath of about 95%',Q(19,20)],['a chromium bath from chromic acid, taken at 20%',Q(1,5)],['a chromium bath from chromic acid, taken at 25%',Q(1,4)]];
T('5·inde10.eff','5·inde10','grams','grams','the current-efficiency technique',
  q=>{ const m=pk(EF_r05inde10.filter(m=>nice(qm(q.v,m[1])))); return m?{s:m[0],e:m[1]}:null; },
  p=>'that is the metal a charge would lay if all of it laid metal, passed through '+p.s+' current efficiency, the rest of the charge making hydrogen: find the metal it really lays, in grams',
  (p,x)=>qm(x,p.e),
  (p,x)=>V_r05inde10(qm(x,p.e),[[qd(x,p.e),'the count is divided by the efficiency, not multiplied'],[x,'all the current is taken to lay metal'],[qm(x,qa(Q(1),qn(p.e))),'the share that makes hydrogen is used']]));
/* current-efficiency: the counted plating time to the real time, divided by the efficiency */
T('5·inde10.time','5·inde10','minutes','minutes','the current-efficiency technique',
  q=>{ const m=pk(EF_r05inde10.filter(m=>qf(q.v)<=600&&nice(qd(q.v,m[1])))); return m?{s:m[0],e:m[1]}:null; },
  p=>'that is the plating time the charge count gives for a coat, as if every bit of the current laid metal; the coat is laid in '+p.s+' current efficiency: find the real plating time, in minutes',
  (p,x)=>qd(x,p.e),
  (p,x)=>V_r05inde10(qd(x,p.e),[[qm(x,p.e),'the time is multiplied by the efficiency, not divided'],[x,'all the current is taken to lay metal'],[qd(x,qa(Q(1),qn(p.e))),'the share that makes hydrogen is divided by']]));
//@src
S('5·inde10.s_area','5·inde10','square decimetres','parts on a rack',()=>{ const n=pk([100,150,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' hangs parts for a nickel tank at '+AT()+': '+n+' square decimetres of surface in one load.'}; });
S('5·inde10.s_screws','5·inde10','kilograms','a barrel load of screws',()=>{ const n=pk([10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs a barrel load of steel screws for zinc plating at '+AT()+': '+n+' kilograms.'}; });
