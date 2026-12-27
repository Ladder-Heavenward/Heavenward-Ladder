/* 8·stat2 What Is a Treatment Worth? (statistics, rung 8). Techniques: risk-gap, share-prevented, who-gains, smallest-change, joining,
   quality-year, weight-finding, years-lost, price-per-year, group-walk. Numbers only from the page: risks 20/1000 and 12/1000 (gap 8 in
   1,000, 125 to treat), 5/100 and 1/100 (a fifth kept, four fifths prevented, 25 to treat); risk cut to 0.6 plus a harm of 0.003, no-gain
   line 0.0075; half of a starting spread 2.4 is 1.2; losses 30% and 20% join to 44%; weights 0.9, 0.8, 0.6; 7 years of full health for
   10 with an illness gives 0.7; reference age 75, harm weight 0.2; 20,000 dollars a quality year; each year 10% of the well fall ill and
   2% die. Other weights, prices and shares are made-up cases.
   New units: quality years (years weighed by health, not the same as years lived) and years lost to illness (health lost on one scale).
   All techniques linked; price-per-year is the station between dollars and quality years. */
//@nl
const W3_r08stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* risk-gap: one over the risk without less the risk with, the risks counted in every 1,000 */
nl('8·stat2.ntt',{cite:'the risk-gap technique',mk:()=>({r:pick([20,50,100])}),
  say:(p,x,nm)=>'over five years the risk of a stroke without a pill is '+p.r+' in every 1,000 and the risk with it is '+nm+' in every 1,000; give how many people must take it for one to be spared',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<p.r?Q(1000,p.r-n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat2(Q(1000,p.r-n),[['one over the risk ratio is taken, not one over the gap',Q(p.r,n)],['one over the risk with the pill is taken',Q(1000,n)],['one over the risk without the pill is taken',Q(1000,p.r)],['the gap in every 1,000 is given',p.r-n]]); },
  ln:(x,p,r)=>'1 ÷ ('+p.r+'/1000 − '+qs(x)+'/1000) = 1000 ÷ '+(p.r-wh(x))+' = '+r});
/* share-prevented: one less the risk ratio, the risks counted in every 100 */
nl('8·stat2.prevent',{cite:'the share-prevented technique',mk:()=>({r:pick([5,10,20,50])}),
  say:(p,x,nm)=>'over one winter '+p.r+' in every 100 of the unvaccinated fall ill and '+nm+' in every 100 of the vaccinated; give the share of the cases among the unvaccinated that the vaccine would have prevented',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<p.r?Q(p.r-n,p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat2(Q(p.r-n,p.r),[['the risk ratio, the share kept, is given',Q(n,p.r)],['the risk gap is given as a share of everyone',Q(p.r-n,100)],['the gap is taken over the risk with, not without',Q(p.r-n,n)],['one over the gap, the number to treat, is given',Q(100,p.r-n)]]); },
  ln:(x,p,r)=>'1 − '+qs(x)+'/'+p.r+' = '+r});
