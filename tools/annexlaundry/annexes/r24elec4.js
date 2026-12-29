/* 24·elec4 How Do You Tune a Controller by Experiment? (electrical engineering, rung 24). Techniques: servo, stage-count,
   edge-and-table, profile, shaping, blending, two-gain, line-calm. Numbers only from the page: the ordered angle 90° × (w − 1.5)/1 for a
   pulse w ms wide; the stage table (lag over climb 0, 0.104, 0.218, 0.319, 0.410 for one to five stages) and the gain as final rise
   over step (60 ÷ 2 = 30 °C a kW); reset time twice the lag and early time half of it, or half and an eighth of the edge period; a long
   move takes D/v + v/a (0.3 m at 0.5 m/s and 2.5 m/s² takes 0.8 s); the second half push half a swing later; the drift held at bτ
   (0.5° a second × 0.5 s = 0.25°); the lag a h²/β (0.4 × 0.25 / 0.2 = 0.5 m); the gap s₀ + h v (2 + 1.5 × 25 = 39.5 m). Other widths,
   lags, speeds, pushes and gains are made-up cases.
   No link: line-calm's own test, whether a step answer passes the new speed, is a yes or no read off a curve (its gap rule is linked);
   the edge gain 4 × switch / (π × swing) needs π; the short move's 2√(D/a) and the servo's 3.9/k settling are not exact. */
//@nl
const W_r24elec4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stage-count: the ratio of lag to climb picks the number of equal stages, the row at or below it */
const ST_r24elec4=[[1,0],[2,104],[3,218],[4,319],[5,410]];
nl('24·elec4.stages',{cite:'the stage-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a step answer’s lag time over its climb time is '+nm+'; the table gives 0.104 for two equal stages, 0.218 for three, 0.319 for four and 0.410 for five, and the stages are taken from the row at or below the ratio, the rest of the lag going to a pure delay: give the number of stages',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(41,100))||qlt(x,Q(104,1000))) return null; let n=1; ST_r24elec4.forEach(([k,t])=>{ if(!qlt(x,Q(t,1000))) n=k; }); return Q(n); },
  w:x=>{ let n=1; ST_r24elec4.forEach(([k,t])=>{ if(!qlt(x,Q(t,1000))) n=k; }); return W_r24elec4(Q(n),[['the row above the ratio is taken',Q(n+1)],['the climb over the lag is taken as the stages',Q(Math.floor(x.q/x.p))],['one stage is dropped for the delay',Q(n-1)],['two rows up is read',Q(n+2)]]); },
  ln:(x,p,r)=>qs(x)+' lies at or above the table’s row for '+r+' stages and below the next, so '+r});
