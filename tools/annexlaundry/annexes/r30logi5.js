/* 30·logi5 How Do Queues in a Network Pass Work Along? (logistics, rung 30). Techniques: flow-balance, step-up, stand-in, spill-over,
   thinned-load, level-grid, score. Numbers from the page: 4 bikes an hour, one in five back from the test, through-rates 5; 8, 6 and 10
   an hour, counts 1, 5 and 1, 7 bikes, 105 minutes; carts at 6, 4 and 3 loads an hour; a load of 5 on c lines, B(c) = aB(c − 1)/(c +
   aB(c − 1)); blocking 0.224 on each of two links, a route 1 − (1 − 0.224)²; backlogs 4 and 7 cleared at 3 and 2 an hour, 12 and 14.
   No link: the step-up and stand-in techniques give rates the page rounds (1.96, 2.32), the thinned-load repeats settle only roughly,
   and the level-grid's R is found by repeating to decimals. */
//@nl
const W_r30logi5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flow-balance: a station reached at λ and served at μ holds ρ/(1 − ρ) = λ/(μ − λ) on average */
nl('30·logi5.count',{cite:'the flow-balance technique',mk:()=>({m:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a station with one worker who serves '+p.m+' jobs an hour, exponential, is reached by '+nm+' jobs an hour, returns included; give the jobs it holds on average, ρ/(1 − ρ)',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.m))?qd(x,qsub(Q(p.m),x)):null,
  w:(x,p)=>W_r30logi5(qd(x,qsub(Q(p.m),x)),[['the busy-ness ρ is given',qd(x,Q(p.m))],['the time in hours, 1/(μ − λ), is given',qd(Q(1),qsub(Q(p.m),x))],['ρ/(1 − ρ) is turned upside down',qd(qsub(Q(p.m),x),x)]]),
  ln:(x,p,r)=>'ρ = '+qs(x)+' ÷ '+p.m+', ρ ÷ (1 − ρ) = '+qs(x)+' ÷ ('+p.m+' − '+qs(x)+') = '+r});
/* spill-over: B(c) = aB(c − 1)/(c + aB(c − 1)) from B(0) = 1 */
const B_r30logi5=(a,c)=>{ let b=Q(1); for(let i=1;i<=c;i++) b=qd(qm(a,b),qa(Q(i),qm(a,b))); return b; };
nl('30·logi5.spill',{cite:'the spill-over technique',mk:()=>({c:pick([1,2,2,3])}),
  say:(p,x,nm)=>'calls come as a rare-arrival stream with an offered load of '+nm+' to a direct group of '+p.c+' line'+(p.c===1?'':'s')+'; build the share that finds every line busy one line at a time, B(c) = aB(c − 1)/(c + aB(c − 1)) from B(0) = 1, and give B('+p.c+')',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=B_r30logi5(x,p.c); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30logi5(B_r30logi5(x,p.c),[['one line too few is counted',B_r30logi5(x,p.c-1)],['one line too many is counted',B_r30logi5(x,p.c+1)],['the load over the lines is taken as the share',qd(x,Q(p.c))],['the share that finds a line free is given',qsub(Q(1),B_r30logi5(x,p.c))]]),
  ln:(x,p,r)=>'a = '+qs(x)+', B(0) = 1, then '+p.c+' step'+(p.c===1?'':'s')+' of aB ÷ (c + aB): B('+p.c+') = '+r});
/* thinned-load: a route over two links each blocking a share E is blocked 1 − (1 − E)² */
nl('30·logi5.route',{cite:'the thinned-load technique',mk:()=>({}),
  say:(p,x,nm)=>'a route needs a free line on each of two links, each blocking a share '+nm+' of calls apart from the other; give the route’s blocking, one less the product of the links’ free chances',
  f:x=>qpos(x)&&qlt(x,Q(1))?qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x))):null,
  w:x=>W_r30logi5(qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x))),[['the two blockings are added',qm(x,Q(2))],['the two blockings are multiplied',qm(x,x)],['the chance both links are free is given',qm(qsub(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'1 − (1 − '+qs(x)+')² = '+r});
/* score: work the queue of largest backlog times clearing rate; give that weight */
nl('30·logi5.score',{cite:'the score technique',mk:()=>({b:pick([3,4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'a bench works one of two queues each hour: small orders, '+nm+' waiting, cleared at 3 an hour, or bulky ones, '+p.b+' waiting, cleared at 2; it works the queue of larger backlog times clearing rate: give that larger weight',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>300) return null; return 3*n===2*p.b?null:Q(Math.max(3*n,2*p.b)); },
  w:(x,p)=>{ const n=wh(x); return W_r30logi5(Q(Math.max(3*n,2*p.b)),[['the smaller weight is given',Q(Math.min(3*n,2*p.b))],['the larger backlog alone is given',Q(Math.max(n,p.b))],['the rates are swapped between the queues',Q(Math.max(2*n,3*p.b))],['the backlogs times rates are added',Q(3*n+2*p.b)]]); },
  ln:(x,p,r)=>'3 × '+qs(x)+' against 2 × '+p.b+': the larger is '+r});
sd('30·logi5.counts','30·logi5','loads, rates, shares and backlogs',()=>pick([1,2,3,4,5,6,7,Q(1,2),Q(1,3),Q(1,4)]));
//@st
const OK_r30logi5=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30logi5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flow-balance: the through-rate of a station that gets back a share 1/k of what it sends on is λ k/(k − 1) */
T('30·logi5.flow','30·logi5','people a minute','people a minute','the flow-balance technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=100)) return null; const k=pk([5,4,3,2].filter(k=>OK_r30logi5(qm(q.v,Q(k,k-1))))); return k?{k}:null; },
  p=>'that is the rate customers come in from outside to a counter, and one in '+p.k+' of those it has served is sent back to it from a check further on; what goes into the counter comes out, so its through-rate is the outside rate plus 1/'+p.k+' of itself: find the through-rate in people a minute',
  (p,x)=>qm(x,Q(p.k,p.k-1)),
  (p,x)=>V_r30logi5(qm(x,Q(p.k,p.k-1)),[[x,'the returns are left out'],[qm(x,Q(p.k+1,p.k)),'the returns are counted once, not again and again'],[qm(x,Q(p.k-1,p.k)),'the returns are taken off, not added']]));
/* flow-balance: the average time in the network is the total count over the outside arrival rate */
T('30·logi5.time','30·logi5','people','minutes','the flow-balance technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=500)) return null; const r=pk([4,6,10,12,20,30,60].filter(r=>OK_r30logi5(qd(qm(q.v,Q(60)),Q(r))))); return r?{r}:null; },
  p=>'that is the number of customers in a network of counters on average, and customers come into it from outside at '+p.r+' an hour; the average time in the network is the count over the outside rate: find it in minutes',
  (p,x)=>qd(qm(x,Q(60)),Q(p.r)),
  (p,x)=>V_r30logi5(qd(qm(x,Q(60)),Q(p.r)),[[qd(x,Q(p.r)),'the hours are not turned into minutes'],[qm(x,Q(p.r)),'the count is multiplied by the rate'],[qd(Q(60*p.r),x),'the rate is put over the count']]));
//@src
S('30·logi5.s_shop','30·logi5','people a minute','customers coming into a shop',()=>{ const m=pk([[Q(1),'1'],[Q(2),'2'],[Q(3),'3'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:m[0],story:w+' counts customers coming into a repair shop at '+AT()+': '+m[1]+' a minute, one by one at random.'}; });
