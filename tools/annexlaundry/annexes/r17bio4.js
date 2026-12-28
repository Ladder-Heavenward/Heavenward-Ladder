/* 17·bio4 How Do Animals and People Weigh Up Rewards? (animals, rung 17). Techniques: surprise, sum, slowing, running-count, wait-cut,
   share, wait-removed, range-and-rank, crowd, weighted-sum. Numbers only from the page: a share 0.3 of the surprise, gap 0.7ⁿ;
   A = 40 and B = 10 presses; a pause of 10 s then 20 pecks at 2 a second; 2 s of grain 1 s later against 4 s of grain 5 s later,
   cut by one over one plus the wait; keys paying 40 and 20 an hour; waits from the start 45 s and 25 s, signals leaving 10 and 20 s;
   nerves 3 at 4 listeners and 6 at 64, crowd power 1/4; enjoyment 6, alternative 4, put in 3.
   The page’s amounts are scores, presses and pecks, with no unit that the web carries, so number links only.
   No link: sum’s blocking leaves a cue at 0, a verdict and not an amount, and two cues met together each head for a half;
   range-and-rank needs the whole set of items shown, which one number in hand cannot carry. */
//@nl
const W_r17bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const P_r17bio4=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* surprise: from 0, each trial moves the expectation a share a of the surprise, so after n trials it is 1 − (1 − a)ⁿ */
nl('17·bio4.surprise',{cite:'the surprise technique',mk:()=>({a:pick([Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'an expectation scored from 0 to 1 starts at 0, and after each pairing with food it moves a share '+qs(p.a)+' of the way to 1; give the expectation after '+nm+' pairings',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=4?qsub(Q(1),P_r17bio4(qsub(Q(1),p.a),n)):null; },
  w:(x,p)=>{ const n=wh(x), g=P_r17bio4(qsub(Q(1),p.a),n); return W_r17bio4(qsub(Q(1),g),[['the gap left is given, not the expectation',g],['every pairing is taken to add the same amount, the share',qlt(qm(x,p.a),Q(1))?qm(x,p.a):null],['the share is taken to the power instead of the gap',qsub(Q(1),P_r17bio4(p.a,n))],['only the first pairing is counted',p.a]]); },
  ln:(x,p,r)=>'1 − (1 − '+qs(p.a)+')^'+qs(x)+' = '+r});
/* slowing: responses during the signal over responses during and before it */
nl('17·bio4.slow',{cite:'the slowing technique',mk:()=>({b:pick([2,4,5,6,8,10,12,15,20])}),
  say:(p,x,nm)=>'a rat presses a lever '+nm+' times in the minute before a feared tone and '+p.b+' times in the minute of the tone; give the slowing ratio',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.b&&n<=999?qd(Q(p.b),qa(x,Q(p.b))):null; },
  w:(x,p)=>W_r17bio4(qd(Q(p.b),qa(x,Q(p.b))),[['the presses during the tone are set over those before it, with no sum',qd(Q(p.b),x)],['the presses before the tone are set over the sum',qd(x,qa(x,Q(p.b)))],['the difference is used, which makes fast pressers look more afraid',qsub(x,Q(p.b))]]),
  ln:(x,p,r)=>p.b+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
/* running-count: the average slope over a pause and a run */
nl('17·bio4.count',{cite:'the running-count technique',mk:()=>({s:pick([5,10,15,20,30]),r:pick([1,2,4])}),
  say:(p,x,nm)=>'a running count of pecks shows a flat pause of '+p.s+' s after each grain, then a run of '+nm+' pecks at '+p.r+' a second; give the average slope over one cycle, in pecks a second',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?qd(x,qa(Q(p.s),qd(x,Q(p.r)))):null; },
  w:(x,p)=>W_r17bio4(qd(x,qa(Q(p.s),qd(x,Q(p.r)))),[['the pause is left out, so the run’s slope is given',Q(p.r)],['the pecks are set over the pause alone',qd(x,Q(p.s))],['the run is taken to last one second a peck',qd(x,qa(Q(p.s),x))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.s+' + '+qs(x)+'/'+p.r+') = '+r});
/* wait-cut: a reward of A seconds of grain after a wait D is worth A/(1 + D), the constant 1 a second */
nl('17·bio4.cut',{cite:'the wait-cut technique',mk:()=>({a:pick([2,4,6,8,12])}),
  say:(p,x,nm)=>'a key gives '+p.a+' s of grain after a wait of '+nm+' s, and the reward is cut by one over one plus the wait, the constant 1 a second; give its value',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=60?qd(Q(p.a),qa(Q(1),x)):null; },
  w:(x,p)=>W_r17bio4(qd(Q(p.a),qa(Q(1),x)),[['the one is left out of the cut',qd(Q(p.a),x)],['the wait is taken off the reward',qsub(Q(p.a),x)],['the reward is taken as uncut',Q(p.a)],['the one is added after dividing',qa(Q(1),qd(Q(p.a),x))]]),
  ln:(x,p,r)=>p.a+' ÷ (1 + '+qs(x)+') = '+r});
/* share: pecks split between two keys in the share of the rewards they bring */
nl('17·bio4.match',{cite:'the share technique',mk:()=>pick([{l:40,r:20},{l:30,r:10},{l:20,r:40},{l:45,r:15},{l:20,r:30}]),
  say:(p,x,nm)=>'two keys pay grain at random times, the left about '+p.l+' times an hour and the right about '+p.r+', and a pigeon pecks '+nm+' times in all; give the pecks the share technique expects at the left key',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?qm(x,Q(p.l,p.l+p.r)):null; },
  w:(x,p)=>W_r17bio4(qm(x,Q(p.l,p.l+p.r)),[['the right key’s share is used',qm(x,Q(p.r,p.l+p.r))],['every peck is taken to go to the richer key',p.l>p.r?x:Q(0)],['the pecks are split evenly',qm(x,Q(1,2))],['the ratio of the rates is used as the share',qlt(Q(p.l,p.r),Q(1))?qm(x,Q(p.l,p.r)):null]]),
  ln:(x,p,r)=>qs(x)+' · '+p.l+'/('+p.l+' + '+p.r+') = '+r});
/* wait-removed: the left key's share, from the waits each signal removes, (T − t)/T, split in their ratio */
nl('17·bio4.removed',{cite:'the wait-removed technique',mk:()=>pick([{a:10,b:20},{a:5,b:10},{a:10,b:15}]),
  say:(p,x,nm)=>'from the start of a trial the average wait for grain is '+nm+' s; the left key’s light leaves '+p.a+' s to wait and the right key’s '+p.b+' s; give the left key’s share of the choices',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=200?qd(qsub(x,Q(p.a)),qsub(qm(x,Q(2)),Q(p.a+p.b))):null; },
  w:(x,p)=>W_r17bio4(qd(qsub(x,Q(p.a)),qsub(qm(x,Q(2)),Q(p.a+p.b))),[['the split is set by the delays alone',Q(p.b,p.a+p.b)],['the right key’s share is given',qd(qsub(x,Q(p.b)),qsub(qm(x,Q(2)),Q(p.a+p.b)))],['the wait removed is given, not the share of choices',qd(qsub(x,Q(p.a)),x)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ (('+qs(x)+' − '+p.a+') + ('+qs(x)+' − '+p.b+')) = '+r});
/* crowd: two readings, the audience grown m times and the nerves doubled, give the crowd power log 2 / log m */
nl('17·bio4.crowd',{cite:'the crowd technique',mk:()=>({}),
  say:(p,x,nm)=>'a performer’s nerves score doubles when the audience grows '+nm+' times; taking nerves as a constant times the audience to a power, give that crowd power',
  f:x=>{ const n=wh(x); if(!n||n<4||n>1024) return null; const k=Math.log2(n); return Number.isInteger(k)?Q(1,k):null; },
  w:x=>{ const k=Math.log2(wh(x)); return W_r17bio4(Q(1,k),[['the log ratio is turned upside down',Q(k)],['the nerves’ factor is set over the audience’s, with no logs',qd(Q(2),x)],['twice the crowd is taken as twice the pressure',Q(1)],['the log of the audience factor is halved, not set under log 2',Q(k,2)]]); },
  ln:(x,p,r)=>'t = log 2 ÷ log '+qs(x)+' = 1 ÷ '+Math.log2(wh(x))+' = '+r});
/* weighted-sum: holding score = enjoyment − best alternative + what was put in */
nl('17·bio4.hold',{cite:'the weighted-sum technique',mk:()=>({a:pick([2,3,4,5,6]),i:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a choir member scores enjoyment '+nm+' out of 10, the best other way to spend the evenings '+p.a+', and what would be lost by leaving, friends and learned parts, '+p.i+'; give the holding score',
  f:(x,p)=>{ const n=wh(x); if(!n||n>10) return null; const r=n-p.a+p.i; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio4(Q(n-p.a+p.i),[['what was put in is taken off, not added',n-p.a-p.i>0?Q(n-p.a-p.i):null],['the alternative is added, not taken off',Q(n+p.a+p.i)],['the alternative is left out',Q(n+p.i)]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.a+' + '+p.i+' = '+r});
sd('17·bio4.counts','17·bio4','counts of pecks, presses, trials and seconds',()=>pick([pick([1,2,3]),pick([20,30,40,60,90]),pick([4,8,16,64]),pick([25,45,30]),pick([5,6,7,8])]));
