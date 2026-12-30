/* 30·eng3 How Likely Is It to Fail When Needed? (engineering, rung 30). Techniques: interference, proof-test, voting,
   redundant-channel, human-error, exceedance, shortfall, supply-index, cascade.
   Numbers only from the page: slings 20 kN (width 2) against pulls 12 kN (width 1.5), margin 8, width 2.5, β = 3.2; a hidden
   fault at a steady hazard λ fails on demand with chance λT/2 (0.01 a year); B over a tenth of the operations a year (2 000 000
   and 200 000 give 100 years); k-of-n votes; a shared share β of failures adds βp unsquared; (worst − 1) × share + 1 (11 and 0.4
   give 5, 3 and 0.5 give 2); a leaning checker (1 + 6p)/7; F(N) adds the paths at or above N; five 100 MW units, two or more out
   with chance 0.0148, three or more 0.0006; interruptions per customer and minutes per interruption (0.875, 54, 62; brief 0.5);
   five lines sharing equally, the strongest lost.
   Made-up cases: the other spread pairs, hazards, factors and counts in the links. All techniques linked. */
//@nl
const W_r30eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30eng3=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* interference: the safety index β = margin over √(σ_S² + σ_L²) */
nl('30·eng3.beta',{cite:'the interference technique',mk:()=>pick([{a:Q(2),b:Q(3,2),c:Q(5,2)},{a:Q(3),b:Q(4),c:Q(5)},{a:Q(4),b:Q(3),c:Q(5)},{a:Q(6,5),b:Q(8,5),c:Q(2)},{a:Q(3,5),b:Q(4,5),c:Q(1)},{a:Q(5),b:Q(12),c:Q(13)}]),
  say:(p,x,nm)=>'a sling’s strength and its heaviest pull are independent bells whose averages stand '+nm+' kN apart, the strength’s spread width '+qs(p.a)+' kN and the pull’s '+qs(p.b)+' kN; give the safety index β',
  f:(x,p)=>qpos(x)?R_r30eng3(qd(x,p.c)):null,
  w:(x,p)=>W_r30eng3(qd(x,p.c),[['the widths are added, not their squares',qd(x,qa(p.a,p.b))],['the squares are added but the root is not taken',qd(x,qa(qm(p.a,p.a),qm(p.b,p.b)))],['only the strength’s width is used',qd(x,p.a)],['only the pull’s width is used',qd(x,p.b)]]),
  ln:(x,p,r)=>'β = '+qs(x)+'/√('+qs(p.a)+'² + '+qs(p.b)+'²) = '+qs(x)+'/'+qs(p.c)+' = '+r});
