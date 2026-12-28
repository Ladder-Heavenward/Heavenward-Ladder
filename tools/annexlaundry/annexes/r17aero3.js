/* 17·aero3 How Do Spinning Wheels Show Which Way Is Up? (aircraft, rung 17). Techniques: spinning-wheel, three-gyro, inertial,
   gravity-lean, glass-cockpit, route-keeper. Numbers only from the page: drift = turning effect ÷ spin store, the store growing with
   mass, radius squared and spin (spin × 2 gives drift ÷ 2); the Earth's turn, 15 degrees an hour at a pole; a standard turn 3 degrees
   a second (360 in 120 s); a steady push error grows the place error as the square of the time; a steady gyro error b settles at
   b over k; an idle descent of 3 nautical miles for each 1000 feet, plus about 10 to slow down (37,000 ft: 111 + 10, about 120).
   Other drifts, errors, shares and heights are cases.
   No link: the glass-cockpit technique (vote out the one of three that disagrees) works on which unit is wrong, not on an amount;
   the 84-minute swing needs 2π and a root, never exact. */
//@nl
const W3_r17aero3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gravity-lean: a steady gyro error b each step, pulled a share k toward gravity each step, settles at b over k */
nl('17·aero3.lean',{cite:'the gravity-lean technique',mk:()=>({k:pick([10,20,25,50,100])}),
  say:(p,x,nm)=>'a chip gyro’s steady error adds '+nm+' thousandths of a degree to the attitude each step, and each step the unit pulls its attitude 1/'+p.k+' of the way toward what gravity says: give the error it settles at, in thousandths of a degree',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(20))?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r17aero3(qm(x,Q(p.k)),[['the error is taken to stay at one step’s worth',x],['the error is multiplied by the share instead of divided',qd(x,Q(p.k))],['the first step is left out, b(1 − k) over k',qm(x,Q(p.k-1))],['the error is taken to grow for the steps of a whole second, ten of them',qm(x,Q(10))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 1/'+p.k+' = '+r});
/* inertial: a steady error in the push grows the place error as the square of the time */
nl('17·aero3.push',{cite:'the inertial technique',mk:()=>({e:pick([Q(1,2),Q(1),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a steady error in a strapped-down unit’s push has put its place out by '+qs(p.e)+' nautical '+(qe(p.e,Q(1))?'mile':'miles')+' after one hour; the place is the area under the speed, so the error grows as the square of the time: give the place error after '+nm+' hours, in nautical miles',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?qm(p.e,Q(n*n)):null; },
  w:(x,p)=>W3_r17aero3(qm(p.e,qm(x,x)),[['the error is taken to grow in step with the time',qm(p.e,x)],['the error is taken to grow as the cube of the time',qm(p.e,qm(x,qm(x,x)))],['the time is doubled, not squared',qm(p.e,qm(x,Q(2)))],['the error is taken to swing back, as a tilt error does',p.e]]),
  ln:(x,p,r)=>qs(p.e)+' × '+qs(x)+'² = '+r});
sd('17·aero3.counts','17·aero3','hours and errors a step',()=>pick([2,3,4,5,6,Q(1,2),Q(3,2),Q(5,2),8,10]));
//@st
const OK_r17aero3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const qsub_r17aero3=(a,b)=>qa(a,qn(b));
const V_r17aero3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spinning-wheel: a wheel's drift to its drift after a change to its spin store; drift is the turning effect over the store */
T('17·aero3.wheel','17·aero3','degrees a minute','degrees a minute','the spinning-wheel technique',
  q=>{ const C=pk([['spun twice as fast',2,1],['spun three times as fast',3,1],['given twice the radius, its mass still at the rim',4,2],['given twice the mass at the rim',2,1]].filter(c=>OK_r17aero3(qd(q.v,Q(c[1])),'degrees a minute')&&qf(q.v)<=60)); return C?{s:C[0],k:C[1],r:C[2]}:null; },
  p=>'that is how fast a spinning wheel on free mounts drifts under a small steady turning effect from its bearings; the drift is the turning effect over the spin store, which grows with the mass at the rim, the square of the radius and the rate of spin, and the wheel is '+p.s+': find its new drift, in degrees a minute',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17aero3(qd(x,Q(p.k)),'degrees a minute',[[qm(x,Q(p.k)),'a bigger spin store is taken to drift faster'],[p.r===2?qd(x,Q(2)):qd(x,Q(p.k*p.k)),p.r===2?'the radius is not squared':'the change is squared, as if it were the radius'],[x,'the drift is taken to be set by the bearings alone'],[qd(x,Q(p.k+1)),'the change is added to the store, not multiplied']]));
/* three-gyro: a change of heading to the seconds it takes in a standard turn of 3 degrees a second */
T('17·aero3.turn','17·aero3','degrees of angle','seconds','the three-gyro technique',
  q=>OK_r17aero3(qd(q.v,Q(3)),'seconds')&&qf(q.v)<=720?{}:null,
  ()=>'that is a change of heading flown as a standard turn, the turn gyro’s needle held at 3 degrees a second: find how long the turn takes, in seconds',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r17aero3(qd(x,Q(3)),'seconds',[[qm(x,Q(3)),'the turn rate multiplies the change'],[Q(120),'the two minutes of a full standard turn are taken whatever the change'],[qd(x,Q(15)),'the Earth’s 15 degrees an hour is used as the turn rate'],[qd(x,Q(6)),'the turn rate is taken as 6 degrees a second']]));
/* three-gyro: hours since a heading gyro was set to the degrees it drifts with the Earth's turn, at most 15 an hour at a pole */
T('17·aero3.earth','17·aero3','hours','degrees of angle','the three-gyro technique',
  q=>OK_r17aero3(qm(q.v,Q(15)),'degrees of angle')&&qf(q.v)<=24?{}:null,
  ()=>'that is how long a heading gyro has run since its card was set; the Earth turns under it 360 degrees in 24 hours, 15 degrees an hour at a pole and less toward the equator: find the most it can drift from that alone, in degrees of angle',
  (p,x)=>qm(x,Q(15)),
  (p,x)=>V_r17aero3(qm(x,Q(15)),'degrees of angle',[[qd(x,Q(15)),'the hours are divided by 15'],[qm(x,Q(360)),'a whole turn is taken for each hour'],[qm(x,Q(15,2)),'the Earth is taken to turn once in 48 hours, day and night counted apart'],[qm(x,Q(24)),'the 24 hours of a day are taken as the degrees an hour']]));
/* route-keeper: a cruising height in feet to the top of descent, 3 nautical miles each 1000 feet and about 10 more to slow down */
T('17·aero3.descent','17·aero3','feet','nautical miles','the route-keeper technique',
  (q,c)=>{ const v=qa(qm(q.v,Q(3,1000)),Q(10)); return qf(q.v)>=3000&&qf(q.v)<=45000&&OK_r17aero3(v,'nautical miles')?{}:null; },
  ()=>'that is a jet’s cruising height above the runway; with the engines at idle it comes down about 1000 feet for every 3 nautical miles, and needs about 10 nautical miles more to slow down: find how far out it starts down, in nautical miles, with no wind',
  (p,x)=>qa(qm(x,Q(3,1000)),Q(10)),
  (p,x)=>V_r17aero3(qa(qm(x,Q(3,1000)),Q(10)),'nautical miles',[[qm(x,Q(3,1000)),'the miles to slow down are left out'],[qa(qm(x,Q(1,1000)),Q(10)),'one mile is taken for each 1000 feet'],[qa(qm(x,Q(1,3000)),Q(10)),'the 1000 feet and the 3 miles are swapped'],[qsub_r17aero3(qm(x,Q(3,1000)),Q(10)),'the slowing miles are taken off, not added']]),{par:1});
/* route-keeper: miles of descent to the minutes it takes at an average ground speed, as the route keeper predicts point by point */
T('17·aero3.down','17·aero3','nautical miles','minutes','the route-keeper technique',
  q=>{ const k=pk([240,300,360,420,480].filter(k=>qf(q.v)<=300&&OK_r17aero3(qm(q.v,Q(60,k)),'minutes')&&V_r17aero3(qm(q.v,Q(60,k)),'minutes',[[qd(q.v,Q(k)),''],[qm(q.v,Q(k,60)),''],[qm(q.v,Q(60)),''],[qm(q.v,Q(120,k)),'']]).length>=3)); return k?{k}:null; },
  p=>'that is the distance of a jet’s idle descent from its top-of-descent point to the runway, flown at an average ground speed of '+p.k+' knots, a knot being a nautical mile an hour: find how long the descent takes, in minutes',
  (p,x)=>qm(x,Q(60,p.k)),
  (p,x)=>V_r17aero3(qm(x,Q(60,p.k)),'minutes',[[qd(x,Q(p.k)),'the hours are given, not the minutes'],[qm(x,Q(p.k,60)),'the distance is multiplied by the speed'],[qm(x,Q(60)),'the speed is left out, a mile taken as a minute’s flying'],[qm(x,Q(120,p.k)),'the speed is halved, as if the jet slowed to nothing']]));
//@src
S('17·aero3.s_cruise','17·aero3','feet','a jet’s cruising height',()=>{ const n=pk([37000,35000,39000,33000,41000,31000]), w=pk(WHO); return {v:Q(n),story:w+' files a flight plan at '+AT()+' to cruise at '+n.toLocaleString('en-US')+' feet.'}; });
S('17·aero3.s_turn','17·aero3','degrees of angle','a change of heading',()=>{ const n=pk([90,180,270,360,45,135]), w=pk(WHO); return {v:Q(n),story:w+' is told by the tower at '+AT()+' to turn through '+n+' degrees.'}; });
