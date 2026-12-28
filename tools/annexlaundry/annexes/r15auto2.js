/* 15·auto2 How Do You Measure an Engine’s Power? (road vehicles, rung 15). Techniques: bench, drum, turning-effect, power-peak,
   drive-trace, bag. Numbers only from the page: 420 N on an arm of 0.5 m; a drum of road mass 1,600 kg at 30 m/s speeding up 1.4 m/s²,
   about 67 kW, and about 7 kW of coasting drag added back; τ = 128 + 4n − 0.04n², flat top at n = 50; at the power's top the turning
   effect falls as fast as itself over the speed (192 N m at 80 turns a second); a hop of 10 s up to 15 m/s, 20 s steady, 10 s down,
   450 m; a blower of 0.2 m³ a second for 1,800 s, 0.44 percent less 0.04 in the room bag, about 1.8 kg a cubic metre, 23 km.
   Other arms, drums, hops, blowers, shares and short traces are made-up cases.
   No link: the bench power (τ · 2πn) and the turning-effect technique (4πτ/V) need π, which no exact answer can carry; the bench's arm
   step is linked. */
//@nl
const W_r15auto2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* drum: the power reaching the drum plus the coasting drag at that speed, added back */
nl('15·auto2.coast',{cite:'the drum technique',mk:()=>({k:pick([7,5,3,4,6,8])}),
  say:(p,x,nm)=>'a drum dynamometer reads '+nm+' kW going into its drum at one speed, and the drag measured while coasting at that speed takes '+p.k+' kW; give the power at the wheels, in kW',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?qa(x,Q(p.k)):null,
  w:(x,p)=>W_r15auto2(qa(x,Q(p.k)),[['the coasting drag is taken away, not added back',qsub(x,Q(p.k))],['the drag is left out',x],['the drag counted twice',qa(x,Q(2*p.k))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* power-peak: the speed where τ = 128 + Bn − Cn² has its flat top, n = B/(2C) */
nl('15·auto2.peak',{cite:'the power-peak technique',mk:()=>({C:pick([Q(1,25),Q(1,20),Q(1,50),Q(1,10),Q(1,40)])}),
  say:(p,x,nm)=>'an engine’s turning effect is 128 plus '+nm+' times the turns a second, less '+String(p.C.p/p.C.q)+' times their square, in N m; give the turns a second where the turning effect’s slope is 0',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qd(x,qm(Q(2),p.C)):null,
  w:(x,p)=>W_r15auto2(qd(x,qm(Q(2),p.C)),[['the 2 from the square’s slope is left out',qd(x,p.C)],['the 2 is put on top',qm(qd(x,p.C),Q(2))],['the slope of the square is taken as 4 times the speed',qd(x,qm(Q(4),p.C))]]),
  ln:(x,p,r)=>qs(x)+' − 2 × '+String(p.C.p/p.C.q)+' n = 0, n = '+qs(x)+' ÷ '+String(2*p.C.p/p.C.q)+' = '+r});
/* power-peak: at the power's top the turning effect falls by the turning effect over the speed for each turn a second */
nl('15·auto2.top',{cite:'the power-peak technique',mk:()=>({T:pick([192,228,219,147,210,180,240])}),
  say:(p,x,nm)=>'an engine’s power is at its top at '+nm+' turns a second, where its turning effect is '+p.T+' N m; give how fast the turning effect is falling there, in N m for each turn a second',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=200?qd(Q(p.T),x):null; },
  w:(x,p)=>W_r15auto2(qd(Q(p.T),x),[['the share is turned over, speed over turning effect',qd(x,Q(p.T))],['the turning effect is halved over the speed, as for a square',qd(Q(p.T),qm(Q(2),x))],['the turning effect is taken as its own slope',Q(p.T)]]),
  ln:(x,p,r)=>p.T+' ÷ '+qs(x)+' = '+r});
/* bag: grams of a gas over a trace's distance to grams a kilometre */
nl('15·auto2.perkm',{cite:'the bag technique',mk:()=>({d:pick([2,3,4,5,6,8,10,12,23])}),
  say:(p,x,nm)=>'a bag test finds '+nm+' grams of carbon dioxide put out over a drive trace of '+p.d+' km; give the grams a kilometre',
  f:(x,p)=>qpos(x)?qd(x,Q(p.d)):null,
  w:(x,p)=>W_r15auto2(qd(x,Q(p.d)),[['the grams are multiplied by the kilometres',qm(x,Q(p.d))],['the share is turned over',qd(Q(p.d),x)],['the kilometres are turned into metres',qd(x,Q(1000*p.d))],['the grams are taken as kilograms',qd(qm(x,Q(1000)),Q(p.d))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
sd('15·auto2.counts','15·auto2','engine figures and grams',()=>pick([pick([4,2,8,3,6,5]),pick([50,80,65,60,40,96]),pick([460,690,230,920,120])]));
//@st
const SI_r15auto2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15auto2=v=>nice(v)&&SI_r15auto2(v);
const V_r15auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15auto2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15auto2=v=>String(v.p/v.q);
/* bench: the force on the sensor to the turning effect, the force times the arm */
T('15·auto2.arm','15·auto2','newtons','newton metres of turning push','the bench technique',
  q=>{ const a=pk([Q(1,2),Q(3,5),Q(3,4),Q(1),Q(2,5),Q(1,4)].filter(a=>OK_r15auto2(qm(q.v,a)))); return a?{a}:null; },
  p=>'that is the force on the sensor that holds an absorber’s free casing still by an arm '+D_r15auto2(p.a)+' m long, while the engine on the bench drives its rotor: find the turning effect on the engine’s shaft, in newton metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r15auto2(qm(x,p.a),[[x,'the sensor’s force is taken as the turning effect'],[qd(x,p.a),'the force is divided by the arm'],[qm(x,qm(Q(2),p.a)),'the arm is doubled, as if it reached across the casing']]));
/* drum: the drum's surface speed to the power reaching it, road mass times speed times the slope of speed */
T('15·auto2.drum','15·auto2','metres a second','watts','the drum technique',
  q=>{ const c=pk([[1600,Q(7,5)],[1600,Q(1)],[1200,Q(3,2)],[2000,Q(1)],[1000,Q(2)],[800,Q(3,2)],[1600,Q(1,2)]].filter(c=>OK_r15auto2(qm(q.v,qm(Q(c[0]),c[1])))&&qf(q.v)<=80)); return c?{M:c[0],a:c[1]}:null; },
  p=>'that is the surface speed of a dynamometer’s drum, of road mass '+p.M.toLocaleString('en-US')+' kg, as a car’s wheels speed it up by '+D_r15auto2(p.a)+' m/s each second: find the power going into the drum, in watts',
  (p,x)=>qm(x,qm(Q(p.M),p.a)),
  (p,x)=>V_r15auto2(qm(x,qm(Q(p.M),p.a)),[[qm(Q(p.M),p.a),'the road mass times the slope of speed is given, a force, not a power'],[qd(qm(x,qm(Q(p.M),p.a)),Q(2)),'the half of the energy is kept in its slope'],[qm(qm(x,x),Q(p.M)),'the speed is squared in place of the slope']]));
/* drive-trace: the top speed of a hop to its distance, the area under speed against time */
T('15·auto2.hop','15·auto2','metres a second','metres','the drive-trace technique',
  q=>{ const c=pk([[10,20,10],[5,10,5],[10,30,20],[8,12,4],[6,20,10],[15,40,15]].filter(c=>OK_r15auto2(qm(q.v,Q(c[0]+2*c[1]+c[2],2)))&&qf(q.v)<=40)); return c?{u:c[0],s:c[1],d:c[2]}:null; },
  p=>'that is the top speed of a hop on a drive trace: the car speeds up evenly from rest for '+p.u+' s, holds that speed for '+p.s+' s and slows evenly to rest in '+p.d+' s: find the distance, the area under the trace, in metres',
  (p,x)=>qm(x,Q(p.u+2*p.s+p.d,2)),
  (p,x)=>V_r15auto2(qm(x,Q(p.u+2*p.s+p.d,2)),[[qm(x,Q(p.u+p.s+p.d)),'the whole hop is taken at the top speed'],[qm(x,Q(p.s)),'only the steady stretch is counted'],[qm(x,Q(p.u+p.s+p.d,2)),'the whole hop is halved, the steady stretch too']]));
/* bag: the test's seconds to the diluted volume drawn through the tunnel, at the blower's steady flow */
T('15·auto2.flow','15·auto2','seconds','cubic metres','the bag technique',
  q=>{ const r=pk([Q(1,5),Q(1,4),Q(1,10),Q(3,10),Q(1,2)].filter(r=>OK_r15auto2(qm(q.v,r))&&qf(q.v)<=4000)); return r?{r}:null; },
  p=>'that is how long an exhaust test runs, while a blower draws the car’s exhaust and the room air mixed with it through a tunnel at a steady '+D_r15auto2(p.r)+' cubic metres a second: find the volume drawn through, in cubic metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r15auto2(qm(x,p.r),[[qd(x,p.r),'the time is divided by the flow'],[qm(x,qm(p.r,Q(60))),'the flow is taken a minute, and the minutes counted as seconds'],[qd(qm(x,p.r),Q(60)),'the seconds are turned into minutes first']]));
/* bag: the diluted volume to the litres of carbon dioxide, by the bag's share above the room bag's */
T('15·auto2.share','15·auto2','cubic metres','litres','the bag technique',
  (q,c)=>{ if(qf(q.v)>3000) return null; const k=pk([[44,4],[55,5],[24,4],[33,3],[29,4],[64,4],[34,4]].filter(k=>OK_r15auto2(qd(qm(q.v,Q(k[0]-k[1])),Q(10))))); return k?{t:k[0],r:k[1]}:null; },
  p=>'that is the diluted exhaust drawn through a tunnel over a test; a bag filled from it at a steady rate holds '+(p.t/100).toFixed(2)+' percent carbon dioxide and the room bag '+(p.r/100).toFixed(2)+' percent: find the volume of carbon dioxide the car put out, in litres',
  (p,x)=>qd(qm(x,Q(p.t-p.r)),Q(10)),
  (p,x)=>V_r15auto2(qd(qm(x,Q(p.t-p.r)),Q(10)),[[qd(qm(x,Q(p.t)),Q(10)),'the room bag’s share is not taken off'],[qd(qm(x,Q(p.t-p.r)),Q(10000)),'the cubic metres are not turned into litres'],[qd(qm(x,Q(p.t-p.r)),Q(100)),'the percent is read as a tenth of what it is']]));
/* bag: litres of carbon dioxide to grams, about 1.8 grams a litre */
T('15·auto2.dens','15·auto2','litres','grams','the bag technique',
  (q,c)=>{ if(q.sub&&q.sub!=='carbon dioxide') return null; return OK_r15auto2(qm(q.v,Q(9,5)))&&qf(q.v)<=20000?{dealt:!q.sub}:null; },
  p=>(p.dealt?'the litres are of carbon dioxide from a car’s exhaust; ':'that is carbon dioxide from a car’s exhaust; ')+'at room warmth it weighs about 1.8 kg a cubic metre, which is 1.8 grams a litre: find its mass, in grams',
  (p,x)=>qm(x,Q(9,5)),
  (p,x)=>V_r15auto2(qm(x,Q(9,5)),[[qd(x,Q(9,5)),'the litres are divided by the density'],[qm(x,Q(1800)),'the kilograms a cubic metre are taken as grams a litre without turning'],[x,'a litre is taken to weigh a gram']]));
//@src
S('15·auto2.s_sensor','15·auto2','newtons','a reading on the bench',()=>{ const n=pk([420,400,300,360,480,240]), w=pk(WHO); return {v:Q(n),story:w+' opens an engine’s throttle on a test bench at '+AT()+', and the force sensor under the absorber’s arm reads '+n+' newtons.'}; });
S('15·auto2.s_drum','15·auto2','metres a second','a drum’s speed',()=>{ const n=pk([30,20,25,15,10,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the drum’s surface speed during a run on the rollers at '+AT()+': '+n+' metres a second.'}; });
S('15·auto2.s_test','15·auto2','seconds','an exhaust test',()=>{ const n=pk([1800,600,1200,900,300]), w=pk(WHO); return {v:Q(n),story:w+' runs a car’s exhaust test on the rollers at '+AT()+' for '+n.toLocaleString('en-US')+' seconds.'}; });
