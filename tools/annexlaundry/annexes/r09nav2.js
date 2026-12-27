/* 9·nav2 How Does a Clock Stay Right? (navigation, rung 9). Techniques: rate, seconds-length, cancel, cone, out-and-back, holdover.
   Numbers only from the page: 12 s fast, then 32 s fast 10 days on, +2.0 s a day; the length going with the square of the beat;
   a share of extra length slowing the beat by half, 86,400 s a day; steel 12 and brass 19 millionths a degree (zinc about 30 and copper
   about 17, textbook constants); pull times radius held at 36; stamps 130 ms out and 70 ms back, 1 ms at the server; a holdover clock
   100 ns off, 20 ns an hour fast, ageing 1 ns an hour every hour.
   Other errors, rates, beats, pulls, legs and ageing are made-up cases. No new units. All techniques linked. */
//@nl
const W_r09nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rate: two checks, a s fast and then x s fast d days later, give the rate in seconds a day */
nl('9·nav2.rate',{cite:'the rate technique',mk:()=>({a:pick([2,5,8,10,12,20]),d:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a clock checked against a better one is '+p.a+' s fast, and '+p.d+' days later it is '+nm+' s fast; give its rate in seconds a day',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)&&qlt(x,Q(1000))?qd(qsub(x,Q(p.a)),Q(p.d)):null,
  w:(x,p)=>W_r09nav2(qd(qsub(x,Q(p.a)),Q(p.d)),[['the first error is not taken off',qd(x,Q(p.d))],['the change is multiplied by the days',qm(qsub(x,Q(p.a)),Q(p.d))],['the change is not shared over the days',qsub(x,Q(p.a))],['the two errors are added, not taken one from the other',qd(qa(x,Q(p.a)),Q(p.d))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ '+p.d+' = '+r});
/* seconds-length: a beat changed by a factor x changes the length by x² */
nl('9·nav2.sq',{cite:'the seconds-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum’s beat is made '+nm+' times as long; give how many times as long the pendulum must be',
  f:x=>qpos(x)&&qlt(x,Q(31))?qm(x,x):null,
  w:x=>W_r09nav2(qm(x,x),[['the length is taken to go as the beat',x],['the square is taken as doubling',qm(x,Q(2))],['the beat is cubed',qm(qm(x,x),x)],['the square is turned upside down',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'length ratio = beat ratio² = ('+qs(x)+')² = '+r});
/* seconds-length: a rod too long by 1 part in n slows the beat by half that share: 86,400 ÷ (2n) seconds a day */
nl('9·nav2.slow',{cite:'the seconds-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum’s rod is too long by 1 part in '+nm+', which slows its beat by half that share; a day is 86,400 seconds: give the seconds it loses a day',
  f:x=>{ const n=wh(x); if(!n||n<50) return null; const v=qd(Q(43200),Q(n)); return v.q<=12&&v.p<=999?v:null; },
  w:x=>W_r09nav2(qd(Q(43200),x),[['the beat is taken to grow by the whole share',qd(Q(86400),x)],['the share is quartered, not halved',qd(Q(21600),x)],['the minutes in a day are used, not the seconds',qd(Q(720),x)]]),
  ln:(x,p,r)=>'86,400 ÷ (2 × '+qs(x)+') = '+r});
/* out-and-back: half the sum of the two legs' differences is the offset */
nl('9·nav2.offset',{cite:'the out-and-back technique',mk:()=>({b:pick([20,30,50,70,90,110])}),
  say:(p,x,nm)=>'a computer’s message out reaches a time server '+nm+' ms later by the difference of their stamps, and the server’s reply-stamp less the computer’s receive-stamp is '+p.b+' ms; give the offset, the server’s clock less the computer’s, in ms',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(qa(x,Q(p.b)),Q(2)):null,
  w:(x,p)=>W_r09nav2(qd(qa(x,Q(p.b)),Q(2)),[['the offset is read from the out leg alone',x],['the sum is not halved',qa(x,Q(p.b))],['the legs are taken one from the other, which gives the travel',qlt(Q(p.b),x)?qd(qsub(x,Q(p.b)),Q(2)):null],['the back leg alone is read',Q(p.b)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.b+') ÷ 2 = '+r});
sd('9·nav2.counts','9·nav2','clock errors, beats, rod shares and stamp legs',()=>pick([pick([20,26,32,40,50,62,74]),pick([2,3,4,Q(1,2),Q(3,2)]),pick([100,200,400,480,540,600,800,900,960]),pick([90,110,130,150,170])]));
//@st
const F_r09nav2=a=>a.p/a.q, qsub_r09nav2=(a,b)=>qa(a,qn(b));
const V_r09nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rate: days since the first check to the clock's error, first error plus rate times days */
T('9·nav2.err','9·nav2','days','seconds','the rate technique',
  (q,c)=>{ if(!nice(q.v)||F_r09nav2(q.v)>1000) return null; const cs=[]; for(const e of [5,10,12,20]) for(const [t,r] of [['2',Q(2)],['1.5',Q(3,2)],['0.5',Q(1,2)],['3',Q(3)],['1',Q(1)]]) if(nice(qa(Q(e),qm(q.v,r)))) cs.push({e,t,r}); return pk(cs)||null; },
  p=>'that is how many days have passed since a clock was checked against a radio time signal and found '+p.e+' s fast; it gains a steady '+p.t+' s a day: find how fast it is now, in seconds',
  (p,x)=>qa(Q(p.e),qm(x,p.r)),
  (p,x)=>V_r09nav2(qa(Q(p.e),qm(x,p.r)),[[qm(x,p.r),'the error on the day of the first check is left out'],[qa(Q(p.e),qm(qa(x,Q(1)),p.r)),'one day too many is counted'],[qsub_r09nav2(Q(p.e),qm(x,p.r)),'the gain is taken off the first error'],[qm(Q(p.e),x),'the first error is multiplied by the days']]));
/* seconds-length: a pendulum's metres to the length of one whose beat is k times as long, times k² */
T('9·nav2.len','9·nav2','metres','metres','the seconds-length technique',
  q=>{ const c=pk([['twice as long',Q(2)],['half as long',Q(1,2)],['three times as long',Q(3)],['a third as long',Q(1,3)],['one and a half times as long',Q(3,2)]].filter(([t,k])=>{ const v=qm(q.v,qm(k,k)); return nice(v)&&F_r09nav2(v)<=500; })); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is the length of a pendulum, and its length goes with the square of its beat; a second pendulum’s beat is '+p.t+': find its length in metres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r09nav2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the length is taken to go as the beat'],[qd(x,qm(p.k,p.k)),'the square is turned upside down'],[qm(x,qm(p.k,Q(2))),'the square is taken as doubling'],[qm(x,qm(qm(p.k,p.k),p.k)),'the beat is cubed']]));
/* cancel: a gridiron's working length to its steel length, L · g_other ÷ (g_other − g_steel) */
T('9·nav2.grid','9·nav2','metres','metres','the cancel technique',
  q=>{ const c=pk([['brass',19],['zinc',30],['copper',17]].filter(([n,g])=>{ const v=qm(q.v,Q(g,g-12)); return nice(v)&&F_r09nav2(v)<=100; })); return c?{n:c[0],g:c[1]}:null; },
  p=>'that is the working length of a gridiron pendulum, the difference of its steel rods hanging down and its '+p.n+' rods standing up; steel grows about 12 millionths of its length a degree and '+p.n+' about '+p.g+', and each length times its growth must match: find the steel length in metres',
  (p,x)=>qm(x,Q(p.g,p.g-12)),
  (p,x)=>V_r09nav2(qm(x,Q(p.g,p.g-12)),[[qm(x,Q(12,p.g-12)),'the '+p.n+' length is given, not the steel'],[x,'the steel is taken as the working length'],[qm(x,Q(p.g,12)),'the lengths are put in the ratio of the growths, not their difference'],[qm(x,Q(p.g+12,p.g-12)),'the growths are added below the line']]));
/* cone: a spring's pull to the radius the chain comes off at, pull times radius held at K */
T('9·nav2.cone','9·nav2','newtons','millimetres','the cone technique',
  (q,c)=>{ const K=pk([24,36,48,60,72,120,240,360,600,1200,2400].filter(K=>{ const v=qd(Q(K),q.v); return nice(v)&&F_r09nav2(v)>=1&&F_r09nav2(v)<=30; })); return K?{K}:null; },
  p=>'that is the pull of a watch’s spring on the fine chain round its cone; the chain comes off where the pull times the radius stays at '+p.K+' newton millimetres: find that radius in millimetres',
  (p,x)=>qd(Q(p.K),x),
  (p,x)=>V_r09nav2(qd(Q(p.K),x),[[qd(x,Q(p.K)),'the pull is put over the turning effect'],[qm(x,Q(p.K)),'the pull is multiplied, not divided'],[qd(Q(p.K),qm(x,Q(2))),'the radius is taken as half the width'],[qd(Q(2*p.K),x),'the width is given, not the radius']]));
/* out-and-back: the round trip's milliseconds to the delay, less the time held at the server */
T('9·nav2.delay','9·nav2','milliseconds','milliseconds','the out-and-back technique',
  q=>{ const h=pk([1,2,3,5,10].filter(h=>F_r09nav2(q.v)>h+1&&F_r09nav2(q.v)<=60000&&nice(qsub_r09nav2(q.v,Q(h))))); return h?{h}:null; },
  p=>'that is the round trip of a message to a time server and back, by the computer’s two stamps; the server’s own stamps show it held the message '+p.h+' ms: find the delay, the time spent travelling, in milliseconds',
  (p,x)=>qsub_r09nav2(x,Q(p.h)),
  (p,x)=>V_r09nav2(qsub_r09nav2(x,Q(p.h)),[[x,'the time at the server is left in'],[qd(qsub_r09nav2(x,Q(p.h)),Q(2)),'one way is given, not out and back'],[qa(x,Q(p.h)),'the time at the server is added'],[qd(x,Q(2)),'the round trip is halved and the server’s time kept']]),{par:1});
/* holdover: hours on its own to the clock's error, start + rate · t + ageing · t² ÷ 2, in nanoseconds */
T('9·nav2.hold','9·nav2','hours','nanoseconds','the holdover technique',
  (q,c)=>{ if(F_r09nav2(q.v)>120) return null; const cs=[]; for(const e of [0,50,100,200]) for(const r of [5,10,20]) for(const a of [1,2]){ const v=qa(qa(Q(e),qm(Q(r),q.v)),qm(Q(a,2),qm(q.v,q.v))); if(nice(v)&&F_r09nav2(v)<=60000) cs.push({e,r,a}); } return pk(cs)||null; },
  p=>'that is how long a clock runs on its own after its satellite signal is cut; it was then '+(p.e?p.e+' ns off and ':'')+'running '+p.r+' ns an hour fast, and its rate grows by '+p.a+' ns an hour every hour as it ages: find its error, in nanoseconds',
  (p,x)=>qa(qa(Q(p.e),qm(Q(p.r),x)),qm(Q(p.a,2),qm(x,x))),
  (p,x)=>{ const t2=qm(x,x); return V_r09nav2(qa(qa(Q(p.e),qm(Q(p.r),x)),qm(Q(p.a,2),t2)),[[qa(Q(p.e),qm(Q(p.r),x)),'the ageing is left out, as if the error grew in a straight line'],[qa(qa(Q(p.e),qm(Q(p.r),x)),qm(Q(p.a),t2)),'the half is left off the ageing'],[qa(qm(Q(p.r),x),qm(Q(p.a,2),t2)),'the starting error is left out'],[qa(Q(p.e),qm(qa(Q(p.r),qm(Q(p.a),x)),x)),'the last hour’s rate is used for every hour']]); });
//@src
S('9·nav2.s_days','9·nav2','days','days since a clock check',()=>{ const n=pk([5,10,15,20,21,30,31,40]), w=pk(WHO); return {v:Q(n),story:w+' last checked a sea clock against a radio time signal '+n+' days ago, at '+AT()+'.'}; });
S('9·nav2.s_storm','9·nav2','hours','a mast clock on its own',()=>{ const n=pk([2,4,6,8,10,12,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' looks after a phone mast at '+AT()+' whose clock lost its satellite signal in a storm for '+n+' hours.'}; });
S('9·nav2.s_trip','9·nav2','milliseconds','a message to a time server',()=>{ const n=pk([40,61,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+'’s computer at '+AT()+' stamps a message to a time server and its reply: '+n+' ms out and back by its own clock.'}; });
