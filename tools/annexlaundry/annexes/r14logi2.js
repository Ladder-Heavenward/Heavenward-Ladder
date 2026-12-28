/* 14·logi2 What Batch Size Costs Least? (logistics, rung 14). Techniques: build, changeover, waiting, common-cycle, skip, round.
   Numbers only from the page: a press making 200 a day for sales of 40, build factor 0.8, best batch 600 against a plain 537, peak 480;
   set-up 90, 45, 22.5 giving 600, 424, 300; bikes 2 a day, order 200, hold 0.50, wait 1.50, largest wait a quarter of the order;
   juices A, B, C selling 50, 30, 25 and made 200, 150, 125 a day, cycle 10 days, runs 2.5, 2, 2; a delivery 40 with 10 for each kind
   picked, cocoa every 2nd delivery giving 65; four suppliers, trip 400 plus 50 a stop, a round every t days costing 600/t + 10t, at most 5.
   Other counts, rates and charges are made-up cases. All techniques linked. */
//@nl
const W_r14logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* build: the best batch made gradually is the plain best order over the root of the build factor, 1 − d/p, here a square */
nl('14·logi2.build',{cite:'the build technique',mk:()=>pick([{d:3,p:4,r:Q(2),f:Q(1,4)},{d:5,p:9,r:Q(3,2),f:Q(4,9)},{d:8,p:9,r:Q(3),f:Q(1,9)},{d:9,p:25,r:Q(5,4),f:Q(16,25)},{d:7,p:16,r:Q(4,3),f:Q(9,16)}]),
  say:(p,x,nm)=>'goods delivered all at once would have a best order of '+nm+'; instead a machine makes them at '+p.p+' a day while '+p.d+' a day go out, so only the build factor, one less '+p.d+'/'+p.p+', of each batch is ever on the shelf at once: give the best batch',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=600?qm(x,p.r):null; },
  w:(x,p)=>W_r14logi2(qm(x,p.r),[['the plain order is kept',x],['the order is multiplied by the root of the build factor, not divided',qd(x,p.r)],['the order is divided by the build factor, not its root',qd(x,p.f)],['the order is multiplied by the build factor',qm(x,p.f)]]),
  ln:(x,p,r)=>'build factor 1 − '+p.d+'/'+p.p+' = '+qs(p.f)+', best batch '+qs(x)+' ÷ √'+qs(p.f)+' = '+r});
