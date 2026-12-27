/* 8·logi3 Why Can a New Road Slow Everyone Down? (logistics, rung 8: fractions as answers). Techniques: equal-time, falling-tally,
   new-road, shortfall, charge, two-seller, self-kept. Numbers only from the page: bridge 10 minutes plus a hundredth a car, ring 25
   plus a two-hundredth, 3,000 drivers split 2,000 and 1,000; road X 3 minutes a car, tallies 3 + 6 + 9; 4,000 drivers, a hundredth
   a car and 45 minutes, 65 before the short cut and 80 after; shortfall at most four thirds, 60 against 45; a twentieth of a minute
   to each of n cars; beach 1 km, average walk 1/4 km settled, 1/8 km at the quarter marks; light: go 7, wait 2, each half the time,
   average 4.5. Other per-car amounts, fixed road times, payoffs and beach lengths in the links are made-up cases. All techniques linked. */
//@nl
const W3_r08logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08logi3=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* equal-time: 10 + b/100 = 25 + (N − b)/200, counted in hundreds of drivers: b = (N + 30) ÷ 3 */
nl('8·logi3.split',{cite:'the equal-time technique',mk:()=>({}),
  say:(p,x,nm)=>'each morning '+nm+' hundred drivers choose between a bridge route of 10 minutes empty plus a hundredth of a minute a car and a ring road of 25 minutes empty plus a two-hundredth of a minute a car; give how many hundred take the bridge once the split settles',
  f:x=>{ const n=wh(x); return n&&n>=16&&n<=300?Q(n+30,3):null; },
  w:x=>{ const n=wh(x); return W3_r08logi3(Q(n+30,3),[['the drivers are split evenly',Q(n,2)],['the empty times are left out, so the split goes by the per-car amounts alone',Q(2*n,3)],['the 15 minutes the bridge saves empty is counted against it',n>30?Q(n-30,3):null],['the ring road’s share is given',Q(2*n-30,3)]]); },
  ln:(x,p,r)=>'10 + b = 25 + ('+qs(x)+' − b)/2 in hundreds: 3b = '+qs(x)+' + 30, b = '+r});
