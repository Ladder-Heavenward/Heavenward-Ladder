/* 16·meas3 How Do You Measure Shaking? (measuring instruments, rung 16). Techniques: acceleration-sensor, three-readers, summing,
   one-number, rate-chart, still-mass, held-mass, fixing. Numbers only from the page: a sensor's stretch goes as one over its own rate
   squared (3000 against 30,000 a second, a hundred times as far); turned over, half the difference is the scale and the middle the zero
   (2.640 V and 0.660 V); a steady error e summed once grows as e t and twice as e t²/2 (0.01, 100 s: 1 m/s and 50 m); the zigzag's mean
   square P²/3; once a turn, twice a turn and the blades passing (1475 a minute, six blades); record for one over the gap between two
   rates (0.4 a second, 2.5 s); a geophone's 28.8 V for each m/s; a tilt of a millionth giving 9.8 × 10⁻⁶ m/s²; trust to a fifth of
   the fixed own rate (4% high) or a third (12.5%); a part's rate falls as the square root of its moving mass grows (50 g and 10 g).
   Other sensors, rates, readings and masses are made-up cases.
   No link: the held-mass technique (a tilt of a millionth gives 9.8 millionths of a m/s², no fraction a walk can carry); the peak speed and movement of one tone (a division by 2πf) and the zigzag's square-mean root (P over the root of 3) need
   π or a root that no exact answer holds; the mean square is linked instead. */
