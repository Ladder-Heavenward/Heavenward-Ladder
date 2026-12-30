/* 33·stat4 What Can a Wandering Path Compute? (probability, rung 33). Techniques: rate-grid, closing, exit-point, tilt, reweighting,
   jump, square-root, wandering-width. No amount with a unit a walk could carry (rates a day, shares, spreads and prices without a fixed
   size), so number links only, plus a seed. Numbers only from the page: a settled list from πQ = 0; births b, crowding c for each
   ordered pair, at rest b/c; the counts' guess v = m; a wanderer leaves a ball of radius r in d directions after r²/d; a tilt by h
   multiplies a rare-arrival rate by eʰ (exact when h = ln 2 or ln 3); θ = (μ − r)/σ; jumps add λ E Y² = λ(average² + width²) to the
   yearly spread; the square-root rate settles with spread bσ²/(2a) (a = 0.5, b = 0.04, σ = 0.1 gives 4 ten-thousandths).
   Other rates and sizes are cases.
   No link: the wandering-width technique (its average over the life has (1 − e^(−κT))/(κT), never exact); the reweighting weight W and
   the tilt's old-average recovery need e to a non-log power. */
//@nl
const W_r33stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rate-grid: two states, left at rates a and b; πQ = 0 gives the settled share b/(a + b) of time in the first */
const SW_r33stat4=(x,p)=>{ const r=qd(Q(p.b),qa(x,Q(p.b))); return [r,W_r33stat4(r,[['the rate out of the first state is put on top',qd(x,qa(x,Q(p.b)))],['the two rates are divided, not shared out',qd(Q(p.b),x)],['the two states are taken to share the time evenly',Q(1,2)],['the rates are added and not divided',qa(x,Q(p.b))]])]; };
nl('33·stat4.settle',{cite:'the rate-grid technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a forgetful chain with two states leaves the first at rate '+nm+' a day and the second at rate '+p.b+' a day; the settled list solves πQ = 0: give the share of time spent in the first state',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const [r,w]=SW_r33stat4(x,p); return r.q<=12&&w.length===3?r:null; },
  w:(x,p)=>SW_r33stat4(x,p)[1],
  ln:(x,p,r)=>'π₁ = b/(a + b) = '+p.b+'/('+qs(x)+' + '+p.b+') = '+r});
/* closing: the counts' guess v = m closes m′ = bm − cm², at rest m = b/c; crowding at rate 1 in N for each ordered pair */
nl('33·stat4.rest',{cite:'the closing technique',mk:()=>({b:pick([Q(1,2),Q(1,4),Q(1,5),Q(1),Q(2)])}),
  say:(p,x,nm)=>'in a pond each fish is born at rate '+qs(p.b)+' a day, and crowding kills at rate 1 in '+nm+' a day for each ordered pair; close the mean statement by the counts’ guess, spread equal to average, and give the average count at rest, b/c',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qm(x,p.b); return W_r33stat4(r,[['each pair is counted once, not in both orders',qm(r,Q(2))],['the birth rate is left out',x],['the birth rate divides instead of multiplying',qd(x,p.b)],['one fish is taken off for the pairs',qsub(r,Q(1))]]).length===3?r:null; },
  w:(x,p)=>{ const r=qm(x,p.b); return W_r33stat4(r,[['each pair is counted once, not in both orders',qm(r,Q(2))],['the birth rate is left out',x],['the birth rate divides instead of multiplying',qd(x,p.b)],['one fish is taken off for the pairs',qsub(r,Q(1))]]); },
  ln:(x,p,r)=>'m = b/c = '+qs(p.b)+' × '+qs(x)+' = '+r});
