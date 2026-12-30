/* 40·logi What If the Formula Does Not Fit? (logistics: simulation). Techniques: event-run, backwards-draw, throw-and-weight,
   shared-arrivals, swelling-collision, ring-of-cells, household-run, replay. Numbers only from the page: area ÷ length of morning;
   T = −ln U ÷ λ, a record value at share U of its sorted list; Var(A − B) = Var A + Var B − 2 Cov(A, B); c = |Δp|² − 4r₀²;
   v ← min(v + 1, v_max), v ← min(v, gap); total = Σ w c; fit = ½(1 − m/c) + ½(1 − r/q). Mornings, rates, radii, weights, fees and
   counts are made-up teaching cases; U is taken as e to a whole negative power so that the log comes out exact.
   No link: the likelihood weight of throw-and-weight, (λ/λ′)^N e^(−(λ − λ′)L), is a power of e that is not exact unless the rates
   are equal; the mirror pair on 1 − U is a choice of draws, not an amount. */
//@nl
const W_r40logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r40logi=v=>v&&v.p>0&&v.q<=12&&v.p<=999?v:null;
/* event-run: the time-weighted average in the shop is the running area over the length of the morning */
nl('40·logi.avg',{cite:'the event-run technique',mk:()=>({L:pick([60,120,180,240,300])}),
  say:(p,x,nm)=>'a run of one counter over a morning of '+p.L+' minutes adds up an area of '+nm+' customer-minutes, the number in the shop times each gap between events; give the time-weighted average number in the shop',
  f:(x,p)=>x&&x.p>0?G_r40logi(qd(x,Q(p.L))):null,
  w:(x,p)=>W_r40logi(qd(x,Q(p.L)),[['the area is divided by the hours, not the minutes',qd(qm(x,Q(60)),Q(p.L))],['the area is taken as the average itself',x],['the area is shared over half the morning',qd(qm(x,Q(2)),Q(p.L))],['the area is divided by the minutes twice over',qd(x,Q(p.L*p.L))]]),
  ln:(x,p,r)=>'average = area ÷ length = '+qs(x)+' ÷ '+p.L+' = '+r});
/* backwards-draw: a wait known only from a sorted record is the value at share U of the list */
nl('40·logi.place',{cite:'the backwards-draw technique',mk:()=>({U:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3),Q(1,5),Q(3,5),Q(5,6)])}),
  say:(p,x,nm)=>'a record of '+nm+' timed sales is sorted from shortest to longest, and the even fraction drawn is U = '+qs(p.U)+'; give the place in the sorted list, counted from the shortest, of the sale time it picks',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const v=qm(Q(n),p.U); return v.q===1&&v.p>=1&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x), v=qm(Q(n),p.U); return W_r40logi(v,[['the place is counted from the longest sale',Q(n-v.p+1)],['the share is taken from the far end, 1 − U',Q(n-v.p)],['the fraction is turned upside down',qd(Q(n),p.U)],['one place is added for the start of the list',Q(v.p+1)]]); },
  ln:(x,p,r)=>'place = U × n = '+qs(p.U)+' × '+qs(x)+' = '+r});
/* backwards-draw: a forgetting wait of rate λ is −ln U over λ */
nl('40·logi.gap',{cite:'the backwards-draw technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'arrivals come rarely and independently at a rate of '+nm+' an hour, and the even fraction drawn is U = e^(−'+p.k+'); give the gap until the next arrival, T = −ln U ÷ λ, in hours',
  f:(x,p)=>x&&x.p>0?G_r40logi(qd(Q(p.k),x)):null,
  w:(x,p)=>W_r40logi(qd(Q(p.k),x),[['the log is taken as 1 whatever U is',qi(x)],['the rate multiplies instead of dividing',qm(Q(p.k),x)],['the rate is read as a gap, so it is divided by −ln U',qd(x,Q(p.k))],['the gap is given in minutes',qd(Q(60*p.k),x)]]),
  ln:(x,p,r)=>'T = −ln U ÷ λ = '+p.k+' ÷ '+qs(x)+' = '+r});
