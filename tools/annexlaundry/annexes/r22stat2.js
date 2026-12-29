/* 22·stat2 Why Are Some Boxes Always Empty? (statistics, rung 22). Techniques: dry-share, shared-box, extra-zeros, spread-factor.
   The page's amounts are counts (slabs, drops, names, slots, pages, slips), so number links only, no stations.
   Numbers only from the page or said as cases: m(1 − 1/m)ⁿ empty boxes; the collector's wait m(1 + 1/2 + ⋯ + 1/m); the count of boxes
   holding k + 1 is the count holding k times λ over k + 1; mean (1 − π)λ and π = 1 − m/λ; variance = mean of λ + spread² of λ
   (rates 0.4 and 1.6 about 1.0 on the page), spread factor = variance over mean.
   Exact only where the page's forms stay rational: e to a power never is, so the dry share is taken from (1 − 1/m)ⁿ, and the first
   shared box (1.18√m) and the fixed-point fit of λ are left without a link. */
//@nl
const W3_r22stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r22stat2=v=>!!v&&v.p>0&&v.p<=999&&v.q>=1&&v.q<=12;
const H_r22stat2=m=>{ let s=Q(0); for(let k=1;k<=m;k++) s=qa(s,Q(1,k)); return s; };
/* dry-share: n throws into m boxes leave m(1 − 1/m)ⁿ empty on average */
nl('22·stat2.dry',{cite:'the dry-share technique',mk:()=>({n:pick([2,2,3])}),
  say:(p,x,nm)=>'things are thrown one at a time into '+nm+' boxes, each into a box chosen at random, every box alike and each throw apart, '+p.n+' throws in all; a box stays empty only if every throw misses it: give the expected number of empty boxes',
  f:(x,p)=>{ const m=wh(x); if(!(m>=3)||m>12) return null; const r=Q(Math.pow(m-1,p.n),Math.pow(m,p.n-1)); return OK_r22stat2(r)?r:null; },
  w:(x,p)=>{ const m=wh(x); return W3_r22stat2(Q(Math.pow(m-1,p.n),Math.pow(m,p.n-1)),[['the throws are taken not to overlap, so each fills a box of its own',m-p.n],['only one throw is counted',m-1],['the chance that one box takes every throw is given',Q(1,Math.pow(m,p.n-1))],['the share of boxes empty is given, not their count',Q(Math.pow(m-1,p.n),Math.pow(m,p.n))]]); },
  ln:(x,p,r)=>'m(1 − 1/m)ⁿ = '+qs(x)+' × ('+(wh(x)-1)+'/'+qs(x)+')'+(p.n===2?'²':'³')+' = '+r});
/* dry-share: the wait until every box holds something, m(1 + 1/2 + ⋯ + 1/m), the collector's wait */
nl('22·stat2.wait',{cite:'the dry-share technique',mk:()=>({}),
  say:(p,x,nm)=>'things are thrown at random into '+nm+' boxes, every box alike and each throw apart; give the expected number of throws until every box holds at least one, the collector’s wait',
  f:x=>{ const m=wh(x); return m>=2&&m<=6?qm(Q(m),H_r22stat2(m)):null; },
  w:x=>{ const m=wh(x), r=qm(Q(m),H_r22stat2(m)); return W3_r22stat2(r,[['each box is taken to need one throw',m],['the boxes are squared, as if each needed a full round',m*m],['the first term, the throw that fills the first box, is left out',qa(r,Q(-m))],['the sum is taken without multiplying by the boxes',H_r22stat2(m)]]); },
  ln:(x,p,r)=>qs(x)+' × (1 + 1/2 + ⋯ + 1/'+qs(x)+') = '+r});
