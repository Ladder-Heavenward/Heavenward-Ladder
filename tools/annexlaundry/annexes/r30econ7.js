/* 30·econ7 When Should You Stop Looking and Take the Offer? (economics, rung 30). Techniques: watch-first, odds-sum, threshold,
   wait-or-walk, draw-from-belief, age-replacement, lowest-pay, meeting-curve.
   Numbers only from the page: applicant i beats all before with chance 1/i, odds 1/(i − 1); a sure 10 against 100 with chance 0.1,
   foresight 19; walking 20 minutes, the ride 5 once the bus comes, a forgetting wait averaging 10; a part failing in year 1 to 4
   with chances 0.1, 0.2, 0.3, 0.4, a planned change 1, a failure 4, the still-going curve's area 3.0 to age 4; offers even from 0
   to 100, a look costing 2, lowest pay 80, average pay above it 90, 5 weeks.
   No link: watch-first's best share is 1/e; draw-from-belief's 0.28 comes from many draws; the meeting curve needs roots of
   u·v that are seldom exact. */
//@nl
const W_r30econ7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* odds-sum: try i succeeds with chance 1/i, so its odds are 1/(i − 1) */
nl('30·econ7.odds',{cite:'the odds-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'applicants come in random order, and the applicant in place '+nm+' is better than all before with chance one over that place; give the odds of that try, its chance over its chance of failing, as the odds-sum adds them backwards',
  f:x=>{ const i=wh(x); return i&&i>=3&&i<=13?Q(1,i-1):null; },
  w:x=>{ const i=wh(x); return W_r30econ7(Q(1,i-1),[['the chance is given, not the odds',Q(1,i)],['the odds are turned over',Q(i-1)],['the chance of failing is given',Q(i-1,i)],['one is added below instead of taken off',i<=11?Q(1,i+1):null]]); },
  ln:(x,p,r)=>'(1/'+qs(x)+') ÷ (1 − 1/'+qs(x)+') = 1/('+qs(x)+' − 1) = '+r});
/* threshold: a sure first offer a, then 100 with chance 0.1 or nothing; foresight averages 0.1 × 100 + 0.9 × a */
nl('30·econ7.prophet',{cite:'the threshold technique',mk:()=>({}),
  say:(p,x,nm)=>'a first buyer offers '+nm+' for sure, and a second, if the seller waits, offers 100 with chance 0.1 and nothing otherwise; give what someone who could see both offers first would average',
  f:x=>{ const a=wh(x); return a&&a>0&&a<100?qa(Q(10),qm(x,Q(9,10))):null; },
  w:x=>W_r30econ7(qa(Q(10),qm(x,Q(9,10))),[['what a seller who must answer first gets is given',x],['the second offer’s average alone is given',10],['the sure offer is kept on top of the lucky case too',qa(Q(10),x)],['the two offers are averaged as if equally likely',qm(qa(x,Q(100)),Q(1,2))]]),
  ln:(x,p,r)=>'0.1 × 100 + 0.9 × '+qs(x)+' = '+r});
/* lowest-pay: offers even from 0 to 100, a look costing c: (100 − w)²/200 = c */
const RT_r30econ7=v=>{ const n=200*v.p*v.q, s=Math.round(Math.sqrt(n)); return s*s===n?Q(s,v.q):null; };
nl('30·econ7.lowpay',{cite:'the lowest-pay technique',mk:()=>({}),
  say:(p,x,nm)=>'each week brings one offer of a day’s pay spread evenly from 0 to 100, gone if turned down, and each week of looking costs '+nm+'; one more look’s expected gain over a level w is (100 − w)²/200: give the lowest pay worth taking',
  f:x=>{ if(!qpos(x)) return null; const g=RT_r30econ7(x); return g&&qlt(g,Q(100))?qsub(Q(100),g):null; },
  w:x=>{ const g=RT_r30econ7(x); return g?W_r30econ7(qsub(Q(100),g),[['the gap below 100 is given, not the level',g],['the cost is taken off 100 without the square',qlt(x,Q(100))?qsub(Q(100),x):null],['the average offer is taken',50],['the average pay once above the level is given',qsub(Q(100),qm(g,Q(1,2)))]]):[]; },
  ln:(x,p,r)=>'(100 − w)² = 200 × '+qs(x)+', so 100 − w = '+qs(RT_r30econ7(x))+' and w = '+r});
