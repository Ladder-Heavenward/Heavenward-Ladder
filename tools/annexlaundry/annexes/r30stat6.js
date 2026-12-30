/* 30·stat6 How Far Can an Average Stray? (probability, rung 30). Techniques: one-tail, one-hump, floor, bell-tail, stray-rate,
   miss-rate, settling-sum, edge. Numbers from the page: flour used 50 kg a day, width 10 kg, a store 20 kg above it, the bound
   100/(100 + 400) = 1/5 and the least shift u = σ²/a; at k widths 1/(1 + k²) against 1/k² for both tails; one hump cuts the
   spread-bound to four ninths past √(8/3) widths; rain 2 mm a day, width 6 mm, E Z² = 36 + 4 = 40, so a floor of 4/40 on rain at all;
   apples of average 150 g and width 20 g kept over 170 g average 150 + 20 × 1.525, φ(1)/T(1) as the page gives it; the run-long
   bound is the spread at the last day over a². Other spreads, stores and widths are made-up cases.
   No link: the stray-rate and miss-rate techniques run through logs that do not come out exact (I(0.6) about 0.0201, D about 0.0247);
   the edge √(2n ln ln n) is a root of a log of a log; the bell-tail bounds φ(z)(1/z − 1/z³) need φ, which holds e and π. */
//@nl
const W_r30stat6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* one-tail: at k widths above the average the chance is at most 1/(1 + k²) */
nl('30·stat6.onetail',{cite:'the one-tail technique',mk:()=>({}),
  say:(p,x,nm)=>'a reading has a known average and spread, and only running above the average matters; a line sits k spread widths above the average, with k = '+nm+'; give the one-tail bound on the chance of reaching the line',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(13))) return null; const v=qd(Q(1),qa(Q(1),qm(x,x))); return v.q<=12?v:null; },
  w:x=>{ const k2=qm(x,x); return W_r30stat6(qd(Q(1),qa(Q(1),k2)),[['the two-tail spread-bound 1/k² is used for one tail',qd(Q(1),k2)],['the two-tail bound is halved for one tail',qd(Q(1),qm(Q(2),k2))],['k is not squared',qd(Q(1),qa(Q(1),x))],['the chance of staying below the line is given',qd(k2,qa(Q(1),k2))]]); },
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(x)+'²) = '+r});
/* one-hump: past √(8/3) widths a single hump cuts the spread-bound to four ninths of itself */
nl('30·stat6.hump',{cite:'the one-hump technique',mk:()=>({}),
  say:(p,x,nm)=>'for a reading whose pattern has one hump, the spread-bound allows at most '+nm+' percent at some number of widths from the average, more than √(8/3) widths out; give the one-hump bound there, in percent',
  f:x=>qpos(x)&&qlt(x,Q(75,2))?qm(x,Q(4,9)):null,
  w:x=>W_r30stat6(qm(x,Q(4,9)),[['the hump is taken to add nothing',x],['the four ninths are turned over',qm(x,Q(9,4))],['the bound is cut by four ninths, not to four ninths',qm(x,Q(5,9))]]),
  ln:(x,p,r)=>'4/9 × '+qs(x)+' = '+r});
/* floor: for Z ≥ 0 the chance Z is above 0 is at least μ²/E Z², with E Z² the spread plus μ² */
nl('30·stat6.floor',{cite:'the floor technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a reading that is never below 0 has average '+p.m+' and spread '+nm+', its width squared; give the floor technique’s least chance that it is above 0',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(Q(p.m*p.m),qa(x,Q(p.m*p.m))); return v.q<=12?v:null; },
  w:(x,p)=>{ const m2=Q(p.m*p.m), v=qd(m2,qa(x,m2)); return W_r30stat6(v,[['the spread is used for the average square, μ² left out of it',qd(m2,x)],['the average is not squared on top',qd(Q(p.m),qa(x,m2))],['the chance of being 0 is given',qsub(Q(1),v)],['the average is put over the spread',qd(Q(p.m),x)]]); },
  ln:(x,p,r)=>'μ² ÷ E Z² = '+(p.m*p.m)+' ÷ ('+qs(x)+' + '+(p.m*p.m)+') = '+r});
/* settling-sum: the run-long bound, the spread of the total at the last day over a² */
nl('30·stat6.runlong',{cite:'the settling-sum technique',mk:()=>({a:pick([2,3,4])}),
  say:(p,x,nm)=>'a sum of separate random terms, each of average 0, has spread '+nm+' by a certain day; give the run-long bound on the chance that some running total up to that day strays '+p.a+' or more from 0',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(p.a*p.a)); return qlt(v,Q(1))?v:null; },
  w:(x,p)=>{ const v=qd(x,Q(p.a*p.a)); return W_r30stat6(v,[['the spread is divided by a, not a²',qd(x,Q(p.a))],['the chance of staying within is given',qsub(Q(1),v)],['the spread is squared again, as if it were a width',qd(qm(x,x),Q(p.a*p.a))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.a+'² = '+r});
sd('30·stat6.counts','30·stat6','widths, spreads and percents',()=>pick([pick([1,2,3,Q(1,2),Q(1,3)]),pick([1,2,3,9,18,27,36]),pick([9,18,20,25,27,36])]));
//@st
const OK_r30stat6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* one-tail: the spread width σ to the least shift u = σ²/a, for a store a kilograms above the average */
T('30·stat6.shift','30·stat6','kilograms','kilograms','the one-tail technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const a=pk([5,10,15,20,25,30,40].filter(a=>qf(q.v)<2*a&&OK_r30stat6(qd(qm(q.v,q.v),Q(a))))); return a?{a}:null; },
  p=>'that is the spread width of an amount used each day, with a store kept '+p.a+' kilograms above the average use; before squaring, the one-tail technique shifts by u = σ²/a, the shift that makes the bound least: find u in kilograms',
  (p,x)=>qd(qm(x,x),Q(p.a)),
  (p,x)=>V_r30stat6(qd(qm(x,x),Q(p.a)),[[x,'the shift is taken as one spread width'],[Q(p.a),'the shift is taken as the store’s margin itself'],[qd(Q(p.a*p.a),x),'the ratio is turned over, a²/σ']]));
/* bell-tail: a bell's width to how far above its average the part kept beyond one width averages, φ(1)/T(1) = 1.525 widths */
T('30·stat6.kept','30·stat6','grams','grams','the bell-tail technique',
  q=>OK_r30stat6(qm(q.v,Q(61,40)))&&qf(q.v)<=400?{}:null,
  ()=>'that is the width of a bell of weights, and only the items more than one width above the average are kept; the kept part averages φ(1)/T(1) = 0.2420/0.1587, about 1.525, widths above the average: find how far above the average the kept items average, in grams',
  (p,x)=>qm(x,Q(61,40)),
  (p,x)=>V_r30stat6(qm(x,Q(61,40)),[[x,'the kept items are taken to average right at the cut line'],[qm(x,Q(2)),'the far-out rule, a + 1/a, is used at one width'],[qm(x,Q(40,61)),'the ratio is turned over, T(1)/φ(1)']]));
//@src
S('30·stat6.s_flour','30·stat6','kilograms','the spread of daily flour use',()=>{ const n=pk([4,6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' looks over the flour used each day at '+AT()+': its spread width is '+n+' kilograms.'}; });
S('30·stat6.s_apple','30·stat6','grams','the width of apple weights',()=>{ const n=pk([20,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs apples at '+AT()+': their weights follow a bell of width '+n+' grams.'}; });