/* build: the stock's peak is the batch times the build factor */
nl('14·logi2.peak',{cite:'the build technique',mk:()=>pick([{d:40,p:200},{d:30,p:150},{d:25,p:125},{d:50,p:200},{d:20,p:60},{d:10,p:40}]),
  say:(p,x,nm)=>'a batch of '+nm+' is made at '+p.p+' a day while '+p.d+' a day go out, so the stock rises at the difference until the run ends; give the peak stock',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=900?qm(x,Q(p.p-p.d,p.p)):null; },
  w:(x,p)=>W_r14logi2(qm(x,Q(p.p-p.d,p.p)),[['the whole batch is taken as the peak, as if delivered at once',x],['the demand’s share is used, not one less it',qm(x,Q(p.d,p.p))],['the average stock is given, half the peak',qm(x,Q(p.p-p.d,2*p.p))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+p.d+'/'+p.p+') = '+r});
/* changeover: the best batch goes as the root of the set-up cost */
nl('14·logi2.change',{cite:'the changeover technique',mk:()=>pick([{s:Q(1,4),r:Q(1,2),t:'a quarter'},{s:Q(1,9),r:Q(1,3),t:'a ninth'},{s:Q(4,9),r:Q(2,3),t:'four ninths'},{s:Q(9,16),r:Q(3,4),t:'nine sixteenths'},{s:Q(4),r:Q(2),t:'four times'}]),
  say:(p,x,nm)=>'a machine’s best batch is '+nm+(p.t==='four times'?', and a heavier die makes each changeover cost four times what it did':', and moving work outside the changeover cuts the set-up cost to '+p.t+' of what it was')+'; give the new best batch',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=600?qm(x,p.r):null; },
  w:(x,p)=>W_r14logi2(qm(x,p.r),[['the batch is taken to go in step with the set-up cost',qm(x,p.s)],['the root is turned the wrong way',qd(x,p.r)],['the batch is taken to stay as it was',x],['the batch is taken to go as the set-up cost squared',qm(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(p.s)+' = '+r});
/* waiting: the best largest wait is the holding rate over the sum of the rates, times the order */
nl('14·logi2.wait',{cite:'the waiting technique',mk:()=>pick([{h:Q(1,2),w:Q(3,2)},{h:Q(1),w:Q(1)},{h:Q(1),w:Q(3)},{h:Q(1,2),w:Q(1)},{h:Q(1),w:Q(2)},{h:Q(2),w:Q(3)}]),
  say:(p,x,nm)=>'an order of '+nm+' arrives when some customers are already waiting; holding one costs '+qs(p.h)+(qe(p.h,Q(1))?' dollar':' dollars')+' a day and letting one wait costs '+qs(p.w)+(qe(p.w,Q(1))?' dollar':' dollars')+' a day; give the best number left waiting when the order comes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=900?qm(x,qd(p.h,qa(p.h,p.w))):null; },
  w:(x,p)=>W_r14logi2(qm(x,qd(p.h,qa(p.h,p.w))),[['the two rates are swapped',qm(x,qd(p.w,qa(p.h,p.w)))],['the holding rate is divided by the wait rate, not the sum',qm(x,qd(p.h,p.w))],['half the order is let wait',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(p.h)+' ÷ ('+qs(p.h)+' + '+qs(p.w)+') × '+qs(x)+' = '+r});
/* skip: a shared order's fixed cost per cycle, the delivery plus each item's pick charge over its skip */
nl('14·logi2.skip',{cite:'the skip technique',mk:()=>({c:pick([10,5,6,12]),k:pick([2,3,4])}),
  say:(p,x,nm)=>'a shared order costs '+nm+' dollars a delivery; two items come on every delivery and a slow third only on every '+['','','2nd','3rd','4th'][p.k]+', each adding '+p.c+' dollars of picking when it comes; give the fixed cost per cycle',
  f:(x,p)=>qpos(x)&&qlt(x,Q(800))?qa(x,Q(2*p.c*p.k+p.c,p.k)):null,
  w:(x,p)=>W_r14logi2(qa(x,Q(2*p.c*p.k+p.c,p.k)),[['the slow item’s pick charge is counted every cycle',qa(x,Q(3*p.c))],['the slow item is left out',qa(x,Q(2*p.c))],['the skip multiplies the pick charge, not divides it',qa(x,Q(2*p.c+p.c*p.k))]]),
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.c+' + '+p.c+' ÷ '+p.k+' = '+r});
/* round: a lorry round's cost a day, its trip cost over the cycle plus the holding of all its parts, at a cycle no longer than fills the lorry */
nl('14·logi2.round',{cite:'the round technique',mk:()=>pick([{R:600,m:10,cap:5},{R:500,m:5,cap:10},{R:450,m:8,cap:6},{R:300,m:12,cap:5},{R:400,m:4,cap:10},{R:900,m:1,cap:30}]),
  say:(p,x,nm)=>'the cycle of a lorry round past several suppliers is '+nm+' days, and the lorry holds what '+p.cap+' days bring; each round costs '+p.R+' dollars, trip and stops, and holding its parts costs '+p.m+(p.m===1?' dollar':' dollars')+' a day for each day of the cycle: give the round’s cost a day, in dollars',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(1))&&!qlt(Q(p.cap),x)?qa(qd(Q(p.R),x),qm(x,Q(p.m))):null,
  w:(x,p)=>W_r14logi2(qa(qd(Q(p.R),x),qm(x,Q(p.m))),[['the holding is left out',qd(Q(p.R),x)],['the trip cost is left out',qm(x,Q(p.m))],['the average stock is halved again',qa(qd(Q(p.R),x),qm(x,Q(p.m,2)))],['the cycle multiplies the trip and divides the holding',qa(qm(Q(p.R),x),qd(Q(p.m),x))]]),
  ln:(x,p,r)=>p.R+' ÷ '+qs(x)+' + '+p.m+' × '+qs(x)+' = '+r});
sd('14·logi2.counts','14·logi2','batches, orders and charges',()=>pick([pick([600,480,300,40,46,500,120,90]),pick([40,60,50,100]),pick([2,3,4,5,6,8,10])]));
//@st
const F_r14logi2=a=>a.p/a.q;
const V_r14logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||v.q>12||v.p>60000||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* common-cycle: days of the shared cycle to one product's run, its sales in a cycle over the rate it is made */
T('14·logi2.run','14·logi2','days','days','the common-cycle technique',
  q=>{ if(!(q.v.p>0)||F_r14logi2(q.v)>60) return null; const c=pk([[50,200],[30,150],[25,125],[40,160],[20,120],[30,90]].filter(([d,m])=>nice(qm(q.v,Q(d,m))))); return c?{d:c[0],m:c[1]}:null; },
  p=>'that is the common cycle of a line making several juices one at a time, each made once a cycle; one juice sells '+p.d+' bottles a day and is made at '+p.m+' a day: find the days its run takes each cycle',
  (p,x)=>qm(x,Q(p.d,p.m)),
  (p,x)=>V_r14logi2(qm(x,Q(p.d,p.m)),[[qm(x,Q(p.m,p.d)),'the rate made is divided by the sales'],[qm(x,Q(p.m-p.d,p.m)),'the build factor is used for the run'],[x,'the run is taken to fill the whole cycle'],[Q(p.d,p.m),'the cycle is left out']]));
//@src
S('14·logi2.s_cycle','14·logi2','days','a line’s common cycle',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' sets the common cycle of a bottling line at '+AT()+': every '+n+' days.'}; });
