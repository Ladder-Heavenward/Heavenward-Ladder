/* 5·logi5 How Many Vehicles Does a Line Need? (logistics, rung 5: fractions allowed). Techniques: fleet, capacity, short-loop,
   airlift, lane, ban. Numbers only from the page: 26 minutes one way, 4 minutes' rest at each end, a loop of 60, a bus every 8
   minutes, 8 buses; 70 people planned, 100 packed, 600 an hour, 9 buses an hour; flights of 1½ hours, turnarounds of 1½ hours,
   18-hour days, lift 12 t, fuel 4 t a loop (8 t when twice as far), 160 t a day, 24 t a plane; 1,800 cars a lane an hour, 1.2 and
   1.1 people a car, 2.5 in a shared car, 50 on a bus; plates banned 2 in 10, three in four kept off by a second car, four in five
   of the rest by an earlier trip. Other spacings and loads are stated cases.
   No new units. No link: the short-loop technique is footing 1's fleet worked on each pattern and added, so it rides on the fleet
   link; delay in person-minutes would need a new unit with no way out. */
//@nl
const W_r05logi5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r05logi5=v=>Math.ceil(v.p/v.q-1e-9), D_r05logi5=v=>Math.floor(v.p/v.q+1e-9);
/* fleet: loop time over spacing, rounded up */
nl('5·logi5.fleet',{cite:'the fleet technique',mk:()=>({s:pick([8,8,5,6,10,12,15,20])}),
  say:(p,x,nm)=>'a bus line’s loop time, out and back with every stop and rest, is '+nm+' minutes, and the timetable promises a bus every '+p.s+' minutes; give the buses that must run',
  f:(x,p)=>qpos(x)&&qlt(x,Q(600))&&!qlt(x,Q(p.s))?Q(C_r05logi5(qd(x,Q(p.s)))):null,
  w:(x,p)=>{ const v=qd(x,Q(p.s)), r=C_r05logi5(v); return W_r05logi5(Q(r),[['the quotient is rounded down',D_r05logi5(v)],['the quotient is not rounded',v],['a spare bus is added after rounding up',r+1],['the spacing is multiplied by the loop',qm(x,Q(p.s))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+qs(qd(x,Q(p.s)))+', rounded up = '+r});
/* capacity: people an hour past the busiest stop, vehicles an hour times the load */
nl('5·logi5.carry',{cite:'the capacity technique',mk:()=>pick([{L:70,s:'planned load, the people it carries in comfort'},{L:100,s:'packed load, the most that can be squeezed in'}]),
  say:(p,x,nm)=>'a line runs '+nm+' buses an hour past its busiest stop, each with a '+p.s+', of '+p.L+'; give the people an hour it can carry',
  f:(x,p)=>qpos(x)&&qlt(x,Q(15))?qm(x,Q(p.L)):null,
  w:(x,p)=>W_r05logi5(qm(x,Q(p.L)),[['the other load is used',qm(x,Q(p.L===70?100:70))],['only the seats are counted',qm(x,Q(40))],['the load is added, not multiplied',qa(x,Q(p.L))],['the buses are divided by the load',qd(x,Q(p.L))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.L+' = '+r});
/* capacity: buses an hour needed, people an hour over the planned load, rounded up */
nl('5·logi5.need',{cite:'the capacity technique',mk:()=>({}),
  say:(p,x,nm)=>'a count at a line’s busiest stop finds '+nm+' people an hour riding one way, and each bus is planned to carry 70 in comfort; give the buses an hour needed',
  f:x=>{ const n=wh(x); return n&&n>70&&n<=999?Q(C_r05logi5(Q(n,70))):null; },
  w:x=>{ const n=wh(x), r=C_r05logi5(Q(n,70)); return W_r05logi5(Q(r),[['the quotient is rounded down',D_r05logi5(Q(n,70))],['the packed load of 100 is planned for',C_r05logi5(Q(n,100))],['only the 40 seats are counted',C_r05logi5(Q(n,40))],['a spare bus is added after rounding up',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 70 = '+qs(Q(wh(x),70))+', rounded up = '+r});
/* capacity: the spacing from buses an hour */
nl('5·logi5.space',{cite:'the capacity technique',mk:()=>({}),
  say:(p,x,nm)=>'a line runs '+nm+' buses an hour, evenly spaced; give the minutes between one bus and the next',
  f:x=>qpos(x)&&!qlt(x,Q(2))&&qlt(x,Q(31))?qd(Q(60),x):null,
  w:x=>W_r05logi5(qd(Q(60),x),[['the buses are divided by 60',qd(x,Q(60))],['the buses are multiplied by 60',qm(x,Q(60))],['the gaps are counted one fewer than the buses',qlt(Q(1),qsub(x,Q(1)))?qd(Q(60),qsub(x,Q(1))):null],['the hour is taken as 100 minutes',qd(Q(100),x)]]),
  ln:(x,p,r)=>'60 ÷ '+qs(x)+' = '+r});
/* airlift: whole loops a day in 18 working hours, rounded down */
nl('5·logi5.loops',{cite:'the airlift technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane’s loop, out and back with loading and unloading, takes '+nm+' hours, and the airfields work 18 hours a day; give the whole loops a plane flies in a day',
  f:x=>qpos(x)&&!qlt(x,Q(2))&&!qlt(Q(18),x)?Q(D_r05logi5(qd(Q(18),x))):null,
  w:x=>{ const v=qd(Q(18),x), r=D_r05logi5(v); return W_r05logi5(Q(r),[['the quotient is rounded up, though part of a loop delivers nothing',C_r05logi5(v)],['the quotient is not rounded',v],['the whole 24 hours are used',D_r05logi5(qd(Q(24),x))],['the loop is divided by the day',qd(x,Q(18))]]); },
  ln:(x,p,r)=>'18 ÷ '+qs(x)+' = '+qs(qd(Q(18),x))+', rounded down = '+r});
/* airlift: tonnes a plane delivers a day, the lift less the loop's fuel, times the loops */
nl('5·logi5.cargo',{cite:'the airlift technique',mk:()=>pick([{f:4,s:''},{f:8,s:', the field being twice as far'}]),
  say:(p,x,nm)=>'a plane lifts 12 tonnes of fuel and cargo together and flies '+nm+' loop'+(wh(x)===1?'':'s')+' a day, burning '+p.f+' tonnes of fuel a loop'+p.s+'; give the tonnes of cargo it delivers a day',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=12?Q(n*(12-p.f)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logi5(Q(n*(12-p.f)),[['the fuel is left out',12*n],['only the fuel one way is taken off',n*(12-p.f/2)],['the fuel is given, not the cargo',n*p.f],['one loop is counted',12-p.f]]); },
  ln:(x,p,r)=>qs(x)+' × (12 − '+p.f+') = '+r});
/* airlift: planes needed, tonnes a day over each plane's tonnes a day, rounded up */
nl('5·logi5.planes',{cite:'the airlift technique',mk:()=>({c:pick([24,24,8,16])}),
  say:(p,x,nm)=>'a cut-off town needs '+nm+' tonnes of supplies a day, and each plane delivers '+p.c+' tonnes a day; give the planes the airlift needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=999?Q(C_r05logi5(Q(n,p.c))):null; },
  w:(x,p)=>{ const n=wh(x), r=C_r05logi5(Q(n,p.c)); return W_r05logi5(Q(r),[['the quotient is rounded down',D_r05logi5(Q(n,p.c))],['the quotient is not rounded',Q(n,p.c)],['a spare plane is added after rounding up',r+1],['the lift of 12 tonnes is used for each plane’s day',C_r05logi5(Q(n,12))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+qs(Q(wh(x),p.c))+', rounded up = '+r});
/* lane: people flow, vehicles an hour times the people in each */
nl('5·logi5.flow',{cite:'the lane technique',mk:()=>pick([{k:Q(6,5),s:'cars with on average 1.2 people in each'},{k:Q(11,10),s:'cars with on average 1.1 people in each'},{k:Q(5,2),s:'shared cars with on average 2.5 people in each'},{k:Q(50),s:'buses with 50 people in each'}]),
  say:(p,x,nm)=>'in an hour a lane carries '+nm+' '+p.s+'; give the lane’s people flow, in people an hour',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?qm(x,p.k):null; },
  w:(x,p)=>W_r05logi5(qm(x,p.k),[['the vehicles are counted, not the people',x],['the vehicles are divided by the people in each',qd(x,p.k)],['the people in each are added',qa(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
sd('5·logi5.counts','5·logi5','loops, loads and counts on a line',()=>pick([pick([60,52,30,90]),pick([6,7,8,9,Q(15,2)]),pick([160,200,240,600]),pick([2,3,6,9])]));
//@st
const V_r05logi5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fleet: a bus's time one way to its loop time, out and back with a rest at each end */
T('5·logi5.loop','5·logi5','minutes','minutes','the fleet technique',
  (q,c)=>{ const r=pk([4,4,2,3,5].filter(r=>qf(q.v)>0&&qf(q.v)<=300&&nice(qa(qm(q.v,Q(2)),Q(2*r))))); return r?{r}:null; },
  p=>'that is the time a bus takes one way along its line, stops included, and it rests '+p.r+' minutes at each end: find its loop time, out and back with both rests, in minutes',
  (p,x)=>qa(qm(x,Q(2)),Q(2*p.r)),
  (p,x)=>V_r05logi5(qa(qm(x,Q(2)),Q(2*p.r)),[[qm(x,Q(2)),'the rests are left out of the loop'],[qa(x,Q(2*p.r)),'the bus is timed one way only'],[qa(qm(x,Q(2)),Q(p.r)),'only one rest is counted']]),{par:1});
/* airlift: a flight's hours one way to the loop's hours, two flights and two turnarounds of 1½ hours */
T('5·logi5.airloop','5·logi5','hours','hours','the airlift technique',
  (q,c)=>qf(q.v)>0&&qf(q.v)<=12&&nice(qa(qm(q.v,Q(2)),Q(3)))?{}:null,
  ()=>'that is how long a supply plane flies one way, and loading or unloading takes 1½ hours at each end: find the hours of one loop, two flights and two turnarounds',
  (p,x)=>qa(qm(x,Q(2)),Q(3)),
  (p,x)=>V_r05logi5(qa(qm(x,Q(2)),Q(3)),[[qm(x,Q(2)),'the turnarounds are left out'],[qa(x,Q(3)),'only one flight is counted'],[qa(qm(x,Q(2)),Q(3,2)),'only one turnaround is counted']]),{par:1});
/* ban: the share of cars banned to the share kept off, after one way round the ban */
T('5·logi5.ban','5·logi5','percent','percent','the ban technique',
  q=>{ const c=pk([['one in four households whose car is banned drives a second car with another ending instead',Q(3,4)],['one in five of the banned drivers simply drives earlier, before the ban starts',Q(4,5)]].filter(c=>qf(q.v)>0&&qf(q.v)<=100&&nice(qm(q.v,c[1])))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the share of cars a number-plate ban keeps out of a city centre on paper, and '+p.s+': find the share really kept off the road, in percent',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05logi5(qm(x,p.k),[[qm(x,qa(Q(1),qn(p.k))),'the drivers who get round the ban are counted'],[x,'the way round the ban is forgotten'],[qd(x,p.k),'the share is divided by the fraction, not multiplied'],[qa(x,Q(-100*(p.k.q-p.k.p),p.k.q)),'the share who get round it is taken off as percentage points']]));
//@src
S('5·logi5.s_run','5·logi5','minutes','a bus line one way',()=>{ const n=pk([20,26,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' times a bus from the station to the hospital at '+AT()+', stops included: '+n+' minutes one way.'}; });
S('5·logi5.s_ban','5·logi5','percent','a number-plate ban',()=>{ const k=pk([1,2]), w=pk(WHO); return {v:Q(10*k),story:w+' reads a city’s rule at '+AT()+': each weekday, cars whose plates end in '+(k===1?'one':'two')+' of the ten digits may not drive into the centre at the peak, '+10*k+' percent of the plates.'}; });
