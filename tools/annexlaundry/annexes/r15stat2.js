/* 15·stat2 Is the Lab Machine Still Right? (statistics, rung 15). Techniques: healthy-range, blank, run-rule, two-machine, scheme-score,
   time-share, bedside-index, running-excess, late-count. Numbers only from the page: 120 healthy adults, the lowest and highest three
   dropped (2.5% each end); blank mean 0.02 and spread 0.01, limit mean plus 3 spreads; control mean 100, spread 2, scores in spreads;
   acid below pH 4 for 80 minutes of 1,440; twitches 20 and 14, ratio 0.7 against 0.9; running excess S = max(0, S + excess − k), bar 20;
   registered shares one half, 0.8 and 0.95; diagnoses one half after one week, 0.3 after two. Other counts are made-up cases.
   No link: the two-machine technique takes medians of pair slopes, a list and not one number in hand; the scheme score is the same
   standard score as the run-rule link (its spread, 1.483 median misses, is no exact fraction). */
//@nl
const W_r15stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* healthy-range: the middle 95% of n sorted healthy results drops n ÷ 40 from each end */
nl('15·stat2.range',{cite:'the healthy-range technique',mk:()=>({}),
  say:(p,x,nm)=>'a laboratory sorts the results of '+nm+' healthy adults and keeps the middle 95%, from the 2.5th to the 97.5th percentile; give how many results it drops from each end',
  f:x=>{ const n=wh(x); return n&&n>=40&&n%40===0&&n<=4000?Q(n/40):null; },
  w:x=>{ const n=wh(x); return W_r15stat2(Q(n/40),[['the whole 5% outside is dropped from each end',n/20],['the results kept inside are given',n-n/20],['2.5 results are dropped from each end, whatever the count',Q(5,2)],['the two ends are counted together',n/20]]); },
  ln:(x,p,r)=>'2.5% of '+qs(x)+' = '+qs(x)+' ÷ 40 = '+r});