/* lowest-pay: with offers even from 0 to 100, a level w is reached with chance (100 − w)/100, so the weeks average 100/(100 − w) */
nl('30·econ7.weeks',{cite:'the lowest-pay technique',mk:()=>({}),
  say:(p,x,nm)=>'each week brings one offer spread evenly from 0 to 100, and a looker takes the first at or above '+nm+'; give how many weeks the search averages',
  f:x=>{ const w=wh(x); return w&&w>0&&w<100?Q(100,100-w):null; },
  w:x=>{ const w=wh(x); return W_r30econ7(Q(100,100-w),[['the chance of an offer that high is given, not the weeks',Q(100-w,100)],['the weeks are taken as the level over 100 turned round',Q(100,w)],['the weeks are taken as the gap below 100',100-w]]); },
  ln:(x,p,r)=>'P(W ≥ '+qs(x)+') = (100 − '+qs(x)+')/100, weeks = 100/(100 − '+qs(x)+') = '+r});
/* age-replacement: chances 0.1, 0.2, 0.3, 0.4 of failing in years 1 to 4 */
nl('30·econ7.yearly',{cite:'the age-replacement technique',mk:()=>({}),
  say:(p,x,nm)=>'a part fails in its first year with chance 0.1; it is changed every year on a planned day for 1, or at failure for '+nm+' if that comes first: give the cost per year',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=60?qa(Q(9,10),qm(x,Q(1,10))):null; },
  w:x=>W_r30econ7(qa(Q(9,10),qm(x,Q(1,10))),[['the planned cost is paid every cycle, failure or not',qa(Q(1),qm(x,Q(1,10)))],['only the failures are costed',qm(x,Q(1,10))],['the part is taken never to fail in its first year',1],['the costs are added without their chances',qa(Q(1),x)]]),
  ln:(x,p,r)=>'(1 × 0.9 + '+qs(x)+' × 0.1) ÷ 1 = '+r});
nl('30·econ7.runfail',{cite:'the age-replacement technique',mk:()=>({}),
  say:(p,x,nm)=>'a part fails in its first, second, third or fourth year with chances 0.1, 0.2, 0.3 and 0.4, and is run to failure and changed then for '+nm+'; the cycle’s average length is the area under the still-going curve: give the cost per year',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=99?Q(c,3):null; },
  w:x=>W_r30econ7(Q(wh(x),3),[['the cost per cycle is given, not per year',x],['the cycle is taken to last the longest life, 4 years',qm(x,Q(1,4))],['the cycle is taken to last the middle of 1 to 4 years',qm(x,Q(2,5))]]),
  ln:(x,p,r)=>'area 1 + 0.9 + 0.7 + 0.4 = 3, so '+qs(x)+' ÷ 3 = '+r});
sd('30·econ7.counts','30·econ7','places, offers, costs and levels',()=>pick([pick([3,4,5,6,8,10,11]),pick([10,20,40,50,60,80,90]),pick([2,3,4,6,8,12])]));
//@st
const ok_r30econ7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wait-or-walk: the average forgetting wait to the expected trip by bus, the ride added */
T('30·econ7.bus','30·econ7','minutes','minutes','the wait-or-walk technique',
  q=>{ const b=pk([5,10].filter(b=>ok_r30econ7(qa(q.v,Q(b)))&&nice(qa(q.v,Q(b)))&&qf(q.v)<=120)); return b?{b}:null; },
  p=>'that is the average wait for a bus whose arrivals forget, so however long one has waited the rest still averages that; the ride takes '+p.b+' minutes once it comes: find the expected time to arrive by bus, in minutes',
  (p,x)=>qa(x,Q(p.b)),
  (p,x)=>V_r30econ7(qa(x,Q(p.b)),[[x,'the ride is left out'],[qa(qm(x,Q(1,2)),Q(p.b)),'the wait is taken as half the average, as if part were already waited'],[qm(x,Q(2)),'the ride is taken as long as the wait']]),{par:1});
//@src
S('30·econ7.s_wait','30·econ7','minutes','a wait at a bus stop',()=>{ const n=pk([4,6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' stands at a bus stop at '+AT()+', where the buses come as a rare-arrival stream and the wait averages '+n+' minutes.'}; });
