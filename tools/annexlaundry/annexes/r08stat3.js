/* 8·stat3 How Should a Group Weigh Its Guesses? (statistics, rung 8). Techniques: miss-score, true-to-word, crowd, screened-round,
   motion-order, write-alone, hidden-points, pleasure-sum, heeded-warning, given-back. Numbers only from the page: squared misses
   (0.9 − 1)² = 0.01 and the like, one half every time scores a quarter; chances stated 0.9, 0.7, 0.5; 15200 = 13600 + 1600; ranks 3, 2, 1
   for a top three; each member knows a different two of B's points; strength × days × sureness × soonness × people; walls cost 2,
   damage 10 without and 1 with, so the warning saved 7; injuries per crash × 0.7, crashes × 1.2, a fall of 16% against 30% expected.
   Other values are made-up cases.
   No link: the motion-order technique (its only count, a motion's place in the voting, runs over at most four open motions and
   leaves too few distinct answers for three wrong ones); the screened-round technique (median and quartiles of a list of guesses, a summary of a whole list, not a step on one amount).
   Most amounts on the page are counts and shares, so number links; one station in dollars for the heeded warning. */
//@nl
const W3_r08stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* miss-score: the squared miss between a stated chance and what happened, written 1 or 0, here in tenths and hundredths */
nl('8·stat3.miss',{cite:'the miss-score technique',mk:()=>({rain:pick([1,0])}),
  say:(p,x,nm)=>'a forecaster states a chance of rain of '+nm+' in 10, and it '+(p.rain?'rains':'stays dry')+', written '+(p.rain?'1':'0')+'; give the squared miss, in hundredths',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=10&&(p.rain?n<10:true)?Q(p.rain?(10-n)*(10-n):n*n):null; },
  w:(x,p)=>{ const n=wh(x), m=p.rain?10-n:n, o=10-m; return W3_r08stat3(Q(m*m),[['the miss is not squared, so tenths are given',m],['what happened is written the wrong way round',o*o],['the miss is squared but left in tenths',Q(m*m,10)],['the miss is doubled, not squared',2*m]]); },
  ln:(x,p,r)=>'('+(p.rain?'10 − '+qs(x):qs(x)+' − 0')+')² = '+r+' hundredths'});
