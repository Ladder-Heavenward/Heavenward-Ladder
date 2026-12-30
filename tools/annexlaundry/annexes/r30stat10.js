/* 30·stat10 How Can a Small Sample Speak for the Whole? (sampling and surveys, rung 30). Techniques: pound-sampling, clean-sample,
   taint, three-risk, missing-check. Numbers from the page: the interval k = book total ÷ sample size, an item's chance its size over k,
   sure at k or more; a clean sample bounds the error by 3.00 intervals at a 5% risk (ln 20), 2.30 at 10% (ln 10), 4.74 and 6.30 for
   one and two hits; n = 3.00 × total ÷ T; taints (10 000 − 8000)/10 000 = 0.2 and (2000 − 1000)/2000 = 0.5, the likely error their
   sum times k, the bound k(3.00 + 1.74 t₁ + …); risk 0.05 = slip × firm × me; a check that misses with chance m needs a check chance of
   the saving over (1 − m) times the penalty (2000 over 0.9 × 20 000). The page's money is pounds; the links work in dollars, the web's
   money unit, since the technique is the same for any money. Other booked amounts, savings and miss shares are made-up cases.
   All techniques linked. */
//@nl
const W_r30stat10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* pound-sampling: an item's chance of being checked is its size over the interval, sure at the interval or more */
nl('30·stat10.pick',{cite:'the pound-sampling technique',mk:()=>({k:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a ledger is sampled by single dollars with an interval of '+p.k+' thousand dollars; give the chance that an item booked at '+nm+' thousand dollars is checked, its size over the interval, and sure if it is at least the interval',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qlt(x,Q(p.k))?qd(x,Q(p.k)):Q(1); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30stat10(qlt(x,Q(p.k))?qd(x,Q(p.k)):Q(1),[['the ratio is turned over',qd(Q(p.k),x)],['the item is given a chance of its size over twice the interval',qd(x,Q(2*p.k))],['each item is given the same chance, as when invoices are picked',Q(1,10)],['a large item is not taken as sure',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qlt(x,Q(p.k))?'chance = '+qs(x)+' ÷ '+p.k+' = '+r:qs(x)+' is at least '+p.k+', so the chance is '+r});
/* clean-sample: to bound the error by T at a 5% risk, take 3.00 times the book total over T */
nl('30·stat10.size',{cite:'the clean-sample technique',mk:()=>({}),
  say:(p,x,nm)=>'a ledger’s book total is '+nm+' times the largest error it may hold, and a clean sample is to bound the error at a 5% risk, where the factor is 3.00; give the sample size in dollars picked',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=333?Q(3*n):null; },
  w:x=>{ const n=wh(x); return W_r30stat10(Q(3*n),[['the factor is left out',x],['the total is divided by 3 instead',Q(n,3)],['the factor 2.30 for a 10% risk is used',Q(23*n,10)],['the factor 4.74 for one hit is used',Q(474*n,100)]]); },
  ln:(x,p,r)=>'n = 3.00 × '+qs(x)+' = '+r});
/* three-risk: the miss chance the sample may have is the agreed risk over the slip chance times the firm's miss chance */
nl('30·stat10.miss',{cite:'the three-risk technique',mk:()=>({}),
  say:(p,x,nm)=>'an error that matters is taken as sure to arise, the firm’s own checks miss a share '+nm+' of such errors, and the agreed risk of one going unseen is 1 in 20; give the chance of missing it that the sample may have',
  f:x=>{ if(!x||!(x.p>0)||qlt(Q(1),x)||!qlt(Q(1,20),x)) return null; const r=qd(Q(1,20),x); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r30stat10(qd(Q(1,20),x),[['the firm’s share multiplies the risk',qm(Q(1,20),x)],['the firm’s checks are ignored',Q(1,20)],['the share the firm catches is used',qsub(Q(1),x)],['the risk is divided by the share caught',qlt(x,Q(1))?qd(Q(1,20),qsub(Q(1),x)):null]]),
  ln:(x,p,r)=>'me = 0.05 ÷ (1 × '+qs(x)+') = '+r});
sd('30·stat10.counts','30·stat10','item sizes, ratios and miss shares',()=>pick([pick([2,3,4,5,9,10,15,20]),pick([Q(1,2),Q(1,4),Q(1,5),Q(1,10),Q(1,6)]),pick([3,4,5,7,8,9,11,12,16])]));
//@st
const OK_r30stat10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pound-sampling: book total to the interval, total over the sample size */
T('30·stat10.interval','30·stat10','dollars','dollars','the pound-sampling technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<500) return null; const n=pk([20,25,40,50,100,200].filter(n=>OK_r30stat10(qd(q.v,Q(n)))&&qf(q.v)/n>=10)); return n?{n}:null; },
  p=>'that is the book total of a ledger to be sampled by single dollars, every k-th dollar from a random start, for a sample of '+p.n+' dollars; the interval k is the book total over the sample size: find it in dollars',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r30stat10(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the total is multiplied by the sample size'],[qd(x,Q(10*p.n)),'a nought too many is put on the sample size'],[p.n%10===0?qd(x,Q(p.n/10)):null,'a nought is dropped from the sample size'],[qd(x,Q(2*p.n)),'the sample is counted twice']]));
/* clean-sample: the interval to the bound on the total error when no error is found, 3.00 intervals at a 5% risk */
T('30·stat10.clean','30·stat10','dollars','dollars','the clean-sample technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; return OK_r30stat10(qm(q.v,Q(3)))?{}:null; },
  ()=>'that is the interval of a dollar-by-dollar sample of a ledger that found no error at all; at a risk of 5% the total error can be no larger than 3.00 intervals, since e to the minus 3 is about 1 in 20: find that bound in dollars',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r30stat10(qm(x,Q(3)),[[x,'the bound is taken as one interval'],[qm(x,Q(23,10)),'the factor 2.30 for a 10% risk is used'],[qm(x,Q(237,50)),'the factor 4.74 for one error found is used'],[qd(x,Q(3)),'the interval is divided by 3.00']]));
/* taint: the interval to the likely error, the taint times the interval */
T('30·stat10.likely','30·stat10','dollars','dollars','the taint technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[10000,8000],[2000,1000],[500,400],[4000,3000],[800,600],[5000,4000]].filter(([b,r])=>OK_r30stat10(qm(q.v,Q(b-r,b)))&&qf(q.v)>b)); return m?{b:m[0],r:m[1]}:null; },
  p=>'that is the interval of a dollar-by-dollar sample in which one item was found wrong: booked at '+p.b.toLocaleString('en-US')+' dollars, it should be '+p.r.toLocaleString('en-US')+'; its taint is (booked − right) ÷ booked, and the likely error is the taint times the interval: find the likely error in dollars',
  (p,x)=>qm(x,Q(p.b-p.r,p.b)),
  (p,x)=>V_r30stat10(qm(x,Q(p.b-p.r,p.b)),[[Q(p.b-p.r),'the error found is taken as the error in the whole'],[qm(x,Q(p.b-p.r,p.r)),'the error is put over what is right, not what is booked'],[qm(x,Q(p.r,p.b)),'the right share is used, not the wrong share'],[qm(x,Q(p.b-p.r,p.b*10)),'the point is slipped one place']]));
/* taint: the interval to the bound with one error found, k(3.00 + 1.74 t) */
T('30·stat10.bound','30·stat10','dollars','dollars','the taint technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(1,5),'0.2'],[Q(1,4),'0.25']].filter(([t])=>OK_r30stat10(qm(q.v,qa(Q(3),qm(Q(87,50),t)))))); return m?{t:m[0],s:m[1]}:null; },
  p=>'that is the interval of a dollar-by-dollar sample that found one item wrong, with a taint of '+p.s+'; at a 5% risk the bound is the interval times 3.00 plus 1.74 times the taint, 1.74 being the rise from 3.00 to 4.74 for one hit: find the bound in dollars',
  (p,x)=>qm(x,qa(Q(3),qm(Q(87,50),p.t))),
  (p,x)=>V_r30stat10(qm(x,qa(Q(3),qm(Q(87,50),p.t))),[[qm(x,qa(Q(3),p.t)),'the taint is added without its step'],[qm(x,qa(Q(3),qm(Q(39,25),p.t))),'the second step, 1.56, is given to the largest taint'],[qm(x,Q(237,50)),'the full factor for one hit is used, as if the item were wholly wrong'],[qm(x,Q(3)),'the error found is left out of the bound']]));
/* missing-check: the penalty to the check chance that makes skipping not pay, saving over (1 − m) × penalty */
T('30·stat10.check','30·stat10','dollars','percent','the missing-check technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[500,Q(1,10),'0.1'],[1000,Q(1,10),'0.1'],[2000,Q(1,10),'0.1'],[1000,Q(1,5),'0.2'],[2000,Q(1,2),'0.5'],[500,Q(1,5),'0.2']].filter(([s,mm])=>{ const v=qd(Q(100*s),qm(q.v,qa(Q(1),qn(mm)))); return OK_r30stat10(v)&&qf(v)>=1&&qf(v)<=100; })); return m?{s:m[0],m:m[1],t:m[2]}:null; },
  p=>'that is what a branch loses from its bonus when a check finds it skipped its stock count; skipping saves '+p.s.toLocaleString('en-US')+' dollars, and a check misses a skip with chance '+p.t+'; the check chance that makes skipping not pay is the saving over (1 − the miss chance) times the loss: find it in percent',
  (p,x)=>qd(Q(100*p.s),qm(x,qa(Q(1),qn(p.m)))),
  (p,x)=>V_r30stat10(qd(Q(100*p.s),qm(x,qa(Q(1),qn(p.m)))),[[qd(Q(100*p.s),x),'the miss chance is left out'],[qd(Q(100*p.s),qm(x,p.m)),'the miss chance is used in place of the catch chance'],[qd(qm(Q(100*p.s),qa(Q(1),qn(p.m))),x),'the catch chance multiplies the saving']]));
//@src
S('30·stat10.s_ledger','30·stat10','dollars','a ledger’s book total',()=>{ const n=pk([20000,25000,40000,50000,60000]), w=pk(WHO); return {v:Q(n),story:w+' is handed a small firm’s sales ledger to audit at '+AT()+': it is booked at '+n.toLocaleString('en-US')+' dollars in all.'}; });
S('30·stat10.s_penalty','30·stat10','dollars','a branch’s penalty for a skipped count',()=>{ const n=pk([5000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' reads the head office rules at '+AT()+': a branch caught skipping its stock count loses '+n.toLocaleString('en-US')+' dollars from its bonus.'}; });