//@nl
const W_r16meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* acceleration-sensor: a sensor whose own rate is k times lower stretches k² times as far for the same acceleration */
nl('16·meas3.stretch',{cite:'the acceleration-sensor technique',mk:()=>({}),
  say:(p,x,nm)=>'one acceleration sensor rings at an own rate '+nm+' times lower than another’s; give how many times as far its spring stretches for the same acceleration',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(30))?qm(x,x):null,
  w:x=>W_r16meas3(qm(x,x),[['the stretch is taken to grow as the rate falls, not its square',x],['the stretch is taken to shrink with the square',qd(Q(1),qm(x,x))],['the square is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'stretch goes as 1/f₀²: '+qs(x)+'² = '+r});
/* three-readers: turned over, half the difference of the two readings is the scale for one g */
nl('16·meas3.scale',{cite:'the three-readers technique',mk:()=>({d:pick([660,330,500,200,100,250])}),
  say:(p,x,nm)=>'a silicon acceleration sensor held still reads '+nm+' mV with its sensing direction up, at +1 g, and '+p.d+' mV turned over, at −1 g; give its scale, in mV for each g',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n-p.d<=1998?Q(n-p.d,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas3(Q(n-p.d,2),[['the difference is not halved, though it spans two g',n-p.d],['the middle is given, which is the zero',Q(n+p.d,2)],['the reading up is taken as the scale',n]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.d+') ÷ 2 = '+r});
/* three-readers: turned over, the middle of the two readings is the reading at zero g */
nl('16·meas3.zero',{cite:'the three-readers technique',mk:()=>({d:pick([330,200,100,250,150])}),
  say:(p,x,nm)=>'a silicon acceleration sensor held still reads '+nm+' mV with its sensing direction up, at +1 g, and '+p.d+' mV turned over, at −1 g; give the reading it gives at zero g, in mV',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n+p.d<=1998?Q(n+p.d,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas3(Q(n+p.d,2),[['half the difference is given, which is the scale',Q(n-p.d,2)],['the sum is not halved',n+p.d],['zero is taken as no reading at all, the turned-over one',p.d]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.d+') ÷ 2 = '+r});
/* one-number: the mean square of a zigzag of peak P, P² times the integral of t² on [0, 1], P²/3 */
nl('16·meas3.msq',{cite:'the one-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a zigzag shaking climbs steadily from 0 to a peak of '+nm+' in each quarter of its cycle and falls back the same way; give the average of its square over the cycle',
  f:x=>qpos(x)&&qlt(x,Q(50))?qd(qm(x,x),Q(3)):null,
  w:x=>W_r16meas3(qd(qm(x,x),Q(3)),[['one smooth tone’s half is used for the zigzag',qd(qm(x,x),Q(2))],['the peak is not squared',qd(x,Q(3))],['the square of the peak is taken as its average',qm(x,x)]]),
  ln:(x,p,r)=>qs(x)+'² × ∫₀¹ t² dt = '+qs(x)+'² ÷ 3 = '+r});
/* fixing: near its own rate a sensor reads high by 1/(1 − r²), r the shaking rate over the own rate */
nl('16·meas3.high',{cite:'the fixing technique',mk:()=>({}),
  say:(p,x,nm)=>'a sensor with little damping is fixed so that its own rate is '+nm+' times the shaking rate it reads; give its reading over the truth, one over one less the square of the rate over the own rate',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(20))?qd(qm(x,x),qsub(qm(x,x),Q(1))):null,
  w:x=>W_r16meas3(qd(qm(x,x),qsub(qm(x,x),Q(1))),[['the ratio is not squared',qd(x,qsub(x,Q(1)))],['one over the own-rate ratio is added to one',qa(Q(1),qd(Q(1),x))],['the reading is taken as true',Q(1)]]),
  ln:(x,p,r)=>'1 ÷ (1 − (1/'+qs(x)+')²) = '+r});
sd('16·meas3.reads','16·meas3','sensor readings in mV and rate ratios',()=>pick([pick([2640,1320,1000,900,800,600]),pick([2,3,4,5,10]),pick([2,3,4,6,10])]));
//@st
const F_r16meas3=a=>a.p/a.q;
const SI_r16meas3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16meas3=v=>nice(v)&&SI_r16meas3(v);
const ON_r16meas3=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16meas3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16meas3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16meas3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16meas3=v=>{ for(let k=0;k<=6;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* summing: seconds of summing to the metres a steady acceleration error grows to when summed twice, e t²/2 */
T('16·meas3.drift','16·meas3','seconds','metres','the summing technique',
  (q,c)=>{ if(F_r16meas3(q.v)>1000||F_r16meas3(q.v)<1) return null; const e=pk([Q(1,100),Q(1,1000),Q(1,50),Q(1,10)].filter(e=>OK_r16meas3(qm(e,qd(qm(q.v,q.v),Q(2)))))); return e?{e}:null; },
  p=>'that is how long a meter sums an acceleration that carries a steady error of '+D_r16meas3(p.e)+' m/s²; summed once the error grows as the area under a constant, summed twice as the area under a line: find the false movement it adds, in metres',
  (p,x)=>qm(p.e,qd(qm(x,x),Q(2))),
  (p,x)=>V_r16meas3(qm(p.e,qd(qm(x,x),Q(2))),[[qm(p.e,x),'only the false speed is given, the error summed once'],[qm(p.e,qm(x,x)),'the area under the line is not halved'],[qm(p.e,qd(x,Q(2))),'the time is not squared']]));
/* summing: seconds of summing to the metres a second of false speed from a steady error, e t */
T('16·meas3.vdrift','16·meas3','seconds','metres a second','the summing technique',
  (q,c)=>{ if(F_r16meas3(q.v)>3000||F_r16meas3(q.v)<1) return null; const k=pk([[Q(1,100),'a steady error in the sensor of'],[Q(1,1000),'a steady error in the sensor of']].filter(k=>OK_r16meas3(qm(k[0],q.v)))); return k?{e:k[0],s:k[1]}:null; },
  p=>'that is how long a meter sums an acceleration that carries '+p.s+' '+D_r16meas3(p.e)+' m/s²; summed once, a steady error grows in step with time: find the false speed it adds, in metres a second',
  (p,x)=>qm(p.e,x),
  (p,x)=>V_r16meas3(qm(p.e,x),[[qm(p.e,qd(qm(x,x),Q(2))),'the error is summed twice, giving a movement'],[qd(p.e,x),'the error is divided by the time'],[qm(p.e,qd(x,Q(2))),'the area under a constant is halved, as if it were a triangle']]));
/* rate-chart: turns a minute to the shaking rate of a fault, k times a turn, in hertz */
T('16·meas3.rate','16·meas3','turns a minute','hertz','the rate-chart technique',
  (q,c)=>{ if(F_r16meas3(q.v)>20000||F_r16meas3(q.v)<60) return null; const k=pk([[1,'a wheel out of balance, once a turn'],[2,'a shaft out of line, twice a turn'],[6,'six blades passing the outlet, six times a turn'],[4,'four blades passing, four times a turn']].filter(([k])=>OK_r16meas3(qm(q.v,Q(k,60))))); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is the speed of a fan’s motor, and the fault looked for is '+p.s+': find the rate it shakes at, in hertz, to look for on the rate chart',
  (p,x)=>qm(x,Q(p.k,60)),
  (p,x)=>V_r16meas3(qm(x,Q(p.k,60)),p.k===1?[[x,'the turns a minute are taken as a rate a second'],[qd(x,Q(100)),'a minute is taken as 100 seconds'],[qm(x,Q(2,60)),'the fault is put at twice a turn']]
    :[[qd(x,Q(60)),'the times a turn are left out'],[qm(x,Q(p.k)),'the minutes are not turned into seconds'],[qm(x,Q(p.k,100)),'a minute is taken as 100 seconds']]));
/* rate-chart: hertz between two rates to tell apart to the seconds of record needed, one over the gap */
T('16·meas3.record','16·meas3','hertz','seconds','the rate-chart technique',
  (q,c)=>{ if(F_r16meas3(q.v)>100) return null; const v=qd(Q(1),q.v); return OK_r16meas3(v)?{}:null; },
  ()=>'that is the gap between two shaking rates an analyser must tell apart, and its narrowest band is one over the length of its record: find the shortest record in seconds',
  (p,x)=>qd(Q(1),x),
  (p,x)=>V_r16meas3(qd(Q(1),x),[[x,'the gap is taken as the record'],[qd(Q(2),x),'two bands are counted between the rates'],[qd(Q(1,2),x),'the record is halved']]));
/* still-mass: millivolts from a geophone to metres a second of ground speed, over its scale in volts for each m/s */
T('16·meas3.geo','16·meas3','millivolts','metres a second','the still-mass technique',
  (q,c)=>{ if(F_r16meas3(q.v)>5000) return null; const s=pk([Q(144,5),Q(20),Q(25),Q(40),Q(80)].filter(s=>OK_r16meas3(qd(q.v,qm(s,Q(1000)))))); return s?{s}:null; },
  p=>'that is the voltage from a coil on a soft spring round a fixed magnet, a still-mass sensor read above its own rate, whose scale is '+D_r16meas3(p.s)+' volts for each metre a second: find the ground’s speed in metres a second',
  (p,x)=>qd(x,qm(p.s,Q(1000))),
  (p,x)=>V_r16meas3(qd(x,qm(p.s,Q(1000))),[[qd(x,p.s),'the millivolts are taken as volts'],[qm(x,qd(p.s,Q(1000))),'the voltage is multiplied by the scale'],[qd(x,qm(p.s,Q(1000000))),'the millivolts are divided by a million, not a thousand']]));
/* fixing: hertz of fixed own rate to the highest rate to trust, a fifth for 4% high or a third for 12.5% */
T('16·meas3.trust','16·meas3','hertz','hertz','the fixing technique',
  (q,c)=>{ if(F_r16meas3(q.v)>60000||F_r16meas3(q.v)<50) return null; const k=pk([[5,'4 parts in 100'],[3,'12.5 parts in 100']].filter(([k])=>OK_r16meas3(qd(q.v,Q(k))))); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is the own rate of an acceleration sensor as fixed to a machine; near it the sensor reads high, and kept to '+(p.k===5?'a fifth':'a third')+' of it, it reads no more than '+p.s+' high: find the highest shaking rate to trust it to, in hertz',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r16meas3(qd(x,Q(p.k)),[[x,'the sensor is trusted right up to its own rate'],[qd(x,Q(2)),'half the own rate is taken as safe'],[qm(x,Q(p.k)),'the rate is multiplied, not divided']]));
/* fixing: hertz of a part's own rate to its rate with a sensor on, times the root of M over M + m (squares chosen) */
T('16·meas3.load','16·meas3','hertz','hertz','the fixing technique',
  (q,c)=>{ if(F_r16meas3(q.v)>20000) return null; const k=pk([[9,7,Q(3,4)],[16,9,Q(4,5)],[25,11,Q(5,6)],[36,13,Q(6,7)],[64,36,Q(4,5)],[49,15,Q(7,8)]].filter(k=>OK_r16meas3(qm(q.v,k[2])))); return k?{M:k[0],m:k[1],r:k[2]}:null; },
  p=>'that is the own rate of a thin panel with '+p.M+' g of it moving, and a sensor of '+p.m+' g is fixed to it; the rate falls as the square root of the moving mass grows: find the rate with the sensor on, in hertz',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16meas3(qm(x,p.r),[[qm(x,Q(p.M,p.M+p.m)),'the masses’ ratio is not rooted'],[qd(x,p.r),'the rate is taken to rise'],[x,'the sensor’s mass is left out']]));
//@src
S('16·meas3.s_motor','16·meas3','turns a minute','a fan’s motor',()=>{ const n=pk([900,1200,1475,1500,1800,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a shaking fan’s motor at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('16·meas3.s_gap','16·meas3','hertz','two rates close together',()=>{ const n=pk([[2,5,'0.4'],[1,2,'0.5'],[1,4,'0.25'],[1,5,'0.2'],[1,1,'1'],[2,1,'2']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' finds two machines at '+AT()+' shaking at rates '+n[2]+' hertz apart.'}; });
S('16·meas3.s_own','16·meas3','hertz','a fixed sensor’s own rate',()=>{ const n=pk([3000,6000,9000,12000,15000,30000]), w=pk(WHO); return {v:Q(n),story:w+' looks up an acceleration sensor’s own rate on a magnet fixing at '+AT()+': '+n.toLocaleString('en-US')+' hertz.'}; });