/* blank: the seeing limit is the blank's mean plus three of its spreads */
nl('15·stat2.blank',{cite:'the blank technique',mk:()=>({s:pick([1,2,3,Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'a sample with none of a drug in it, run many times, reads on average '+nm+' hundredths of the drug’s unit, with a spread of '+qs(Q(p.s))+(p.s===1?' hundredth;':' hundredths;')+' give the seeing limit, in hundredths',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(x,qm(Q(3),Q(p.s))):null,
  w:(x,p)=>W_r15stat2(qa(x,qm(Q(3),Q(p.s))),[['two spreads are added, the warning line of a chart',qa(x,qm(Q(2),Q(p.s)))],['one spread is added',qa(x,Q(p.s))],['the mean is tripled instead of the spread',qa(qm(Q(3),x),Q(p.s))],['the three spreads are taken as the limit, the mean left off',qm(Q(3),Q(p.s))]]),
  ln:(x,p,r)=>qs(x)+' + 3 × '+qs(Q(p.s))+' = '+r});
/* run-rule: a control result written as a standard score, its distance from the known mean in spreads */
nl('15·stat2.score',{cite:'the run-rule technique',mk:()=>({m:pick([100,50,200,80]),d:pick([2,3,4,5,6,8,9])}),
  say:(p,x,nm)=>'a control sample has known mean '+p.m+' and spread '+nm+', and one morning it reads '+(p.m+p.d)+'; give its score in spreads above the mean, the number set against the run rules',
  f:(x,p)=>qpos(x)&&qlt(Q(p.d,5),x)&&qlt(x,Q(100))?qd(Q(p.d),x):null,
  w:(x,p)=>W_r15stat2(qd(Q(p.d),x),[['the distance from the mean is not divided by the spread',Q(p.d)],['the distance is multiplied by the spread',qm(Q(p.d),x)],['the reading itself is divided by the spread, the mean not taken off',qd(Q(p.m+p.d),x)],['the spread is put over the distance',qd(x,Q(p.d))]]),
  ln:(x,p,r)=>'('+(p.m+p.d)+' − '+p.m+') ÷ '+qs(x)+' = '+r});
/* bedside-index: the fourth twitch over the first */
nl('15·stat2.twitch',{cite:'the bedside-index technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'four equal pulses at the wrist give a first twitch of strength '+nm+' and a fourth twitch '+p.k+' weaker; give the fourth over the first, the depth of the muscle block, to set against 0.9',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=60?qd(Q(n-p.k),Q(n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat2(qd(Q(n-p.k),Q(n)),[['the first is put over the fourth',qd(Q(n),Q(n-p.k))],['the loss is put over the first',qd(Q(p.k),Q(n))],['the loss is put over the fourth',qd(Q(p.k),Q(n-p.k))]]); },
  ln:(x,p,r)=>'T₄ ÷ T₁ = ('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' = '+r});
/* running-excess: S = max(0, S + excess − k), here with the sum staying above 0 */
nl('15·stat2.cusum',{cite:'the running-excess technique',mk:()=>({e:pick([4,7,9,12,14,13,8]),k:pick([2,3,5])}),
  say:(p,x,nm)=>'a running excess of weekly deaths stands at '+nm+'; this week’s observed count is '+p.e+' above the expected, and the allowance is '+p.k+'; give the running excess after this week',
  f:(x,p)=>{ const s=wh(x); return s&&s<=400&&p.e>p.k?Q(s+p.e-p.k):null; },
  w:(x,p)=>{ const s=wh(x); return W_r15stat2(Q(s+p.e-p.k),[['the allowance is forgotten',s+p.e],['the sum restarts from this week alone',p.e-p.k],['the allowance is added, not taken off',s+p.e+p.k]]); },
  ln:(x,p,r)=>'max(0, '+qs(x)+' + '+p.e+' − '+p.k+') = '+r});
/* late-count: a recent count over the share usually registered by now */
nl('15·stat2.late',{cite:'the late-count technique',mk:()=>pick([{s:Q(1,2),t:'the latest week, half registered by now'},{s:Q(4,5),t:'the week before, 80% registered by now'},{s:Q(19,20),t:'two weeks back, 95% registered by now'}]),
  say:(p,x,nm)=>'so far '+nm+' deaths are registered for '+p.t+'; give the estimated final count',
  f:(x,p)=>{ const n=wh(x); return n&&n<=800?qd(x,p.s):null; },
  w:(x,p)=>W_r15stat2(qd(x,p.s),[['the count so far is taken as final',x],['the count is multiplied by the share, not divided',qm(x,p.s)],['the share still to come is divided by',qd(x,qsub(Q(1),p.s))],['the count is doubled whatever the week',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* late-count, backwards: this week's diagnoses = ½ this week's catches + 0.3 of last week's */
nl('15·stat2.back',{cite:'the late-count technique',mk:()=>({a:pick([10,20,30,40])}),
  say:(p,x,nm)=>'half of a slow illness’s catches are diagnosed one week later and 0.3 two weeks later; week 1 had '+p.a+' catches, and week 2’s diagnoses are '+nm+'; give week 2’s catches',
  f:(x,p)=>{ const r=qm(qsub(x,Q(3*p.a,10)),Q(2)); return qpos(x)&&qpos(r)&&qlt(x,Q(500))?r:null; },
  w:(x,p)=>W_r15stat2(qm(qsub(x,Q(3*p.a,10)),Q(2)),[['week 1’s share is not taken off',qm(x,Q(2))],['the rest is halved, not doubled',qd(qsub(x,Q(3*p.a,10)),Q(2))],['the 0.3 is taken off week 1’s catches whole',qm(qsub(x,Q(p.a)),Q(2))]]),
  ln:(x,p,r)=>'I₂ = ('+qs(x)+' − 0.3 × '+p.a+') ÷ 0.5 = '+r});
sd('15·stat2.counts','15·stat2','counts of results, readings and deaths',()=>pick([pick([40,80,120,160,200]),pick([55,88,104,60,30]),pick([20,15,16,10,12]),pick([101,102,103,104,106])]));
//@st
const V_r15stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* time-share: minutes spent beyond a band in one day, to the share of the day as a percentage */
T('15·stat2.share','15·stat2','minutes','percent','the time-share technique',
  (q,c)=>{ const v=qm(q.v,Q(5,72)); return qf(q.v)<1440&&nice(v)&&qf(v)>=1/2?{}:null; },
  p=>'that is the time a monitored reading spent beyond its band in one day of 1,440 minutes, and the time share is the mean value of a function that is 1 in the band and 0 outside: find the share of the day, as a percentage',
  (p,x)=>qm(x,Q(5,72)),
  (p,x)=>V_r15stat2(qm(x,Q(5,72)),[[qd(x,Q(1440)),'the share is not made a percentage'],[qm(x,Q(5,3)),'the minutes are put over an hour, not a day'],[qd(x,Q(24)),'the minutes are put over the 24 hours, as if they were hours']]));
//@src
S('15·stat2.s_acid','15·stat2','minutes','a day of acid readings',()=>{ const n=pk([72,36,90,108,144,54]), w=pk(WHO); return {v:Q(n),story:w+' adds up a day of a gullet probe’s readings at '+AT()+': below pH 4 for '+n+' minutes.'}; });