/* shared-box: boxes holding exactly k + 1 = boxes holding k, times λ over k + 1 */
nl('22·stat2.next',{cite:'the shared-box technique',mk:()=>({lam:pick([Q(1),Q(2),Q(1,2),Q(3)]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'things are thrown at random into many boxes, '+qs(p.lam)+' a box on average, and the expected number of boxes holding exactly '+p.k+' is '+nm+'; give the expected number holding exactly '+(p.k+1),
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qd(p.lam,Q(p.k+1))); return OK_r22stat2(r)?r:null; },
  w:(x,p)=>W3_r22stat2(qm(x,qd(p.lam,Q(p.k+1))),[['the step divides by '+p.k+', not '+(p.k+1),qm(x,qd(p.lam,Q(p.k)))],['the expected value a box is left out of the step',qd(x,Q(p.k+1))],['the step multiplies by the expected value a box and divides by nothing',qm(x,p.lam)],['the count is multiplied by '+(p.k+1)+' instead of divided',qm(x,qm(p.lam,Q(p.k+1)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.lam)+' ÷ '+(p.k+1)+' = '+r});
/* extra-zeros: the mean of a never-or-sometimes count, (1 − π)λ */
nl('22·stat2.mean',{cite:'the extra-zeros technique',mk:()=>({pi:pick([Q(1,5),Q(1,4),Q(1,3),Q(1,2)])}),
  say:(p,x,nm)=>'a never-or-sometimes count is 0 for sure with chance '+qs(p.pi)+', and otherwise a rare count with expected value '+nm+'; give its mean',
  f:(x,p)=>qpos(x)?qm(qsub(Q(1),p.pi),x):null,
  w:(x,p)=>W3_r22stat2(qm(qsub(Q(1),p.pi),x),[['the never part is left out',x],['the chance of never is used in place of the chance of sometimes',qm(p.pi,x)],['the chance of never is taken off the rate',qsub(x,p.pi)],['the rate is divided by one less the chance of never',qd(x,qsub(Q(1),p.pi))]]),
  ln:(x,p,r)=>'(1 − '+qs(p.pi)+') × '+qs(x)+' = '+r});
/* extra-zeros: with λ fitted, the chance of never is π = 1 − m/λ */
nl('22·stat2.never',{cite:'the extra-zeros technique',mk:()=>({m:pick([Q(1,2),Q(3,4),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'a tally fitted as a never-or-sometimes count has mean '+qs(p.m)+' a unit, and its fitted rare-count rate is '+nm+'; give π, the chance of never',
  f:(x,p)=>qpos(x)&&qlt(p.m,x)?qsub(Q(1),qd(p.m,x)):null,
  w:(x,p)=>W3_r22stat2(qsub(Q(1),qd(p.m,x)),[['the “1 −” is left off, giving the chance of sometimes',qd(p.m,x)],['the mean is taken off the rate',qsub(x,p.m)],['π is taken as one less the mean, the rate left out',qsub(Q(1),p.m)],['the rate is divided by the mean, upside down',qd(x,p.m)]]),
  ln:(x,p,r)=>'π = 1 − m/λ = 1 − '+qs(p.m)+' ÷ '+qs(x)+' = '+r});
/* spread-factor: rates s below and above a mean rate, half each: variance = mean + s², factor = 1 + s²/mean */
nl('22·stat2.factor',{cite:'the spread-factor technique',mk:()=>({s:pick([Q(1,2),Q(1),Q(1,3),Q(2)])}),
  say:(p,x,nm)=>'units come from two kinds, half each, whose rare-count rates sit '+qs(p.s)+' below and '+qs(p.s)+' above a mean rate of '+nm+'; give the spread factor, the variance of the count over its mean',
  f:(x,p)=>{ if(!qpos(x)||!qlt(p.s,x)) return null; const r=qa(Q(1),qd(qm(p.s,p.s),x)); return OK_r22stat2(r)?r:null; },
  w:(x,p)=>W3_r22stat2(qa(Q(1),qd(qm(p.s,p.s),x)),[['the spread of the rate is not squared',qa(Q(1),qd(p.s,x))],['the variance is given, not divided by the mean',qa(x,qm(p.s,p.s))],['the count is taken as a plain rare count, factor 1',Q(1)],['the squared spread is added to 1 without dividing by the mean',qa(Q(1),qm(p.s,p.s))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.s)+'²) ÷ '+qs(x)+' = '+r});
sd('22·stat2.counts','22·stat2','box counts, rates and tallies',()=>pick([pick([3,4,5,6,8,10,12]),pick([2,3,4,5,6]),pick([Q(1,2),Q(3,2),1,2,3,4,5,6,12,24])]));
