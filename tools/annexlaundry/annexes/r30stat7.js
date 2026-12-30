/* 30·stat7 What New Shapes Do Waits and Counts Take? (probability, rung 30). Techniques: flat-sum, cut-off, goal-difference, product,
   no-average, stages, mixed-stage, heavy-step, excess-tail. Numbers from the page: a flat draw has average 1/2 and spread 1/12, so n
   draws spread n/12; two draws add to at most s with chance s²/2 up to 1 (a tent); a signed bell seen by size has width about 1.25
   times its average miss; goal counts 1.6 and 1.1 a match, difference average λ − μ and spread λ + μ; 40 litres at 2.00 a litre, the
   bill's average the product of averages; trips at 5 and 10 litres per 100 km average 15 km a litre, not 13.3; washing 4 and drying
   2 minutes, spreads add as squares; four calls in five average 2 minutes, one in five 12, average 4, spread 64 − 16 = 48; the longest
   of n flights grows like n^(1/α), α = 1.5; the excess tail averages σ/(1 − ξ). Other rates, prices, shares and shapes are made-up cases.
   No link: the no-average technique has no average or spread to compute; the cut-off count's λ/(1 − e^(−λ)) and the folded bell's
   √(2/π) are not exact, so the cut-off link uses only the page's 1.25. */