/* who-gains: risk with = k·r + h, so the no-gain line is r = h ÷ (1 − k), here counted in cases per 1,000 */
nl('8·stat2.nogain',{cite:'the who-gains technique',mk:()=>({k:pick([Q(3,5),Q(1,2),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a drug cuts every group’s risk to '+qs(p.k)+' of what it was but brings a harm of its own, worth '+nm+' cases in every 1,000 who take it; give the risk without it, in cases per 1,000, below which it does more harm than good',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.k)):null,
  w:(x,p)=>W3_r08stat2(qd(x,qsub(Q(1),p.k)),[['the harm is divided by the share kept, not the share taken away',qd(x,p.k)],['the harm is multiplied by the share taken away',qm(x,qsub(Q(1),p.k))],['the harm itself is taken as the line',x],['the harm is multiplied by the share kept',qm(x,p.k)]]),
  ln:(x,p,r)=>qs(p.k)+'r + '+qs(x)+' < r ⇔ r > '+qs(x)+' ÷ (1 − '+qs(p.k)+') = '+r});
/* smallest-change: half the standard deviation of the starting scores */
nl('8·stat2.halfsd',{cite:'the smallest-change technique',mk:()=>({}),
  say:(p,x,nm)=>'patients’ scores at the start of a trial have a standard deviation of '+nm+' points, and no patient said how much better they felt; give the smallest change that matters by the rule of half a spread',
  f:x=>qpos(x)?qd(x,Q(2)):null,
  w:x=>W3_r08stat2(qd(x,Q(2)),[['the whole spread is taken',x],['the spread is doubled, not halved',qm(x,Q(2))],['the spread is halved twice',qd(x,Q(4))]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' = '+r});
/* joining: A + B(1 − A), in percent */
nl('8·stat2.join',{cite:'the joining technique',mk:()=>({b:pick([10,20,25,40,50])}),
  say:(p,x,nm)=>'one injury costs '+nm+' percent of the use of the whole body and another costs '+p.b+' percent; give the joined loss, in percent, the second taken out of what the first left',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qa(x,qm(Q(p.b,100),qsub(Q(100),x))):null,
  w:(x,p)=>W3_r08stat2(qa(x,qm(Q(p.b,100),qsub(Q(100),x))),[['the two losses are added',qa(x,Q(p.b))],['the second loss is taken out of the first loss, not of what it left',qa(x,qm(Q(p.b,100),x))],['what is left after both is given, not the loss',qm(qsub(Q(100),x),Q(100-p.b,100))],['only the larger loss is kept',qlt(x,Q(p.b))?Q(p.b):x]]),
  ln:(x,p,r)=>qs(x)+' + '+p.b+'% of (100 − '+qs(x)+') = '+r});
/* weight-finding: years of full health just as good as n years in the state, over n */
nl('8·stat2.weight',{cite:'the weight-finding technique',mk:()=>({n:pick([5,10,20])}),
  say:(p,x,nm)=>'asked to picture '+p.n+' years with a limiting illness, a person says '+nm+' years of full health would be just as good; give the health weight of the illness',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.n))?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r08stat2(qd(x,Q(p.n)),[['the division is turned over',qd(Q(p.n),x)],['the harm weight, one less the health weight, is given',qsub(Q(1),qd(x,Q(p.n)))],['the years given up are counted',qsub(Q(p.n),x)]]),
  ln:(x,p,r)=>p.n+' × w = '+qs(x)+' × 1, so w = '+qs(x)+' ÷ '+p.n+' = '+r});
/* years-lost: the years a death cuts short against a reference age of 75 */
nl('8·stat2.cut',{cite:'the years-lost technique',mk:()=>({}),
  say:(p,x,nm)=>'an illness kills a person aged '+nm+', and the report’s reference age is 75; give the years its death cut short',
  f:x=>{ const n=wh(x); return n>0&&n<75?Q(75-n):null; },
  w:x=>{ const n=wh(x); return W3_r08stat2(Q(75-n),[['the age at death is given',n],['the reference age is given whole',75],['the age is added to the reference age',75+n],['the years are weighed by a harm weight of a fifth, as for a year lived with it',Q(75-n,5)]]); },
  ln:(x,p,r)=>'75 − '+qs(x)+' = '+r});
/* group-walk: of the well, a share fall ill and a share die each year; the rest stay well */
nl('8·stat2.walk',{cite:'the group-walk technique',mk:()=>pick([{i:10,d:2},{i:20,d:5},{i:10,d:10},{i:5,d:5}]),
  say:(p,x,nm)=>'a group has '+nm+' patients well at the start of a year, and each year '+p.i+' percent of the well fall ill and '+p.d+' percent of the well die; give how many are well at its end',
  f:(x,p)=>{ const n=wh(x), r=n*(100-p.i-p.d)/100; return n>0&&Number.isInteger(r)&&r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat2(Q(n*(100-p.i-p.d),100),[['only those who fall ill are taken away',Q(n*(100-p.i),100)],['only those who die are taken away',Q(n*(100-p.d),100)],[(p.i+p.d)+' patients are taken away, not '+(p.i+p.d)+' percent',n-p.i-p.d],['those who leave the well are counted, not those who stay',Q(n*(p.i+p.d),100)]]); },
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' × '+(p.i+p.d)+'/100 = '+r});
sd('8·stat2.risks','8·stat2','risks, ages, spreads and losses',()=>pick([pick([12,1,4,10,15,30]),pick([45,60,50,70]),pick([3,7,12,24]),pick([30,20,40]),pick([1000,500,800,200])]));
//@st
const V3_r08stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r08stat2=(a,b)=>qa(a,qn(b));
SING['quality years']='quality year'; SING['years lost to illness']='year lost to illness';
/* risk-gap: people treated to people spared, by the gap between the two risks */
T('8·stat2.spared','8·stat2','people','people','the risk-gap technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(1,50),Q(3,250)],[Q(1,20),Q(1,100)],[Q(1,10),Q(1,20)]].filter(([a,b])=>{ const v=qm(q.v,SB_r08stat2(a,b)); return nice(v)&&v.q===1; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'those are people who take a pill for five years; over that time the risk of a stroke is '+qs(p.a)+' without it and '+qs(p.b)+' with it: find how many of them are spared',
  (p,x)=>qm(x,SB_r08stat2(p.a,p.b)),
  (p,x)=>V3_r08stat2(qm(x,SB_r08stat2(p.a,p.b)),[[qm(x,SB_r08stat2(Q(1),qd(p.b,p.a))),'the share prevented, a share of the risk, is taken as a share of the people'],[qm(x,p.a),'the people who would have had a stroke without the pill are counted'],[qm(x,p.b),'the people who still have a stroke with it are counted']]));
/* quality-year: years at health weight w to quality years */
T('8·stat2.qy','8·stat2','years','quality years','the quality-year technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const w=pk([Q(9,10),Q(4,5),Q(3,5),Q(7,10),Q(1,2)].filter(w=>nice(qm(q.v,w)))); return w?{w}:null; },
  p=>'those are years to be lived in one state of health whose weight is '+qs(p.w)+', 1 being full health and 0 death; a year at weight w counts as w quality years: find the quality years',
  (p,x)=>qm(x,p.w),
  (p,x)=>V3_r08stat2(qm(x,p.w),[[x,'the weight is left out, as if every year were full health'],[qm(x,SB_r08stat2(Q(1),p.w)),'the harm weight, one less the health weight, is used'],[qd(x,p.w),'the years are divided by the weight']]));
/* price-per-year: extra quality years to the most extra cost worth paying, at P dollars a quality year */
T('8·stat2.price','8·stat2','quality years','dollars','the price-per-year technique',
  q=>{ if(!(q.v.p>0)) return null; const P=pk([10000,20000,30000,50000].filter(P=>{ const v=qm(q.v,Q(P)); return v.q===1&&v.p<=99999; })); return P?{P}:null; },
  p=>'those are the extra quality years a new treatment gives each patient over the one in use, and the health service has decided a quality year is worth '+p.P.toLocaleString('en-US')+' dollars; the price of a quality year is the extra cost over the extra quality years: find the most extra cost per patient worth paying, in dollars',
  (p,x)=>qm(x,Q(p.P)),
  (p,x)=>V3_r08stat2(qm(x,Q(p.P)),[[Q(p.P),'one quality year is priced, whatever the gain'],[qd(Q(p.P),x),'the price is divided by the extra years'],[qa(x,Q(p.P)),'the extra years are added to the price']]));
/* years-lost: people living a year with an illness to years lost, by its harm weight */
T('8·stat2.lived','8·stat2','people','years lost to illness','the years-lost technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1) return null; const h=pk([Q(1,5),Q(1,10),Q(1,4),Q(2,5)].filter(h=>nice(qm(q.v,h)))); return h?{h}:null; },
  p=>'those are people who live one year with an illness whose harm weight is '+qs(p.h)+', a year with it counting as '+qs(p.h)+' of a year lost: find the years lost to illness',
  (p,x)=>qm(x,p.h),
  (p,x)=>V3_r08stat2(qm(x,p.h),[[x,'each year lived with it is counted as a whole year lost'],[qm(x,SB_r08stat2(Q(1),p.h)),'the health weight is used, not the harm weight'],[qd(x,p.h),'the people are divided by the harm weight']]));
//@src
S('8·stat2.s_gain','8·stat2','quality years','a gain in quality years',()=>{ const n=pk([[1,2],[1,1],[2,1],[1,4],[3,2]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads a health service report at '+AT()+': a new treatment gives each patient '+(n[0]/n[1])+' quality year'+(n[0]===n[1]?'':'s')+' more than the old one.'}; });
S('8·stat2.s_trial','8·stat2','people','a trial group',()=>{ const n=pk([250,500,1000,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' runs a trial at '+AT()+' in which '+n.toLocaleString('en-US')+' people take a new pill.'}; });
S('8·stat2.s_years','8·stat2','years','years ahead with a treatment',()=>{ const n=pk([2,3,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' is told at '+AT()+' that a treatment gives '+n+' more years of life, all in one state of health.'}; });
