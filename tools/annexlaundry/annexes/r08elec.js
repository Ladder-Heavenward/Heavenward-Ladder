/* 8·elec How Does a Circuit Feel the World, and Answer It? (circuits, rung 8). Techniques: divider, sensing, settling-resistor, demand,
   loading-sag, two-threshold. The live web already has 8·elec.divide, .sense, .settle, .sag and the source .s_therm; this file adds the
   two techniques they leave out. Numbers only from the page: a part named by the voltage it wants and the current it draws, power their
   product (2 V 20 mA 40 mW, 3 V 100 mA 300 mW, 12 V 50 mA 600 mW, 6 V 500 mA 3 W); on above 3 V, off below 2 V, a gap of 1 V.
   Other wanted voltages and wobbles are stated cases. */
//@st
const V_r08elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* demand: the current a part draws at the voltage it wants to its power, volts times milliamps in milliwatts */
T('8·elec.power','8·elec','milliamps','milliwatts','the demand technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const v=pk([2,3,5,6,9,12].filter(v=>nice(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the current an output part draws at the '+p.v+' volts it wants across it; a part is named by those two numbers, and their product is its power: find the power, in milliwatts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r08elec(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the current is divided by the voltage'],[qa(x,Q(p.v)),'the voltage is added to the current'],[qm(x,Q(p.v,1000)),'the milliamps are turned to amps but the answer is still read in milliwatts']]));
/* two-threshold: the turn-on threshold to the highest turn-off threshold that a wobble of w volts cannot cross */
T('8·elec.gap','8·elec','volts','volts','the two-threshold technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>48) return null; const w=pk([Q(1),Q(1,2),Q(2),Q(1,4)].filter(w=>w.p*q.v.q<q.v.p*w.q&&nice(qa(q.v,qn(w))))); return w?{w}:null; },
  p=>'that is the voltage above which a sensor’s reading turns a lamp on; the lamp is to turn off only below a second, lower threshold, and wobbles in the reading of up to '+qs(p.w)+' volts must not switch it back: find the highest the turn-off threshold can be, in volts',
  (p,x)=>qa(x,qn(p.w)),
  (p,x)=>V_r08elec(qa(x,qn(p.w)),[[qa(x,p.w),'the turn-off threshold is set above the turn-on one'],[x,'one threshold is used for both, so the lamp flickers'],[p.w,'the wobble is taken as the threshold'],[qa(x,qn(qm(p.w,Q(1,2)))),'the gap is shared half above and half below']]),{par:1});
//@src
S('8·elec.s_part','8·elec','milliamps','an output part measured',()=>{ const n=pk([20,50,100,200,500]), w=pk(WHO); return {v:Q(n),story:w+' measures the current a small output part draws at '+AT()+': '+n+' milliamps.'}; });