//@nl
const W_r30stat7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flat-sum: n separate flat draws on [0, 1] have spread n/12 */
nl('30·stat7.flat',{cite:'the flat-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a spreadsheet adds '+nm+' separate flat draws between 0 and 1; give the spread of the sum, its width squared',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=120?Q(n,12):null; },
  w:x=>W_r30stat7(qd(x,Q(12)),[['the average of the sum is given',qd(x,Q(2))],['E U², a third, is used for each spread',qd(x,Q(3))],['(E U)², a quarter, is used for each spread',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' × 1/12 = '+r});
/* flat-sum: two flat draws add to at most s with chance s²/2 up to 1 and 1 − (2 − s)²/2 from 1 to 2 */
nl('30·stat7.tent',{cite:'the flat-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'two separate flat draws between 0 and 1 are added; give the chance that the sum is at most '+nm+', the area of the unit square below the line x + y = '+nm,
  f:x=>{ if(!qpos(x)||!qlt(x,Q(2))) return null; const v=qlt(x,Q(1))||qe(x,Q(1))?qm(qm(x,x),Q(1,2)):qsub(Q(1),qm(qm(qsub(Q(2),x),qsub(Q(2),x)),Q(1,2))); return v.q<=12?v:null; },
  w:x=>{ const lo=qlt(x,Q(1))||qe(x,Q(1)), v=lo?qm(qm(x,x),Q(1,2)):qsub(Q(1),qm(qm(qsub(Q(2),x),qsub(Q(2),x)),Q(1,2))); return W_r30stat7(v,[['the sum is taken to be flat on 0 to 2',qd(x,Q(2))],['the half is left off the corner triangle',lo?qm(x,x):qsub(Q(1),qm(qsub(Q(2),x),qsub(Q(2),x)))],[lo?'the far corner is used':'the corner rule s²/2 is used past 1',lo?qsub(Q(1),qm(qm(qsub(Q(2),x),qsub(Q(2),x)),Q(1,2))):qm(qm(x,x),Q(1,2))],['the chance of being above it is given',qsub(Q(1),v)]]); },
  ln:(x,p,r)=>(qlt(x,Q(1))||qe(x,Q(1))?qs(x)+'² ÷ 2 = ':'1 − (2 − '+qs(x)+')² ÷ 2 = ')+r});
/* goal-difference: the spread of a difference of separate rare counts is λ + μ */
nl('30·stat7.goals',{cite:'the goal-difference technique',mk:()=>({m:pick([Q(1,2),Q(1),Q(11,10),Q(6,5)])}),
  say:(p,x,nm)=>'one team’s goals are a rare count averaging '+nm+' a match and the other’s, separately, a rare count averaging '+qs(p.m)+'; give the spread of the goal difference',
  f:(x,p)=>qpos(x)?qa(x,p.m):null,
  w:(x,p)=>W_r30stat7(qa(x,p.m),[['the spreads are taken away, as the counts are',qlt(p.m,x)?qsub(x,p.m):null],['the rates are multiplied',qm(x,p.m)],['the second count’s spread is left out',x],['the two spreads are averaged',qd(qa(x,p.m),Q(2))]]),
  ln:(x,p,r)=>'λ + μ = '+qs(x)+' + '+qs(p.m)+' = '+r});
/* product: two equally common trips burning a and x litres per 100 km average 50/a + 50/x km a litre */
nl('30·stat7.econ',{cite:'the product technique',mk:()=>({a:pick([4,5,8,10])}),
  say:(p,x,nm)=>'a car makes two kinds of trip, equally common, burning '+p.a+' and '+nm+' litres per 100 km; give the average of its economy in km a litre over the two',
  f:(x,p)=>qpos(x)&&!qe(x,Q(p.a))?qa(qd(Q(50),x),Q(50,p.a)):null,
  w:(x,p)=>W_r30stat7(qa(qd(Q(50),x),Q(50,p.a)),[['one over the average is taken for the average of one over',qd(Q(200),qa(x,Q(p.a)))],['the litres per 100 km are averaged instead',qd(qa(x,Q(p.a)),Q(2))],['only the second trip is turned round',qd(Q(100),x)]]),
  ln:(x,p,r)=>'(100/'+p.a+' + 100/'+qs(x)+') ÷ 2 = '+r});
/* heavy-step: with tail r^(−α) the longest of n flights grows like n^(1/α); α = 3/2 (the page's) or 4/3 */
nl('30·stat7.longest',{cite:'the heavy-step technique',mk:()=>({a:pick([3,4])}),
  say:(p,x,nm)=>'a seabird makes '+nm+' flights whose chance of passing r is r to the power −α for r at least 1, with α = '+(p.a===3?'3/2':'4/3')+'; give the scale n^(1/α) = n^('+(p.a===3?'2/3':'3/4')+') at which the longest flight grows',
  f:(x,p)=>{ const n=wh(x); if(!n||n<8||n>999) return null; const c=Math.round(Math.pow(n,1/p.a)); return Math.pow(c,p.a)===n?Q(Math.pow(c,p.a-1)):null; },
  w:(x,p)=>{ const n=wh(x), c=Math.round(Math.pow(n,1/p.a)), s=Math.round(Math.sqrt(n)); return W_r30stat7(Q(Math.pow(c,p.a-1)),[['the root-n rule is used',s*s===n?Q(s):null],['only the '+(p.a===3?'cube':'fourth')+' root is taken',Q(c)],['the count is divided by α instead',Q(n*(p.a-1),p.a)],['the longest flight is taken to grow like n itself',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+'^('+(p.a===3?'2/3':'3/4')+') = '+r});
/* stages: k equal forgetting stages in a row, whole average a, give width a/√k */
nl('30·stat7.steady',{cite:'the stages technique',mk:()=>({k:pick([4,9])}),
  say:(p,x,nm)=>'a wait is made of '+p.k+' forgetting stages in a row, all of the same rate, with whole average '+nm+' minutes; give the width of the whole wait in minutes',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.sqrt(p.k))):null,
  w:(x,p)=>W_r30stat7(qd(x,Q(Math.sqrt(p.k))),[['the width is taken equal to the average, as for one forgetting wait',x],['the average is divided by the number of stages, not its root',qd(x,Q(p.k))],['the width is multiplied by the root',qm(x,Q(Math.sqrt(p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.k+' = '+r});
/* mixed-stage: four calls in five a forgetting wait of average 2, one in five of average x: spread E T² − (E T)² */
nl('30·stat7.mixspread',{cite:'the mixed-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'four calls in five are a forgetting wait of average 2 minutes and one in five a forgetting wait of average '+nm+' minutes, each picked at random; give the spread of a call’s time',
  f:x=>{ if(!qpos(x)) return null; const e=qa(Q(8,5),qd(x,Q(5))), v=qsub(qa(Q(32,5),qm(Q(2,5),qm(x,x))),qm(e,e)); return qpos(v)&&v.q<=12&&v.p<=999?v:null; },
  w:x=>{ const e=qa(Q(8,5),qd(x,Q(5))), e2=qa(Q(32,5),qm(Q(2,5),qm(x,x))); return W_r30stat7(qsub(e2,qm(e,e)),[['the average square is given, the squared average not taken off',e2],['a forgetting wait’s average square is taken as a², not 2a²',qsub(qa(Q(16,5),qm(Q(1,5),qm(x,x))),qm(e,e))],['the stages are added as if in a row',qa(Q(4),qm(x,x))],['the width is taken equal to the average',qm(e,e)]]); },
  ln:(x,p,r)=>'0.8(2 · 4) + 0.2(2 · '+qs(x)+'²) − (0.8 · 2 + 0.2 · '+qs(x)+')² = '+r});
sd('30·stat7.counts','30·stat7','draws, rates, flights and averages',()=>pick([pick([2,3,6,12,24]),pick([Q(1,2),Q(3,2),Q(1),Q(2,3),Q(4,3)]),pick([Q(8,5),Q(3,2),Q(2)]),pick([5,10,20,25]),pick([8,27,64,125,216]),pick([16,81,256,625]),pick([7,12,17,22])]));
//@st
const OK_r30stat7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r30stat7=(a,b)=>qa(a,qm(Q(-1),b));
const SQ_r30stat7=n=>{ if(!(n>=0)||!isFinite(n)||n>1e12) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* cut-off: the average size of a signed bell's miss to its width, about 1.25 times */
T('30·stat7.fold','30·stat7','minutes','minutes','the cut-off technique',
  q=>OK_r30stat7(qm(q.v,Q(5,4)))&&qf(q.v)<=300?{}:null,
  ()=>'that is the average size of a miss, early or late alike, where the signed miss is a bell of average 0; folding the bell gives a width about 1.25 times the average miss: find the width in minutes',
  (p,x)=>qm(x,Q(5,4)),
  (p,x)=>V_r30stat7(qm(x,Q(5,4)),[[x,'the average miss is taken as the width'],[qm(x,Q(4,5)),'the factor is turned over'],[qm(x,Q(2)),'the fold’s doubling is put on the width']]));
/* stages: the first stage's average to the width of two forgetting stages in a row, √(a² + b²) */
T('30·stat7.width','30·stat7','minutes','minutes','the stages technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const b=pk([3,4,5,6,8,12,15,20,24].filter(b=>{ const s=SQ_r30stat7(q.v.p*q.v.p+b*b*q.v.q*q.v.q); return s&&OK_r30stat7(Q(s,q.v.q)); })); return b?{b}:null; },
  p=>'that is the average of a forgetting stage, and a second forgetting stage of average '+p.b+' minutes follows it in a row; the whole wait’s spread is the sum of the squares of the stage averages: find the width of the whole wait in minutes',
  (p,x)=>Q(SQ_r30stat7(x.p*x.p+p.b*p.b*x.q*x.q),x.q),
  (p,x)=>V_r30stat7(Q(SQ_r30stat7(x.p*x.p+p.b*p.b*x.q*x.q),x.q),[[qa(x,Q(p.b)),'the widths are added, not their squares'],[qa(qm(x,x),Q(p.b*p.b)),'the spread is given, not its root'],[qd(qa(x,Q(p.b)),Q(2)),'the two averages are averaged']]));
/* mixed-stage: the long calls' average to the average call, r × long + (1 − r) × quick */
T('30·stat7.mixavg','30·stat7','minutes','minutes','the mixed-stage technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const cs=[[Q(1,5),1],[Q(1,5),2],[Q(1,4),2],[Q(1,10),1],[Q(1,4),3]].filter(([r,b])=>OK_r30stat7(qa(qm(r,q.v),qm(qsub_r30stat7(Q(1),r),Q(b))))); const k=pk(cs); return k?{r:k[0],b:k[1]}:null; },
  p=>'that is the average of a long call at a help line, a forgetting wait; a share '+qs(p.r)+' of calls are long and the rest quick, a forgetting wait of average '+p.b+' minutes, each call picked at random: find the average call in minutes',
  (p,x)=>qa(qm(p.r,x),qm(qsub_r30stat7(Q(1),p.r),Q(p.b))),
  (p,x)=>V_r30stat7(qa(qm(p.r,x),qm(qsub_r30stat7(Q(1),p.r),Q(p.b))),[[qd(qa(x,Q(p.b)),Q(2)),'the two averages are averaged as if equally common'],[qa(qm(qsub_r30stat7(Q(1),p.r),x),qm(p.r,Q(p.b))),'the shares are swapped'],[qa(x,Q(p.b)),'the stages are added as if in a row']]),{par:1});
/* product: average litres used to the average bill, the product of the averages when the two vary separately */
T('30·stat7.bill','30·stat7','litres','dollars','the product technique',
  q=>{ const pr=pk([Q(3,2),Q(2),Q(5,2)].filter(pr=>OK_r30stat7(qm(q.v,pr))&&OK_r30stat7(qd(q.v,pr)))); return pr&&qf(q.v)<=2000?{pr}:null; },
  p=>'that is the average fuel used in a month, and the price, varying separately from it, averages '+qs(p.pr)+' dollars a litre; the average of a product of separate readings is the product of their averages: find the average bill in dollars',
  (p,x)=>qm(x,p.pr),
  (p,x)=>V_r30stat7(qm(x,p.pr),[[qd(x,p.pr),'the litres are divided by the price'],[qa(x,p.pr),'the averages are added, not multiplied'],[qm(x,qm(p.pr,p.pr)),'the price is squared, as in the average square']]));
/* excess-tail: the fitted scale σ to the average excess over the level, σ/(1 − ξ) */
T('30·stat7.excess','30·stat7','cubic metres a second','cubic metres a second','the excess-tail technique',
  q=>{ const xi=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,3)].filter(xi=>OK_r30stat7(qd(q.v,qsub_r30stat7(Q(1),xi))))); return xi?{xi}:null; },
  p=>'that is the scale σ of an excess tail fitted to a river’s flows over a high level, with shape ξ = '+qs(p.xi)+'; the average excess over the level is σ/(1 − ξ): find it in cubic metres a second',
  (p,x)=>qd(x,qsub_r30stat7(Q(1),p.xi)),
  (p,x)=>V_r30stat7(qd(x,qsub_r30stat7(Q(1),p.xi)),[[x,'the forgetting tail’s average, ξ = 0, is used'],[qm(x,qsub_r30stat7(Q(1),p.xi)),'the scale is multiplied by 1 − ξ'],[qd(x,qsub_r30stat7(Q(1),qm(Q(2),p.xi))),'the 1 − 2ξ of the spread is used']]));
//@src
S('30·stat7.s_miss','30·stat7','minutes','a delivery van’s misses',()=>{ const n=pk([2,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads the log of a van’s delivery slots at '+AT()+': it misses by '+n+' minutes on average, early or late alike.'}; });
S('30·stat7.s_fuel','30·stat7','litres','fuel used in a month',()=>{ const n=pk([30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' adds up the fuel a car uses at '+AT()+': '+n+' litres a month on average.'}; });
S('30·stat7.s_flow','30·stat7','cubic metres a second','a fitted excess tail',()=>{ const n=pk([40,80,100,200,400,800]), w=pk(WHO); return {v:Q(n),story:w+' fits an excess tail to a river’s high flows at '+AT()+': its scale is '+n+' cubic metres a second.'}; });
