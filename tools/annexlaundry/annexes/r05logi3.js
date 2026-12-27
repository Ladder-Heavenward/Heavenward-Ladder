/* 5·logi3 How Many Parts for Next Week's Bikes? (logistics, rung 5: fractions allowed). Techniques: parts-tree, netting, capacity,
   season, promise, count-to-date. Numbers only from the page: a city bike 2 wheels, a trike 3, a wheel 32 spokes (64 and 96 a bike);
   stock 50 wheels, 1000 spokes, waits of 1 and 2 weeks; bench 2 and 3 hours, booth half an hour and 1 hour, 60 and 20 hours a week;
   overtime 10 extra a bike, hired hands 25, 8 a bike a month end; promises 8 and 5, 10 and 6, 4; ordered, made and delivered to date.
   Other plans, stocks and batches are stated cases. Money on the page has no currency, so costs stay in number links.
   Station: weeks to weeks, the order shifted earlier by the wait. No new units.
   No link: the lead time read along the count-to-date rows is a gap between weeks in a table, not a step on one amount. */
//@nl
const W_r05logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* parts-tree: spokes for a plan, the counts multiplied down the tree */
nl('5·logi3.spokes',{cite:'the parts-tree technique',mk:()=>pick([{s:'city bike',k:2},{s:'cargo trike',k:3}]),
  say:(p,x,nm)=>'a plan calls for '+nm+' '+p.s+(wh(x)===1?'':'s')+', each with '+p.k+' wheels, and every wheel is built with 32 spokes; give the spokes the plan needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n*p.k*32<=999?Q(n*p.k*32):null; },
  w:(x,p)=>W_r05logi3(Q(x.p*p.k*32),[['32 spokes are counted to a bike, not to a wheel',x.p*32],['the wheels are given, not the spokes',x.p*p.k],['the wheels and spokes are added, not multiplied',x.p*(p.k+32)],['the bikes are left out',p.k*32]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' × 32 = '+r});
/* parts-tree: wheels added over both parents */
nl('5·logi3.wheels',{cite:'the parts-tree technique',mk:()=>({k:pick([5,10,15,20])}),
  say:(p,x,nm)=>'a week’s plan builds '+nm+' city bikes of 2 wheels each and '+p.k+' cargo trikes of 3 wheels each; give the wheels the plan needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&2*n+3*p.k<=999?Q(2*n+3*p.k):null; },
  w:(x,p)=>W_r05logi3(Q(2*x.p+3*p.k),[['every bike is given 2 wheels',2*(x.p+p.k)],['the trikes are forgotten',2*x.p],['one wheel is counted to a bike',x.p+p.k],['every bike is given 3 wheels',3*(x.p+p.k)]]),
  ln:(x,p,r)=>qs(x)+' × 2 + '+p.k+' × 3 = '+r});
/* netting: the week's gross need less the stock left from earlier weeks */
nl('5·logi3.net',{cite:'the netting technique',mk:()=>({s:pick([10,20,50])}),
  say:(p,x,nm)=>'a part’s gross need in a week is '+nm+', and '+p.s+' are left on the shelf from earlier weeks; give the week’s net need',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=999?Q(n-p.s):null; },
  w:(x,p)=>W_r05logi3(Q(x.p-p.s),[['the gross need is ordered whole',x],['the stock is added, not taken off',x.p+p.s],['the stock on the shelf is given',p.s],['the stock is taken off twice',x.p-2*p.s]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
/* capacity: paint booth hours called for, half an hour a city bike and an hour a trike */
nl('5·logi3.booth',{cite:'the capacity technique',mk:()=>({k:pick([0,5,10])}),
  say:(p,x,nm)=>'a week’s plan builds '+nm+' city bikes at half an hour each in the paint booth'+(p.k?' and '+p.k+' cargo trikes at 1 hour each':'')+'; give the booth hours called for that week',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=200?qa(qm(x,Q(1,2)),Q(p.k)):null; },
  w:(x,p)=>W_r05logi3(qa(qm(x,Q(1,2)),Q(p.k)),[['every bike is given an hour',x.p+p.k],['the bench hours are used in place of the booth’s',2*x.p+3*p.k],['the city bikes are given 2 hours, not half an hour',2*x.p+p.k],['the trikes are forgotten',qm(x,Q(1,2))],['a quarter of an hour is given to a city bike',qa(qm(x,Q(1,4)),Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × 1/2'+(p.k?' + '+p.k+' × 1':'')+' = '+r});
/* season: building ahead on overtime, 10 a bike, and keeping each through month ends at 8 */
nl('5·logi3.ahead',{cite:'the season technique',mk:()=>({m:pick([1,2])}),
  say:(p,x,nm)=>'a flat plan builds '+nm+' bikes ahead on overtime at 10 extra a bike and keeps each through '+p.m+' month end'+(p.m===1?'':'s')+' at 8 a bike each time; give what building them ahead costs',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n*(10+8*p.m)<=999?Q(n*(10+8*p.m)):null; },
  w:(x,p)=>W_r05logi3(Q(x.p*(10+8*p.m)),[['the keeping is left out',x.p*10],['the overtime is left out',x.p*8*p.m],['one month end is counted',x.p*18],['the hired hands’ 25 a bike is used',x.p*25]]),
  ln:(x,p,r)=>qs(x)+' × (10 + '+p.m+' × 8) = '+r});
/* promise: a batch less every promise due before the next batch */
nl('5·logi3.free',{cite:'the promise technique',mk:()=>pick([{a:8,b:5},{a:10,b:6},{a:4,b:3},{a:6,b:2}]),
  say:(p,x,nm)=>'a batch of '+nm+' bikes is due, and '+p.a+' and then '+p.b+' are already promised before the next batch arrives; give the bikes free to promise from this batch',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a+p.b&&n<=999?Q(n-p.a-p.b):null; },
  w:(x,p)=>W_r05logi3(Q(x.p-p.a-p.b),[['the batch is taken as free',x],['only the first promise is taken off',x.p-p.a],['the promises are given',p.a+p.b],['only the last promise is taken off',x.p-p.b]]),
  ln:(x,p,r)=>qs(x)+' − ('+p.a+' + '+p.b+') = '+r});
/* count-to-date: orders open, ordered to date less delivered to date in the same week */
nl('5·logi3.open',{cite:'the count-to-date technique',mk:()=>({d:pick([10,20,35])}),
  say:(p,x,nm)=>'by one week '+nm+' frames have been ordered to date and '+p.d+' delivered to date; give the orders still open',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n<=999?Q(n-p.d):null; },
  w:(x,p)=>W_r05logi3(Q(x.p-p.d),[['the two counts are added',x.p+p.d],['the deliveries are given',p.d],['the orders to date are given',x],['the gap is read along, in weeks, not down',2]]),
  ln:(x,p,r)=>qs(x)+' − '+p.d+' = '+r});
sd('5·logi3.counts','5·logi3','planned bikes, batches and needs',()=>pick([pick([10,15,20,30,40]),pick([20,35,50,60,70]),pick([3,5,8,12])]));
//@st
const V_r05logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* netting: weeks until a part is needed to weeks until it must be ordered, earlier by its wait */
T('5·logi3.lead','5·logi3','weeks','weeks','the netting technique',
  (q,c)=>{ const w=pk([1,2].filter(w=>q.v.q===1&&q.v.p>w&&q.v.p<=52)); return w?{w}:null; },
  p=>'that is how many weeks from now a part must be in hand for a build, and it comes '+p.w+' week'+(p.w===1?'':'s')+' after it is ordered: find how many weeks from now it must be ordered',
  (p,x)=>qa(x,Q(-p.w)),
  (p,x)=>V_r05logi3(qa(x,Q(-p.w)),[[qa(x,Q(p.w)),'the wait is added, so the order is late'],[x,'the part is ordered in the week it is needed'],[qa(x,Q(-2*p.w)),'the wait is taken off twice'],[Q(p.w),'the wait is taken as the week']]),{par:1});
//@src
S('5·logi3.s_due','5·logi3','weeks','a part needed later',()=>{ const n=pk([3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' plans a run of cargo trikes at '+AT()+': their frames must be in hand '+n+' weeks from now.'}; });
