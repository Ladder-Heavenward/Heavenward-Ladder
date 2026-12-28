/* 15·stat3 How Many Tries Until It Works? (statistics, rung 15). Techniques: fresh-try, mixed-group, window, threes, target, two-stage,
   chain-cost. Numbers only from the page: a chance of 0.2 a cycle, average wait 1/p; half at 0.3 and half at 0.1, average wait the mean
   of each kind's 1/p; counted window from the shortest cycle less 18 to the longest less 11; two-stage plan of 10 then 19 more, stopping
   with chance about 0.74; stage costs 25, 60, 250 and 5 millions, each over the share of entering drugs approved in the end. Other
   chances, groups and costs are made-up cases.
   No link: the threes technique's chance, (1 − q)³ + 3q(1 − q)⁵, and the target technique's likelihoods give no small fractions;
   both read decisions, not a number in hand. Chain-cost's growth at 10% a year is left out: 1.1 to a power soon passes twelfths. */
//@nl
const W_r15stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r15stat3=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* fresh-try: the average number of tries is one over the chance a try */
nl('15·stat3.wait',{cite:'the fresh-try technique',mk:()=>({}),
  say:(p,x,nm)=>'every try works with the same chance '+nm+', whatever happened before; give the average number of tries until the first that works',
  f:x=>qpos(x)&&qlt(x,Q(1))?qi(x):null,
  w:x=>W_r15stat3(qi(x),[['only the failed tries before the success are counted',qsub(qi(x),Q(1))],['one over the chance of failing is taken',qi(qsub(Q(1),x))],['the chance is taken as the count',x],['the chance is doubled, as if two tries made one success',qm(Q(2),qi(x))]]),
  ln:(x,p,r)=>'E = 1 + (1 − p)E, so E = 1 ÷ '+qs(x)+' = '+r});
/* fresh-try: the chance of success within n tries, 1 − (1 − p)ⁿ */
nl('15·stat3.within',{cite:'the fresh-try technique',mk:()=>pick([{p:Q(1,5),n:2},{p:Q(1,2),n:2},{p:Q(1,2),n:3},{p:Q(1,3),n:2},{p:Q(1,10),n:2},{p:Q(2,3),n:2}]),
  say:(p,x,nm)=>'each of '+nm+' couples conceives with the same chance '+qs(p.p)+' a cycle, whatever happened before; give how many, on average, have conceived within '+p.n+' cycles',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?qm(x,qsub(Q(1),PW_r15stat3(qsub(Q(1),p.p),p.n))):null; },
  w:(x,p)=>W_r15stat3(qm(x,qsub(Q(1),PW_r15stat3(qsub(Q(1),p.p),p.n))),[['those still waiting are counted',qm(x,PW_r15stat3(qsub(Q(1),p.p),p.n))],['the chances are added cycle by cycle',qm(x,qm(Q(p.n),p.p))],['every cycle must work',qm(x,PW_r15stat3(p.p,p.n))],['only one cycle is counted',qm(x,p.p)]]),
  ln:(x,p,r)=>qs(x)+' × (1 − (1 − '+qs(p.p)+')^'+p.n+') = '+r});
/* mixed-group: half the group at one chance, half at another; the average wait is the mean of each kind's 1/p */
nl('15·stat3.mixed',{cite:'the mixed-group technique',mk:()=>({b:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,6),Q(1,10)])}),
  say:(p,x,nm)=>'half a group succeeds with chance '+nm+' a try and the other half with chance '+qs(p.b)+'; give the average number of tries over the whole group',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))&&!qe(x,p.b)?qm(qa(qi(x),qi(p.b)),Q(1,2)):null,
  w:(x,p)=>W_r15stat3(qm(qa(qi(x),qi(p.b)),Q(1,2)),[['one over the average chance is taken, as for a single group',qi(qm(qa(x,p.b),Q(1,2)))],['the two waits are added, not averaged',qa(qi(x),qi(p.b))],['the quicker half’s wait is taken for all',qlt(x,p.b)?qi(p.b):qi(x)]]),
  ln:(x,p,r)=>'½ · 1/'+qs(x)+' + ½ · 1/'+qs(p.b)+' = '+r});
/* window: the counted window runs from the shortest cycle less 18 to the longest less 11 */
nl('15·stat3.window',{cite:'the window technique',mk:()=>pick([{e:'first',k:18,o:11},{e:'last',k:11,o:18}]),
  say:(p,x,nm)=>'a record’s '+(p.e==='first'?'shortest':'longest')+' cycle is '+nm+' days; give the '+p.e+' day of the counted window, the days that count',
  f:(x,p)=>{ const n=wh(x); return n&&n>=21&&n<=45?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat3(Q(n-p.k),[['the other end’s number, '+p.o+', is taken off',n-p.o],['the six days that count are taken off',n-6],['the egg’s day, 14 before the end, is given',n-14]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* two-stage: the average number treated is the first group plus the chance of going on times the second group */
nl('15·stat3.stage',{cite:'the two-stage technique',mk:()=>pick([{a:10,s:Q(3,4)},{a:10,s:Q(1,2)},{a:12,s:Q(2,3)},{a:15,s:Q(3,5)},{a:20,s:Q(1,4)}]),
  say:(p,x,nm)=>'a two-stage plan treats '+p.a+' patients first and stops with chance '+qs(p.s)+'; otherwise it treats '+nm+' more: give the average number treated',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?qa(Q(p.a),qm(qsub(Q(1),p.s),x)):null; },
  w:(x,p)=>W_r15stat3(qa(Q(p.a),qm(qsub(Q(1),p.s),x)),[['the second group is weighted by the chance of stopping',qa(Q(p.a),qm(p.s,x))],['both groups are counted in full',Q(p.a+wh(x))],['the first group is left out',qm(qsub(Q(1),p.s),x)]]),
  ln:(x,p,r)=>p.a+' + (1 − '+qs(p.s)+') · '+qs(x)+' = '+r});
/* chain-cost: a stage's cost per entering drug over the share of entering drugs approved in the end */
nl('15·stat3.chain',{cite:'the chain-cost technique',mk:()=>pick([[Q(3,5),Q(9,10)],[Q(1,2),Q(9,10)],[Q(1,3),Q(3,4)],[Q(2,3),Q(1,2)],[Q(1,2),Q(4,5)]]).reduce((o,v,i)=>(o['c'+i]=v,o),{}),
  say:(p,x,nm)=>'a stage of trials costs '+nm+' millions for each drug that enters it; a drug entering passes it with chance '+qs(p.c0)+' and the final review with chance '+qs(p.c1)+': give its cost per approved drug, in millions',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(x,qm(p.c0,p.c1)):null,
  w:(x,p)=>W_r15stat3(qd(x,qm(p.c0,p.c1)),[['the cost is taken as paid once per approval',x],['only the stage’s own chance is divided by',qd(x,p.c0)],['the chances are added, not multiplied',qd(x,qa(p.c0,p.c1))],['the cost is multiplied by the share',qm(x,qm(p.c0,p.c1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.c0)+' · '+qs(p.c1)+') = '+r});
sd('15·stat3.counts','15·stat3','chances, cycle lengths and patients',()=>pick([pick([Q(1,5),Q(1,2),Q(1,3),Q(3,10),Q(1,10)]),pick([26,27,28,29,30,31]),pick([19,20,12,24,30]),pick([2,3,2,3]),pick([2,3]),pick([25,60,30,45])]));
