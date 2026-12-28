/* 17·auto5 How Do ABS and Stability Control Catch a Skid? (road vehicles, rung 17). Techniques: wheel-reading, valve-block,
   split-road, spin-catching, asked-and-made, one-wheel. Numbers only from the page: a ring of 48 teeth, 400 pulses a second,
   8.33 turns a second, 1.9 m a turn, 15.8 m/s, slip (20 − 15.8)/20; icy wheel 100, brake 300, 400 to each, 500 to the road;
   3000 N at half a 1.6 m track, 2400 N m. Other tooth counts, rolling distances, tracks and shortfalls are cases.
   No link: the valve-block and split-road techniques (hold, lower, raise; the weaker-wheel rule) give no amount; the asked-and-made
   turning rate needs 2π, a lap's length round a circle (radians wait for rung 21). */
//@nl
const W_r17auto5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wheel-reading: a wheel's slip, its shortfall over the car-speed guess */
nl('17·auto5.slip',{cite:'the wheel-reading technique',mk:()=>({d:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a braking car’s speed guess is '+nm+' metres a second, and one wheel’s rim runs '+p.d+' metre'+(p.d===1?'':'s')+' a second slower over the road; give that wheel’s slip, its shortfall over the car’s speed',
  f:(x,p)=>qpos(x)&&qlt(Q(2*p.d),x)&&qlt(x,Q(61))?qd(Q(p.d),x):null,
  w:(x,p)=>W_r17auto5(qd(Q(p.d),x),[['the shortfall is put over the wheel’s speed, not the car’s',qd(Q(p.d),qsub(x,Q(p.d)))],['the wheel’s share of the car’s speed is given, not the shortfall',qd(qsub(x,Q(p.d)),x)],['the slip is turned over',qd(x,Q(p.d))]]),
  ln:(x,p,r)=>p.d+' ÷ '+qs(x)+' = '+r});
/* spin-catching: braking the icy driven wheel raises its share to its grip plus the brake, and the dry wheel gets the same */
nl('17·auto5.spin',{cite:'the spin-catching technique',mk:()=>({b:pick([50,100,200,300])}),
  say:(p,x,nm)=>'a driven wheel on ice grips '+nm+' units of turning effect, and an open differential gives both driven wheels the same; the spinning wheel is braked with '+p.b+' units: give the turning effect passed to the road by both wheels together',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&2*n+p.b<=999?Q(2*n+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17auto5(Q(2*n+p.b),[['the brake is left off, so the icy wheel sets both',2*n],['the brake’s own share is counted as reaching the road',2*(n+p.b)],['only the dry wheel’s share is counted',n+p.b]]); },
  ln:(x,p,r)=>qs(x)+' + ('+qs(x)+' + '+p.b+') = '+r});
sd('17·auto5.counts','17·auto5','car speeds and turning effects',()=>pick([pick([10,12,15,20,24,25,30]),pick([50,100,150,200])]));
//@st
const SI_r17auto5=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r17auto5=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r17auto5(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r17auto5=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17auto5(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17auto5=(q,cs,F,W,si)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17auto5(F(p,q.v),si)&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
const MS_r17auto5=[0,-9,3];
SING['turns a second']=SING['turns a second']||'turn a second'; SING['newton metres of turning push']=SING['newton metres of turning push']||'newton metre of turning push';
/* wheel-reading: a sensor's pulses a second to the wheel's turns a second, over the teeth in its ring */
const F_r17auto5_turns=(p,x)=>qd(x,Q(p.n)),
  W_r17auto5_turns=(p,x)=>V_r17auto5(F_r17auto5_turns(p,x),[[qm(x,Q(p.n)),'the pulses are multiplied by the teeth'],[qd(Q(p.n),x),'the teeth are divided by the pulses'],[qd(x,Q(2*p.n)),'each tooth is taken to give two pulses, one at each edge']]);
T('17·auto5.turns','17·auto5','hertz','turns a second','the wheel-reading technique',
  q=>qf(q.v)<=5000?P_r17auto5(q,[48,40,50,60,32,44,36,24,30,100].map(n=>({n})),F_r17auto5_turns,W_r17auto5_turns):null,
  p=>'that is the pulse rate from a wheel-speed sensor, one pulse each time a tooth of the ring on the hub passes; the ring has '+p.n+' teeth: find the wheel’s turns a second',
  F_r17auto5_turns,W_r17auto5_turns);
/* wheel-reading: turns a second to the rim's speed over the road, times the distance the tyre rolls in one turn */
const F_r17auto5_rim=(p,x)=>qm(x,p.c),
  W_r17auto5_rim=(p,x)=>V_r17auto5(F_r17auto5_rim(p,x),[[qd(x,p.c),'the turns are divided by the distance a turn'],[qm(x,qm(p.c,Q(60))),'the turns a second are taken as a minute’s worth'],[qa(x,p.c),'the distance a turn is added']],MS_r17auto5);
T('17·auto5.rim','17·auto5','turns a second','metres a second','the wheel-reading technique',
  q=>qf(q.v)<=200?P_r17auto5(q,[Q(19,10),Q(2),Q(9,5),Q(3,2),Q(8,5),Q(6,5),Q(5,2),Q(12,5),Q(7,4)].map(c=>({c})),F_r17auto5_rim,W_r17auto5_rim,MS_r17auto5):null,
  p=>'that is how fast a car’s wheel turns, read from its toothed ring; its tyre rolls '+qs(p.c)+' m in one turn: find the speed of the tyre’s rim over the road, in metres a second',
  F_r17auto5_rim,W_r17auto5_rim);
/* one-wheel: a braking force on one wheel to the turning effect about the balance point, the force times half the track */
const F_r17auto5_yaw=(p,x)=>qm(x,qd(p.t,Q(2))),
  W_r17auto5_yaw=(p,x)=>V_r17auto5(F_r17auto5_yaw(p,x),[[qm(x,p.t),'the whole track is used as the arm, not half'],[qm(x,qd(p.t,Q(4))),'the track is halved twice'],[qd(x,qd(p.t,Q(2))),'the force is divided by the arm']]);
T('17·auto5.yaw','17·auto5','newtons','newton metres of turning push','the one-wheel technique',
  q=>qf(q.v)>=20&&qf(q.v)<=20000?P_r17auto5(q,[Q(8,5),Q(3,2),Q(7,4),Q(2),Q(9,5)].map(t=>({t})),F_r17auto5_yaw,W_r17auto5_yaw):null,
  p=>'that is the braking force stability control puts on one outer front wheel of a car whose track is '+qs(p.t)+' m: find the turning effect about the car’s balance point that turns it against the swing, in newton metres',
  F_r17auto5_yaw,W_r17auto5_yaw);
//@src
S('17·auto5.s_pulse','17·auto5','hertz','a wheel-speed sensor',()=>{ const n=pk([240,400,480,600,800]), w=pk(WHO); return {v:Q(n),story:w+' reads a wheel-speed sensor on a test drive at '+AT()+': '+n+' pulses a second, '+n+' hertz.'}; });
S('17·auto5.s_brake','17·auto5','newtons','a braked wheel',()=>{ const n=pk([2000,2500,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' logs the braking force stability control puts on one wheel at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
