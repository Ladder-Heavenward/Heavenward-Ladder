/* 8·eng7 Why Does the Slowest Step Set the Pace? (design methods, rung 8: fractions as answers). Techniques: slowest-step, balance,
   pull, order. Numbers only from the page: step rates 60, 40, 50, 80 loaves an hour, rate the least, pile grows 20 an hour; chains of
   waits 20 + 40, 15 + 25, 10, finish the greatest; station times 3, 5, 2, 4, beat 5, idle 6 a beat, 14 minutes over 4 stations;
   push pile (30 − 20) × t, 80 by closing, wait = pile over the rate sold, 80/20 = 4 hours, 4/20 of an hour; two machines: floor is
   the quickest print plus all the binding, 1 + 9 = 10; three red and three blue jobs alternated cost five changes, grouped one.
   Other step rates, chain lengths, gaps and shelf rates in the links are made-up cases.
   All techniques linked. */
//@nl
const W3_r08eng7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08eng7=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* slowest-step: a line's rate is the least of its step rates */
nl('8·eng7.rate',{cite:'the slowest-step technique',mk:()=>({a:pick([40,50,60,80]),b:pick([30,45,70,90])}),
  say:(p,x,nm)=>'a line passes every piece through three steps in a row, which can handle '+nm+', '+p.a+' and '+p.b+' pieces an hour; give the line’s rate in pieces an hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(201))&&x.q<=12?[x,Q(p.a),Q(p.b)].reduce((m,v)=>qlt(v,m)?v:m):null,
  w:(x,p)=>{ const s=[x,Q(p.a),Q(p.b)], mx=s.reduce((m,v)=>qlt(m,v)?v:m), mn=s.reduce((m,v)=>qlt(v,m)?v:m); return W3_r08eng7(mn,[['the fastest step is taken as the pace',mx],['the rates are averaged',qd(qa(qa(x,Q(p.a)),Q(p.b)),Q(3))],['the rates are added, as if the steps worked side by side',qa(qa(x,Q(p.a)),Q(p.b))],['the middle rate is taken',s.find(v=>!qe(v,mx)&&!qe(v,mn))]]); },
  ln:(x,p,r)=>'rate ≤ every step: least of '+qs(x)+', '+p.a+', '+p.b+' = '+r});
/* slowest-step: jobs that wait on each other finish no sooner than the longest chain of waits */
nl('8·eng7.chain',{cite:'the slowest-step technique',mk:()=>({a:pick([40,60,25,35]),b:pick([10,30,50,45])}),
  say:(p,x,nm)=>'jobs that wait on one another form three chains of waits, which take '+nm+', '+p.a+' and '+p.b+' minutes in all; give the soonest the work can finish, in minutes',
  f:(x,p)=>qpos(x)&&qlt(x,Q(301))&&x.q<=12?[x,Q(p.a),Q(p.b)].reduce((m,v)=>qlt(m,v)?v:m):null,
  w:(x,p)=>{ const s=[x,Q(p.a),Q(p.b)], mx=s.reduce((m,v)=>qlt(m,v)?v:m), mn=s.reduce((m,v)=>qlt(v,m)?v:m); return W3_r08eng7(mx,[['the chains are taken to run one after another',qa(qa(x,Q(p.a)),Q(p.b))],['the shortest chain is taken to set the finish',mn],['the middle chain is taken',s.find(v=>!qe(v,mx)&&!qe(v,mn))],['the chains are averaged',qd(qa(qa(x,Q(p.a)),Q(p.b)),Q(3))]]); },
  ln:(x,p,r)=>'finish ≥ every chain: greatest of '+qs(x)+', '+p.a+', '+p.b+' = '+r});