/* closing: under the counts' guess the spread equals the average, so E n² = v + m² = m + m² */
nl('33·stat4.square',{cite:'the closing technique',mk:()=>({}),
  say:(p,x,nm)=>'a population’s average count is '+nm+', and its chain of averages is closed by the counts’ guess, spread equal to average; give the average of n², the spread plus the average squared',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qa(x,qm(x,x)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r33stat4(qa(x,qm(x,x)),[['the spread is left out',qm(x,x)],['the spread is taken as the average squared',qm(Q(2),qm(x,x))],['the average is not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'E n² = v + m² = '+qs(x)+' + '+qs(x)+'² = '+r});
/* exit-point: a wanderer leaves a ball of radius r in d directions after an average time r²/d */
nl('33·stat4.exit',{cite:'the exit-point technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a wanderer starts at the centre of a ball of radius '+nm+' in '+p.d+' direction'+(p.d===1?'':'s')+'; with ½Δu = −1 inside and u = 0 on the edge, u is the average time it takes to leave: give that time, r²/d',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(x,x),Q(p.d)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r33stat4(qd(qm(x,x),Q(p.d)),[['the radius is not squared',qd(x,Q(p.d))],['the directions multiply instead of divide',qm(qm(x,x),Q(p.d))],['the half in ½Δu is counted twice',qd(qm(x,x),Q(2*p.d))],['the directions are left out',qm(x,x)]]),
  ln:(x,p,r)=>'E τ = r²/d = '+qs(x)+'²/'+p.d+' = '+r});
/* tilt: a rare-arrival count of rate λ tilted by h has rate λeʰ; h = ln k makes it k times */
nl('33·stat4.tilt',{cite:'the tilt technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'claims arrive as a rare-arrival count of rate '+nm+' a year, and the law is tilted by h = ln '+p.k+', weighting each outcome by eʰˣ over M(h); give the tilted rate, λeʰ',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r33stat4(qm(x,Q(p.k)),[['eʰ is squared',qm(x,Q(p.k*p.k))],['the tilt is taken downward, dividing the rate',qd(x,Q(p.k))],['eʰ is added to the rate',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>'λeʰ = '+qs(x)+' × e^(ln '+p.k+') = '+qs(x)+' × '+p.k+' = '+r});
/* reweighting: the drift to take away is θ = (μ − r)/σ, all in hundredths a year */
nl('33·stat4.theta',{cite:'the reweighting technique',mk:()=>({r:pick([2,3,4,5]),s:pick([5,10,20,25])}),
  say:(p,x,nm)=>'a share grows on average at '+nm+' hundredths a year, the bank pays '+p.r+' hundredths a year, and the share’s width is '+p.s+' hundredths a year; give the drift θ = (μ − r)/σ that the weight W takes away',
  f:(x,p)=>{ if(!x||!(x.p>0)||!qlt(Q(p.r),x)||qlt(Q(100),x)) return null; const r=qd(qsub(x,Q(p.r)),Q(p.s)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r33stat4(qd(qsub(x,Q(p.r)),Q(p.s)),[['the bank rate is not taken off',qd(x,Q(p.s))],['the bank rate is added',qd(qa(x,Q(p.r)),Q(p.s))],['the ratio is turned over',qd(Q(p.s),qsub(x,Q(p.r)))],['the width is left out',qsub(x,Q(p.r))]]),
  ln:(x,p,r)=>'θ = ('+qs(x)+' − '+p.r+')/'+p.s+' = '+r});
/* jump: jumps at rate λ, each a bell of average a and width s, add λ E Y² = λ(a² + s²) to the yearly spread (in ten-thousandths) */
nl('33·stat4.jumps',{cite:'the jump technique',mk:()=>pick([{a:5,s:10},{a:3,s:4},{a:6,s:8},{a:2,s:4},{a:1,s:2}]),
  say:(p,x,nm)=>'a share’s log jumps at rare arrivals of rate '+nm+' a year, each jump a bell of average '+p.a+' hundredths downward and width '+p.s+' hundredths; give, in ten-thousandths, what the jumps add to the yearly spread, λ E Y²',
  f:(x,p)=>{ if(!x||!(x.p>0)||qlt(Q(12),x)) return null; const r=qm(x,Q(p.a*p.a+p.s*p.s)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r33stat4(qm(x,Q(p.a*p.a+p.s*p.s)),[['the average and width are added before squaring',qm(x,Q((p.a+p.s)*(p.a+p.s)))],['the average jump is left out',qm(x,Q(p.s*p.s))],['the width is left out',qm(x,Q(p.a*p.a))],['the rate is left out',Q(p.a*p.a+p.s*p.s)]]),
  ln:(x,p,r)=>'λ(a² + s²) = '+qs(x)+' × ('+p.a+'² + '+p.s+'²) = '+r});
/* square-root: the rate settles with spread bσ²/(2a); σ and b in hundredths, the spread in ten-thousandths */
nl('33·stat4.spread',{cite:'the square-root technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(2)]),b:pick([2,4,5,8])}),
  say:(p,x,nm)=>'a short rate is pulled to b = '+p.b+' hundredths at speed a = '+qs(p.a)+' a year, with width σ√r, σ = '+nm+' hundredths; give, in ten-thousandths, the spread it settles with, bσ²/(2a)',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(Q(p.b),qm(x,x)),qm(Q(200),p.a)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r33stat4(qd(qm(Q(p.b),qm(x,x)),qm(Q(200),p.a)),[['σ is not squared',qd(qm(Q(p.b),qm(x,Q(100))),qm(Q(200),p.a))],['the 2 below is left out',qd(qm(Q(p.b),qm(x,x)),qm(Q(100),p.a))],['the speed a is left out',qd(qm(Q(p.b),qm(x,x)),Q(200))],['the speed multiplies',qd(qm(qm(Q(p.b),qm(x,x)),p.a),Q(200))]]),
  ln:(x,p,r)=>'bσ²/(2a) = '+p.b+' × '+qs(x)+'² ÷ (2 × '+qs(p.a)+'), in ten-thousandths = '+r});
sd('33·stat4.rates','33·stat4','rates, radii and counts',()=>pick([pick([1,2,3,4,5,6]),pick([10,20,40,100,500]),pick([7,8,9,10,12,14]),Q(1,2)]));