/* throw-and-weight: under a cover scaled c times, one draw in c is kept on average */
nl('40·logi.kept',{cite:'the throw-and-weight technique',mk:()=>({c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'draws are made under a covering curve scaled '+p.c+' times above the true one, each kept with the share the true curve reaches, so on average one draw in '+p.c+' is kept; give how many of '+nm+' draws are kept on average',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.c?G_r40logi(Q(n,p.c)):null; },
  w:(x,p)=>W_r40logi(Q(wh(x),p.c),[['the draws are multiplied by the scale',qm(x,Q(p.c))],['the thrown draws are counted, not the kept',qm(x,Q(p.c-1,p.c))],['the scale is taken off the draws',Q(wh(x)-p.c)],['every draw is kept',x]]),
  ln:(x,p,r)=>'kept = draws ÷ scale = '+qs(x)+' ÷ '+p.c+' = '+r});
/* shared-arrivals: the spread of a difference, Var A + Var B − 2 Cov */
nl('40·logi.diff',{cite:'the shared-arrivals technique',mk:()=>({a:pick([20,24,30,36,40]),b:pick([16,20,25,32,45])}),
  say:(p,x,nm)=>'two plans run on the same mornings give results with spreads (variances) '+p.a+' and '+p.b+' and a co-spread of '+nm+'; give the spread of their difference',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qa(Q(p.a+p.b),qm(x,Q(-2))); return G_r40logi(v); },
  w:(x,p)=>W_r40logi(qa(Q(p.a+p.b),qm(x,Q(-2))),[['the co-spread is left out, as for fresh mornings',Q(p.a+p.b)],['the co-spread is added, not taken away',qa(Q(p.a+p.b),qm(x,Q(2)))],['the 2 in front of the co-spread is forgotten',qa(Q(p.a+p.b),qn(x))],['the spreads are taken away from each other',Q(Math.abs(p.a-p.b))]]),
  ln:(x,p,r)=>'Var(A − B) = '+p.a+' + '+p.b+' − 2 × '+qs(x)+' = '+r});
