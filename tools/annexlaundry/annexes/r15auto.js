/* 15·auto How Does an Engine Computer Decide How Much Fuel? (road vehicles, rung 15). Techniques: fuel-map, spark-map, oxygen-loop,
   learning, sensor-check. Numbers only from the page: the fuel map's cells (0.78 and 0.82 at 60 kPa, 0.84 and 0.88 at 80 kPa, at 2,000 and
   3,000 a minute), read by straight lines; 22.9 mg of fuel at 4 mg a millisecond plus a 0.9 ms opening delay; a 60-place wheel, 6° a tooth,
   28° as 4⅔ teeth, 3,000 a minute; ramp 8 percent a second, delay 0.25 s, overshoot ramp times delay, a wobble every four delays; the long
   trim moved by a tenth of the short trim each second, a geometric sum; 5 V through a fixed 2,490 Ω and a sensor (3,500 Ω cold, 240 Ω
   warm). Other cells, flows, delays, speeds, shares and fixed resistors are made-up cases. Every technique linked. */
//@nl
const W_r15auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fuel-map: the filling share, in percent, read along the speed between the 2,000 and 3,000 a minute cells */
nl('15·auto.map',{cite:'the fuel-map technique',mk:()=>({n:pick([2400,2200,2500,2600,2750,2800,2300]),k:pick([4,6,5,3,2])}),
  say:(p,x,nm)=>'a fuel map gives a filling share of '+nm+' percent at 2,000 turns a minute and '+p.k+' percent more at 3,000, both at one feed-pipe pressure; give the share, in percent, for an engine turning '+p.n.toLocaleString('en-US')+' times a minute at that pressure, read by a straight line between the cells',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qa(x,qd(qm(Q(p.n-2000),Q(p.k)),Q(1000))):null,
  w:(x,p)=>W_r15auto(qa(x,qd(qm(Q(p.n-2000),Q(p.k)),Q(1000))),[['the nearest cell is used',p.n<2500?x:qa(x,Q(p.k))],['the halfway share is taken, whatever the speed',qa(x,Q(p.k,2))],['the distance is measured from the wrong cell',qa(x,qd(qm(Q(3000-p.n),Q(p.k)),Q(1000)))],['the lower cell is used',x],['the step is taken over 100 turns, not 1,000',qa(x,qd(qm(Q(p.n-2000),Q(p.k)),Q(100)))]]),
  ln:(x,p,r)=>qs(x)+' + ('+p.n+' − 2000) ÷ 1000 × '+p.k+' = '+r});