/* true-to-word: of n forecasts at a stated chance, about that share should come true */
nl('8·stat3.trueword',{cite:'the true-to-word technique',mk:()=>({c:pick([Q(9,10),Q(7,10),Q(1,2),Q(3,5)])}),
  say:(p,x,nm)=>'a firm gave '+nm+' jobs a stated chance of '+qs(p.c)+' of finishing on time; give how many should have finished on time for the firm to be true to its word',
  f:(x,p)=>{ const n=wh(x); return n>1&&n<=999&&wh(qm(x,p.c))!==null?qm(x,p.c):null; },
  w:(x,p)=>W3_r08stat3(qm(x,p.c),[['the jobs that miss are counted',qm(x,qsub(Q(1),p.c))],['every job is counted as on time',x],['one half is taken whatever the chance stated',qd(x,Q(2))],['the chance is read as a count of jobs',qm(p.c,Q(10))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.c)+' = '+r});
/* crowd: the crowd's squared miss is the members' mean squared miss less the spread of their guesses */
nl('8·stat3.crowd',{cite:'the crowd technique',mk:()=>({s:pick([4,9,16,25,36,100,136])}),
  say:(p,x,nm)=>'the members of a crowd miss the truth by a mean squared miss of '+nm+', and the spread of their guesses, the mean of the squared distances from their mean, is '+p.s+'; give the squared miss of the crowd’s mean guess',
  f:(x,p)=>qpos(x)&&qlt(Q(p.s),x)?qsub(x,Q(p.s)):null,
  w:(x,p)=>W3_r08stat3(qsub(x,Q(p.s)),[['the spread is added, not taken away',qa(x,Q(p.s))],['the crowd is taken to miss like its average member',x],['the spread is given as the crowd’s miss',Q(p.s)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.s+' = '+r});
/* write-alone: n members each rank a private top three, 3, 2 and 1 points */
nl('8·stat3.points',{cite:'the write-alone technique',mk:()=>({}),
  say:(p,x,nm)=>'a team of '+nm+' members each privately rank a top three of the listed ideas, 3 points for first, 2 for second and 1 for third; give how many points are handed out in all',
  f:x=>{ const n=wh(x); return n>=2&&n<=150?Q(6*n):null; },
  w:x=>{ const n=wh(x); return W3_r08stat3(Q(6*n),[['only the first places are counted',3*n],['each member’s ranking is counted as one point',n],['the points are taken as 3 + 2 + 1 for the whole team',6],['each member is taken to give 3 points to each of three ideas',9*n]]); },
  ln:(x,p,r)=>qs(x)+' × (3 + 2 + 1) = '+r});
/* hidden-points: members each knowing a different two of one choice's points pool them all */
nl('8·stat3.hidden',{cite:'the hidden-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' members choose between two suppliers, and each member knows a different two of one supplier’s good points; give that supplier’s total when every member lists what only they know',
  f:x=>{ const n=wh(x); return n>=2&&n<=50?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r08stat3(Q(2*n),[['one member’s two points are taken as the total',2],['each member is counted as one point',n],['the members are added to the two points',n+2],['the points held by one member are counted once each member hears them',2*n*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* pleasure-sum: strength × days × sureness × soonness × people for one consequence */
nl('8·stat3.pleasure',{cite:'the pleasure-sum technique',mk:()=>pick([{s:2,d:1,c:Q(9,10),o:Q(1)},{s:1,d:3,c:Q(1,2),o:Q(1)},{s:2,d:2,c:Q(4,5),o:Q(1,2)},{s:1,d:1,c:Q(3,4),o:Q(1)}]),
  say:(p,x,nm)=>'a council scores one pleasure of an act: strength '+p.s+', lasting '+p.d+' day'+(p.d===1?'':'s')+', sureness '+qs(p.c)+', soonness '+qs(p.o)+', touching '+nm+' people; give its score',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=qm(qm(qm(x,Q(p.s*p.d)),p.c),p.o); return r.q===1?r:null; },
  w:(x,p)=>W3_r08stat3(qm(qm(qm(x,Q(p.s*p.d)),p.c),p.o),[['the sureness is left out',qm(qm(x,Q(p.s*p.d)),p.o)],['the people are left out',qm(qm(Q(p.s*p.d),p.c),p.o)],['the scores are added, not multiplied',qa(qa(qa(x,Q(p.s+p.d)),p.c),p.o)],['the soonness is left out',qm(qm(x,Q(p.s*p.d)),p.c)]]),
  ln:(x,p,r)=>p.s+' × '+p.d+' × '+qs(p.c)+' × '+qs(p.o)+' × '+qs(x)+' = '+r});
/* given-back: (expected fall − seen fall) ÷ expected fall */
nl('8·stat3.given',{cite:'the given-back technique',mk:()=>({s:pick([10,15,16,20])}),
  say:(p,x,nm)=>'a safety change was expected to cut injuries per kilometre by '+nm+' percent, but they fell by only '+p.s+' percent; give the share of the gain given back',
  f:(x,p)=>qpos(x)&&qlt(Q(p.s),x)?qd(qsub(x,Q(p.s)),x):null,
  w:(x,p)=>W3_r08stat3(qd(qsub(x,Q(p.s)),x),[['the seen fall is taken over the expected',qd(Q(p.s),x)],['the gap is taken over the seen fall',qd(qsub(x,Q(p.s)),Q(p.s))],['the gap in percent is given, not its share',qsub(x,Q(p.s))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.s+') ÷ '+qs(x)+' = '+r});
/* given-back: a harm rate split into parts that multiply */
nl('8·stat3.rate',{cite:'the given-back technique',mk:()=>pick([{a:Q(7,10),b:Q(6,5)},{a:Q(1,2),b:Q(3,2)},{a:Q(3,5),b:Q(5,4)},{a:Q(4,5),b:Q(5,4)}]),
  say:(p,x,nm)=>'a fleet has '+nm+' injuries per million kilometres; new brakes make injuries per crash '+qs(p.a)+' of what they were, and bolder driving makes crashes per kilometre '+qs(p.b)+' of what they were; give the new rate',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(qm(x,p.a),p.b); return r; },
  w:(x,p)=>W3_r08stat3(qm(qm(x,p.a),p.b),[['only the brakes are counted',qm(x,p.a)],['the two changes are added, not multiplied',qm(x,qsub(qa(p.a,p.b),Q(1)))],['the bolder driving is divided in, not multiplied',qd(qm(x,p.a),p.b)],['only the bolder driving is counted',qm(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' × '+qs(p.b)+' = '+r});
sd('8·stat3.counts','8·stat3','chances, counts and falls',()=>pick([pick([Q(9,10),Q(7,10),Q(1,5),Q(3,5),Q(1,10),Q(1,2),Q(2,3),Q(1,3)]),pick([3,4,5,7,10,20]),pick([30,40,60]),pick([200,1600,52,100])]));
//@st
const V3_r08stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* heeded-warning: the damage with nothing done to what the warning saved, less the walls' cost and the damage with them */
T('8·stat3.saved','8·stat3','dollars','dollars','the heeded-warning technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(1,5),Q(1,10)],[Q(1,10),Q(1,10)],[Q(1,4),Q(1,4)],[Q(1,10),Q(1,5)]].filter(([a,b])=>nice(qm(q.v,qa(Q(1),qn(qa(a,b)))))&&qf(q.v)<=99999)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the damage a forecast flood would do to a town if nothing were done; sandbag walls cost '+qs(p.a)+' of that and leave damage of '+qs(p.b)+' of it, and a heeded warning is judged by the outcome had nobody responded: find what the warning saved, in dollars',
  (p,x)=>qm(x,qa(Q(1),qn(qa(p.a,p.b)))),
  (p,x)=>V3_r08stat3(qm(x,qa(Q(1),qn(qa(p.a,p.b)))),[[qm(x,qa(Q(1),qn(p.b))),'the walls’ cost is forgotten'],[qm(x,qa(p.a,p.b)),'what was seen, the walls and the small damage, is given'],[qm(x,qa(Q(1),qn(p.a))),'the damage with the walls is forgotten']]));
//@src
S('8·stat3.s_flood','8·stat3','dollars','a flood forecast',()=>{ const n=pk([10000,20000,40000,50000,80000]), w=pk(WHO); return {v:Q(n),story:w+' reads a flood forecast at '+AT()+': with nothing done, the river would do '+n.toLocaleString('en-US')+' dollars of damage.'}; });