/* stage-count: the process gain, final rise over the step in the push */
nl('24·elec4.gain',{cite:'the stage-count technique',mk:()=>({s:pick([Q(2),Q(3),Q(4),Q(5),Q(1,2)])}),
  say:(p,x,nm)=>'an oven’s heater is stepped up by '+qs(p.s)+' kW, and its temperature levels off '+nm+' degrees higher; give the oven’s gain, in degrees for each kW',
  f:(x,p)=>qpos(x)&&x.p<=200?qd(x,p.s):null,
  w:(x,p)=>W_r24elec4(qd(x,p.s),[['the rise is multiplied by the step',qm(x,p.s)],['the step is put over the rise',qd(p.s,x)],['the rise is halved, read at the steepest point',qd(x,qm(p.s,Q(2)))]]),
  ln:(x,p,r)=>'K = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
sd('24·elec4.reads','24·elec4','lag-to-climb ratios and temperature rises',()=>pick([pick([Q(1,8),Q(1,5),Q(1,4),Q(3,10),Q(1,3),Q(2,5),Q(1,6)]),pick([20,30,40,60,90])]));
//@st
const SI_r24elec4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24elec4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24elec4(v);
const V_r24elec4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24elec4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r24elec4=(a,b)=>qa(a,qn(b));
/* servo: the pulse width to the ordered angle, 90° × (w − 1.5) for w in ms */
T('24·elec4.servo','24·elec4','milliseconds','degrees of angle','the servo technique',
  (q,c)=>{ const lo=qf(q.v)<1.5, d=lo?sub_r24elec4(Q(3,2),q.v):sub_r24elec4(q.v,Q(3,2)), v=qm(d,Q(90)); return qf(q.v)>=1&&qf(q.v)<=2&&qf(q.v)!==1.5&&OK_r24elec4(v)?{lo}:null; },
  ()=>'that is the width of a pulse sent to a hobby servo fifty times a second; 1.5 ms orders the middle, and 1 ms and 2 ms the two ends a quarter turn apart, with widths between giving angles in proportion: find how far from the middle the ordered angle is, in degrees',
  (p,x)=>qm(p.lo?sub_r24elec4(Q(3,2),x):sub_r24elec4(x,Q(3,2)),Q(90)),
  (p,x)=>{ const d=p.lo?sub_r24elec4(Q(3,2),x):sub_r24elec4(x,Q(3,2)); return V_r24elec4(qm(d,Q(90)),[[qm(x,Q(90)),'the middle width is not taken off'],[qm(p.lo?sub_r24elec4(Q(2),x):sub_r24elec4(x,Q(1)),Q(90)),'the angle is measured from the far end'],[qm(d,Q(180)),'the quarter turn is taken from the middle to one end'],[qm(d,Q(60)),'the 1 ms between the ends is taken as a third of a turn of 180°, not a quarter']]); });
/* edge-and-table: a time read off the test to a controller's reset or early time */
T('24·elec4.table','24·elec4','minutes','minutes','the edge-and-table technique',
  q=>{ const o=pk([['the lag time read off an oven’s step answer','the reset time is twice the lag','reset time',Q(2),[Q(1,2),Q(1,2)]],['the lag time read off an oven’s step answer','the early time is half the lag','early time',Q(1,2),[Q(2),Q(1,8)]],['the period of an oven’s steady swing at the edge gain','the reset time is half the period','reset time',Q(1,2),[Q(1,8),Q(2)]],['the period of an oven’s steady swing at the edge gain','the early time is an eighth of the period','early time',Q(1,8),[Q(1,2),Q(1,2)]]].filter(o=>qf(q.v)<=120&&OK_r24elec4(qm(q.v,o[3])))); return o?{what:o[0],rule:o[1],ask:o[2],k:o[3],sl:o[4]}:null; },
  p=>'that is '+p.what+'; by the tuning table '+p.rule+': find the controller’s '+p.ask+' in minutes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24elec4(qm(x,p.k),[[qm(x,p.sl[0]),'the other table’s rule for the same setting is used'],[qm(x,p.sl[1]),'the rule for the other setting is used'],[x,'the time is used as it was read'],[qd(x,p.k),'the rule is put the wrong way up']]));
/* profile: a long move's distance to its time, D/v + v/a */
T('24·elec4.move','24·elec4','metres','seconds','the profile technique',
  (q,c)=>{ const o=pk([[Q(1,2),Q(5,2)],[Q(1),Q(2)],[Q(2),Q(4)],[Q(1),Q(1)]].filter(([v,a])=>{ const t=qa(qd(q.v,v),qd(v,a)); return qf(q.v)>=qf(v)*qf(v)/qf(a)&&qf(q.v)<=20&&OK_r24elec4(t); })); return o?{v:o[0],a:o[1]}:null; },
  p=>'that is how far a placing arm moves a part, far enough to reach full speed; its motor can reach '+qs(p.v)+' metres a second and speed up or slow down at '+qs(p.a)+' metres a second each second, and the quickest move pushes fully, coasts, then pushes fully back, so it takes D/v + v/a: find the time in seconds',
  (p,x)=>qa(qd(x,p.v),qd(p.v,p.a)),
  (p,x)=>V_r24elec4(qa(qd(x,p.v),qd(p.v,p.a)),[[qd(x,p.v),'the ramps are left out, as if the arm jumped to full speed'],[qa(qd(x,p.v),qd(qm(p.v,Q(2)),p.a)),'both ramps are counted in full on top of the coast'],[qa(qm(x,p.v),qd(p.v,p.a)),'the distance is multiplied by the speed']]));
/* shaping: a swinging load's period to when the second half push goes on, half a swing later */
T('24·elec4.shape','24·elec4','seconds','seconds','the shaping technique',
  q=>qf(q.v)>=1/2&&qf(q.v)<=60&&OK_r24elec4(qm(q.v,Q(1,2)))?{}:null,
  ()=>'that is the time of one whole swing of a crate hanging from a crane’s trolley; the trolley’s push is split into two equal halves, the second put on when the crate stands still at the far end of the swing the first sets off: find how long after the first half the second goes on, in seconds',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r24elec4(qm(x,Q(1,2)),[[x,'the second half is put on a whole swing later'],[qm(x,Q(1,4)),'it is put on a quarter swing later, as the crate passes the middle'],[qm(x,Q(2)),'two swings are waited']]));
/* blending: the rate sensor's drift to the error the blend holds it at, bτ */
T('24·elec4.blend','24·elec4','degrees a second','degrees of angle','the blending technique',
  q=>{ const t=pk([Q(1,2),Q(1,4),Q(1),Q(2),Q(1,5)].filter(t=>qf(q.v)<=20&&OK_r24elec4(qm(q.v,t)))); return t?{t}:null; },
  p=>'that is the steady drift of a spinning-rate sensor on a balancing robot; the tilt is estimated by following that sensor and pulling toward a gravity sensor’s reading by the gap over a time of '+qs(p.t)+(qe(p.t,Q(1))?' second':' seconds')+', so the drift no longer grows: find the error it is held at, in degrees',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r24elec4(qm(x,p.t),[[qd(x,p.t),'the drift is divided by the time of the pull'],[qm(x,Q(60)),'the rate sensor is added up alone for a minute'],[x,'the drift rate is taken as the error'],[qm(x,qm(p.t,Q(2))),'the pull is taken over twice its time']]));
/* two-gain: a steady speeding up to the lag the tracker settles to, a h²/β */
T('24·elec4.lag','24·elec4','metres a second each second','metres','the two-gain technique',
  q=>{ const o=pk([[Q(1,2),Q(1,5)],[Q(1,2),Q(1,2)],[Q(1),Q(1,2)],[Q(1,5),Q(1,10)],[Q(1),Q(1,5)]].filter(([h,b])=>qf(q.v)<=20&&OK_r24elec4(qd(qm(q.v,qm(h,h)),b)))); return o?{h:o[0],b:o[1]}:null; },
  p=>'that is how fast a train is steadily speeding up; a tracker reads its place every '+qs(p.h)+(qe(p.h,Q(1))?' second':' seconds')+' and adds β = '+qs(p.b)+', over that time, of each miss to its speed, and once the tracker has caught up the miss settles where the speed estimate keeps pace, at a h²/β, with a the speeding up, h the time between readings and β the speed gain: find the miss in metres',
  (p,x)=>qd(qm(x,qm(p.h,p.h)),p.b),
  (p,x)=>V_r24elec4(qd(qm(x,qm(p.h,p.h)),p.b),[[qd(qm(x,p.h),p.b),'the reading time is not squared'],[qm(x,qm(qm(p.h,p.h),p.b)),'the speed gain is multiplied, not divided'],[qm(x,qm(p.h,p.h)),'the speed gain is left out']]));
/* line-calm: a car's speed to the gap it keeps, s₀ + h v */
T('24·elec4.gap','24·elec4','metres a second','metres','the line-calm technique',
  (q,c)=>{ const o=pk([[2,Q(3,2)],[2,Q(2)],[5,Q(1)],[3,Q(2)],[2,Q(1)]].filter(([s,h])=>qf(q.v)>=1&&qf(q.v)<=50&&OK_r24elec4(qa(Q(s),qm(q.v,h))))); return o?{s:o[0],h:o[1]}:null; },
  p=>'that is the speed of a car that keeps a time gap to the car ahead: a standing gap of '+p.s+' metres plus '+qs(p.h)+(qe(p.h,Q(1))?' second':' seconds')+' of travel at its own speed: find the gap it keeps, in metres',
  (p,x)=>qa(Q(p.s),qm(x,p.h)),
  (p,x)=>V_r24elec4(qa(Q(p.s),qm(x,p.h)),[[qm(x,p.h),'the standing gap is left out'],[qa(Q(p.s),qd(x,p.h)),'the speed is divided by the time gap'],[qm(qa(Q(p.s),x),p.h),'the standing gap is also multiplied by the time gap']]));
//@src
S('24·elec4.s_pulse','24·elec4','milliseconds','a servo pulse',()=>{ const n=pk([[6,5,'1.2'],[8,5,'1.6'],[7,4,'1.75'],[9,5,'1.8'],[19,10,'1.9'],[2,1,'2']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads the pulses a receiver sends a rudder servo on a model glider at '+AT()+': each is '+n[2]+' milliseconds wide.'}; });
S('24·elec4.s_train','24·elec4','metres a second each second','a model train speeding up',()=>{ const n=pk([[2,5,'0.4'],[1,2,'0.5'],[1,1,'1'],[1,5,'0.2']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' sets a model train at '+AT()+' to speed up steadily by '+n[2]+' metres a second each second.'}; });
S('24·elec4.s_oven','24·elec4','minutes','an oven’s step test',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' steps the heater of a drying oven at '+AT()+' and reads the lag time off the tangent at the steepest point: '+n+' minutes.'}; });
S('24·elec4.s_drift','24·elec4','degrees a second','a drifting rate sensor',()=>{ const n=pk([[1,2,'half a degree'],[1,1,'1 degree'],[2,1,'2 degrees'],[1,4,'a quarter of a degree']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' leaves a spinning-rate sensor still on a bench at '+AT()+': it reads a steady '+n[2]+' a second.'}; });