/* spark-map: a spark angle in degrees to teeth of a 60-place wheel, 6 degrees a tooth */
nl('15·auto.teeth',{cite:'the spark-map technique',mk:()=>({}),
  say:(p,x,nm)=>'a spark is to fire '+nm+' degrees before the top, and the crank’s wheel has 60 places, 6 degrees each; give the angle in teeth, whole teeth and a share of one',
  f:x=>{ const n=wh(x); return n&&n<=60&&n%6!==0?Q(n,6):null; },
  w:x=>{ const n=wh(x); return W_r15auto(Q(n,6),[['the leftover share of a tooth is dropped',Math.floor(n/6)],['the angle is multiplied by the 6 degrees',n*6],['only the share of a tooth is kept, the whole teeth forgotten',Q(n%6,6)],['each tooth is taken as 10 degrees',Q(n,10)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 6 = '+r});
/* oxygen-loop: the short trim's swing, top to bottom, twice the ramp times the delay */
nl('15·auto.swing',{cite:'the oxygen-loop technique',mk:()=>({d:pick([Q(1,4),Q(1,5),Q(1,2),Q(1,10),Q(3,10)])}),
  say:(p,x,nm)=>'a fuel loop ramps its short trim at '+nm+' percent a second against a rich or lean sensor that answers '+qs(p.d)+' s late; give the swing of the short trim, top to bottom, in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(Q(2),qm(x,p.d)):null,
  w:(x,p)=>W_r15auto(qm(Q(2),qm(x,p.d)),[['the overshoot one way is given for the whole swing',qm(x,p.d)],['the ramp is divided by the delay',qd(x,p.d)],['the swing is counted over a full wobble of four delays',qm(Q(4),qm(x,p.d))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+qs(p.d)+' = '+r});
/* learning: the long trim learned after n steps, the error times 1 − (1 − s)ⁿ, a geometric sum */
nl('15·auto.learn',{cite:'the learning technique',mk:()=>pick([{s:Q(1,2),n:2},{s:Q(1,2),n:3},{s:Q(1,3),n:2},{s:Q(1,10),n:1},{s:Q(1,4),n:2},{s:Q(1,3),n:1}]),
  say:(p,x,nm)=>'an engine truly needs '+nm+' percent more fuel than its map, and each step the computer moves its long trim by '+qs(p.s)+' of what the short trim still holds; give the percent learned after '+p.n+' step'+(p.n===1?'':'s'),
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,qsub(Q(1),qpow(qsub(Q(1),p.s),p.n))):null,
  w:(x,p)=>{ const r=qm(x,qsub(Q(1),qpow(qsub(Q(1),p.s),p.n))); return W_r15auto(r,[['what is left of the error is given, not what is learned',qm(x,qpow(qsub(Q(1),p.s),p.n))],['the same share of the whole error is taken each step',qm(x,qm(p.s,Q(p.n)))],['only the first step is counted',qm(x,p.s)],['the whole error is taken as learned',x]]); },
  ln:(x,p,r)=>qs(x)+' × (1 − (1 − '+qs(p.s)+')'+(p.n===1?'':p.n===2?'²':'³')+') = '+r});
sd('15·auto.counts','15·auto','engine speeds, spark angles and trims',()=>pick([pick([78,84,80,70,82]),pick([28,26,32,20,22,34,14]),pick([4,8,6,12,16,10])]));
//@st
const SI_r15auto=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15auto=v=>nice(v)&&SI_r15auto(v);
const V_r15auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15auto(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15auto=v=>String(v.p/v.q);
/* fuel-map: milligrams of fuel to the injector's time, the fuel over its flow plus its opening delay */
T('15·auto.inject','15·auto','milligrams','milliseconds','the fuel-map technique',
  (q,c)=>{ if(qf(q.v)>200) return null; const k=pk([[4,Q(9,10)],[4,Q(1)],[5,Q(4,5)],[3,Q(3,5)],[6,Q(1,2)],[5,Q(1)],[2,Q(4,5)]].filter(k=>OK_r15auto(qa(qd(q.v,Q(k[0])),k[1])))); return k?{f:k[0],d:k[1]}:null; },
  p=>'that is the fuel one cylinder needs on this turn; its injector passes '+p.f+' mg a millisecond once open and takes '+D_r15auto(p.d)+' ms to open: find how long the computer holds it open, in milliseconds',
  (p,x)=>qa(qd(x,Q(p.f)),p.d),
  (p,x)=>V_r15auto(qa(qd(x,Q(p.f)),p.d),[[qd(x,Q(p.f)),'the opening delay is left out'],[qa(qd(x,Q(p.f)),qn(p.d)),'the opening delay is taken off, not added'],[qa(qm(x,Q(p.f)),p.d),'the fuel is multiplied by the flow']]));
/* spark-map: degrees of crank angle to the milliseconds the crank takes to turn them */
T('15·auto.crank','15·auto','degrees of angle','milliseconds','the spark-map technique',
  q=>{ if(qf(q.v)>720) return null; const n=pk([3000,2000,1500,6000,1200,2400,4000,1000].filter(n=>OK_r15auto(qd(qm(q.v,Q(1000)),Q(6*n))))); return n?{n}:null; },
  p=>'that is a crank angle on an engine turning '+p.n.toLocaleString('en-US')+' times a minute, 360 degrees to a turn: find how long the crank takes to turn it, in milliseconds',
  (p,x)=>qd(qm(x,Q(1000)),Q(6*p.n)),
  (p,x)=>V_r15auto(qd(qm(x,Q(1000)),Q(6*p.n)),[[qd(qm(x,Q(1000)),Q(p.n)),'each degree is taken as a tooth of 6 degrees'],[qd(qm(x,Q(1000)),Q(360*p.n)),'the turns a minute are taken as turns a second'],[qd(qm(x,Q(1000)),Q(3*p.n)),'a turn is taken as two, as for a cylinder’s firing']]));
/* oxygen-loop: the sensor's delay to the time of one full wobble of the mix, four delays */
T('15·auto.wobble','15·auto','seconds','seconds','the oxygen-loop technique',
  q=>OK_r15auto(qm(q.v,Q(4)))&&qf(q.v)<=5?{}:null,
  ()=>'that is how late a rich or lean oxygen sensor answers, and the fuel loop ramps its short trim against what it says: find the time of one full wobble of the mix, in seconds',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r15auto(qm(x,Q(4)),[[qm(x,Q(2)),'one rise and one fall are taken as one delay each'],[x,'a wobble is taken as one delay'],[qd(x,Q(4)),'the delay is divided by four']]));
/* sensor-check: a temperature sensor's resistance to the volts the computer reads, 5 V shared with a fixed resistor */
T('15·auto.divider','15·auto','ohms','volts','the sensor-check technique',
  (q,c)=>{ if(qf(q.v)>100000) return null; const R0=qf(q.v), F=pk([2490,1000,2000,3000,500,1500].concat([1,4,1/4,3/2,2/3,9,1/9,3,7/3].map(k=>R0*k).filter(F=>Number.isInteger(F)&&F>=100&&F<=50000)).filter(F=>OK_r15auto(qd(qm(Q(5),q.v),qa(q.v,Q(F)))))); return F?{F}:null; },
  p=>'that is the resistance of an engine’s temperature sensor, fed 5 V through a fixed '+p.F.toLocaleString('en-US')+' Ω resistor in turn, so each takes a share of the 5 V in proportion to its resistance: find the volts the computer reads across the sensor',
  (p,x)=>qd(qm(Q(5),x),qa(x,Q(p.F))),
  (p,x)=>V_r15auto(qd(qm(Q(5),x),qa(x,Q(p.F))),[[qd(Q(5*p.F),qa(x,Q(p.F))),'the fixed resistor’s share is read'],[qd(qm(Q(5),x),Q(p.F)),'the sensor is taken over the fixed resistor alone'],[Q(5),'the whole 5 V is read, as on a broken wire']]));
//@src
S('15·auto.s_fuel','15·auto','milligrams','fuel for one cylinder',()=>{ const n=pk([20,24,30,18,36,16]), w=pk(WHO); return {v:Q(n),story:w+' reads from an engine computer’s log at '+AT()+' the fuel it asked for one cylinder on one turn: '+n+' milligrams.'}; });
S('15·auto.s_ohm','15·auto','ohms','a coolant sensor',()=>{ const n=pk([3500,240,2490,1000,1500,500]), w=pk(WHO); return {v:Q(n),story:w+' measures a car’s coolant sensor at '+AT()+': '+n.toLocaleString('en-US')+' ohms.'}; });
S('15·auto.s_spark','15·auto','degrees of angle','a spark angle',()=>{ const n=pk([28,32,24,36,20,30]), w=pk(WHO); return {v:Q(n),story:w+' reads a spark angle off an engine’s spark map at '+AT()+': '+n+' degrees before the top.'}; });
