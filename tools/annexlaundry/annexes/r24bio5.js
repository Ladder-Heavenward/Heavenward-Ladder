/* 24·bio5 Why Does Risk Climb With Age? (biology, rung 24). Techniques: doubling-rate, meeting-lines, loss-log, key-stage.
   Numbers only from the page: a death rate of 0.001 a year at 30 doubling every eight years to 0.064 at 78; lines that meet: years from
   the start age to the meeting = the drop in log start over the rise in slope (2.08/0.032 = 65, so X = 95); losses in logs to base ten,
   k = log(in/out), adding to the year's total (0.70 + 0.12 + 0.48 = 1.30; 1 cuts the count tenfold); slopes of each stage's k on K add to
   1 (1.78 − 0.01 − 0.78). Other rates, counts and slopes dealt are made-up cases.
   No link: survivors e^(−(μ₀/b)(e^(b(x − x₀)) − 1)) and the doubling time ln 2/b are not exact (the doubling is dealt in whole doubling
   times instead); the best-line slopes themselves need a table's spreads, not one number. */
//@nl
const U_r24bio5=v=>typeof v==='number'?Q(v):v;
const W_r24bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||q.p===0||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24bio5=x=>!!x&&x.p>0&&x.q>=1;
/* doubling-rate: a death rate a thousand at 30, doubling every D years, at an age k doublings on */
nl('24·bio5.rate',{cite:'the doubling-rate technique',mk:()=>{ const D=pick([8,10]), k=pick([2,3,4,5]); return {D,k}; },
  say:(p,x,nm)=>'in a life table '+nm+' in every thousand thirty-year-olds die within the year, and the death rate doubles every '+p.D+' years of age; give the rate a thousand at age '+(30+p.D*p.k),
  f:(x,p)=>P_r24bio5(x)?qm(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W_r24bio5(qm(x,Q(Math.pow(2,p.k))),[['the rate is taken to grow by the same amount each doubling time',qm(x,Q(p.k+1))],['one doubling is missed',qm(x,Q(Math.pow(2,p.k-1)))],['the doublings are counted as twice their number',qm(x,Q(2*p.k))],['one doubling too many is counted',qm(x,Q(Math.pow(2,p.k+1)))],['the rate is multiplied by the number of doublings',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × 2^'+p.k+' = '+r});
/* meeting-lines: the years from the start age to the meeting, drop in log start over rise in slope */
nl('24·bio5.meet',{cite:'the meeting-lines technique',mk:()=>({d:pick([Q(1,20),Q(1,25),Q(1,30),Q(1,40),Q(1,50)])}),
  say:(p,x,nm)=>'the log death rates at 30 of two populations differ by '+nm+', and the one with the lower start has a slope steeper by '+qs(p.d)+' a year; give the years from age 30 to the age where their lines meet',
  f:(x,p)=>P_r24bio5(x)?qd(x,p.d):null,
  w:(x,p)=>W_r24bio5(qd(x,p.d),[['the gap is multiplied by the slope difference',qm(x,p.d)],['the meeting age is given, not the years from 30',qa(qd(x,p.d),Q(30))],['the difference is taken as one over the slope gap',qi(p.d)]]),
  ln:(x,p,r)=>'X − 30 = '+qs(x)+' ÷ '+qs(p.d)+' = '+r});
/* loss-log: the number leaving a stage with a loss of k in logs to base ten */
nl('24·bio5.out',{cite:'the loss-log technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a stage of an insect’s life is entered by '+nm+' a square metre, and its loss in logs to base ten is '+p.k+'; give how many leave it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n%Math.pow(10,p.k)===0?Q(n/Math.pow(10,p.k)):null; },
  w:(x,p)=>W_r24bio5(Q(x.p/Math.pow(10,p.k)),[['the log is taken off the count',Q(x.p-p.k)],['the loss is read as a share '+p.k+'/10 lost',qm(x,Q(10-p.k,10))],['the count is divided by the log',qd(x,U_r24bio5(p.k))],['the number lost is given, not the number left',Q(x.p-x.p/Math.pow(10,p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 10^'+p.k+' = '+r});
/* loss-log: one stage's loss from the year's total, the logs adding */
nl('24·bio5.third',{cite:'the loss-log technique',mk:()=>pick([{a:Q(7,10),b:Q(1,10)},{a:Q(1,2),b:Q(1,10)},{a:Q(9,10),b:Q(1,5)},{a:Q(3,5),b:Q(1,10)}]),
  say:(p,x,nm)=>'a moth’s year has a total loss in logs of '+nm+'; winter takes '+qs(p.a)+' and birds '+qs(p.b)+'; give the loss in logs of the last stage, the pupae in the soil',
  f:(x,p)=>{ if(!P_r24bio5(x)) return null; const r=qsub(qsub(x,p.a),p.b); return r.p>0?r:null; },
  w:(x,p)=>W_r24bio5(qsub(qsub(x,p.a),p.b),[['the birds’ stage is forgotten',qsub(x,p.a)],['the total is shared equally among three stages',qd(x,Q(3))],['the two known stages are added, not taken away',qa(x,qa(p.a,p.b))]]),
  ln:(x,p,r)=>'k₃ = K − k₁ − k₂ = '+qs(x)+' − '+qs(p.a)+' − '+qs(p.b)+' = '+r});
/* key-stage: the slopes of each stage's k on K add to 1 */
nl('24·bio5.slope',{cite:'the key-stage technique',mk:()=>({b:pick([Q(1,10),Q(1,5),Q(-1,10),Q(0)])}),
  say:(p,x,nm)=>'over many years the best line of the winter loss on the year’s total has slope '+nm+' and that of the birds’ loss slope '+qs(p.b)+'; give the slope for the third stage, the pupae in the soil',
  f:(x,p)=>P_r24bio5(x)&&x.q<=10?qsub(qsub(Q(1),x),p.b):null,
  w:(x,p)=>W_r24bio5(qsub(qsub(Q(1),x),p.b),[['the birds’ slope is forgotten',qsub(Q(1),x)],['the slopes are taken to add to nought',qn(qa(x,p.b))],['the winter slope less 1 is taken',qsub(x,Q(1))],['the slopes are taken to add to the number of stages',qsub(qsub(Q(3),x),p.b)]]),
  ln:(x,p,r)=>'b₃ = 1 − '+qs(x)+' − ('+qs(p.b)+') = '+r});
sd('24·bio5.counts','24·bio5','rates, counts and logs',()=>pick([pick([1,2,4,Q(1,2)]),pick([200,400,1000,500,300]),pick([Q(13,10),Q(11,10),Q(3,2),Q(6,5),2]),pick([Q(9,5),Q(3,2),Q(5,4),Q(7,5)])]));
//@st
const SI_r24bio5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24bio5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24bio5(v);
const V_r24bio5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24bio5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* doubling-rate: the doubling time of a death rate to the years it takes to grow 2ᵏ-fold */
T('24·bio5.fold','24·bio5','years','years','the doubling-rate technique',
  q=>{ const k=pk([2,3,4,5,6].filter(k=>qf(q.v)>=2&&qf(q.v)<=20&&OK_r24bio5(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the time a population’s death rate takes to double, the rate growing by a fixed factor each year of age, a straight line on semi-log paper: find in years how long it takes to grow '+Math.pow(2,p.k)+'-fold',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r24bio5(qm(x,Q(p.k)),[[qm(x,Q(Math.pow(2,p.k-1))),'the fold is halved and taken as the number of doubling times'],[qm(x,Q(p.k-1)),'one doubling is missed'],[qm(x,Q(Math.pow(2,p.k))),'the fold is taken as the number of doubling times']]));
//@src
S('24·bio5.s_table','24·bio5','years','a life table',()=>{ const n=pk([6,7,8,9,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a life table at '+AT()+': from early adult life the death rate doubles every '+n+' years of age.'}; });
