/* 31·stat8 How Do You Fit Data That Won’t Lie Straight? (statistics, rung 31). Techniques: yes-or-no, power-ladder, steady-scale,
   log-count, tangent-step, percentile-line, local-line, bending-charge, sliding-fit, uneven-rhythm. Numbers from the page: slope
   0.95 kg a litre a day, a water gap of 2 litres a day, a plain gap of 3.05 kg against 1.15 at equal water; k kinds take k − 1
   columns; the ramp rule d ≈ 0.35t² from √d ≈ 0.59t; rare counts of average 4 and 100 have widths 2 and 10; lavender 48 visits in
   40 minutes and thyme 20, rates 1.2 and 0.5, ratio 2.4; fitted cells row total × column total ÷ n; the damped step
   (JᵀJ + λ)δ = Jᵀr; charges τu above and (τ − 1)u below, the nine-tenths line 5.6 + 4.2x minutes for x km; second differences
   f₍ₖ₊₁₎ − 2fₖ + f₍ₖ₋₁₎. Other slopes, totals, dampings and neighbours are cases.
   No link: the local-line weights (1 − (d/h)³)³ have denominators far past twelfths; the sliding-fit weights are over 35; the
   uneven-rhythm share of spread comes from whole least-squares fits of a cosine and a sine. */
//@nl
const W_r31stat8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31stat8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const SQ_r31stat8=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* yes-or-no: the gap at equal water is the plain gap less the slope times the gap in water */
nl('31·stat8.adjust',{cite:'the yes-or-no technique',mk:()=>({c:pick([Q(1,2),Q(3,4),Q(1),Q(1,4)]),d:pick([1,2,3])}),
  say:(p,x,nm)=>'plants in one house out-crop those in another by '+nm+' kilograms on average, but they were given '+p.d+' litre'+(p.d===1?'':'s')+' a day more water, and the fit’s slope on water is '+qs(p.c)+' kilograms for each litre a day; give the gap at equal water, the weight of the yes-or-no column',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qn(qm(p.c,Q(p.d)))); return r.p>0?G_r31stat8(r):null; },
  w:(x,p)=>W_r31stat8(qa(x,qn(qm(p.c,Q(p.d)))),[['the plain gap of the averages is taken as the house’s effect',x],['the water’s share is added, not taken off',qa(x,qm(p.c,Q(p.d)))],['the water’s share is given as the gap',qm(p.c,Q(p.d))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.c)+' · '+p.d+' = '+r});
