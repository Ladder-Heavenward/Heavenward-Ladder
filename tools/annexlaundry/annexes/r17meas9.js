/* 17·meas9 How Is Electrical Energy Metered? (measuring instruments, rung 17). Techniques: wattmeter, work-share, disc-meter,
   disc-setting, sampling-meter, interval, supply-log. Numbers only from the page: the fine coil takes V²/R (230 V, 10,000 Ω, about 5.3 W),
   the thick coils I²r (10 A, 0.05 Ω, 5 W); work share 1 − 2s for a current late by a share s of a half cycle (2300 VA, 1840 W), √d for
   gulps a share d of each half; 7.2 Wh a turn, ten turns timed for the power (72 Wh in 130 s); a dial is read as the last figure passed,
   counting it only if the dial to its right has passed nought; error = (meter − reference) ÷ reference; 1000 blinks a kWh; a sensor lag
   share δ errs by 2δ over the true share, 4δ when the current is a quarter late; the half hours add to the total's growth (0.9 + 0.8 =
   1.7); a dip below nine tenths of declared, a swell above eleven tenths, an interruption below one tenth. Resistances, currents, shares
   and blinks a kWh other than the page's are cases.
   No link: the wattmeter's averaging and the sampling meter's sum Σ v i Δt are carried by the power and blink links; a smart meter's
   clock moving energy between price bands gives no amount. */
//@nl
const W3_r17meas9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r17meas9=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* work-share: square-wave current late by a share s of a half cycle, work share 1 − 2s */
nl('17·meas9.late',{cite:'the work-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a square-wave current runs late on its square-wave voltage by a share '+nm+' of a half cycle; give the load’s work share, its power over its volt-amps',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?qsub(Q(1),qm(x,Q(2))):null,
  w:x=>W3_r17meas9(qsub(Q(1),qm(x,Q(2))),[['the late share is taken off once, not twice',qsub(Q(1),x)],['the share running back is given, not what is left',qm(x,Q(2))],['the work share is taken as one, the lateness ignored',Q(1)],['half the late share is taken off',qsub(Q(1),qm(x,Q(1,2)))]]),
  ln:(x,p,r)=>'1 − 2 × '+qs(x)+' = '+r});
