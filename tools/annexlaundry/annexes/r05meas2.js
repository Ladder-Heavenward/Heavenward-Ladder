/* 5·meas2 How Do Clocks Keep Time? (measuring instruments, rung 5). Techniques: sundial, water clock, pendulum, escapement, balance,
   quartz. Numbers only from the page: the shadow turns 15 degrees an hour, 4 minutes of time a degree; a pot of 36 cm draining in 6 hours,
   its levels the squares 36, 25, 16, 9, 4, 1, 0 and its falls 11, 9, 7, 5, 3, 1; a float rising 2 cm an hour (3 and 4 are made-up cases);
   a pendulum's length goes with the square of its beat, 994 mm for a beat of one second, 248 mm for half; 30 teeth, each going by in two
   beats of 1 s, turn the escape wheel once a minute; 28,800 beats an hour is 480 a minute, 8 a second; 2¹⁵ rings halved fifteen times give one tick;
   the quartz fork is fastest near 25 degrees and slows by a share going with the square of the gap.
   No link: the pendulum's regulation by shares of a day (30 over 86,400) and the quartz's millionths run past the fractions a number
   link may give. */
//@nl
const W_r05meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* water clock: a straight-sided pot whose level is the square of the hours it still has to run; the next hour's fall is 2h − 1 */
nl('5·meas2.fall',{cite:'the water clock technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight-sided pot drains through a small hole, its level in centimetres the square of the hours it still has to run, and it has '+nm+' hours still to run; give how many centimetres the level falls in the next hour',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r05meas2(Q(2*n-1),[['the level itself is given, not the fall',n*n],['the level is shared out in equal steps, one for each hour left',n],['the fall of the hour before is given',2*n+1],['the level after the hour is given',(n-1)*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+'² − '+(wh(x)-1)+'² = 2 · '+qs(x)+' − 1 = '+r});
/* escapement: each tooth of the escape wheel goes by in two beats, so a turn takes twice its teeth in beats of 1 second */
nl('5·meas2.escape',{cite:'the escapement technique',mk:()=>({}),
  say:(p,x,nm)=>'an escape wheel of '+nm+' teeth is let out by a pendulum beating once a second, one pallet at each beat; give how many seconds the wheel takes to make one turn',
  f:x=>{ const n=wh(x); return n!==null&&n>=10&&n<=99?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r05meas2(Q(2*n),[['one tooth is taken to go by at each swing',n],['two teeth are taken to go by at each swing',Q(n,2)],['each pallet is taken to need two beats',4*n]]); },
  ln:(x,p,r)=>qs(x)+' teeth × 2 beats of 1 s = '+r});
/* balance: beats a second to beats a minute (28,800 an hour is 480 a minute, 8 a second) */
nl('5·meas2.beats',{cite:'the balance technique',mk:()=>({}),
  say:(p,x,nm)=>'a watch’s balance makes '+nm+(x&&x.p===1&&x.q===1?' beat':' beats')+' a second; give how many beats it makes in a minute',
  f:x=>{ if(!qpos(x)) return null; const v=qm(x,Q(60)); return v.q===1&&v.p<=999?v:null; },
  w:x=>W_r05meas2(qm(x,Q(60)),[['the minute is taken as 100 seconds',qm(x,Q(100))],['each beat is taken as a swing there and back, so half as many',qm(x,Q(30))],['the beats are divided by 60, not multiplied',qd(x,Q(60))],['the minute is taken as 6 tens of seconds and the 10 forgotten',qm(x,Q(6))]]),
  ln:(x,p,r)=>qs(x)+' × 60 = '+r});
/* quartz: a chain of halving counters brings a ring rate of 2ⁿ to one tick a second */
nl('5·meas2.ring',{cite:'the quartz technique',mk:()=>({}),
  say:(p,x,nm)=>'a crystal’s ring rate is a power of two, and a chain of '+nm+' halving counters brings it down to one tick a second; give the ring rate, in rings a second',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r05meas2(Q(Math.pow(2,n)),[['the halvings are doubled, not two raised to their number',2*n],['the number of halvings is squared',n*n],['one halving too few is undone',Math.pow(2,n-1)],['one halving too many is undone',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* quartz: the slowing goes with the square of the gap from the best warmth, 25 degrees */
nl('5·meas2.sq',{cite:'the quartz technique',mk:()=>({}),
  say:(p,x,nm)=>'a quartz fork rings fastest at 25 degrees and slows by a share that goes with the square of the gap from there; its clock stands where it is '+nm+(x&&x.p===1&&x.q===1?' degree':' degrees')+': give the square degrees of the gap',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=24?Q((25-n)*(25-n)):null; },
  w:x=>{ const n=wh(x), g=25-n; return W_r05meas2(Q(g*g),[['the warmth itself is squared, not the gap',n*n],['the gap is doubled, not squared',2*g],['the gap is used as it is',g]]); },
  ln:(x,p,r)=>'(25 − '+qs(x)+')² = '+(25-wh(x))+'² = '+r});
sd('5·meas2.counts','5·meas2','hours, teeth, beats, halvings and warmths',()=>pick([pick([2,3,4,5,6]),pick([30,40,48,60]),pick([5,6,8,10]),pick([3,4,5,6,8]),pick([5,10,15,20])]));
//@st
const F_r05meas2=a=>a.p/a.q;
/* sundial: degrees the shadow has turned to minutes of time, 15 degrees an hour, so 4 minutes a degree */
T('5·meas2.sun','5·meas2','degrees of angle','minutes','the sundial technique',
  q=>nice(qm(q.v,Q(4)))&&F_r05meas2(q.v)<=360?{}:null,
  ()=>'the shadow on a sundial whose shadow edge points at the sky’s pole turns 15 degrees each hour, which is 4 minutes of time for each degree, and it turns that far: find the time passed in minutes',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>[[qd(x,Q(4)),'the degrees are divided by 4 instead of multiplied'],[qm(x,Q(15)),'the 15 degrees an hour is multiplied in'],[qd(x,Q(15)),'the hours are worked out and given as if they were minutes']]);
/* water clock: centimetres a float has risen in an inflow clock to hours, at k cm an hour */
T('5·meas2.float','5·meas2','centimetres','hours','the water clock technique',
  q=>{ const k=pk([2,2,3,4].filter(k=>nice(qd(q.v,Q(k)))&&F_r05meas2(q.v)<=120)); return k?{k}:null; },
  p=>'the float in the jar of an inflow clock, fed from a tank kept full by an overflow, rises a steady '+p.k+' cm an hour, and it rises that far: find the time passed in hours',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>[[qm(x,Q(p.k)),'the rise is multiplied by the rate'],[x,'each centimetre is taken as an hour'],[qd(qm(x,Q(60)),Q(p.k)),'the time is worked out in minutes and called hours']]);
/* pendulum: a pendulum's length to the length of one whose beat is k times as long, the length going with the square of the beat */
T('5·meas2.beat','5·meas2','millimetres','millimetres','the pendulum technique',
  (q,c)=>{ const k=pk([Q(2),Q(3),Q(1,2)].filter(k=>{ const v=qm(q.v,qm(k,k)); return nice(v)&&F_r05meas2(v)>=10&&F_r05meas2(v)<=20000; })); return k?{k}:null; },
  p=>'that is the length of a pendulum from its pivot to the middle of its weight, and the length goes with the square of the beat: find the length in millimetres of one whose beat is '+(p.k.q===2?'half as long':p.k.p===2?'twice as long':'three times as long'),
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>[[qm(x,p.k),'the length is taken to go with the beat itself'],[qm(x,qm(p.k,qm(p.k,p.k))),'the beat is cubed'],[qd(x,qm(p.k,p.k)),'the square is divided, as if a longer beat needed a shorter rod']]);
//@src
S('5·meas2.s_shadow','5·meas2','degrees of angle','a sundial’s shadow turning',()=>{ const n=pk([15,30,45,60,75,90,105]), w=pk(WHO); return {v:Q(n),story:w+' watches the shadow on a garden sundial at '+AT()+' turn through '+n+' degrees.'}; });
S('5·meas2.s_float','5·meas2','centimetres','a float rising in a water clock',()=>{ const n=pk([6,8,12,18,24]), w=pk(WHO); return {v:Q(n),story:w+' marks the float of a water clock at '+AT()+': it has risen '+n+' cm.'}; });
S('5·meas2.s_rod','5·meas2','millimetres','a pendulum’s length',()=>{ const n=pk([248,994,500,600]), w=pk(WHO); return {v:Q(n),story:w+' measures a clock’s pendulum at '+AT()+' from its pivot to the middle of its weight: '+n+' mm.'}; });