/* proof-test: average years to a dangerous failure, B (in thousands of operations) over a tenth of the thousands used a year */
nl('30·eng3.mttf',{cite:'the proof-test technique',mk:()=>({u:pick([20,50,100,200,400])}),
  say:(p,x,nm)=>'a guard switch has a tenth of its kind failed dangerously by '+nm+' thousand operations, and it is opened '+p.u+' thousand times a year; give the average years to a dangerous failure',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?R_r30eng3(Q(10*n,p.u)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q(10*n,p.u),[['the tenth is left out',Q(n,p.u)],['the tenth is put on the wrong side',Q(n,10*p.u)],['the operations a year are multiplied, not divided',Q(n*p.u,10)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.u+'/10) = '+r});
/* voting: k-of-n misses a trip once more than n − k are silent */
nl('30·eng3.kofn',{cite:'the voting technique',mk:()=>({k:pick([1,2,2,3])}),
  say:(p,x,nm)=>'a protection system of '+nm+' sensors trips when at least '+p.k+' of them '+(p.k===1?'calls':'call')+'; give the fewest silent sensors that make it miss a trip',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n>=2&&n<=12?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q(n-p.k+1),[['the sensors that may be silent are counted, not one more',n-p.k],['the vote’s k is given',p.k],['one sensor too many is counted',n-p.k+2],['every sensor must be silent',n]]); },
  ln:(x,p,r)=>'more than '+qs(x)+' − '+p.k+' silent: '+r});
/* redundant-channel: a shared share 1/b of each channel's failures adds straight on, unsquared */
nl('30·eng3.shared',{cite:'the redundant-channel technique',mk:()=>({b:pick([2,4,5,10])}),
  say:(p,x,nm)=>'each of three voting channels fails '+nm+' times in a million hours, and one in '+p.b+' of those failures strikes all three at once; give the shared failures in a million hours, which add straight on to the system’s losses',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?R_r30eng3(Q(n,p.b)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q(n,p.b),[['the shared share is squared, as for independent failures',Q(n,p.b*p.b)],['the shared failures are counted once for each channel',Q(3*n,p.b)],['the unshared failures are given',Q(n*(p.b-1),p.b)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+' = '+r});
/* human-error: multiply by (worst − 1) × share + 1 */
nl('30·eng3.psf',{cite:'the human-error technique',mk:()=>pick([{w:11,s:Q(2,5)},{w:3,s:Q(1,2)},{w:11,s:Q(1,2)},{w:5,s:Q(1,2)},{w:11,s:Q(1,5)},{w:5,s:Q(1,4)}]),
  say:(p,x,nm)=>'a task’s nominal chance of a slip is '+nm+' in a thousand, and a bad condition whose worst factor is '+p.w+' is judged to apply at a share of '+qs(p.s)+'; give the chance in a thousand',
  f:(x,p)=>qpos(x)?R_r30eng3(qm(x,qa(qm(Q(p.w-1),p.s),Q(1)))):null,
  w:(x,p)=>W_r30eng3(qm(x,qa(qm(Q(p.w-1),p.s),Q(1))),[['the condition is taken at its full factor',qm(x,Q(p.w))],['the worst factor is scaled by the share without the 1 taken off and put back',qm(x,qm(Q(p.w),p.s))],['the factor is added, not multiplied',qa(x,qa(qm(Q(p.w-1),p.s),Q(1)))],['the 1 is not put back',qm(x,qm(Q(p.w-1),p.s))]]),
  ln:(x,p,r)=>qs(x)+' × (('+p.w+' − 1) × '+qs(p.s)+' + 1) = '+r});
/* human-error: a checker who leans moderately on the one checked misses with chance (1 + 6p)/7 */
nl('30·eng3.lean',{cite:'the human-error technique',mk:()=>({}),
  say:(p,x,nm)=>'a checker alone misses a slip with chance '+nm+', but works beside the person checked and leans on them moderately; give the chance the checker misses, (1 + 6p)/7',
  f:x=>qpos(x)&&qlt(x,Q(1))?R_r30eng3(qd(qa(Q(1),qm(Q(6),x)),Q(7))):null,
  w:x=>W_r30eng3(qd(qa(Q(1),qm(Q(6),x)),Q(7)),[['the checker is taken as independent',x],['the 1 is left out',qd(qm(Q(6),x),Q(7))],['the 6 is left out',qd(qa(Q(1),x),Q(7))]]),
  ln:(x,p,r)=>'(1 + 6 · '+qs(x)+')/7 = '+r});
/* exceedance: F(N) adds the frequencies of every path at or above N */
nl('30·eng3.exceed',{cite:'the exceedance technique',mk:()=>pick([{a:9,b:1,c:1},{a:1,b:1,c:0},{a:2,b:5,c:0},{a:3,b:1,c:2}]),
  say:(p,x,nm)=>'of the paths of a risk study, the one at size N has a yearly frequency of '+nm+' in a million and the larger ones '+p.a+(p.c?', '+p.b+' and '+p.c:' and '+p.b)+' in a million; give F(N), in a million a year',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.a+p.b+p.c<=999?Q(n+p.a+p.b+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q(n+p.a+p.b+p.c),[['only the path at size N is taken',n],['the path at N itself is left out',p.a+p.b+p.c],['only the next larger path is added',n+p.a]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+' + '+p.b+(p.c?' + '+p.c:'')+' = '+r});
/* supply-index: customers interrupted over all customers served */
nl('30·eng3.saifi',{cite:'the supply-index technique',mk:()=>pick([{a:2,b:3,N:10},{a:3,b:1,N:12},{a:12,b:2,N:20},{a:1,b:2,N:6}]),
  say:(p,x,nm)=>'a feeder serving '+p.N+' hundred customers has three sustained outages in a year, cutting off '+nm+', '+p.a+' and '+p.b+' hundred customers; give the interruptions per customer',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?R_r30eng3(Q(n+p.a+p.b,p.N)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q(n+p.a+p.b,p.N),[['only the first outage is counted',Q(n,p.N)],['all customers are divided by those interrupted',Q(p.N,n+p.a+p.b)],['the sum is divided by the outages, not the customers',Q(n+p.a+p.b,3)],['the largest outage is counted twice',Q(n+p.a+p.b+Math.max(n,p.a,p.b),p.N)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+') ÷ '+p.N+' = '+r});
/* cascade: n lines share a flow equally; the strongest is lost and the rest share it */
nl('30·eng3.cascade',{cite:'the cascade technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>p.n+' lines in parallel share '+nm+' MW equally, and a fault takes out the strongest; give the flow on each line left, in MW',
  f:(x,p)=>qpos(x)?R_r30eng3(qd(x,Q(p.n-1))):null,
  w:(x,p)=>W_r30eng3(qd(x,Q(p.n-1)),[['the flow is still shared among all '+p.n,qd(x,Q(p.n))],['two lines are taken out',qd(x,Q(p.n-2))],['the lost line’s share is given',qd(x,Q(p.n))],['the lost line’s share is spread over all '+p.n+' again',qd(qa(x,qd(x,Q(p.n))),Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.n+' − 1) = '+r});
/* shortfall: units out leave (n − k) units' capacity available */
nl('30·eng3.avail',{cite:'the shortfall technique',mk:()=>({s:pick([50,100]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'an island grid has '+nm+' generating units of '+p.s+' MW each, and '+p.k+' '+(p.k===1?'is':'are')+' out of service; give the MW available',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&(n-p.k)*p.s<=999?Q((n-p.k)*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng3(Q((n-p.k)*p.s),[['the units out are taken off the megawatts, not the units',n*p.s-p.k],['the capacity out is given',p.k*p.s],['one unit too many is taken out',(n-p.k-1)*p.s],['nothing is taken out',n*p.s]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') × '+p.s+' = '+r});
sd('30·eng3.counts','30·eng3','margins, counts and frequencies',()=>pick([pick([3,5,8,10,13,26]),pick([2,3,4,5,6]),pick([100,200,250,300,400,500]),pick([Q(1,2),Q(1,3),Q(1,8),Q(1,6)]),pick([3,6,10,20,40,99])]));
//@st
const D1_r30eng3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p<v.q) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-7; };
const V_r30eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!D1_r30eng3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r30eng3=(a,b)=>qa(a,qn(b));
/* interference: average breaking strength to the average margin, strength less load (par) */
const MG_r30eng3=(p,x)=>[[qa(x,Q(p.L)),'the load is added to the strength'],[qd(x,Q(p.L)),'the ratio of averages is taken, not the margin'],[sub_r30eng3(x,qa(Q(p.L),Q(p.w))),'a spread width of the load is taken off as well'],[sub_r30eng3(x,qa(Q(p.L),Q(7,2))),'both spread widths, 2 kN and 1.5 kN, are taken off as well'],[x,'the strength alone is taken as the margin']];
T('30·eng3.margin','30·eng3','kilonewtons','kilonewtons','the interference technique',
  (q,c)=>{ const L=pk([6,8,10,12,15].filter(L=>{ const r=sub_r30eng3(q.v,Q(L)); return qf(r)>=1&&nice(r)&&D1_r30eng3(r)&&V_r30eng3(r,MG_r30eng3({L,w:Q(3,2)},q.v)).length===3; })); return L?{L,w:Q(3,2)}:null; },
  p=>'that is the average breaking strength of a batch of lifting slings; the heaviest pull each meets in its working life averages '+p.L+' kN with a spread width of 1.5 kN, and the margin is strength less pull: find the margin’s average in kilonewtons',
  (p,x)=>sub_r30eng3(x,Q(p.L)),
  (p,x)=>V_r30eng3(sub_r30eng3(x,Q(p.L)),MG_r30eng3(p,x)),{par:1});
/* proof-test: years between tests to the percent chance of failing on demand, 100λT/2 */
const PT_r30eng3=(p,x)=>[[qm(x,Q(100,p.h)),'the chance at the end of the interval is used, not its average'],[qm(x,Q(100,4*p.h)),'the interval’s half is halved again'],[qm(x,Q(1,2*p.h)),'the chance is left as a share, not turned into percent']];
T('30·eng3.proof','30·eng3','years','percent','the proof-test technique',
  q=>{ const h=pk([25,50,100].filter(h=>{ const r=qm(q.v,Q(100,2*h)); return nice(r)&&qf(r)>=1&&qf(r)<=100&&D1_r30eng3(r)&&V_r30eng3(r,PT_r30eng3({h},q.v)).length===3; })); return h?{h}:null; },
  p=>'a shutoff valve can stick unseen at a steady hazard λ of 1 in '+p.h+' a year and is made as new by each test; a demand at a random moment meets the average chance it is stuck over the time T between tests, λT/2: find that chance in percent',
  (p,x)=>qm(x,Q(100,2*p.h)),
  (p,x)=>V_r30eng3(qm(x,Q(100,2*p.h)),PT_r30eng3(p,x)));
/* shortfall: hours at a load level to the hours short a year, times the chance enough units are out */
const SF_r30eng3=(p,x)=>{ const r=qm(x,p.k===2?Q(148,10000):Q(6,10000)); return (p.k===2?[[qm(x,Q(142,10000)),'only the chance of exactly two out is used'],[qm(x,Q(6,10000)),'the chance of three or more out is used']]:[[qm(x,Q(148,10000)),'the chance of two or more out is used'],[qm(x,Q(1,100000)),'only four or five out is counted']])
  .concat([[qm(r,Q(10)),'the chance is read ten times too large'],[x,'every hour at that load is taken as short'],[qm(r,Q(2)),'the chance is counted once for each unit that must be out']]); };
T('30·eng3.short','30·eng3','hours','hours','the shortfall technique',
  q=>{ if(!(qf(q.v)<=8760)) return null; const k=pk([2,3].filter(k=>{ const r=qm(q.v,k===2?Q(148,10000):Q(6,10000)); return nice(r)&&D1_r30eng3(r)&&V_r30eng3(r,SF_r30eng3({k},q.v)).length===3; })); return k?{k}:null; },
  p=>'an island grid of five 100 MW units, each out with chance 0.04, carries for some hours a year a load that '+p.k+' or more units out would leave short; the chance that '+p.k+' or more are out is '+(p.k===2?'0.0148':'0.0006')+', and the hours short are those hours times that chance: find the hours short a year at that load',
  (p,x)=>qm(x,p.k===2?Q(148,10000):Q(6,10000)),
  (p,x)=>V_r30eng3(qm(x,p.k===2?Q(148,10000):Q(6,10000)),SF_r30eng3(p,x)));
/* supply-index: minutes lost per customer to the average minutes of an interruption, over the interruptions per customer */
const SI_r30eng3=(p,x)=>[[qm(x,p.r),'the minutes are multiplied by the interruptions per customer'],[x,'the minutes per customer are taken as the minutes per interruption'],[qd(x,qa(p.r,Q(1,2))),'brief outages, half a customer’s worth, are counted as interruptions too']];
T('30·eng3.perint','30·eng3','minutes','minutes','the supply-index technique',
  q=>{ const r=pk([Q(7,8),Q(1,2),Q(3,4),Q(5,4),Q(3,2),Q(2)].filter(r=>{ const v=qd(q.v,r); return nice(v)&&qf(v)>=1&&qf(v)<=999&&D1_r30eng3(v)&&V_r30eng3(v,SI_r30eng3({r},q.v)).length===3; })); return r?{r}:null; },
  p=>'the customers of a feeder were cut off '+qs(p.r)+' times each on average in a year by sustained outages, and the average length of an interruption is the minutes lost per customer over that: find the average length of an interruption in minutes',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r30eng3(qd(x,p.r),SI_r30eng3(p,x)));
//@src
S('30·eng3.s_sling','30·eng3','kilonewtons','a batch of slings',()=>{ const n=pk([16,18,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the maker’s tests for a batch of lifting slings at '+AT()+': they break at '+n+' kilonewtons on average.'}; });
S('30·eng3.s_test','30·eng3','years','a valve’s test interval',()=>{ const n=pk([1,2,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' plans the tests of a shutoff valve at '+AT()+': one every '+(n===1?'year':n+' years')+'.'}; });
S('30·eng3.s_load','30·eng3','hours','hours at one load level',()=>{ const n=pk([250,500,750,1000,2500,5000]), w=pk(WHO); return {v:Q(n),story:w+' reads the load record of an island grid at '+AT()+': it stood at its highest level for '+n.toLocaleString('en-US')+' hours last year.'}; });
S('30·eng3.s_feeder','30·eng3','minutes','a feeder’s outage log',()=>{ const n=pk([42,54,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' keeps the outage log of a feeder at '+AT()+': its customers lost '+n+' minutes each on average last year.'}; });
