/* 20·aero How Does an Autopilot Hold a Course? (aircraft, rung 20). Techniques: heading, track, height-and-speed, damper, stick-law,
   vote, station-holding. Numbers only from the page: bank capped at 25 degrees, turning about 2 degrees a second, the cap ending at a
   gap of 20 degrees (gain 0.1 a second); the one-in-sixty rule (72 m/s gives 1.2 m/s sideways for each degree of cut); one degree of
   cut for every 50 m of side gap; 10 m/s of drift over 1.2 m/s a degree; climb 10 m/s with a gain of 0.1 a second, capture at 100 m;
   load factor asked 3.0, upper limit 2.5; three copies, three pairs that can fail together. Other gains, speeds and limits are cases.
   Logs only where exact: a gap dying as e to the minus kt is counted in halving times (falls to 1/2, 1/4, 1/8 ...).
   No link: the damper's follower (e to the minus 3 is not rational), and the station-holding loop (e to the minus 1 per 5 s is not
   rational; its rule "gain times delay well under one" names no number). */
//@nl
const W3_r20aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stick-law: the clamp cuts an asked load factor above the upper limit down to the limit; give how much is cut */
nl('20·aero.clamp',{cite:'the stick-law technique',mk:()=>({u:pick([Q(5,2),Q(2),Q(3),Q(5,2)])}),
  say:(p,x,nm)=>'a fly-by-wire stick asks for a load factor of '+nm+', and the computer clamps the command between a lower limit of −1 and an upper limit of '+qs(p.u)+'; give how much of the ask the clamp cuts off',
  f:(x,p)=>qpos(x)&&qlt(p.u,x)&&qlt(x,Q(13))?qsub(x,p.u):null,
  w:(x,p)=>W3_r20aero(qsub(x,p.u),[['the command that is sent is given, not the part cut off',p.u],['the cut is counted from the lower limit',qa(x,Q(1))],['the clamp is taken to let the ask through, so nothing is cut but the ask itself is given',x],['the two limits are added and taken off',qsub(x,qsub(p.u,Q(1)))]]),
  ln:(x,p,r)=>'sent = min('+qs(x)+', '+qs(p.u)+') = '+qs(p.u)+'; cut = '+qs(x)+' − '+qs(p.u)+' = '+r});
