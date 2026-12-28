/* 9·stat3 How Can You Tell When Numbers Are Lying? (statistics, rung 9). Techniques: mean-back, rounding-score, reading-check, stretch,
   base, target, who-left.
   No amount with a unit that a station could carry (pence and boxes are only examples), so number links only, on the counts and
   figures the page works with. Numbers from the page: 28 ratings, a mean of 5.19; a band of 1,000 people, 350 at ages ending 0 or 5,
   score 175; sales of 50 and 55 on an axis from 45, stretch 10; a loaf at 100 then 110, up 10%; 40 started, 25 finished. Other
   sizes, bands, axes, rises and leavers are made-up cases.
   No link: the reading-check technique gives a flag, yes or no, not a number; the target technique is a list of questions. */
//@nl
const W_r09stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* mean-back: a mean of n whole scores multiplied back to the total, which must be whole */
nl('9·stat3.total',{cite:'the mean-back technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a report gives the mean of '+p.n+' whole-number ratings as '+nm+'; multiply back and give the total of the ratings, which must be whole',
  f:(x,p)=>{ if(!qpos(x)) return null; const t=qm(x,Q(p.n)); return t.q===1&&t.p>=p.n?t:null; },
  w:(x,p)=>W_r09stat3(qm(x,Q(p.n)),[['the mean is divided by the count',qd(x,Q(p.n))],['the count is added to the mean',qa(x,Q(p.n))],['one rating too few is counted',qm(x,Q(p.n-1))],['the mean is taken as the total',x]]),
  ln:(x,p,r)=>'total = mean × count = '+qs(x)+' × '+p.n+' = '+r});
/* rounding-score: the count at ages ending 0 or 5 over a fifth of the band's count, times 100 */
nl('9·stat3.round',{cite:'the rounding-score technique',mk:()=>({B:pick([400,500,800,1000,2000])}),
  say:(p,x,nm)=>'in a band of adult ages, '+p.B.toLocaleString('en-US')+' people in all, '+nm+' give an age ending in 0 or 5; give the headcount’s rounding score',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=p.B&&n*5<=999*p.B/100?qd(Q(500*n),Q(p.B)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09stat3(qd(Q(500*n),Q(p.B)),[['the count is taken over the whole band, not a fifth of it',qd(Q(100*n),Q(p.B))],['the times 100 is left off',qd(Q(5*n),Q(p.B))],['the band is divided by five twice',qd(Q(2500*n),Q(p.B))],['the count is taken as the score',x]]); },
  ln:(x,p,r)=>'score = '+qs(x)+' ÷ ('+p.B+' ÷ 5) × 100 = '+r});
/* stretch: a bar chart's axis starts at s; last year x and any rise: stretch = shown share ÷ data share = x ÷ (x − s) */
nl('9·stat3.stretch',{cite:'the stretch technique',mk:()=>({s:pick([10,20,30,40,45])}),
  say:(p,x,nm)=>'a bar chart shows last year’s sales of '+nm+' and this year’s rise on an axis that starts at '+p.s+'; give the chart’s stretch, the change it shows over the change in the data, each as a share of where it started',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.s),x)) return null; return qd(x,qsub(x,Q(p.s))); },
  w:(x,p)=>W_r09stat3(qd(x,qsub(x,Q(p.s))),[['the shares are divided the wrong way round',qd(qsub(x,Q(p.s)),x)],['the axis start is taken as the bar’s height',qd(x,Q(p.s))],['the chart is taken to be honest',Q(1)]]),
  ln:(x,p,r)=>'stretch = '+qs(x)+' ÷ ('+qs(x)+' − '+p.s+') = '+r});
/* base: a price that rose r% over the year to x: the base twelve months back, x × 100 ÷ (100 + r) */
nl('9·stat3.base',{cite:'the base technique',mk:()=>({r:pick([10,20,25,50])}),
  say:(p,x,nm)=>'a price is '+nm+' pence and is up '+p.r+'% on the same month a year before; give the base, the price twelve months back, in pence',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(100)),Q(100+p.r)):null,
  w:(x,p)=>W_r09stat3(qd(qm(x,Q(100)),Q(100+p.r)),[['the rise is taken off today’s price as a share of today’s price',qm(x,Q(100-p.r,100))],['the rise is added again',qm(x,Q(100+p.r,100))],['the per cent is taken off as pence',qsub(x,Q(p.r))]]),
  ln:(x,p,r)=>'base = '+qs(x)+' × 100 ÷ '+(100+p.r)+' = '+r});
/* who-left: x started and k left: the share counted at the end, (x − k) ÷ x */
nl('9·stat3.stayed',{cite:'the who-left technique',mk:()=>({k:pick([2,3,5,10,15])}),
  say:(p,x,nm)=>'a programme is started by '+nm+' children and '+p.k+' of them leave before the end; give the share counted at the end',
  f:(x,p)=>{ const n=wh(x); return n>p.k?qd(Q(n-p.k),x):null; },
  w:(x,p)=>W_r09stat3(qd(qsub(x,Q(p.k)),x),[['the share who left is given',qd(Q(p.k),x)],['the leavers are put over those who stayed',qd(Q(p.k),qsub(x,Q(p.k)))],['those who stayed are counted, not their share',qsub(x,Q(p.k))]]),
  ln:(x,p,r)=>'share = ('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' = '+r});
sd('9·stat3.counts','9·stat3','sample sizes, counts and prices',()=>pick([pick([20,25,40,50,60]),pick([100,110,120,150,200]),pick([150,200,350,300])]));