/* yes-or-no: a trait of k kinds takes k − 1 columns beside the 1s */
nl('31·stat8.kinds',{cite:'the yes-or-no technique',mk:()=>({}),
  say:(p,x,nm)=>'a trait comes in '+nm+' kinds and enters a straight fit that already holds a column of 1s; give how many yes-or-no columns it takes',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=40?Q(k-1):null; },
  w:x=>{ const k=wh(x); return k?W_r31stat8(Q(k-1),[['one column is given to every kind, so they add up to the 1s',Q(k)],['one column numbers the kinds 1, 2, 3 and so on',Q(1)],['the 1s are counted among the columns too',Q(k+1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' kinds, one the base: '+qs(x)+' − 1 = '+r});
/* steady-scale: rare counts of average μ have width √μ, which the square-root scale steadies to ½ */
nl('31·stat8.root',{cite:'the steady-scale technique',mk:()=>({}),
  say:(p,x,nm)=>'rare counts at a feeder average '+nm+' visits an hour, and their spread equals their average; give their width on the raw scale, the size a plain fit must trust alike at every feeder',
  f:x=>{ const a=x.p>0?SQ_r31stat8(x.p):null, b=SQ_r31stat8(x.q); return a&&b&&x.p>=x.q&&x.p<=400*x.q?G_r31stat8(Q(a,b)):null; },
  w:x=>{ const a=x.p>0?SQ_r31stat8(x.p):null, b=SQ_r31stat8(x.q); return a&&b?W_r31stat8(Q(a,b),[['the spread is given as the width',x],['the width on the square-root scale is given',Q(1,2)],['the average is halved',qd(x,Q(2))]]):[]; },
  ln:(x,p,r)=>'width = √'+qs(x)+' = '+r});
/* log-count: a kind's rate is its total count over its total exposure */
nl('31·stat8.rate',{cite:'the log-count technique',mk:()=>({T:pick([20,30,40,60])}),
  say:(p,x,nm)=>'one kind of flower drew '+nm+' bee visits in watches adding to '+p.T+' minutes; with a yes-or-no column for the kind, the fit matches that total, so give the fitted rate a minute',
  f:(x,p)=>{ const n=wh(x); return n&&n<=600?G_r31stat8(Q(n,p.T)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31stat8(Q(n,p.T),[['the minutes are divided by the visits',Q(p.T,n)],['the exposure is left out',Q(n)],['each watch is taken as 10 minutes',Q(10*n,p.T)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' = '+r});
/* log-count: e to a yes-or-no weight is the ratio of rates */
nl('31·stat8.ratio',{cite:'the log-count technique',mk:()=>({b:pick([Q(1,2),Q(1,4),Q(1),Q(2)])}),
  say:(p,x,nm)=>'in a log-count fit one kind’s rate is '+nm+' a minute and the base kind’s '+qs(p.b)+' a minute; give e to the weight of the yes-or-no column',
  f:(x,p)=>x.p>0?G_r31stat8(qd(x,p.b)):null,
  w:(x,p)=>W_r31stat8(qd(x,p.b),[['the ratio is turned over',qd(p.b,x)],['the rates are subtracted, as on the plain scale',qa(x,qn(p.b))],['the rates are multiplied',qm(x,p.b)]]),
  ln:(x,p,r)=>'e^c = '+qs(x)+' ÷ '+qs(p.b)+' = '+r});
/* log-count: row and column weights alone fit row total × column total ÷ n */
nl('31·stat8.cell',{cite:'the log-count technique',mk:()=>pick([{c:20,n:40},{c:30,n:60},{c:10,n:50},{c:25,n:100},{c:12,n:48},{c:15,n:45}]),
  say:(p,x,nm)=>'a table of '+p.n+' counts is fitted with row and column weights only; a row holds '+nm+' of them and a column '+p.c+'; give the fitted count where they cross',
  f:(x,p)=>{ const r=wh(x); return r&&r<p.n?G_r31stat8(Q(r*p.c,p.n)):null; },
  w:(x,p)=>{ const r=wh(x); return r?W_r31stat8(Q(r*p.c,p.n),[['the totals are multiplied and not divided by n',Q(r*p.c)],['the two totals are averaged',Q(r+p.c,2)],['only the row’s share is given',Q(r,p.n)],['the totals are added and divided by n',Q(r+p.c,p.n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.c+' ÷ '+p.n+' = '+r});
/* tangent-step: one weight, the damped step δ = Jᵀr ÷ (JᵀJ + λ) */
nl('31·stat8.step',{cite:'the tangent-step technique',mk:()=>pick([{a:Q(2),l:Q(1,2)},{a:Q(3),l:Q(1)},{a:Q(4),l:Q(2)},{a:Q(2),l:Q(1)},{a:Q(1),l:Q(1,2)},{a:Q(5),l:Q(1)}]),
  say:(p,x,nm)=>'a curve with one weight is fitted by tangent steps; at the guess JᵀJ = '+qs(p.a)+' and Jᵀr = '+nm+', and the damping is λ = '+qs(p.l)+'; give the damped step δ',
  f:(x,p)=>x.p>0?G_r31stat8(qd(x,qa(p.a,p.l))):null,
  w:(x,p)=>W_r31stat8(qd(x,qa(p.a,p.l)),[['the damping is left out, a full tangent step',qd(x,p.a)],['JᵀJ is left out',qd(x,p.l)],['the damping is taken off, not added',qa(p.a,qn(p.l)).p>0?qd(x,qa(p.a,qn(p.l))):null],['the sum is multiplied, not divided',qm(x,qa(p.a,p.l))]]),
  ln:(x,p,r)=>'δ = '+qs(x)+' ÷ ('+qs(p.a)+' + '+qs(p.l)+') = '+r});
/* percentile-line: τ times a miss above, 1 − τ times a miss below */
nl('31·stat8.charge',{cite:'the percentile-line technique',mk:()=>({t:pick([Q(9,10),Q(3,4),Q(1,4),Q(1,10)]),up:pick([0,1])}),
  say:(p,x,nm)=>'a line is fitted through the τ = '+qs(p.t)+' percentile of delivery times, and a run sits '+nm+' minutes '+(p.up?'above':'below')+' it; give the charge on that miss',
  f:(x,p)=>x.p>0?G_r31stat8(qm(x,p.up?p.t:qa(Q(1),qn(p.t)))):null,
  w:(x,p)=>{ const a=qm(x,p.t), b=qm(x,qa(Q(1),qn(p.t))); return W_r31stat8(p.up?a:b,[['the miss is charged in full',x],['the charge for the other side is used',p.up?b:a],['the median’s charge of one half is used',qm(x,Q(1,2))]]); },
  ln:(x,p,r)=>(p.up?qs(p.t):'(1 − '+qs(p.t)+')')+' · '+qs(x)+' = '+r});
/* percentile-line: at the best line about a share τ of the points lie below */
nl('31·stat8.below',{cite:'the percentile-line technique',mk:()=>({t:pick([Q(1,2),Q(9,10),Q(3,4),Q(1,4),Q(4,5)])}),
  say:(p,x,nm)=>'a line through the τ = '+qs(p.t)+' percentile is fitted to '+nm+' points; give about how many lie below it',
  f:(x,p)=>{ const n=wh(x); const r=n?qm(Q(n),p.t):null; return r&&r.q===1&&n>=4&&n<=400?G_r31stat8(r):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31stat8(qm(Q(n),p.t),[['the share above is counted',qm(Q(n),qa(Q(1),qn(p.t)))],['half the points are taken, as for the median',Q(n,2)],['every point is taken to lie below',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(p.t)+' · '+qs(x)+' = '+r});
/* bending-charge: the second difference f₍ₖ₊₁₎ − 2fₖ + f₍ₖ₋₁₎ */
nl('31·stat8.bend',{cite:'the bending-charge technique',mk:()=>pick([{a:4,b:7},{a:5,b:6},{a:3,b:5},{a:6,b:9},{a:2,b:5},{a:4,b:4}]),
  say:(p,x,nm)=>'three neighbours of a smooth list read '+nm+', then '+p.a+', then '+p.b+'; give the second difference the bending charge squares',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(p.b-2*p.a)); return r.p>0?G_r31stat8(r):null; },
  w:(x,p)=>W_r31stat8(qa(x,Q(p.b-2*p.a)),[['the middle reading is taken off once, not twice',qa(x,Q(p.b-p.a))],['the middle reading is added',qa(x,Q(p.b+2*p.a))],['the outer two are averaged against the middle',qa(qd(qa(x,Q(p.b)),Q(2)),Q(-p.a))]]),
  ln:(x,p,r)=>p.b+' − 2 · '+p.a+' + '+qs(x)+' = '+r});
sd('31·stat8.counts','31·stat8','counts, kinds and totals',()=>pick([pick([4,9,16,25,36,100,Q(9,4),Q(25,4)]),pick([3,4,5,6]),pick([12,20,24,30,48]),pick([Q(3,2),Q(3),Q(6)])]));
//@st
const OK_r31stat8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const NI_r31stat8=v=>!!(v&&v.p>0&&v.q>=1&&nice(v)&&qf(v)<=999&&Math.abs(qf(v)*10-Math.round(qf(v)*10))<1e-9);
const V3_r31stat8=(ok,r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!ok(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* power-ladder: seconds rolled from rest to metres, by the ramp's rule d ≈ 0.35t² */
const W_r31stat8_ramp=(p,x)=>V3_r31stat8(OK_r31stat8,qm(Q(7,20),qm(x,x)),[[qm(Q(7,20),x),'the time is not squared'],[qm(Q(7,10),qm(x,x)),'the 0.35 is doubled, as for a fall from rest'],[qm(x,x),'the 0.35 is left out, so the time squared is given'],[qm(Q(59,100),x),'the line for the root of the distance is read as the distance']]);
T('31·stat8.ramp','31·stat8','seconds','metres','the power-ladder technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>12) return null; const r=qm(Q(7,20),qm(q.v,q.v)); return OK_r31stat8(r)&&nice(r)&&W_r31stat8_ramp({},q.v).length===3?{}:null; },
  ()=>'that is how long a ball has rolled from rest down a long ramp; on the power ladder the square root of the distance lay straight in time, √d ≈ 0.59t, so the ramp’s rule is d ≈ 0.35t²: find the distance in metres',
  (p,x)=>qm(Q(7,20),qm(x,x)),W_r31stat8_ramp);
/* percentile-line: kilometres to the minutes promised by the nine-tenths line 5.6 + 4.2x */
const W_r31stat8_run=(p,x)=>V3_r31stat8(NI_r31stat8,qa(Q(28,5),qm(x,Q(21,5))),[[qm(x,Q(21,5)),'the 5.6 is left out'],[qa(qm(x,Q(28,5)),Q(21,5)),'the two weights are swapped'],[qm(x,Q(49,5)),'the 5.6 is taken as minutes a kilometre too']]);
T('31·stat8.promise','31·stat8','kilometres','minutes','the percentile-line technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>20) return null; const r=qa(Q(28,5),qm(q.v,Q(21,5))); return NI_r31stat8(r)&&W_r31stat8_run({},q.v).length===3?{}:null; },
  ()=>'that is the length of a delivery run, and the line fitted through the nine-tenths percentile of past runs’ times is 5.6 + 4.2x minutes for x kilometres, so nine runs in ten finish within it: find the time to promise, in minutes',
  (p,x)=>qa(Q(28,5),qm(x,Q(21,5))),W_r31stat8_run,{par:1});
//@src
S('31·stat8.s_ramp','31·stat8','seconds','a ball on a ramp',()=>{ const n=pk([2,4,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' lets a ball roll from rest down a long ramp at '+AT()+' and marks where it is after '+n+' seconds.'}; });
S('31·stat8.s_run','31·stat8','kilometres','a delivery run',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' plans a delivery run from '+AT()+': '+n+' kilometres.'}; });
