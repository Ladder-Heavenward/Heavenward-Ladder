/* 30·stat12 How Do Percentiles and Chances Set Real Rules? (risk and reliability, rung 30). Techniques: 85-line, 95-bill,
   reserve-spread, date-curve, deserved-goals. Numbers from the page: the 85 line the 17th of 20 sorted speeds, checked against the
   mean plus 1.04 spread widths (15stat7's table); samples every five minutes, the top 5 in 100 dropped, 36 hours in a thirty-day month;
   oil got out = area × thickness × pore share × (1 − water share) ÷ shrink factor × recovery share (20 m, 0.2, 0.3, 1.25, 0.35);
   a task's time in a run is its estimate over a past ratio (0.5, 0.8, 1.0, 1.25); expected goals the sum of the chances, the spread
   the sum of p(1 − p). The other spreads, rock layers and the chances in the goals link are made-up cases.
   No link: the low, middle and high figures come from sorting a hundred thousand draws, which no single step makes; a shot's chance
   from 0.5 − 0.2d is e to a power that is not exact. */
//@nl
const W_r30stat12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* 85-line: with n sorted speeds the 85 line is the 0.85n-th */
nl('30·stat12.rank',{cite:'the 85-line technique',mk:()=>({}),
  say:(p,x,nm)=>'the speeds of '+nm+' free-flowing cars are timed and sorted from slowest to fastest; give which sorted speed, counted from the slowest, is the 85 line',
  f:x=>{ const n=wh(x); return n!==null&&n>=20&&n<=1000&&n%20===0?Q(17*n/20):null; },
  w:x=>{ const n=wh(x); return W_r30stat12(Q(17*n/20),[['the 15 in 100 are counted from the slowest',Q(3*n/20)],['the middle speed is taken',Q(n/2)],['one place past the 85 line is taken',Q(17*n/20+1)]]); },
  ln:(x,p,r)=>'0.85 × '+qs(x)+' = '+r});
