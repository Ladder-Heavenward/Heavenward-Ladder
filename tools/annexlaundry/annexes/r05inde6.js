/* 5·inde6 When Should Work Be Released, and When Can the Next Step Start? (industrial engineering, rung 5: fractions allowed).
   Techniques: queued-hours, release, moving-lot, lot-size, round, run-length. Numbers only from the page: 24 h queued at 8 h a day is
   3 days; limits 12 and 16 h, 16 ÷ 8 = 2 days; a bracket takes 1 min to cut, 2 to bend, 1.5 to weld, 100 in bins of 20 done in 250 min,
   not 450; halving the lot from 20 to 10 saves 25; one tank makes 2 tonnes an hour, washes 4 h, 30 + 20 + 10 tonnes a week of white,
   grey and black, staffed 40 h, 30 running, 10 spare, 12 h of washing a round, shortest round 1.2 weeks; a round of 2 weeks makes 60
   tonnes of white. Two shifts, other limits, rates and staffed hours are stated cases. All techniques linked. */
//@nl
const W_r05inde6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* release: the most hours an order may bring to a machine and still be released, the limit less what is queued */
nl('5·inde6.room',{cite:'the release technique',mk:()=>({L:pick([12,16,16,20,24])}),
  say:(p,x,nm)=>'a machine’s queue limit is '+p.L+' hours, and '+nm+' hours of work are queued in front of it; give the most hours an order may bring to it and still be released',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.L))?qsub(Q(p.L),x):null,
  w:(x,p)=>W_r05inde6(qsub(Q(p.L),x),[['the queued hours are added to the limit',qa(Q(p.L),x)],['the whole limit is taken as free',Q(p.L)],['the queued hours are taken as the room left',x],['the room is turned into days of 8 hours',qd(qsub(Q(p.L),x),Q(8))]]),
  ln:(x,p,r)=>p.L+' − '+qs(x)+' = '+r});
/* moving-lot: one lot through all three machines, then the remaining lots at the slowest, the brake */
nl('5·inde6.lots',{cite:'the moving-lot technique',mk:()=>({l:pick([1,1,2,4,5,10,20,20,25,50])}),
  say:(p,x,nm)=>'a batch of '+nm+' brackets takes 1 minute each to cut, 2 to bend and 3/2 to weld, and goes between the machines in moving lots of '+p.l+(p.l===1?', one bracket at a time':'')+'; the bending, the slowest, never stops once begun; give when the batch is done, in minutes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.l&&n%p.l===0&&n<=400?qa(qm(Q(p.l),Q(9,2)),Q(2*(n-p.l))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde6(qa(qm(Q(p.l),Q(9,2)),Q(2*(n-p.l))),[['every machine waits for the whole batch',qm(Q(n),Q(9,2))],['the batch is taken to take only the brake’s time',2*n],['the first lot is counted at the brake twice',qa(qm(Q(p.l),Q(9,2)),Q(2*n))],['the remaining lots are counted at the welding cell, not the brake',qa(qm(Q(p.l),Q(9,2)),qm(Q(n-p.l),Q(3,2)))]]); },
  ln:(x,p,r)=>p.l+' × (1 + 2 + 3/2) + ('+qs(x)+' − '+p.l+') × 2 = '+r});
/* lot-size: halving a moving lot of l saves half a lot through the first and last machines, (l ÷ 2) × (1 + 3/2) */
nl('5·inde6.halve',{cite:'the lot-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a batch of brackets, each 1 minute to cut, 2 to bend and 3/2 to weld, the bending slowest, goes between the machines in moving lots of '+nm+'; give the minutes saved by halving the moving lot',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=400?Q(5*n,4):null; },
  w:x=>{ const n=wh(x); return W_r05inde6(Q(5*n,4),[['half a lot’s time through all three machines is taken as the saving',Q(9*n,4)],['half a lot at the brake is taken as the saving',n],['the lot is not halved: a whole lot’s time is taken',Q(5*n,2)],['the saving is taken as the whole time of half a lot at the welding cell',Q(3*n,4)]]); },
  ln:(x,p,r)=>'(1 + 3/2) × '+qs(x)+' ÷ 2 = '+r});