/* vote: n copies, any two of which failing together can beat a middle vote: the pairs are n(n − 1)/2 */
nl('20·aero.pairs',{cite:'the vote technique',mk:()=>({}),
  say:(p,x,nm)=>'a fly-by-wire airliner carries '+nm+' copies of a sensor, and two of them going wrong at once is the case to count; give how many different pairs of copies can fail together',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r20aero(Q(n*(n-1)/2),[['each pair is counted twice, once each way round',n*(n-1)],['each copy is paired with itself as well',n*n],['the copies are counted, not the pairs',n],['one fewer copy is used, as if the middle one could not fail',(n-1)*(n-2)/2]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) ÷ 2 = '+r});
/* heading: a gap dying as e^(−kt) falls to 1/2^m of itself in m halving times */
nl('20·aero.halves',{cite:'the heading technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'inside the bank cap a heading gap dies away as e to the minus kt, halving every '+nm+' seconds; give the seconds it takes to fall to 1/'+Math.pow(2,p.m)+' of itself',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.m)):null,
  w:(x,p)=>W3_r20aero(qm(x,Q(p.m)),[['the halving time is multiplied by the factor, not by its log',qm(x,Q(Math.pow(2,p.m)))],['one halving too many is counted',qm(x,Q(p.m+1))],['the halving time is divided by the halvings',qd(x,Q(p.m))]]),
  ln:(x,p,r)=>'log₂ '+Math.pow(2,p.m)+' = '+p.m+' halvings; '+p.m+' × '+qs(x)+' = '+r});
sd('20·aero.counts','20·aero','copies, load factors and halving times',()=>pick([3,4,5,6,Q(3),Q(7,2),Q(4),Q(6),Q(7),Q(9,2)]));
//@st
const OK_r20aero=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r20aero=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r20aero(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r20aero=(a,b)=>qa(a,qn(b));
/* heading: degrees of heading change to the seconds the turn runs at the bank cap, (change − gap where the cap ends) ÷ rate */
T('20·aero.capturn','20·aero','degrees of angle','seconds','the heading technique',
  (q,c)=>{ const C=pk([[20,2,'0.1'],[10,2,'0.2'],[30,3,'0.1'],[15,3,'0.2']].filter(([g,r])=>qf(q.v)>g+1&&qf(q.v)<=180&&OK_r20aero(qd(sub_r20aero(q.v,Q(g)),Q(r)),'seconds'))); return C?{g:C[0],r:C[1],k:C[2]}:null; },
  p=>'that is the change of heading set on an autopilot whose outer loop asks for a bank in proportion to the heading gap, with a gain of '+p.k+' a second; the bank is capped where the airliner turns at '+p.r+' degrees a second, so the cap holds until the gap is '+p.r+' ÷ '+p.k+' = '+p.g+' degrees: find the seconds the turn runs at the cap',
  (p,x)=>qd(sub_r20aero(x,Q(p.g)),Q(p.r)),
  (p,x)=>V_r20aero(qd(sub_r20aero(x,Q(p.g)),Q(p.r)),'seconds',[[qd(x,Q(p.r)),'the whole turn is taken at the capped rate, with no roll-out'],[qm(sub_r20aero(x,Q(p.g)),Q(p.r)),'the degrees are multiplied by the rate, not divided'],[qd(qa(x,Q(p.g)),Q(p.r)),'the gap where the cap ends is added, not taken off'],[qd(sub_r20aero(x,Q(p.r)),Q(p.r)),'the turn rate is taken as the gap where the cap ends']]));
/* track: an airspeed in m/s to the sideways drift at a cut of c degrees, by the one-in-sixty rule */
T('20·aero.drift','20·aero','metres a second','metres a second','the track technique',
  q=>{ const c=pk([2,3,4,5,6,10].filter(c=>qf(q.v)>=30&&qf(q.v)<=300&&OK_r20aero(qd(qm(q.v,Q(c)),Q(60)),'metres a second'))); return c?{c}:null; },
  p=>'that is the airspeed of an aircraft flying at a cut angle of '+p.c+' degrees to the line it should follow; for small cut angles it drifts sideways at one sixtieth of its airspeed for each degree, the one-in-sixty rule: find the sideways drift in metres a second',
  (p,x)=>qd(qm(x,Q(p.c)),Q(60)),
  (p,x)=>V_r20aero(qd(qm(x,Q(p.c)),Q(60)),'metres a second',[[qm(x,Q(p.c)),'the sixtieth is left out'],[qd(x,Q(60)),'only one degree of cut is counted'],[qd(x,Q(60*p.c)),'the airspeed is divided by the degrees as well as by 60'],[qd(qm(x,Q(p.c)),Q(100)),'one in a hundred is used, not one in sixty']]));
/* track: a crosswind's drift in m/s to the angle the nose must turn into the wind, drift over (airspeed ÷ 60) a degree */
T('20·aero.crab','20·aero','metres a second','degrees of angle','the track technique',
  q=>{ const v=pk([72,75,90,120,150].filter(v=>qf(q.v)<=30&&OK_r20aero(qd(qm(q.v,Q(60)),Q(v)),'degrees of angle')&&qf(q.v)*60/v<=20)); return v?{v}:null; },
  p=>'that is the sideways drift a steady crosswind gives an aircraft flying at '+p.v+' m/s; by the one-in-sixty rule each degree of cut gives one sixtieth of the airspeed sideways, and the memory part ends holding the nose into the wind by just the angle that cancels the drift: find that angle in degrees',
  (p,x)=>qd(qm(x,Q(60)),Q(p.v)),
  (p,x)=>V_r20aero(qd(qm(x,Q(60)),Q(p.v)),'degrees of angle',[[qd(qm(x,Q(p.v)),Q(60)),'the drift is multiplied by the drift a degree, not divided'],[x,'each metre a second of drift is taken as one degree'],[qd(x,Q(p.v)),'the sixty is left out'],[qd(Q(p.v),qm(x,Q(60))),'the fraction is turned over']]));
/* track: the cut angle the now part alone must hold, to the side gap it settles at, one degree for every g metres */
T('20·aero.offset','20·aero','degrees of angle','metres','the track technique',
  q=>{ const g=pk([50,100,40,25].filter(g=>qf(q.v)<=20&&OK_r20aero(qm(q.v,Q(g)),'metres'))); return g?{g}:null; },
  p=>'that is the cut angle a route loop must hold to cancel a crosswind’s drift; with the now part alone, the loop asks one degree of cut toward the line for every '+p.g+' m of side gap, so the aircraft settles parallel to the line just that far off it: find the side gap in metres',
  (p,x)=>qm(x,Q(p.g)),
  (p,x)=>V_r20aero(qm(x,Q(p.g)),'metres',[[qd(x,Q(p.g)),'the angle is divided by the metres a degree'],[Q(p.g),'one degree’s gap is given, whatever the angle'],[qd(qm(x,Q(p.g)),Q(60)),'the one-in-sixty rule is put in again'],[Q(0),'the now part is taken to bring the aircraft onto the line']]));
/* height-and-speed: a climb rate to the height gap at which the capture starts, climb rate ÷ gain */
T('20·aero.capture','20·aero','metres a second','metres','the height-and-speed technique',
  q=>{ const k=pk([Q(1,10),Q(1,20),Q(1,5),Q(1,10)].filter(k=>qf(q.v)<=40&&OK_r20aero(qd(q.v,k),'metres'))); return k?{k}:null; },
  p=>'that is the climb rate of an airliner heading for a cleared height; its outer loop asks for a climb rate of '+qs(p.k)+' of the height gap each second, so the capture starts where that ask falls to the climb rate: find the height gap in metres',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r20aero(qd(x,p.k),'metres',[[qm(x,p.k),'the climb rate is multiplied by the gain, not divided'],[x,'the gap is taken as one second’s climb'],[qd(x,qm(p.k,Q(2))),'the capture is taken to start at half the gap'],[qd(qm(x,Q(2)),p.k),'the climb rate is doubled first']]));
//@src
S('20·aero.s_turn','20·aero','degrees of angle','a new heading set on the knob',()=>{ const n=pk([30,45,60,90,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' turns the heading knob of an autopilot at '+AT()+': the new heading is '+n+' degrees round from the old.'}; });
S('20·aero.s_air','20·aero','metres a second','an airliner’s approach speed',()=>{ const n=pk([60,72,75,80,90]), w=pk(WHO); return {v:Q(n),story:w+' reads an airliner’s approach speed from a training sheet at '+AT()+': '+n+' metres a second.'}; });
S('20·aero.s_wind','20·aero','metres a second','a crosswind’s drift',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' works out how fast a steady crosswind pushes an aircraft sideways at '+AT()+': '+n+' metres a second.'}; });
S('20·aero.s_climb','20·aero','metres a second','a climb rate',()=>{ const n=pk([5,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' notes an airliner’s climb rate toward its cleared height at '+AT()+': '+n+' metres a second.'}; });