/* falling-tally: a road's tally adds its time with one car, two cars, up to the cars on it */
nl('8·logi3.tally',{cite:'the falling-tally technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a road takes '+p.k+' minutes for each car on it, and '+nm+' cars are on it; give the road’s tally, its time with one car plus its time with two and so on up to all of them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=20&&p.k*n*(n+1)/2<=999?Q(p.k*n*(n+1)/2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08logi3(Q(p.k*n*(n+1)/2),[['only the last time is counted',p.k*n],['every car is given the full time',p.k*n*n],['the per-car minutes are left out',n*(n+1)/2],['the first term, one car, is left off',p.k*(n*(n+1)/2-1)]]); },
  ln:(x,p,r)=>p.k+' · (1 + 2 + … + '+qs(x)+') = '+p.k+' · '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* new-road: with N hundred drivers and fixed roads of c minutes, a short cut raises every trip from N/2 + c to 2N, while 2c/3 < N ≤ c */
nl('8·logi3.slower',{cite:'the new-road technique',mk:()=>({c:pick([30,45,60,90])}),
  say:(p,x,nm)=>'two mirror-image ways, each a road of a hundredth of a minute a car and a road of '+p.c+' minutes, carry '+nm+' hundred drivers; a free short cut joins the two crowded roads and all take it; give how many minutes slower every trip becomes',
  f:(x,p)=>{ const n=wh(x); return n&&3*n>2*p.c&&n<=p.c?OK_r08logi3(Q(3*n-2*p.c,2)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08logi3(Q(3*n-2*p.c,2),[['the time after the short cut is given, not the change',2*n],['the time before is given',Q(n+2*p.c,2)],['the short cut is taken to save the '+p.c+' minutes',p.c],['each crowded road is counted with half the drivers',Q(n-2*p.c,2)]]); },
  ln:(x,p,r)=>'before '+qs(x)+'/2 + '+p.c+', after 2 · '+qs(x)+'; 2 · '+qs(x)+' − ('+qs(x)+'/2 + '+p.c+') = '+r});
/* shortfall: with straight-line time rules the settled average is at most four thirds of the best */
nl('8·logi3.best',{cite:'the shortfall technique',mk:()=>({}),
  say:(p,x,nm)=>'drivers on roads whose times are an empty time plus a fixed amount a car settle at an average of '+nm+' minutes; give the least the planner’s best average can be, the shortfall at its largest',
  f:x=>qpos(x)&&qlt(x,Q(301))?OK_r08logi3(qm(x,Q(3,4))):null,
  w:x=>W3_r08logi3(qm(x,Q(3,4)),[['the settled average is multiplied by four thirds, not divided',qm(x,Q(4,3))],['a quarter is given, not three quarters',qd(x,Q(4))],['four thirds of a minute is taken off',qsub(x,Q(4,3))],['the settled average is halved',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 4/3 = '+r});
/* charge: a driver's added delay is the per-car amount times the cars already there */
nl('8·logi3.charge',{cite:'the charge technique',mk:()=>({a:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'each car on a road adds '+qs(p.a)+' of a minute to the trip of every car on it, and '+nm+' cars are on it; give the charge, in minutes, for the delay one more car adds to the others',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?OK_r08logi3(qm(x,p.a)):null; },
  w:(x,p)=>W3_r08logi3(qm(x,p.a),[['the driver is charged only their own added amount',p.a],['their own trip time is added to the charge',qm(x,qm(p.a,Q(2)))],['the new car is counted among the others',qm(qa(x,Q(1)),p.a)],['the cars are divided by the amount',qd(x,p.a)]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.a)+' = '+r});
/* self-kept: a light that tells each side go half the time and wait half the time gives the average of the two */
nl('8·logi3.light',{cite:'the self-kept technique',mk:()=>({w:pick([1,2,3])}),
  say:(p,x,nm)=>'a light at a crossing tells one side go and the other wait, each half the time; going while the other waits is worth '+nm+' to a side, and waiting while the other goes is worth '+p.w+'; give each side’s average',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.w&&n<=100?Q(n+p.w,2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08logi3(Q(n+p.w,2),[['the two are added, not averaged',n+p.w],['only going is counted, as if the light always showed green',n],['going is counted half the time and waiting not at all',Q(n,2)],['the gap between them is given',n-p.w]]); },
  ln:(x,p,r)=>'½ · '+qs(x)+' + ½ · '+p.w+' = '+r});
sd('8·logi3.counts','8·logi3','drivers in hundreds, cars and payoffs',()=>pick([pick([30,40,36,42,45]),pick([3,4,5,6,7]),pick([12,20,60])]));
//@st
const V3_r08logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-seller: kilometres of beach to the average walk when both carts settle in the middle */
T('8·logi3.walk','8·logi3','kilometres','kilometres','the two-seller technique',
  (q,c)=>qf(q.v)<=40&&nice(qd(q.v,Q(4)))?{}:null,
  ()=>'that is the length of a beach front with walkers spread evenly, and two carts that each move toward the other settle back to back in the middle; each walker goes to the nearer cart: find the average walk, in kilometres',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V3_r08logi3(qd(x,Q(4)),[[qd(x,Q(8)),'the carts are taken to stand at the quarter marks'],[qd(x,Q(2)),'the walk to the end of each half is taken as the average'],[x,'each walker is taken to walk the whole front']]));
/* shortfall: settled average minutes to the least a planner's best average can be, at most four thirds below */
T('8·logi3.plan','8·logi3','minutes','minutes','the shortfall technique',
  (q,c)=>qf(q.v)<=600&&nice(qm(q.v,Q(3,4)))?{}:null,
  ()=>'that is the average trip once drivers settle on roads whose times are an empty time plus a fixed amount a car, and the settled average is never more than four thirds of the planner’s best: find the least the best average can be, in minutes',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>[[qm(x,Q(4,3)),'the settled average is multiplied by four thirds, not divided'],[qd(x,Q(4)),'a quarter is given, not three quarters'],[qd(x,Q(2)),'the settled average is halved']]);
//@src
S('8·logi3.s_beach','8·logi3','kilometres','a beach front',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' walks the length of a beach front at '+AT()+': '+n+' '+(n===1?'kilometre':'kilometres')+'.'}; });
S('8·logi3.s_trip','8·logi3','minutes','a morning commute',()=>{ const n=pk([40,48,60,80]), w=pk(WHO); return {v:Q(n),story:w+' times the settled morning drive into the city from '+AT()+': '+n+' minutes on average.'}; });
