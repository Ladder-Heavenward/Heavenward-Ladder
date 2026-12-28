/* 10·inde Which Machine Is Cheaper Over Its Whole Life? (industrial engineering, rung 10). Techniques: life-cost, present-worth,
   unequal-lives, payback, extra-return, swing-chart.
   Numbers only from the page: figures in thousands (taken here as thousand dollars); 8000 hours a year, power 0.15 a kilowatt-hour
   (0.10 to 0.20 in the swing), hours 6000; pump A 40 bought and fitted, B 65, 10 years, 2 to take away; rates 8% (5% to 12%), 15%
   and 20% as least returns; belts 12 for 3 years and 20 for 6; outlay 40 saving 12 a year; linings 20 saving 8, 50 saving 14;
   swings 11 to 54, 9 to 49, 17 to 39, 24 to 41, 28 to 38. Rates of 25% and 50%, and the other machines, are made-up cases chosen so
   today factors stay small fractions. No new units.
   All techniques linked. */
//@nl
const W_r10inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* swing-chart: one input swung from its low to its high moves the result from one end of its bar to the other */
nl('10·inde.swing',{cite:'the swing-chart technique',mk:()=>({k:pick([9,11,17,24,28,5,8,12])}),
  say:(p,x,nm)=>'with one uncertain input swung alone and every other held at its first figure, a dearer machine’s win comes out at '+nm+' thousand dollars with that input at its high and '+p.k+' at its low; give the width of its bar on the swing chart',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>W_r10inde(qa(x,Q(-p.k)),[['the two ends are added, not taken one from the other',qa(x,Q(p.k))],['the high end alone is taken as the bar',x],['the middle of the bar is given, not its width',qm(qa(x,Q(p.k)),Q(1,2))],['the bar is measured from zero to the low end',Q(p.k)]]),
  ln:(x,p,r)=>'bar width = high − low = '+qs(x)+' − '+p.k+' = '+r});
/* unequal-lives: a machine of life n replaced in kind is bought L ÷ n times over L years */
nl('10·inde.chain',{cite:'the unequal-lives technique',mk:()=>({L:pick([6,12,24,30,60])}),
  say:(p,x,nm)=>'a machine lasts '+nm+' years and is replaced in kind each time it wears out; give how many are bought over a run of '+p.L+' years, the first one included',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<p.L&&p.L%n===0?Q(p.L/n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r10inde(Q(p.L/n),[['the first machine is not counted as bought',Q(p.L/n-1)],['one more is counted at the end of the run',Q(p.L/n+1)],['the years are multiplied, not divided',Q(p.L*n)],['the run is shared out as if each machine lasted a year',Q(p.L)]]); },
  ln:(x,p,r)=>'machines bought = run ÷ life = '+p.L+' ÷ '+qs(x)+' = '+r});
/* extra-return: a saving for ever over its cost is the rate it earns, in percent */
nl('10·inde.own',{cite:'the extra-return technique',mk:()=>({c:pick([20,40,50,60,100,200])}),
  say:(p,x,nm)=>'an option costs '+p.c+' thousand dollars and saves '+nm+' thousand dollars a year for as long as the plant runs; give the rate it earns, in percent',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(100,p.c)); return qlt(r,Q(101))?r:null; },
  w:(x,p)=>W_r10inde(qm(x,Q(100,p.c)),[['the cost is divided by the saving',qd(Q(100*p.c),x)],['the share is not turned into percent',qd(x,Q(p.c))],['the saving is given as the rate',x],['the saving is put over the cost and the saving together',qd(qm(x,Q(100)),qa(x,Q(p.c)))]]),
  ln:(x,p,r)=>'rate = saving ÷ cost = '+qs(x)+' ÷ '+p.c+' × 100 = '+r+'%'});
