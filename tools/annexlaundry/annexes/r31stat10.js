/* 31·stat10 How Much of the Wobble Comes From Each Source? (statistics, rung 31). Techniques: left-less-right, line-average, gauge-split,
   random-shift, equal-wobble. Numbers only from the page: Σd² = 34 over six flies, 34/5 = 6.8, less twice the measuring spread 1.0;
   lines 60, 24, 10, 2, σ²_mb = (10 − 2)/2, machines over crossing 6 not over repeats 30; gauge 0.6 + 0.2 + 0.6 = 1.4 of 7.9;
   heads 36 and 12, σ²_u = (36 − 12)/6 = 4, share 4/(4 + 12), 1 + (6 − 1)(0.25) = 2.25, 30/2.25 ≈ 13 bottles, pulled 500 + (24/36) × 6 = 504 g;
   ε = (1.21 + 4.12)²/(2(1.21² + 4.12²)), directions (2, 10) shrunk by ε. Other spreads, sizes and counts are made-up cases.
   All techniques linked. */
//@nl
const W3_r31stat10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* left-less-right: the spread of the signed differences, mean zero, Σd² ÷ (n − 1) */
nl('31·stat10.spread',{cite:'the left-less-right technique',mk:()=>({n:pick([4,5,6,7,9,11])}),
  say:(p,x,nm)=>'the left-less-right differences of '+p.n+' animals average zero and their squares add to '+nm+'; give the spread of the differences',
  f:(x,p)=>qpos(x)?qd(x,Q(p.n-1)):null,
  w:(x,p)=>W3_r31stat10(qd(x,Q(p.n-1)),[['the sum is divided by the count, not one less',qd(x,Q(p.n))],['the sum of squares is taken as the spread',x],['the sum is divided by two less than the count',qd(x,Q(p.n-2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.n+' − 1) = '+r});
/* left-less-right: the true wobble, the spread of the differences less twice the measuring spread */
nl('31·stat10.wobble',{cite:'the left-less-right technique',mk:()=>({m:pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'the left-less-right differences have spread '+nm+', and repeated readings of one side give a measuring spread of '+qs(p.m)+'; give the true wobble',
  f:(x,p)=>{ const r=qsub(x,qm(Q(2),p.m)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31stat10(qsub(x,qm(Q(2),p.m)),[['the measuring spread is taken off once, as if only one side were read',qsub(x,p.m)],['the ruler is not taken out at all',x],['twice the measuring spread is added',qa(x,qm(Q(2),p.m))]]),
  ln:(x,p,r)=>qs(x)+' − 2 × '+qs(p.m)+' = '+r});
/* line-average: a random part's spread from a line's average and the line just below it, over the readings sharing a level */
nl('31·stat10.part',{cite:'the line-average technique',mk:()=>({b:pick([2,4,6,8,10,12]),r:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a squares split has a line averaging '+nm+' and, below it, the line holding everything it holds except one random part, averaging '+p.b+'; '+p.r+' readings share each level of that part: give the part’s spread',
  f:(x,p)=>qlt(Q(p.b),x)?qd(qsub(x,Q(p.b)),Q(p.r)):null,
  w:(x,p)=>W3_r31stat10(qd(qsub(x,Q(p.b)),Q(p.r)),[['the line’s average is divided without the line below taken off',qd(x,Q(p.r))],['the difference is not divided by the readings that share a level',qsub(x,Q(p.b))],['the line below is added',qd(qa(x,Q(p.b)),Q(p.r))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ '+p.r+' = '+r});
/* line-average: the F for fixed machines with drawn batches, over the crossing line, not the repeats */
nl('31·stat10.F',{cite:'the line-average technique',mk:()=>({c:pick([5,6,8,10,12,15]),e:pick([1,2,3])}),
  say:(p,x,nm)=>'fixed machines are crossed with drawn batches; the machines line averages '+nm+', the crossing line '+p.c+' and the repeats line '+p.e+'; give the F for the machines',
  f:(x,p)=>qlt(Q(p.c),x)?qd(x,Q(p.c)):null,
  w:(x,p)=>W3_r31stat10(qd(x,Q(p.c)),[['the machines are tested over the repeats line',qd(x,Q(p.e))],['the crossing line is put over the machines',qd(Q(p.c),x)],['the crossing and repeats lines are added below',qd(x,Q(p.c+p.e))]]),
  ln:(x,p,r)=>'F = '+qs(x)+' ÷ '+p.c+' = '+r});
/* gauge-split: the gauge's whole spread, repeats plus inspectors plus their crossing with parts */
nl('31·stat10.gauge',{cite:'the gauge-split technique',mk:()=>({c:pick([Q(1,5),Q(1,2),Q(1),Q(2,5)]),i:pick([Q(3,5),Q(1),Q(1,2),Q(2)])}),
  say:(p,x,nm)=>'a gauge study solves the repeats’ spread as '+nm+', the part-by-inspector spread as '+qs(p.c)+' and the inspectors’ spread as '+qs(p.i)+'; give the gauge’s whole spread',
  f:(x,p)=>qpos(x)?qa(qa(x,p.c),p.i):null,
  w:(x,p)=>W3_r31stat10(qa(qa(x,p.c),p.i),[['only the repeats are counted, the gauge alone',x],['the inspectors are counted but not their crossing with the parts',qa(x,p.i)],['the three spreads are averaged',qd(qa(qa(x,p.c),p.i),Q(3))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.c)+' + '+qs(p.i)+' = '+r});
/* random-shift: the between share, σ²_u ÷ (σ²_u + σ²_e) */
nl('31·stat10.share',{cite:'the random-shift technique',mk:()=>({e:pick([2,3,4,6,8,12])}),
  say:(p,x,nm)=>'readings in clusters have a between-cluster spread of '+nm+' and a within spread of '+p.e+'; give the share of the whole spread that lies between clusters',
  f:(x,p)=>qpos(x)?qd(x,qa(x,Q(p.e))):null,
  w:(x,p)=>W3_r31stat10(qd(x,qa(x,Q(p.e))),[['the between spread is put over the within, not the whole',qd(x,Q(p.e))],['the within share is given',qd(Q(p.e),qa(x,Q(p.e)))],['the two are averaged',qd(qa(x,Q(p.e)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.e+') = '+r});
/* random-shift: how much clusters of m inflate the spread of an average, 1 + (m − 1) × share */
nl('31·stat10.inflate',{cite:'the random-shift technique',mk:()=>({m:pick([2,3,4,5,6,9,11])}),
  say:(p,x,nm)=>'readings come in clusters of '+p.m+', and the share of the spread between clusters is '+nm+'; give how much the clusters inflate the spread of an average',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qa(Q(1),qm(Q(p.m-1),x)):null,
  w:(x,p)=>W3_r31stat10(qa(Q(1),qm(Q(p.m-1),x)),[['the cluster size is used, not one less',qa(Q(1),qm(Q(p.m),x))],['the 1 is left off',qm(Q(p.m-1),x)],['the share itself is added to 1',qa(Q(1),x)]]),
  ln:(x,p,r)=>'1 + ('+p.m+' − 1) × '+qs(x)+' = '+r});
/* equal-wobble: ε from the two stretches of the spread grid of differences, (λ₁ + λ₂)² ÷ (2(λ₁² + λ₂²)) */
nl('31·stat10.eps',{cite:'the equal-wobble technique',mk:()=>({l:pick([1,2,3,4])}),
  say:(p,x,nm)=>'the spread grid of two right-angled differences of conditions has stretches '+nm+' and '+p.l+'; give ε, their sum squared over twice the sum of their squares',
  f:(x,p)=>qpos(x)&&!qe(x,Q(p.l))?qd(qm(qa(x,Q(p.l)),qa(x,Q(p.l))),qm(Q(2),qa(qm(x,x),Q(p.l*p.l)))):null,
  w:(x,p)=>{ const s=qa(x,Q(p.l)), q2=qa(qm(x,x),Q(p.l*p.l)); return W3_r31stat10(qd(qm(s,s),qm(Q(2),q2)),[['the 2, the number of differences, is left out',qd(qm(s,s),q2)],['the sum is not squared',qd(s,qm(Q(2),q2))],['the stretches are squared one by one above as well as below, so the cross term is lost',Q(1,2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.l+')² ÷ (2('+qs(x)+'² + '+p.l+'²)) = '+r});
/* equal-wobble: the lower direction count of F shrunk by ε */
nl('31·stat10.shrink',{cite:'the equal-wobble technique',mk:()=>({d:pick([6,8,10,12,15,20])}),
  say:(p,x,nm)=>'repeated readings give an F whose lower direction count is '+p.d+', and the spread grid of differences gives ε = '+nm+'; give the lower direction count to read the table with',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,Q(p.d)):null,
  w:(x,p)=>W3_r31stat10(qm(x,Q(p.d)),[['the count is divided by ε, which grows it',qd(Q(p.d),x)],['the count is left as it was, as if every difference wobbled alike',Q(p.d)],['ε is taken off the count',qsub(Q(p.d),x)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r});
sd('31·stat10.counts','31·stat10','sums of squares, spreads, stretches and shares',()=>pick([pick([12,24,30,34,36,40,60]),pick([3,4,5,6,8,10]),pick([Q(1,4),Q(1,5),Q(1,3),Q(1,2),Q(2,3),Q(3,4),Q(4,5)]),pick([Q(6,5),Q(7,5),Q(3,5),Q(1,2),2,6,7])]));
//@st
const EQ_r31stat10=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r31stat10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r31stat10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31stat10(v)||EQ_r31stat10(v,r)||o.some(z=>EQ_r31stat10(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* random-shift: a cluster's own average above the overall, in grams, to its estimated shift, pulled by the weight mσ²_u ÷ (mσ²_u + σ²_e) */
const C_r31stat10=[{m:6,u:4,e:12},{m:2,u:4,e:12},{m:3,u:4,e:12},{m:6,u:2,e:12},{m:4,u:3,e:12},{m:5,u:2,e:10}];
const W_r31stat10_p=(p,x)=>{ const w=Q(p.m*p.u,p.m*p.u+p.e); return V3_r31stat10(qm(x,w),[[x,'the cluster’s own average is taken as its shift, not pulled'],[qm(x,Q(p.e,p.m*p.u+p.e)),'the weight of the overall average is used for the cluster’s'],[qm(x,Q(p.u,p.u+p.e)),'the between share for one reading is used, leaving out the '+p.m+' readings'],[qm(x,Q(p.m*p.u,p.e)),'the weight is taken as between over within, not over the whole']]); };
T('31·stat10.pull','31·stat10','grams','grams','the random-shift technique',
  q=>{ const c=pk(C_r31stat10.filter(c=>{ const r=qm(q.v,Q(c.m*c.u,c.m*c.u+c.e)); return nice(r)&&OK_r31stat10(r)&&qf(q.v)<=60&&W_r31stat10_p(c,q.v).length===3; })); return c?Object.assign({},c):null; },
  p=>'that is how far one filling head’s '+p.m+' bottles average above the average of all heads; the heads’ random shifts have spread '+p.u+' and each bottle wobbles with spread '+p.e+', grams squared, so the head’s shift is that gap pulled toward zero by the weight '+p.m+' × '+p.u+' over '+p.m+' × '+p.u+' + '+p.e+': find the estimated shift in grams',
  (p,x)=>qm(x,Q(p.m*p.u,p.m*p.u+p.e)),W_r31stat10_p);
/* random-shift: readings in clusters of m to the separate readings they count as, n ÷ (1 + (m − 1) × share) */
const R_r31stat10=[{m:6,s:Q(1,4)},{m:5,s:Q(1,4)},{m:3,s:Q(1,2)},{m:4,s:Q(1,3)},{m:6,s:Q(1,5)},{m:2,s:Q(1,2)},{m:9,s:Q(1,4)}];
const W_r31stat10_c=(p,x)=>{ const k=qa(Q(1),qm(Q(p.m-1),p.s)); return V3_r31stat10(qd(x,k),[[qd(x,Q(p.m)),'each cluster is counted as one reading'],[qd(x,qa(Q(1),qm(Q(p.m),p.s))),'the cluster size is used, not one less'],[qm(x,k),'the readings are multiplied by the inflation, not divided'],[x,'the readings are counted as separate']]); };
T('31·stat10.count','31·stat10','readings','readings','the random-shift technique',
  (q,c)=>{ if(q.v.q!==1) return null; const o=pk(R_r31stat10.filter(o=>{ const r=qd(q.v,qa(Q(1),qm(Q(o.m-1),o.s))); return q.v.p%o.m===0&&r.q===1&&r.p>=2&&W_r31stat10_c(o,q.v).length===3; })); return o?Object.assign({},o):null; },
  p=>'those readings come in clusters of '+p.m+', one cluster to each machine, and '+qs(p.s)+' of their whole spread lies between clusters, so for an average they count as the readings over 1 + ('+p.m+' − 1) × '+qs(p.s)+': find how many separate readings they count as',
  (p,x)=>qd(x,qa(Q(1),qm(Q(p.m-1),p.s))),W_r31stat10_c);
//@src
S('31·stat10.s_head','31·stat10','grams','a filling head running heavy',()=>{ const n=pk([3,6,9,12,15,18]), w=pk(WHO); return {v:Q(n),story:w+' weighs the bottles from one filling head at '+AT()+': they average '+n+' grams above the line’s average.'}; });
S('31·stat10.s_bottles','31·stat10','readings','bottles weighed in clusters',()=>{ const n=pk([12,18,24,30,36,60,72]), w=pk(WHO); return {v:Q(n),story:w+' weighs bottles from several filling heads at '+AT()+': '+n+' readings in all.'}; });
