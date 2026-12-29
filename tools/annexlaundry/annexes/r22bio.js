/* 22·bio How Do You Measure How Often Genes Change? (biology, rung 22). Techniques: empty-share, spread-of-counts, pile-up, price, ratchet.
   The page's amounts are counts (cultures, cells, divisions, changes, generations), so number links only, no stations or sources.
   Numbers from the page: 20 cultures, 11 empty; grown to 2 × 10⁸ cells; m ≈ 0.6 changes a culture, a rate of 3 a thousand million
   divisions; separate cultures: variance about 66 times the mean; samples of one culture: variance 10, mean 10; ΔM = 0.004 and
   ΔV = 0.0001 a generation, U ≥ 0.16, mean cut ≤ 0.025; U = 0.2, s = 0.02, U/s = 10 changes a cell at balance.
   No link: the price (mean fitness e^(−U)) and the ratchet (N e^(−U/s), e^(−n₀)) and the log in m = −ln P₀ come out only as powers
   and logs of e that are not exact rationals; the empty-share links take the share and the expected count m on either side of that log. */
//@nl
const W_r22bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* empty-share: the share of cultures with no mutant spot */
nl('22·bio.empty',{cite:'the empty-share technique',mk:()=>({n:pick([6,8,10,12])}),
  say:(p,x,nm)=>'of '+p.n+' small cultures grown alike and spread on dishes only a mutant can live on, '+nm+' grow no spot at all; give the share of cultures with no mutants, the zero term',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&k<p.n?Q(k,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return W_r22bio(Q(k,p.n),[['the dishes with spots are counted instead',Q(p.n-k,p.n)],['the empty dishes are set against the others, not against all',Q(k,p.n-k)],['the count of empty dishes is taken as the share',Q(k)]]); },
  ln:(x,p,r)=>'P₀ = '+qs(x)+' ÷ '+p.n+' = '+r});
/* empty-share: the mutation rate from the expected changes a culture, m, and the final count of cells */
nl('22·bio.rate',{cite:'the empty-share technique',mk:()=>({N:pick([1,2,4,5])}),
  say:(p,x,nm)=>'cultures grown to '+(p.N===1?'one hundred million cells':p.N+' hundred million cells')+' each carry on average '+nm+' changes, read from the empty share, and growing that far takes about as many divisions as cells; give the mutation rate in changes a thousand million divisions',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(10)),Q(p.N)):null,
  w:(x,p)=>W_r22bio(qd(qm(x,Q(10)),Q(p.N)),[['the rate is given a hundred million divisions, not a thousand million',qd(x,Q(p.N))],['the changes are multiplied by the cells, not divided',qd(qm(x,Q(p.N)),Q(10))],['the count of cells is left out',qm(x,Q(10))]]),
  ln:(x,p,r)=>'μ = m ÷ N = '+qs(x)+' ÷ ('+p.N+' × 10⁸) = '+r+' ÷ 10⁹, so '+r+' a thousand million divisions'});
/* spread-of-counts: variance over mean of mutant counts across separate cultures */
nl('22·bio.spread',{cite:'the spread-of-counts technique',mk:()=>({m:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'mutant counts across separate cultures have a mean of '+p.m+' and a variance of '+nm+'; give the variance over the mean, near 1 for changes the test causes and far above 1 for jackpots from changes during growth',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r22bio(qd(x,Q(p.m)),[['the mean is put over the variance',qd(Q(p.m),x)],['the mean is taken off the variance, not divided into it',qa(x,Q(-p.m))],['the variance is set against the square of the mean',qd(x,Q(p.m*p.m))]]),
  ln:(x,p,r)=>'variance ÷ mean = '+qs(x)+' ÷ '+p.m+' = '+r});
/* pile-up: the least rate of harmful changes, ΔM²/ΔV, with ΔM in thousandths and ΔV in millionths */
nl('22·bio.least',{cite:'the pile-up technique',mk:()=>({v:pick([4,9,10,16,20,25,50,100])}),
  say:(p,x,nm)=>'lines carried on with selection held off lose '+nm+' thousandths of their mean fitness a generation, and its variance among them rises by '+p.v+' millionths a generation; give the least rate of harmful changes a generation, ΔM² over ΔV',
  f:(x,p)=>qpos(x)?qd(qm(x,x),Q(p.v)):null,
  w:(x,p)=>W_r22bio(qd(qm(x,x),Q(p.v)),[['ΔV is put over ΔM², giving its inverse',qd(Q(p.v),qm(x,x))],['the fall is not squared',qd(x,Q(p.v))],['the bound is taken for the mean cut, ΔV over ΔM, in thousandths',qd(Q(p.v),x)]]),
  ln:(x,p,r)=>'U ≥ ΔM² ÷ ΔV = (0.001 × '+qs(x)+')² ÷ ('+p.v+' × 10⁻⁶) = '+r});
/* pile-up: the largest mean cut per change, ΔV/ΔM, in thousandths */
nl('22·bio.cut',{cite:'the pile-up technique',mk:()=>({v:pick([10,20,25,50,100])}),
  say:(p,x,nm)=>'lines carried on with selection held off lose '+nm+' thousandths of their mean fitness a generation, and its variance among them rises by '+p.v+' millionths a generation; give the largest mean cut in fitness a change can make, ΔV over ΔM, in thousandths',
  f:(x,p)=>qpos(x)?qd(Q(p.v),x):null,
  w:(x,p)=>W_r22bio(qd(Q(p.v),x),[['ΔM is put over ΔV',qd(x,Q(p.v))],['the rate bound ΔM² over ΔV is given instead',qd(qm(x,x),Q(p.v))],['the fall is squared under the variance',qd(Q(p.v),qm(x,x))]]),
  ln:(x,p,r)=>'s̄ ≤ ΔV ÷ ΔM = ('+p.v+' × 10⁻⁶) ÷ (0.001 × '+qs(x)+') = '+r+' thousandths'});
/* price: changes a cell carries at balance, U/s */
nl('22·bio.load',{cite:'the price technique',mk:()=>({k:pick([5,10,20,25,50,100])}),
  say:(p,x,nm)=>'in a population that breeds without mating, harmful changes arrive at '+nm+' a newborn on average, each cutting fitness by a share 1/'+p.k+'; give the changes each one carries on average at balance, U over s',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r22bio(qm(x,Q(p.k)),[['the rate is multiplied by the cut, not divided',qd(x,Q(p.k))],['the cut is put over the rate',qd(Q(1),qm(x,Q(p.k)))],['milder changes are taken not to pile up more, so the rate alone is given',x]]),
  ln:(x,p,r)=>'θ = U ÷ s = '+qs(x)+' ÷ (1/'+p.k+') = '+r});
sd('22·bio.counts','22·bio','counts of cultures, changes and losses',()=>pick([2,3,4,5,6,7,9,11,Q(3,5),Q(1,5),Q(2,5),Q(1,2)]));