/* slowest-step: run flat out, the pile in front of the slow step grows by the gap between the rates */
nl('8·eng7.gap',{cite:'the slowest-step technique',mk:()=>({k:pick([10,20,30,40])}),
  say:(p,x,nm)=>'a step that makes '+nm+' pieces an hour, run flat out, feeds a slower step that takes only '+p.k+' an hour; give how many pieces the pile in front of the slow step grows by each hour',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)&&qlt(x,Q(301))?OK_r08eng7(qsub(x,Q(p.k))):null,
  w:(x,p)=>W3_r08eng7(qsub(x,Q(p.k)),[['the faster step’s whole rate is taken as the pile',x],['the slow step’s rate is taken as the pile',Q(p.k)],['the rates are added, not taken one from the other',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'pile grows by the gap: '+qs(x)+' − '+p.k+' = '+r});
/* balance: the beat can never be less than all the work over the stations */
nl('8·eng7.floor',{cite:'the balance technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a line of '+p.n+' stations that move on together must do '+nm+' minutes of work on each box, no task longer than a fair share; give the least beat any sharing of the tasks can reach, in minutes',
  f:(x,p)=>qpos(x)&&qlt(x,Q(301))?OK_r08eng7(qd(x,Q(p.n))):null,
  w:(x,p)=>W3_r08eng7(qd(x,Q(p.n)),[['the whole work is taken as the beat',x],['the work is multiplied by the stations',qm(x,Q(p.n))],['one station too few is counted',qd(x,Q(p.n-1))],['one station too many is counted',qd(x,Q(p.n+1))]]),
  ln:(x,p,r)=>p.n+' · beat ≥ '+qs(x)+', so beat ≥ '+qs(x)+' ÷ '+p.n+' = '+r});
/* balance: idle time each beat is stations times the beat less the work */
nl('8·eng7.idle',{cite:'the balance technique',mk:()=>({n:pick([3,4,5]),s:pick([12,14,15,18,20])}),
  say:(p,x,nm)=>'a line of '+p.n+' stations moves on together with a beat of '+nm+' minutes, the longest station’s time, and the station times add to '+p.s+' minutes; give the idle minutes of all the stations together each beat',
  f:(x,p)=>{ if(!qpos(x)||x.q!==1) return null; const t=qm(x,Q(p.n)); return qlt(Q(p.s),t)&&!qlt(Q(p.s),qa(x,Q(p.n-1)))?OK_r08eng7(qsub(t,Q(p.s))):null; },
  w:(x,p)=>{ const t=qm(x,Q(p.n)), r=qsub(t,Q(p.s)); return W3_r08eng7(r,[['the work is left out, so every station is counted idle all beat',t],['the idle time of one station on average is given',qd(r,Q(p.n))],['the longest station’s time is taken off the work instead',qsub(Q(p.s),x)],['one station too many is counted',qa(r,x)]]); },
  ln:(x,p,r)=>'idle = '+p.n+' · '+qs(x)+' − '+p.s+' = '+r});
/* pull: a piece waits about the pile over the rate it is taken */
nl('8·eng7.wait',{cite:'the pull technique',mk:()=>({k:pick([4,5,6,10,12,20])}),
  say:(p,x,nm)=>'a pile of '+nm+' pieces stands in front of a step that takes '+p.k+' an hour; give about how many hours a new piece waits, the pile over the rate it is taken',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=400?OK_r08eng7(qd(x,Q(p.k))):null; },
  w:(x,p)=>W3_r08eng7(qd(x,Q(p.k)),[['the pile is multiplied by the rate',qm(x,Q(p.k))],['the rate is divided by the pile',qd(Q(p.k),x)],['the wait is given in minutes, not hours',qm(qd(x,Q(p.k)),Q(60))],['one piece is added to the rate',qd(x,Q(p.k+1))]]),
  ln:(x,p,r)=>'wait ≈ pile ÷ rate = '+qs(x)+' ÷ '+p.k+' = '+r});
/* order: alternating two kinds of job costs a changeover at every switch */
nl('8·eng7.changes',{cite:'the order technique',mk:()=>({}),
  say:(p,x,nm)=>'one machine runs '+nm+' jobs of one colour and as many of another, alternating the colours; give the changeovers this costs, against one if the jobs were grouped',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=100?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W3_r08eng7(Q(2*n-1),[['a change is counted before the first job too',2*n],['the jobs of one colour are counted, not the switches',n],['the jobs are counted, not the gaps between them',2*n+1],['each pair of jobs is taken as one change',n-1]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' jobs, a change between each: 2 · '+qs(x)+' − 1 = '+r});
/* order: on two machines in a row the finish is at least the quickest first step plus all the second machine's work */
nl('8·eng7.binder',{cite:'the order technique',mk:()=>{ const k=pick([1,2,3]); return {k,L:k+pick([1,2,3])}; },
  say:(p,x,nm)=>'jobs go through two machines in a row; the second machine has '+nm+' hours of work in all, and the jobs’ first steps take from '+p.k+' to '+p.L+' hours; give the floor on the finish, in hours',
  f:(x,p)=>qpos(x)&&qlt(x,Q(201))&&x.q<=12?qa(x,Q(p.k)):null,
  w:(x,p)=>W3_r08eng7(qa(x,Q(p.k)),[['the longest first step is added',qa(x,Q(p.L))],['the second machine is taken to start at once',x],['the quickest first step is taken off, not added',qsub(x,Q(p.k))]]),
  ln:(x,p,r)=>'finish ≥ quickest first step + all the second: '+p.k+' + '+qs(x)+' = '+r});
sd('8·eng7.counts','8·eng7','step rates, chains, piles and jobs',()=>pick([pick([60,40,50,80,30]),pick([20,40,60,80,14]),pick([3,4,6,9])]));
//@st
const V3_r08eng7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pull: hours of push to items piled in front of the slow step, at the gap between the rates */
T('8·eng7.push','8·eng7','hours','items','the pull technique',
  q=>{ if(qf(q.v)>48) return null; const g=pk([5,10,20,30].filter(g=>qm(q.v,Q(g)).q===1)); return g?{g}:null; },
  p=>'that is how long a line runs with every step flat out, one step making '+p.g+' more pieces an hour than the slower step after it can take: find how many items pile up in front of the slow step',
  (p,x)=>qm(x,Q(p.g)),
  (p,x)=>V3_r08eng7(qm(x,Q(p.g)),[[x,'the pile is taken to grow by one an hour'],[qd(x,Q(p.g)),'the hours are divided by the gap, not multiplied'],[qa(x,Q(p.g)),'the gap is added to the hours'],[qm(x,Q(2*p.g)),'the gap is counted on both sides of the slow step']]));
/* pull: items waiting to minutes a new piece waits, the pile over the rate it is taken */
T('8·eng7.queue','8·eng7','items','minutes','the pull technique',
  (q,c)=>{ if(q.v.q!==1) return null; const k=pk([4,5,6,10,12,20,30].filter(k=>nice(qd(qm(q.v,Q(60)),Q(k)))&&qf(q.v)*60/k<=6000)); return k?{k}:null; },
  p=>'those items are the pile waiting in front of a step that takes '+p.k+' of them an hour, and a new piece waits about the pile over the rate it is taken: find its wait in minutes',
  (p,x)=>qd(qm(x,Q(60)),Q(p.k)),
  (p,x)=>V3_r08eng7(qd(qm(x,Q(60)),Q(p.k)),[[qd(x,Q(p.k)),'the wait is worked in hours and not turned into minutes'],[qm(x,Q(p.k)),'the pile is multiplied by the rate'],[qd(Q(60*p.k),x),'the rate is divided by the pile'],[x,'each piece is taken to wait a minute']]));
/* balance: minutes of work on each box to the floor on the beat over n stations */
T('8·eng7.share','8·eng7','minutes','minutes','the balance technique',
  (q,c)=>{ if(qf(q.v)>600) return null; const n=pk([3,4,5,6].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is all the work done on each box, every task added, shared among '+p.n+' stations that move on together; no sharing can make the beat less than the work over the stations: find that floor on the beat, in minutes',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r08eng7(qd(x,Q(p.n)),[[x,'the whole work is taken as the beat'],[qm(x,Q(p.n)),'the work is multiplied by the stations'],[qd(x,Q(p.n-1)),'one station too few is counted'],[qd(x,Q(p.n+1)),'one station too many is counted']]));
//@src
S('8·eng7.s_shift','8·eng7','hours','a shift run flat out',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' runs a packing line flat out at '+AT()+' for '+n+' hours.'}; });
S('8·eng7.s_pile','8·eng7','items','a pile in front of a slow step',()=>{ const n=pk([12,20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' counts the trays waiting in front of the slowest step at '+AT()+': '+n+' items.'}; });