/* swelling-collision: the last factor of the contact quadratic, c = |Δp|² − 4r₀² */
nl('40·logi.cfac',{cite:'the swelling-collision technique',mk:()=>({r:pick([Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'two swelling discs each start at radius '+qs(p.r)+' with centres '+nm+' apart; give c, the last factor of the quadratic for their next contact: the squared distance less four times the squared radius',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qa(qm(x,x),qm(Q(-4),qm(p.r,p.r))); return v.p>0?G_r40logi(v):null; },
  w:(x,p)=>W_r40logi(qa(qm(x,x),qm(Q(-4),qm(p.r,p.r))),[['twice the squared radius is taken, not the squared diameter',qa(qm(x,x),qm(Q(-2),qm(p.r,p.r)))],['the distance is not squared',qa(x,qm(Q(-4),qm(p.r,p.r)))],['the radius is used where the diameter belongs',qa(qm(x,x),qn(qm(p.r,p.r)))],['the four is put on the distance',qa(qm(Q(4),qm(x,x)),qn(qm(p.r,p.r)))]]),
  ln:(x,p,r)=>'c = '+qs(x)+'² − 4 × '+qs(p.r)+'² = '+r});
/* ring-of-cells: speed up by one to the top speed, then cut to the gap */
nl('40·logi.speed',{cite:'the ring-of-cells technique',mk:()=>({v:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a car on the ring moves at '+p.v+(p.v===1?' cell':' cells')+' a tick, the top speed 5, with '+nm+' empty cells to the car ahead; with no random slowing this tick, give its new speed in cells a tick',
  f:(x,p)=>{ const g=wh(x); return g!==null&&g>=1&&g<=60?Q(Math.min(p.v+1,5,g)):null; },
  w:(x,p)=>{ const g=wh(x), r=Math.min(p.v+1,5,g); return W_r40logi(Q(r),[['the gap is not checked',Math.min(p.v+1,5)],['the car does not speed up',Math.min(p.v,g)],['the car is taken to run at the top speed',5],['the speed is raised by two',Math.min(p.v+2,5,g+1)],['the gap is taken as the speed',g+1],['the speed-up is added after cutting to the gap',Math.min(p.v,g)+1]]); },
  ln:(x,p,r)=>'min('+p.v+' + 1, 5, '+qs(x)+') = '+r});
/* household-run: households paying less, counted by weight */
nl('40·logi.gain',{cite:'the household-run technique',mk:()=>({w:pick([4,5,8,10,20])}),
  say:(p,x,nm)=>'in a survey sample where each household stands for '+p.w+' households of the town, '+nm+' sampled households pay less under the new rule; give how many households of the town pay less',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.w<=999?Q(n*p.w):null; },
  w:(x,p)=>W_r40logi(Q(wh(x)*p.w),[['the weights are left out',x],['the weight is added, not multiplied',qa(x,Q(p.w))],['the sample count is divided by the weight',qd(x,Q(p.w))],['the gainers are counted twice, once for each rule',qm(x,Q(2*p.w))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.w+' = '+r});
/* replay: fit = ½(1 − m/c) + ½(1 − r/q) */
nl('40·logi.fit',{cite:'the replay technique',mk:()=>pick([{m:1,r:1,q:3},{m:1,r:1,q:4},{m:2,r:1,q:6},{m:1,r:2,q:6},{m:1,r:1,q:2}]),
  say:(p,x,nm)=>'replaying a log on a process map takes '+nm+' marks, '+p.m+' of them added because '+(p.m===1?'it was':'they were')+' missing, and puts '+p.q+' marks, '+p.r+' of them left over at the end; give the fit',
  f:(x,p)=>{ const c=wh(x); if(c===null||c<=p.m) return null; const v=qa(qm(Q(1,2),Q(c-p.m,c)),qm(Q(1,2),Q(p.q-p.r,p.q))); return G_r40logi(v); },
  w:(x,p)=>{ const c=wh(x); return W_r40logi(null,[['the halves are left off',qa(Q(c-p.m,c),Q(p.q-p.r,p.q))],['the left-over share is forgotten',qm(Q(1,2),Q(c-p.m,c))],['the shares themselves are averaged, not one less each',qa(qm(Q(1,2),Q(p.m,c)),qm(Q(1,2),Q(p.r,p.q)))],['the missing marks are shared over the marks put',qa(qm(Q(1,2),Q(p.q-p.m,p.q)),qm(Q(1,2),Q(c-p.r,c)))]]).filter(z=>!qe(z[1],qa(qm(Q(1,2),Q(c-p.m,c)),qm(Q(1,2),Q(p.q-p.r,p.q))))); },
  ln:(x,p,r)=>'fit = ½(1 − '+p.m+'/'+qs(x)+') + ½(1 − '+p.r+'/'+p.q+') = '+r});
sd('40·logi.counts','40·logi','counts of sales, draws, marks and cells',()=>pick([pick([2,3,4,5,6,8,12]),pick([20,24,30,40,60,100,120]),pick([180,240,360,480,600])]));
//@st
/* household-run: one sampled household's charge to what the households it stands for pay together */
T('40·logi.total','40·logi','dollars','dollars','the household-run technique',
  q=>{ const w=pk([5,10,20,25,40,50].filter(w=>{ const v=qm(q.v,Q(w)); return nice(v)&&qf(v)>=10&&qf(v)<=9999&&v.q===1; })); return w?{w}:null; },
  p=>'that is one sampled household’s yearly charge under a rule, and in the survey sample that household stands for '+p.w+' households of the town: find what those households pay together, in dollars',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>[[x,'the weight is left out, as if the household stood for itself'],[qd(x,Q(p.w)),'the charge is divided by the weight'],[qa(x,Q(p.w)),'the weight is added, not multiplied']]);
//@src
S('40·logi.s_fee','40·logi','dollars','a household’s yearly rubbish fee',()=>{ const n=pk([120,150,180,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' looks up the yearly rubbish fee for one household at '+AT()+': '+n+' dollars.'}; });