sd('10·inde.counts','10·inde','lives, wins and yearly savings, in years and thousands',()=>pick([pick([2,3,4,5,6,10,12,15]),pick([33,38,39,41,49,54]),pick([4,5,6,8,10,12,14,20])]));
//@st
const F_r10inde=a=>a.p/a.q;
const V_r10inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10inde(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r10inde=(b,n)=>{ let v=Q(1); for(let i=0;i<n;i++) v=qm(v,b); return v; };
const Y_r10inde=n=>n+' year'+(n===1?'':'s');
/* life-cost: kilowatts drawn to the power cost a year, power × hours × price, in thousands */
T('10·inde.power','10·inde','kilowatts','thousand dollars a year','the life-cost technique',
  q=>{ if(!(q.v.p>0)||F_r10inde(q.v)>2000) return null; const c=pk([[8000,'0.15',Q(3,20)],[8000,'0.10',Q(1,10)],[8000,'0.20',Q(1,5)],[6000,'0.15',Q(3,20)],[5000,'0.12',Q(3,25)],[4000,'0.25',Q(1,4)]].filter(([h,t,pr])=>nice(qm(q.v,qm(Q(h,1000),pr))))); return c?{h:c[0],t:c[1],pr:c[2]}:null; },
  p=>'that is the power a machine draws while it runs, '+p.h.toLocaleString('en-US')+' hours a year, with power at '+p.t+' dollars a kilowatt-hour; its power cost a year is the power times the hours times the price: find it in thousand dollars a year',
  (p,x)=>qm(x,qm(Q(p.h,1000),p.pr)),
  (p,x)=>V_r10inde(qm(x,qm(Q(p.h,1000),p.pr)),[[qm(x,Q(p.h,1000)),'the price is left out'],[qm(x,p.pr),'the hours are left out'],[qm(x,qm(Q(p.h),p.pr)),'the cost is left in dollars, not turned into thousands'],[qd(qm(x,Q(p.h,1000)),p.pr),'the hours are divided by the price, not multiplied']]));
/* life-cost: a yearly running cost to the life cost, bought and fitted + years × yearly + removal */
T('10·inde.total','10·inde','thousand dollars a year','thousand dollars','the life-cost technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10inde(q.v)>5000) return null; const k=pk([[40,10,2],[65,10,2],[30,15,3],[20,5,1],[50,8,2],[25,12,1]].filter(([B,n,R])=>nice(qa(qm(q.v,Q(n)),Q(B+R))))); return k?{B:k[0],n:k[1],R:k[2]}:null; },
  p=>'that is what a machine costs a year to run and keep up; it costs '+p.B+' thousand dollars to buy and fit, runs '+p.n+' years, and costs '+p.R+' thousand dollars to take away at the end; its life cost adds every cost from purchase to removal: find it in thousand dollars',
  (p,x)=>qa(qm(x,Q(p.n)),Q(p.B+p.R)),
  (p,x)=>V_r10inde(qa(qm(x,Q(p.n)),Q(p.B+p.R)),[[qa(x,Q(p.B+p.R)),'one year of running is counted, not the whole life'],[qa(qm(x,Q(p.n)),Q(p.B)),'the cost of taking it away is left out'],[qa(qm(x,Q(p.n)),Q(p.R)),'the price of buying and fitting is left out'],[Q(p.B),'the price on the quote is taken as the whole cost']]),{par:1});
/* unequal-lives: a steady-year cost to the present worth of the endless chain, the cost over the rate */
T('10·inde.forever','10·inde','thousand dollars a year','thousand dollars','the unequal-lives technique',
  q=>{ if(!(q.v.p>0)||F_r10inde(q.v)>2000) return null; const r=pk([5,8,10,12,15,20].filter(r=>nice(qm(q.v,Q(100,r))))); return r?{r}:null; },
  p=>'that is a machine’s steady-year cost, and it will be replaced in kind for as long as the plant runs, at a rate of '+p.r+' per cent a year; the present worth of the endless chain is the steady-year cost over the rate: find it in thousand dollars',
  (p,x)=>qm(x,Q(100,p.r)),
  (p,x)=>V_r10inde(qm(x,Q(100,p.r)),[[qm(x,Q(p.r,100)),'the cost is multiplied by the rate, not divided'],[qm(x,Q(100,100+p.r)),'the cost is brought back one year only, over one plus the rate'],[qm(x,Q(10)),'ten years of plain cost are added up instead of the endless chain'],[qm(x,Q(1,p.r)),'the rate is used as a whole number, not a share']]));
/* present-worth: a sum paid n years on to today, times (1 ÷ (1 + rate))ⁿ */
T('10·inde.today','10·inde','thousand dollars','thousand dollars','the present-worth technique',
  q=>{ if(!(q.v.p>0)||F_r10inde(q.v)>20000) return null; const c=pk([[25,1],[25,2],[20,1],[20,2],[50,1],[50,2],[8,1],[10,1]].filter(([r,n])=>nice(qm(q.v,P_r10inde(Q(100,100+r),n))))); return c?{r:c[0],n:c[1]}:null; },
  p=>'that is a sum to be paid '+Y_r10inde(p.n)+' from now, by a plant that can earn '+p.r+' per cent a year on money it does not spend; its today factor is one over one plus the rate, to the power of its year: find what it is worth today, in thousand dollars',
  (p,x)=>qm(x,P_r10inde(Q(100,100+p.r),p.n)),
  (p,x)=>V_r10inde(qm(x,P_r10inde(Q(100,100+p.r),p.n)),[[qm(x,P_r10inde(Q(100+p.r,100),p.n)),'the sum is grown by the rate, not brought back'],[qm(x,P_r10inde(Q(100-p.r,100),p.n)),'the rate is taken off as a share of the sum each year'],[qm(x,Q(100,100+p.r*p.n)),'the years are added as steps that add, one plus the rate times the years'],[x,'a sum later is taken as worth the same today'],[qm(x,Q(100,100+p.r)),'one year’s factor is used whatever the year']]));
/* present-worth: a steady yearly cost for n years to its present worth, the ratio sum (1 − bⁿ) ÷ rate */
T('10·inde.yearly','10·inde','thousand dollars a year','thousand dollars','the present-worth technique',
  q=>{ if(!(q.v.p>0)||F_r10inde(q.v)>2000) return null; const c=pk([[20,2],[25,2],[50,2],[50,3],[25,3],[20,3]].filter(([r,n])=>nice(qm(q.v,qd(qa(Q(1),qn(P_r10inde(Q(100,100+r),n))),Q(r,100)))))); return c?{r:c[0],n:c[1]}:null; },
  p=>'that is a cost paid at the end of each year for '+p.n+' years, by a plant that asks '+p.r+' per cent a year; with b one over one plus the rate, the ratio sum b + b² + … tidies to one less b to the power '+p.n+', over the rate: find its present worth in thousand dollars',
  (p,x)=>qm(x,qd(qa(Q(1),qn(P_r10inde(Q(100,100+p.r),p.n))),Q(p.r,100))),
  (p,x)=>{ const b=Q(100,100+p.r), bn=P_r10inde(b,p.n); return V_r10inde(qm(x,qd(qa(Q(1),qn(bn)),Q(p.r,100))),[[qm(x,Q(p.n)),'the years are added as they are, not brought to today'],[qm(x,Q(100,p.r)),'the cost is taken to run for ever'],[qm(x,qa(Q(1),qn(bn))),'the ratio sum is not divided by the rate'],[qm(qm(x,Q(p.n)),bn),'every year is brought back by the last year’s factor']]); });
/* payback: an outlay and a steady saving to the first year the running total turns positive */
T('10·inde.payback','10·inde','thousand dollars','years','the payback technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const s=pk([3,4,5,6,8,12,15,20].filter(s=>q.v.p>s&&q.v.p%s!==0&&q.v.p/s<=30)); return s?{s}:null; },
  p=>'that is the price of fitting a change that saves '+p.s+' thousand dollars a year in power, savings taken as they come; the payback time is the first year in which the running total, outlay negative and savings positive, turns positive: find it in years',
  (p,x)=>Q(Math.floor(x.p/p.s)+1),
  (p,x)=>{ const k=Math.floor(x.p/p.s); return V_r10inde(Q(k+1),[[Q(k),'the last year with the total still below zero is given'],[Q(x.p,p.s),'the outlay over the saving is given as it is, not the first whole year past it'],[Q(k+2),'the year of the outlay is counted as the first year of savings'],[Q(p.s),'the saving is read as the years']]); });
/* extra-return: the dearer option's cost to the return on its extra money, extra saving ÷ extra cost */
T('10·inde.extra','10·inde','thousand dollars','percent','the extra-return technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10inde(q.v)>1000) return null; const k=pk([[20,8,14],[10,3,5],[30,6,10],[40,10,16],[20,5,9],[60,12,18],[5,2,3],[2,1,2]].filter(([c1,s1,s2])=>{ const e=qa(q.v,Q(-c1)); if(!(e.p>0)) return false; const v=qd(Q(100*(s2-s1)),e); return nice(v)&&F_r10inde(v)<=100; })); return k?{c1:k[0],s1:k[1],s2:k[2]}:null; },
  p=>'that is the cost of a dearer option that saves '+p.s2+' thousand dollars a year for as long as the plant runs; the cheaper option costs '+p.c1+' and saves '+p.s1+' a year; the extra return is the extra saving over the extra cost: find it in percent',
  (p,x)=>qd(Q(100*(p.s2-p.s1)),qa(x,Q(-p.c1))),
  (p,x)=>V_r10inde(qd(Q(100*(p.s2-p.s1)),qa(x,Q(-p.c1))),[[qd(Q(100*p.s2),x),'the dearer option’s own return is given'],[qd(Q(100*(p.s2-p.s1)),x),'the extra saving is put over the whole price, not the extra'],[Q(100*p.s1,p.c1),'the cheaper option’s own return is given'],[Q(100*(p.s2-p.s1),p.c1),'the extra saving is put over the cheaper option’s price']]));
//@src
S('10·inde.s_run','10·inde','thousand dollars a year','a machine’s yearly running cost',()=>{ const n=pk([3,4,5,6,9,10,12,18,24,25,27,36,50,60]), w=pk(WHO); return {v:Q(n),story:w+' adds up what a conveyor costs to run and keep up at '+AT()+': '+n+' thousand dollars a year.'}; });
S('10·inde.s_pump','10·inde','kilowatts','a pump’s power draw',()=>{ const n=pk([5,10,15,20,25,30,40,42,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the power a cooling pump draws at '+AT()+': '+n+' kilowatts.'}; });
S('10·inde.s_quote','10·inde','thousand dollars','a quote for a machine',()=>{ const n=pk([30,40,50,55,65,70,90,100]), w=pk(WHO); return {v:Q(n),story:w+' gets a quote for a new kiln lining at '+AT()+': '+n+' thousand dollars.'}; });