/* work-share: current in gulps a share d of each half cycle, work share √d */
nl('17·meas9.gulps',{cite:'the work-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a charger draws current in gulps, at one level for a share '+nm+' of each half cycle and none between, never late on the voltage; give its work share',
  f:x=>{ const r=SQ_r17meas9(x); return r&&qlt(x,Q(1))?r:null; },
  w:x=>W3_r17meas9(SQ_r17meas9(x),[['the gulps’ share is taken as the work share',x],['the share is turned over',qi(SQ_r17meas9(x))],['the work share is taken as one, since the current is on time',Q(1)],['the share is halved, not rooted',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+qs(x)+' = √'+qs(x)+' = '+r});
/* disc-setting: a dial whose pointer seems on a figure, with the dial to its right not yet past nought */
nl('17·meas9.dial',{cite:'the disc-setting technique',mk:()=>({}),
  say:(p,x,nm)=>'on a meter’s register a dial’s pointer seems to sit on '+nm+', and the dial to its right reads 9, not yet past nought; give the figure to read on that dial',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r17meas9(Q(n-1),[['the figure is read as it seems',n],['the next figure is read',n+1],['the right-hand dial’s figure is read',9],['one is taken off twice',n-2]]); },
  ln:(x,p,r)=>'the right dial has not passed nought, so '+qs(x)+' is not reached: '+r});
/* sampling-meter: a sensor lag share δ errs by 2δ over the true work share 1 − 2s */
nl('17·meas9.delay',{cite:'the sampling-meter technique',mk:()=>({}),
  say:(p,x,nm)=>'a meter’s current sensor answers late by a small share δ of a half cycle; on a square-wave load whose current is already late by a share '+nm+', give the error in the work share read, as a share of the true one, counted in δ',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?qd(Q(2),qsub(Q(1),qm(x,Q(2)))):null,
  w:x=>W3_r17meas9(qd(Q(2),qsub(Q(1),qm(x,Q(2)))),[['the load’s lateness is ignored, so the error is 2δ',Q(2)],['the true share is taken as 1 − s, not 1 − 2s',qd(Q(2),qsub(Q(1),x))],['the sensor’s lag is not doubled',qd(Q(1),qsub(Q(1),qm(x,Q(2))))],['the error is not taken as a share of the true one',qm(Q(2),qsub(Q(1),qm(x,Q(2))))]]),
  ln:(x,p,r)=>'2δ ÷ (1 − 2 × '+qs(x)+') = '+r+'δ'});
/* disc-setting: error as a share of the reference, in percent; the reference is the round figure the reading sits just above */
const RF_r17meas9=x=>[500,250,200,100,50].find(r=>qlt(Q(r),x)&&qlt(x,Q(2*r)))||null;
nl('17·meas9.err',{cite:'the disc-setting technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc meter run beside a reference meter registers '+nm+' Wh while the reference registers '+RF_r17meas9(x)+' Wh; give the disc meter’s error, in percent',
  f:x=>{ const r=RF_r17meas9(x); return r?qm(qd(qsub(x,Q(r)),Q(r)),Q(100)):null; },
  w:x=>{ const r=RF_r17meas9(x); return W3_r17meas9(qm(qd(qsub(x,Q(r)),Q(r)),Q(100)),[['the difference is given in watt hours, not as a share',qsub(x,Q(r))],['the difference is taken over the meter’s own reading',qm(qd(qsub(x,Q(r)),x),Q(100))],['the share is not turned into percent',qd(qsub(x,Q(r)),Q(r))],['the meter’s reading over the reference is given as the error',qm(qd(x,Q(r)),Q(100))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+RF_r17meas9(x)+') ÷ '+RF_r17meas9(x)+' × 100 = '+r});
sd('17·meas9.shares','17·meas9','shares, figures and readings',()=>pick([pick([Q(1,4),Q(1,8),Q(1,10),Q(1,6),Q(1,3)]),pick([Q(1,4),Q(1,9),Q(4,9),Q(1,16)]),pick([3,5,7,2]),pick([101,102,104,251,505,204,52])]));
//@st
const OK_r17meas9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17meas9=(a,b)=>qa(a,qn(b));
SING['blinks']='blink';
/* wattmeter: the supply voltage to the power the fine coil takes when joined across the load, V²/R */
T('17·meas9.fine','17·meas9','volts','watts','the wattmeter technique',
  (q,c)=>{ const R=pk([10000,5000,20000,4000].filter(R=>qf(q.v)>=50&&qf(q.v)<=1000&&OK_r17meas9(qd(qm(q.v,q.v),Q(R)),'watts'))); return R?{R}:null; },
  p=>'that is the voltage across a heater read by a wattmeter whose fine coil, of '+p.R.toLocaleString('en-US')+' Ω, is joined across the heater, so the meter counts the fine coil’s own power too; the coil takes the voltage squared over its resistance: find that power, in watts',
  (p,x)=>qd(qm(x,x),Q(p.R)),
  (p,x)=>V_r17meas9(qd(qm(x,x),Q(p.R)),'watts',[[qd(x,Q(p.R)),'the voltage is not squared'],[qm(x,x),'the resistance is left out'],[qd(qm(x,x),Q(2*p.R)),'the power is halved as if for a swing'],[qd(qm(x,x),Q(p.R/1000)),'the ohms are read as kilohms']]));
/* wattmeter: the load current to the power lost in the thick coils when joined across the supply side, I²r */
T('17·meas9.thick','17·meas9','amps','watts','the wattmeter technique',
  (q,c)=>{ const r=pk([Q(1,20),Q(1,10),Q(1,50)].filter(r=>qf(q.v)>=1&&qf(q.v)<=100&&OK_r17meas9(qm(qm(q.v,q.v),r),'watts'))); return r?{r}:null; },
  p=>'that is the current through a load read by a wattmeter whose thick coils, of '+qs(p.r)+' Ω, carry it, the fine coil joined across the supply side, so the meter counts the thick coils’ loss too; the loss is the current squared times their resistance: find it, in watts',
  (p,x)=>qm(qm(x,x),p.r),
  (p,x)=>V_r17meas9(qm(qm(x,x),p.r),'watts',[[qm(x,p.r),'the current is not squared'],[qd(qm(x,x),p.r),'the square is divided by the resistance'],[qm(qm(x,Q(2)),p.r),'the current is doubled, not squared'],[qm(x,x),'the resistance is left out']]));
/* work-share: the square-mean voltage to the power, volts times amps times the work share 1 − 2s */
T('17·meas9.power','17·meas9','volts','watts','the work-share technique',
  (q,c)=>{ const C=pk([[10,Q(1,10)],[5,Q(1,4)],[8,Q(1,8)],[10,Q(1,5)],[4,Q(1,4)]].filter(([I,s])=>qf(q.v)>=50&&qf(q.v)<=1000&&OK_r17meas9(qm(qm(q.v,Q(I)),sub_r17meas9(Q(1),qm(s,Q(2)))),'watts'))); return C?{I:C[0],s:C[1]}:null; },
  p=>'that is the square-mean voltage across a load drawing '+p.I+' A square-mean, its square-wave current late on the voltage by '+qs(p.s)+' of a half cycle, so its work share is 1 − 2 × '+qs(p.s)+': find the power a wattmeter reads, in watts',
  (p,x)=>qm(qm(x,Q(p.I)),sub_r17meas9(Q(1),qm(p.s,Q(2)))),
  (p,x)=>V_r17meas9(qm(qm(x,Q(p.I)),sub_r17meas9(Q(1),qm(p.s,Q(2)))),'watts',[[qm(x,Q(p.I)),'the volt-amps are taken as the power'],[qm(qm(x,Q(p.I)),sub_r17meas9(Q(1),p.s)),'the late share is taken off once, not twice'],[qm(qm(x,Q(p.I)),qm(p.s,Q(2))),'the power running back is given, not what is left'],[qd(qm(x,Q(p.I)),sub_r17meas9(Q(1),qm(p.s,Q(2)))),'the volt-amps are divided by the work share']]));
/* disc-meter: turns of the disc to watt hours, at the energy a turn stamped on the plate */
T('17·meas9.disc','17·meas9','turns','watt hours','the disc-meter technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=5000&&OK_r17meas9(qm(q.v,Q(36,5)),'watt hours')?{}:null,
  ()=>'those are turns of the dark mark on the disc of an induction meter, whose plate reads 7.2 Wh for each turn; the turns count the area under power over time: find the energy used, in watt hours',
  (p,x)=>qm(x,Q(36,5)),
  (p,x)=>V_r17meas9(qm(x,Q(36,5)),'watt hours',[[qd(x,Q(36,5)),'the turns are divided by 7.2, not multiplied'],[qm(x,Q(72)),'7.2 is read as 72'],[x,'each turn is taken as one watt hour'],[qm(x,Q(18,5)),'two turns are taken for each 7.2 Wh']]));
/* disc-meter: seconds for n turns with one known load to its power, n × 7.2 Wh × 3600 ÷ the seconds */
T('17·meas9.kettle','17·meas9','seconds','watts','the disc-meter technique',
  (q,c)=>{ const n=pk([10,5,20].filter(n=>qf(q.v)>=10&&qf(q.v)<=2000&&OK_r17meas9(qd(Q(n*25920),q.v),'watts'))); return n?{n}:null; },
  p=>'that is the time for '+p.n+' turns of the disc of a 7.2 Wh-a-turn meter with only a kettle on; the energy is the turns times 7.2 Wh, a watt hour is 3600 joules, and power is energy over time: find the kettle’s power, in watts',
  (p,x)=>qd(Q(p.n*25920),x),
  (p,x)=>V_r17meas9(qd(Q(p.n*25920),x),'watts',[[qd(Q(p.n*36,5),x),'the watt hours are not turned into joules'],[qd(Q(p.n*432),x),'a watt hour is taken as 60 joules'],[qd(Q(25920),x),'one turn is timed, not '+p.n]]));
/* sampling-meter: kilowatt-hours to the blinks of the test lamp, a fixed number a kWh stamped on the plate */
T('17·meas9.blink','17·meas9','kilowatt-hours','blinks','the sampling-meter technique',
  q=>{ const b=pk([1000,800,500,1600].filter(b=>qf(q.v)<=40&&q.v.q<=10&&OK_r17meas9(qm(q.v,Q(b)),'blinks')&&qm(q.v,Q(b)).q===1)); return b?{b}:null; },
  p=>'that is the energy an electronic meter has totted up from its samples; its lamp blinks once each time the running total passes a fixed amount, '+p.b.toLocaleString('en-US')+' times a kilowatt-hour as its plate says: find the blinks',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>V_r17meas9(qm(x,Q(p.b)),'blinks',[[qd(x,Q(p.b)),'the energy is divided by the blinks a kWh'],[qm(x,Q(p.b*36,10)),'each blink is taken as a joule of a watt hour’s 3600'],[qm(x,Q(p.b,1000)),'the blinks are counted a watt hour, not a kilowatt-hour'],[qm(x,Q(p.b*2)),'each blink is counted twice, on and off']]));
/* interval: an hour's growth of the running total, less the first half hour's stored value, is the second's */
T('17·meas9.half','17·meas9','kilowatt-hours','kilowatt-hours','the interval technique',
  (q,c)=>{ const h=pk([Q(9,10),Q(1,2),Q(4,5),Q(3,10),Q(6,5)].filter(h=>qf(q.v)<=6&&qf(q.v)>qf(h)+0.05&&OK_r17meas9(sub_r17meas9(q.v,h),'kilowatt-hours'))); return h?{h}:null; },
  p=>'that is how much a smart meter’s running total of energy taken grew over an hour; it stored '+qs(p.h)+' kWh for the first half hour, and the half hours must add to the total’s growth: find the second half hour’s value, in kilowatt-hours',
  (p,x)=>sub_r17meas9(x,p.h),
  (p,x)=>V_r17meas9(sub_r17meas9(x,p.h),'kilowatt-hours',[[qa(x,p.h),'the first half hour is added, not taken off'],[qm(x,Q(1,2)),'the hour is split evenly'],[p.h,'the first half hour’s value is taken'],[x,'the whole hour’s growth is taken']]),{par:1});
/* supply-log: a declared voltage to the band edge that starts a dip, a swell or an interruption */
T('17·meas9.band','17·meas9','volts','volts','the supply-log technique',
  (q,c)=>{ const C=pk([['dip','below nine tenths',Q(9,10)],['swell','above eleven tenths',Q(11,10)],['interruption','below one tenth',Q(1,10)]].filter(([n,t,k])=>qf(q.v)>=100&&qf(q.v)<=1000&&OK_r17meas9(qm(q.v,k),'volts'))); return C?{n:C[0],t:C[1],k:C[2]}:null; },
  p=>'that is the declared voltage of a supply logged by a power-quality analyser; a half-cycle square-mean value '+p.t+' of the declared voltage starts '+(p.n==='interruption'?'an ':'a ')+p.n+': find the voltage at that band edge, in volts',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17meas9(qm(x,p.k),'volts',[[qm(x,Q(9,10)),'the dip’s edge is used'],[qm(x,Q(11,10)),'the swell’s edge is used'],[qm(x,Q(1,10)),'the interruption’s edge is used'],[x,'the declared voltage itself is taken as the edge'],[qm(x,Q(1,9)),'the share is turned over']]));
//@src
S('17·meas9.s_supply','17·meas9','volts','a declared supply voltage',()=>{ const n=pk([230,240,120,200,400]), w=pk(WHO); return {v:Q(n),story:w+' has an analyser left in a switch room at '+AT()+': the supply’s declared voltage is '+n+' volts.'}; });
S('17·meas9.s_total','17·meas9','kilowatt-hours','a smart meter’s hour',()=>{ const C=pk([['1.7',Q(17,10)],['2.5',Q(5,2)],['1.2',Q(6,5)],['3',Q(3)],['0.8',Q(4,5)]]), w=pk(WHO); return {v:C[1],story:w+' reads a smart meter at '+AT()+': its running total of energy taken grew by '+C[0]+' kilowatt-hours over an hour.'}; });
