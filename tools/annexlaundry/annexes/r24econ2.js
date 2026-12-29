/* 24·econ2 What Will Next Year Look Like if the Rule Stays the Same? (economics, rung 24). Techniques: spread, reserve, run-out,
   regime, re-plan, four-gap. Numbers only from the page: sales peak at the share (q − p)/(2q) (p = 0.03, q = 0.38 gives about 46 in
   100); a steady hazard μ with premium μS needs no reserve (0.002 × 100 000 = 200 a year), interest at δ = 0.04; the rate falls α years
   before the reserves would run out (10.2 − 2 = 8.2); expectations closing the gap at 0.5 a year, π^e = 6 − 4e^(−0.5t), so output
   above normal 0.5(6 − π^e) = 2e^(−0.5t), halved after 2 ln 2 years; the buying gap g = y − c − x (100 − 60 − 20 = 20). Other pulls,
   payouts, hazards, dates and shares are made-up cases, in dollars where money is meant.
   No link: the regime technique weighs rules and a checklist of yes-or-no tests, with no amount to carry; the making and working gaps
   need a cube root and a two-thirds power; the peak date ln(q/p)/(p + q) and the run-out date ln(M/D)/μ are not exact. */
//@nl
const W_r24econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* spread: the imitation pull as a multiple r of the outside pull; sales peak at the share (r − 1)/(2r) */
nl('24·econ2.peak',{cite:'the spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a new product spreads through a town with an imitation pull '+nm+' times its outside pull, so that F′ = (p + qF)(1 − F); give the share of households that have bought it when sales are highest',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.p<=100?qd(qsub(x,Q(1)),qm(x,Q(2))):null,
  w:x=>W_r24econ2(qd(qsub(x,Q(1)),qm(x,Q(2))),[['sales are taken to peak when half the town has one',Q(1,2)],['the 2 below is left out',qd(qsub(x,Q(1)),x)],['the outside pull’s own share of the pulls is given',qd(Q(1),qa(x,Q(1)))],['the share yet to buy at the peak is given',qd(qa(x,Q(1)),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'(q − p)/(2q) = ('+qs(x)+' − 1)/(2 × '+qs(x)+') = '+r});
/* run-out: the fixed rate falls α years before the reserves would run out */
nl('24·econ2.attack',{cite:'the run-out technique',mk:()=>({a:pick([1,2,3])}),
  say:(p,x,nm)=>'home lending growing at a steady rate would use up a fixed rate’s reserves in '+nm+' years if no one acted early, and the time by which slide-expectation scales the money people hold is '+p.a+(p.a===1?' year':' years')+'; give in how many years the fixed rate falls',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)&&x.p<=600?qsub(x,Q(p.a)):null,
  w:(x,p)=>W_r24econ2(qsub(x,Q(p.a)),[['the rate is taken to hold until the reserves are gone',x],['the time is added, as if traders waited',qa(x,Q(p.a))],['the time is taken off twice',qsub(x,Q(2*p.a))]]),
  ln:(x,p,r)=>'T = T₀ − α = '+qs(x)+' − '+p.a+' = '+r});
/* re-plan: inflation held at π from an expected 2; expectations close the gap at 0.5 a year, so after 2 ln k years output above normal is a(π − 2)/k */
nl('24·econ2.replan',{cite:'the re-plan technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(1,4)]),k:pick([2,4])}),
  say:(p,x,nm)=>'a bank holds inflation at '+nm+' a year where people had long expected 2, and output above normal is '+qs(p.a)+' times inflation less what is expected; expectations close the gap at a rate 0.5 a year, so the gap falls as e^(−0.5t): give output above normal after '+(p.k===2?'2 ln 2':'2 ln 4')+' years',
  f:(x,p)=>{ const n=wh(x); return n&&n>2&&n<=40?qd(qm(p.a,Q(n-2)),Q(p.k)):null; },
  w:(x,p)=>W_r24econ2(qd(qm(p.a,Q(x.p-2)),Q(p.k)),[['the fitted line of the old rule is used, as if expectations stayed at 2',qm(p.a,Q(x.p-2))],['the part of the gap already closed is used',qm(qm(p.a,Q(x.p-2)),Q(p.k-1,p.k))],['the slope is left out',Q(x.p-2,p.k)]]),
  ln:(x,p,r)=>qs(p.a)+' × ('+qs(x)+' − 2) × e^(−'+(p.k===2?'ln 2':'ln 4')+') = '+r});
sd('24·econ2.counts','24·econ2','pull ratios, years to run out and inflation rates',()=>pick([pick([2,3,4,5,6,9,11]),pick([6,8,10,12,15,20]),pick([4,6,8,10])]));
//@st
const SI_r24econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24econ2(v)&&qf(v)<=99999;
const V_r24econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* reserve: a payout to the level premium a year that needs no reserve under a steady hazard, μS */
T('24·econ2.premium','24·econ2','dollars','dollars','the reserve technique',
  q=>{ const m=pk([Q(2,1000),Q(6,1000),Q(1,100),Q(1,200),Q(1,1000),Q(1,50)].filter(m=>qf(q.v)>=1000&&qf(qm(q.v,m))>=10&&OK_r24econ2(qm(q.v,m)))); return m?{m}:null; },
  p=>'that is what a policy pays if the insured boat is lost, and the hazard of loss is a steady '+qs(p.m)+' a year; money in the pot earns 0.04 a year, and with the premium equal to the hazard times the payout no reserve need ever be held: find that premium a year, in dollars',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r24econ2(qm(x,p.m),[[qm(x,qa(p.m,Q(1,25))),'the interest is added to the hazard'],[qm(x,qm(p.m,Q(20))),'twenty years of cost are charged in one year'],[qd(x,Q(25)),'the interest alone is charged']]));
/* four-gap: output per head to the buying gap, government buying g = y − c − x */
T('24·econ2.buying','24·econ2','dollars','dollars','the four-gap technique',
  q=>{ const o=pk([[60,20],[55,25],[65,15],[50,20],[70,20],[60,15]].filter(([c,i])=>qf(q.v)>=100&&OK_r24econ2(qm(q.v,Q(100-c-i,100))))); return o?{c:o[0],i:o[1]}:null; },
  p=>'that is a country’s output per head in a year; spending per head is '+p.c+'% of it and investment '+p.i+'%, and the buying gap is government buying, the part of output neither spent nor invested: find it in dollars',
  (p,x)=>qm(x,Q(100-p.c-p.i,100)),
  (p,x)=>V_r24econ2(qm(x,Q(100-p.c-p.i,100)),[[qm(x,Q(100-p.c,100)),'investment is left in'],[qm(x,Q(p.c+p.i,100)),'spending and investment are given instead'],[qm(x,Q(p.i,100)),'investment is taken as the government’s buying'],[qm(x,Q(100-p.i,100)),'spending is left in']]));
//@src
S('24·econ2.s_policy','24·econ2','dollars','a boat policy’s payout',()=>{ const n=pk([20000,50000,80000,90000]), w=pk(WHO); return {v:Q(n),story:w+' insures a fishing boat at '+AT()+' for a payout of '+n.toLocaleString('en-US')+' dollars if it is lost.'}; });
