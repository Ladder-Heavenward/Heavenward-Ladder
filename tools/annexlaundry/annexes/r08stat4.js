/* 8·stat4 How Far Out Is Too Far Out? (statistics, rung 8). Techniques: half-range, one-pass, cut-and-clip, median-miss, pair-average,
   bent-charge, gap-ratio, spread-distance, leaning-fence, heartbeat. Numbers only from the page: σ ≤ half the range (marks 0 to 10, at
   most 5); S grows by d²(1 − 1/k) (d = 3 at the 2nd reading: 4.5); cut one each end of seven leaves five; distance from the median in units
   of the median miss (−5.5 over 0.5 = −11); 5 values give 15 pair averages; a bend at 2 minutes, a charge growing by 4 a minute past it;
   gap 0.7 over range 0.9; the distance capped at (n − 1) ÷ √n; the swing as the root of the mean squared difference (6500 ÷ 4).
   Other values are made-up cases. Stations in minutes (waiting times) and millilitres (titration repeats), existing units.
   No link: the leaning-fence technique (its stretch is set with rung 17's powers, and the page gives it only as about 2.1). */
//@nl
const W3_r08stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one-pass: the running sum of squared misses grows by d²(1 − 1/k) at the k-th reading */
nl('8·stat4.pass',{cite:'the one-pass technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a logger keeps a running mean and a running sum of squared misses from it, and its reading number '+p.k+' misses the old running mean by '+nm+'; give how much the sum of squared misses grows',
  f:(x,p)=>qpos(x)?qm(qm(x,x),Q(p.k-1,p.k)):null,
  w:(x,p)=>W3_r08stat4(qm(qm(x,x),Q(p.k-1,p.k)),[['the miss is squared and the count left out',qm(x,x)],['the miss is not squared',qm(x,Q(p.k-1,p.k))],['the square is divided by the count, not multiplied by one less its share',qd(qm(x,x),Q(p.k))],['the new mean’s move is given, the miss over the count',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+'² × (1 − 1/'+p.k+') = '+r});
/* cut-and-clip: values left to average after cutting k from each end */
nl('8·stat4.cut',{cite:'the cut-and-clip technique',mk:()=>({k:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a sorted list of '+nm+' scores is cut by '+p.k+' at each end before averaging; give how many scores the cut mean averages',
  f:(x,p)=>{ const n=wh(x); return n>2*p.k+1&&n<=999?Q(n-2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat4(Q(n-2*p.k),[['the list is cut at one end only',n-p.k],['the list is clipped, which keeps every score, not cut',n],['the scores cut are counted, not those kept',2*p.k],['the cut is taken from the middle',n-2*p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − 2 × '+p.k+' = '+r});
/* median-miss: how far out a value is, its distance from the median over the median miss */
nl('8·stat4.medmiss',{cite:'the median-miss technique',mk:()=>({m:pick([Q(1,2),Q(1),Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'a score sits '+nm+' points from the median of its list, and the list’s median miss is '+qs(p.m)+' point'+(qe(p.m,Q(1))?'':'s')+'; give how far out the score is, in units of the median miss',
  f:(x,p)=>qpos(x)?qd(x,p.m):null,
  w:(x,p)=>W3_r08stat4(qd(x,p.m),[['the median miss is multiplied, not divided',qm(x,p.m)],['the distance is given in points',x],['the median miss is divided by the distance',qd(p.m,x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.m)+' = '+r});
/* pair-average: n values make n(n + 1) ÷ 2 pair averages, each value also paired with itself */
nl('8·stat4.pairs',{cite:'the pair-average technique',mk:()=>({}),
  say:(p,x,nm)=>'a list has '+nm+' values, and every value is averaged with every other and with itself; give how many pair averages there are',
  f:x=>{ const n=wh(x); return n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r08stat4(Q(n*(n+1)/2),[['the values are not paired with themselves',n*(n-1)/2],['each pair is counted twice, once each way',n*n],['each pair is counted both ways and with itself',n*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)+1)+' ÷ 2 = '+r});
/* bent-charge: a miss is charged its square up to the bend b, and past it the charge grows by 2b for each extra unit */
nl('8·stat4.bent',{cite:'the bent-charge technique',mk:()=>({b:pick([1,2,2,3])}),
  say:(p,x,nm)=>'a miss of '+nm+' minutes is charged its square up to a bend at '+p.b+' minute'+(p.b===1?'':'s')+', and past the bend the charge grows by '+2*p.b+' for each extra minute; give the charge',
  f:(x,p)=>qpos(x)?(qlt(Q(p.b),x)?qsub(qm(x,Q(2*p.b)),Q(p.b*p.b)):qm(x,x)):null,
  w:(x,p)=>{ const r=qlt(Q(p.b),x)?qsub(qm(x,Q(2*p.b)),Q(p.b*p.b)):qm(x,x); return W3_r08stat4(r,[['the miss is squared all the way',qm(x,x)],['the miss is charged its size',x],['past the bend the charge is taken to start again from 0',qlt(Q(p.b),x)?qm(qsub(x,Q(p.b)),Q(2*p.b)):null],['the square at the bend is counted with the size beyond',qlt(Q(p.b),x)?qa(Q(p.b*p.b),qsub(x,Q(p.b))):qm(x,Q(2*p.b))]]); },
  ln:(x,p,r)=>qlt(Q(p.b),x)?p.b+'² + '+2*p.b+' × ('+qs(x)+' − '+p.b+') = '+r:qs(x)+' is within the bend: '+qs(x)+'² = '+r});
/* spread-distance: with n readings the distance from the mean in units of s is at most (n − 1) ÷ √n */
nl('8·stat4.cap',{cite:'the spread-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'a set holds '+nm+' readings; give the most the far reading’s distance from the mean can be, in units of the sample spread',
  f:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return n>=4&&n<=144&&r*r===n?Q(n-1,r):null; },
  w:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return W3_r08stat4(Q(n-1,r),[['the count less one is divided by the count, not its root',Q(n-1,n)],['the root of the count is given',r],['the count less one is given',n-1],['the count is divided by its root less one',Q(n,r-1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ √'+qs(x)+' = '+(wh(x)-1)+' ÷ '+Math.round(Math.sqrt(wh(x)))+' = '+r});
/* heartbeat: the swing is the root of the mean squared difference between neighbours */
nl('8·stat4.swing',{cite:'the heartbeat technique',mk:()=>({}),
  say:(p,x,nm)=>'the squared differences between each gap between heartbeats and the one before have a mean of '+nm+'; give the beat-to-beat swing, in thousandths of a second',
  f:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return n>=4&&r*r===n?Q(r):null; },
  w:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return W3_r08stat4(Q(r),[['the mean square is given, not its root',n],['the mean square is halved, not rooted',Q(n,2)],['the root is doubled, as if both neighbours counted',2*r]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
sd('8·stat4.counts','8·stat4','list sizes, misses and mean squares',()=>pick([pick([5,7,9,16,25]),pick([3,4,6,8]),pick([Q(11,2),Q(3,2),Q(5,2)]),pick([400,900,1600,100])]));
//@st
const V3_r08stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* half-range: the range of a list of waits to the largest standard deviation it can have */
T('8·stat4.halfrange','8·stat4','minutes','minutes','the half-range technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=600&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the range of a list of waiting times, its greatest less its least; the standard deviation of any list is at most half its range: find the largest it can be, in minutes',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r08stat4(qd(x,Q(2)),[[x,'the whole range is taken as the bound'],[qd(x,Q(4)),'the half range is halved again'],[qm(x,Q(2)),'the range is doubled']]));
/* gap-ratio: the far reading's gap to its neighbour over the range of the set */
T('8·stat4.gapratio','8·stat4','millilitres','times','the gap-ratio technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([Q(9,10),Q(1),Q(2),Q(5,2),Q(4),Q(5),Q(10),Q(20)].filter(r=>qf(q.v)<qf(r)&&nice(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the gap between the most extreme of a set of repeat readings of one volume and its nearest neighbour, and the range of the set is '+qs(p.r)+' millilitre'+(qe(p.r,Q(1))?'':'s')+': find the gap ratio',
  (p,x)=>qd(x,p.r),
  (p,x)=>V3_r08stat4(qd(x,p.r),[[qd(p.r,x),'the range is divided by the gap'],[qd(x,qa(p.r,qn(x))),'the gap is divided by the rest of the range'],[qm(x,p.r),'the gap is multiplied by the range']]));
/* spread-distance: the far reading's distance from the mean in units of the sample spread */
T('8·stat4.sdist','8·stat4','millilitres','times','the spread-distance technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([Q(1,5),Q(1,4),Q(2,5),Q(1,2),Q(1)].filter(s=>nice(qd(q.v,s))&&qf(qd(q.v,s))<=50)); return s?{s}:null; },
  p=>'that is how far the most extreme of a set of repeat titration readings sits from their mean, and the sample spread of the set is '+qs(p.s)+' millilitre'+(qe(p.s,Q(1))?'':'s')+': find its distance in units of the spread',
  (p,x)=>qd(x,p.s),
  (p,x)=>V3_r08stat4(qd(x,p.s),[[qm(x,p.s),'the distance is multiplied by the spread'],[qd(p.s,x),'the spread is divided by the distance'],[qd(x,qm(p.s,p.s)),'the distance is divided by the spread squared']]));
//@src
S('8·stat4.s_waits','8·stat4','minutes','waiting times at a counter',()=>{ const n=pk([6,8,10,12,13,20]), w=pk(WHO); return {v:Q(n),story:w+' logs how long customers wait at a counter at '+AT()+': the longest wait is '+n+' minutes more than the shortest.'}; });
S('8·stat4.s_titre','8·stat4','millilitres','a titration set apart',()=>{ const n=pk([[7,10],[1,2],[3,5],[1,1],[3,2]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' titrates the same acid five times at '+AT()+', and the last reading sits '+(n[0]/n[1])+' millilitres from its nearest neighbour.'}; });