sd('5·inde6.counts','5·inde6','batches, moving lots and queued hours',()=>pick([pick([100,200,60,40,120,300]),pick([10,20,40,50,100]),pick([3,6,9,10,13,14])]));
//@st
const V_r05inde6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* queued-hours: hours of work waiting to days of waiting, over the machine's hours a day */
T('5·inde6.wait','5·inde6','hours','days','the queued-hours technique',
  q=>{ const h=pk([8,8,16,24].filter(h=>qf(q.v)<=500&&nice(qd(q.v,Q(h))))); return h?{h}:null; },
  p=>'that is the work waiting in front of a machine, counted in its own hours, and the machine works '+p.h+' hours a day ('+(p.h===8?'one shift':p.h===16?'two shifts':'round the clock')+'): find roughly how many days a newly arrived job waits there',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r05inde6(qd(x,Q(p.h)),[[qm(x,Q(p.h)),'the hours are multiplied by the day, not divided'],[qd(x,Q(24)),'a day is taken as 24 hours, not the machine’s working hours'],[x,'the queued hours are read as days'],[qd(x,Q(p.h*2)),'the day is counted twice']]));
/* round: tonnes sold a week to running hours, over the tank's rate */
T('5·inde6.run','5·inde6','tonnes','hours','the round technique',
  q=>{ const r=pk([2,2,3,4].filter(r=>qf(q.v)<=500&&nice(qd(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the paint a shared mixing tank must make, and it makes '+p.r+' tonnes an hour while it runs: find its running time, in hours',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r05inde6(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the tonnes are multiplied by the rate'],[qd(Q(p.r),x),'the rate is divided by the tonnes'],[qa(qd(x,Q(p.r)),Q(4)),'a 4-hour wash is added to the running time']]));
/* round: washing hours a round over spare hours a week, the shortest round that fits */
T('5·inde6.round','5·inde6','hours','weeks','the round technique',
  q=>{ const m=pk([[40,30],[40,32],[80,60],[40,28]].filter(m=>qf(q.v)>=1&&qf(q.v)<=60&&nice(qd(q.v,Q(m[0]-m[1]))))); return m?{S:m[0],R:m[1]}:null; },
  p=>'that is the washing one round of products takes on a shared tank, and the tank is staffed '+p.S+' hours a week, of which '+p.R+' go to running: find the shortest round that fits, in weeks',
  (p,x)=>qd(x,Q(p.S-p.R)),
  (p,x)=>V_r05inde6(qd(x,Q(p.S-p.R)),[[qd(x,Q(p.S)),'the staffed hours are used, not the spare'],[qd(x,Q(p.R)),'the running hours are used, not the spare'],[qd(Q(p.S-p.R),x),'the spare hours are divided by the washing']]));
/* run-length: a round in weeks to the tonnes one run must make, the product's weekly sales times the round */
T('5·inde6.stock','5·inde6','weeks','tonnes','the run-length technique',
  (q,c)=>{ if(qf(q.v)>12) return null; const m=pk([['white',30],['grey',20],['black',10]].filter(m=>nice(qm(q.v,Q(m[1]))))); return m?{c:m[0],d:m[1]}:null; },
  p=>'that is the round of a shared mixing tank, and '+p.c+' paint, made once a round, must last until its next run; it sells '+p.d+' tonnes a week: find the tonnes one run of '+p.c+' must make',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r05inde6(qm(x,Q(p.d)),[[Q(p.d),'one week’s sales are made'],[qm(x,Q(p.d,2)),'the average stock, half the run, is given'],[qd(Q(p.d),x),'the weekly sales are divided by the round']]));
//@src
S('5·inde6.s_round','5·inde6','weeks','a round planned on a shared tank',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' plans the round of colours on a shared mixing tank at '+AT()+': every colour once in '+n+' week'+(n===1?'':'s')+'.'}; });
S('5·inde6.s_carts','5·inde6','hours','work on carts before a machine',()=>{ const n=pk([8,16,24,32,40,48]), w=pk(WHO); return {v:Q(n),story:w+' adds up the work on the carts in front of a press brake at '+AT()+': '+n+' hours of bending.'}; });
S('5·inde6.s_paint','5·inde6','tonnes','paint sold in a week',()=>{ const n=pk([20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' counts the paint a works sells in a week at '+AT()+': '+n+' tonnes of all colours.'}; });