/* deserved-goals: n shots each of chance p add n p(1 − p) to the spread */
nl('30·stat12.spread',{cite:'the deserved-goals technique',mk:()=>pick([{p:Q(1,2)},{p:Q(1,3)},{p:Q(1,4)},{p:Q(1,5)},{p:Q(1,10)}]),
  say:(p,x,nm)=>'a team takes '+nm+' shots in a match, each with a fitted chance of '+qs(p.p)+' of scoring, independently; give the spread of its goals, the sum of p(1 − p) over the shots',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>200) return null; const r=qm(Q(n),qm(p.p,qsub(Q(1),p.p))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30stat12(qm(x,qm(p.p,qsub(Q(1),p.p))),[['the spread is taken as the sum of the chances',qm(x,p.p)],['each shot adds its chance squared',qm(x,qm(p.p,p.p))],['each shot adds its chance of missing',qm(x,qsub(Q(1),p.p))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.p)+' × '+qs(qsub(Q(1),p.p))+' = '+r});
sd('30·stat12.counts','30·stat12','counts of cars and shots',()=>pick([pick([20,40,60,80,100,200]),pick([4,5,6,8,9,10,12,15,20])]));
//@st
const OK_r30stat12=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat12(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* 85-line: the mean free speed to the bell's 85th percentile, mean + 1.04 s */
T('30·stat12.line85','30·stat12','kilometres an hour','kilometres an hour','the 85-line technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>200) return null; const s=pk([5,10,Q(5,2)].map(v=>typeof v==='number'?Q(v):v).filter(s=>OK_r30stat12(qa(q.v,qm(s,Q(26,25)))))); return s?{s}:null; },
  p=>'that is the mean of free-flowing speeds timed on a road, whose spread width is '+qs(p.s).replace('5/2','2.5')+' kilometres an hour; the bell’s 85th percentile is about the mean plus 1.04 spread widths: find the speed to check the 85 line against, in kilometres an hour',
  (p,x)=>qa(x,qm(p.s,Q(26,25))),
  (p,x)=>V_r30stat12(qa(x,qm(p.s,Q(26,25))),[[x,'the limit is set at the average speed'],[qa(x,p.s),'one whole spread is added'],[qa(x,qm(p.s,Q(-26,25))),'the spreads are taken below the mean'],[qa(x,qm(p.s,Q(2))),'two spreads are added']]),{par:1});
/* 95-bill: days in a month to the hours of bursts forgiven, a twentieth of the month */
T('30·stat12.bill','30·stat12','days','hours','the 95-bill technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>366) return null; return OK_r30stat12(qm(q.v,Q(6,5)))?{}:null; },
  ()=>'that is the length of a billing period in which a data line is sampled every five minutes and billed at the 95th percentile, so the top five samples in every hundred are dropped: find the hours of bursts the bill forgives',
  (p,x)=>qm(x,Q(6,5)),
  (p,x)=>V_r30stat12(qm(x,Q(6,5)),[[qm(x,Q(114,5)),'the 95 in 100 kept are counted, not the 5 dropped'],[qm(x,Q(1,20)),'the 24 hours in a day are forgotten'],[qm(x,Q(72,5)),'the dropped samples are counted, not their hours'],[qm(x,Q(24)),'every hour of the period is counted']]));
/* reserve-spread: a field's area to the oil that can be got out */
T('30·stat12.oil','30·stat12','square metres','cubic metres','the reserve-spread technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[10,'0.2','0.25','1.25','0.5',Q(3,5)],[20,'0.25','0.2','1.25','0.25',Q(4,5)],[20,'0.2','0.3','1.25','0.35',Q(98,125)],[10,'0.25','0.2','1.25','0.4',Q(16,25)]].filter(m=>OK_r30stat12(qm(q.v,m[5])))); return m?{t:m[0],ps:m[1],ws:m[2],ss:m[3],rs:m[4],k:m[5]}:null; },
  p=>'that is the area of a newly found oil field’s rock layer, '+p.t+' metres thick, a share '+p.ps+' of it pores and a share '+p.ws+' of each pore water; oil brought up shrinks by a factor '+p.ss+', and a share '+p.rs+' can be got out: find the oil that can be got out, in cubic metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>{ const P=Q(Math.round(+p.ps*100),100), W=Q(Math.round(+p.ws*100),100), S=Q(Math.round(+p.ss*100),100), R=Q(Math.round(+p.rs*100),100), b=qm(qm(Q(p.t),P),R);
    return V_r30stat12(qm(x,p.k),[[qm(x,qd(qm(b,W),S)),'the water share is used, not the oil share'],[qm(x,qm(qm(b,qa(Q(1),qn(W))),S)),'the shrink factor multiplies'],[qm(x,qd(qm(qm(Q(p.t),P),qa(Q(1),qn(W))),S)),'the recovery share is left out, giving the oil in place']]); });
/* date-curve: a task's estimate to its time in one run, estimate over a drawn past ratio */
T('30·stat12.date','30·stat12','hours','hours','the date-curve technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const m=pk([[Q(1,2),'0.5'],[Q(4,5),'0.8'],[Q(5,4),'1.25']].filter(([r])=>OK_r30stat12(qd(q.v,r)))); return m?{r:m[0],s:m[1]}:null; },
  p=>'that is the estimate for a task still to do, and in this run of a date curve it goes as one of the person’s finished tasks went, whose ratio of estimate to actual time was '+p.s+': find the time it takes in this run, in hours',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r30stat12(qd(x,p.r),[[qm(x,p.r),'the estimate is multiplied by the ratio'],[x,'the estimate is taken as it stands'],[qm(x,qa(Q(2),qn(p.r))),'the ratio’s gap from 1 is added as a share']]));
//@src
S('30·stat12.s_speed','30·stat12','kilometres an hour','the mean of timed free speeds',()=>{ const n=pk([40,48,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' times free-flowing cars on a road at '+AT()+': their mean speed is '+n+' kilometres an hour.'}; });
S('30·stat12.s_month','30·stat12','days','a billing month',()=>{ const n=pk([28,30,31]), w=pk(WHO); return {v:Q(n),story:w+' rents a data line at '+AT()+' on a bill that runs '+n+' days.'}; });
S('30·stat12.s_field','30·stat12','square metres','the area of an oil-bearing layer',()=>{ const n=pk([5000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' maps a small oil-bearing rock layer at '+AT()+': it covers '+n.toLocaleString('en-US')+' square metres.'}; });
S('30·stat12.s_task','30·stat12','hours','a programming task’s estimate',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' estimates a programming task at '+AT()+': '+n+' hours.'}; });
