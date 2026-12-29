/* 24·bio2 Where Does a Population Settle? (biology, rung 24). Techniques: stock-rule, floor, lag, release, patch, host-wasp, spared-rare.
   Numbers only from the page: the levelling rule N' = RN/(1 + (R − 1)N/K), slope 1/R at its rest (R = 3, K = 1000); the catch is the gap
   between the rule and the diagonal; the floor rule with r = 0.2, A = 50, K = 1000 has slope −r(K/A − 1) = −3.8 at its ceiling; a steady
   swing has a period of four lags; the release threshold S/(R − 1) (9 million over 4) and N' = RN·N/(N + S); the held share 1 − e/c
   (1 − 0.1/0.5 = 0.8) and the weaker kind's c₂ > c₁²/e (2.5); the wasps' rest H* = λP* ÷ (λ − 1) (λ = 2: 69 and 139); diet odds are c times
   the odds on offer. Other rates, releases and stocks are made-up cases.
   No link: the hard-crowding rule's runs need e to a power that is not exact (its slope 1 − r is read on the page as a sign, not dealt);
   rτ = π/2 needs π (the four-lag period is linked instead); the spared-rare rule's slope 0.75 comes from a long derivative of one case. */
//@nl
const U_r24bio2=v=>typeof v==='number'?Q(v):v;
const W_r24bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.q>=1)||q.p===0||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r24bio2=x=>!!x&&x.p>0&&x.q>=1;
/* stock-rule: the levelling rule's slope at its rest is 1/R */
nl('24·bio2.slope',{cite:'the stock-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a stock that breeds once a year follows the levelling rule N′ = RN/(1 + (R − 1)N/K), and when sparse it multiplies '+nm+' times a year; give the slope of the rule at its rest, N = K',
  f:x=>P_r24bio2(x)&&x.p>x.q&&x.p<=12*x.q?qi(x):null,
  w:x=>W_r24bio2(qi(x),[['the multiplier itself is read as the slope',x],['the hard-crowding rule’s slope, 1 − r, is used',qsub(Q(1),x)],['the diagonal’s slope, 1, is taken for the rule’s',Q(1)],['the slope is taken as one over R − 1',qsub(x,Q(1)).p>0?qi(qsub(x,Q(1))):null]]),
  ln:(x,p,r)=>'slope at the rest = 1/R = 1/'+qs(x)+' = '+r});
/* stock-rule: the steady catch is the rule's next count less this year's */
nl('24·bio2.catch',{cite:'the stock-rule technique',mk:()=>pick([{R:3,K:1000},{R:2,K:1000},{R:3,K:600},{R:4,K:900}]),
  say:(p,x,nm)=>'a fish stock of '+nm+' spawners follows the levelling rule with R = '+p.R+' and a rest at K = '+p.K+'; give the catch each year that leaves the stock where it was, the gap between the rule and the diagonal',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>=p.K) return null; return qsub(Q(p.R*n*p.K,p.K+(p.R-1)*n),Q(n)); },
  w:(x,p)=>{ const n=x.p; return W_r24bio2(qsub(Q(p.R*n*p.K,p.K+(p.R-1)*n),Q(n)),[['next year’s whole stock is taken as the catch',Q(p.R*n*p.K,p.K+(p.R-1)*n)],['crowding is left out, so the catch is (R − 1)N',Q((p.R-1)*n)],['R is put in the crowding term instead of R − 1',qsub(Q(p.R*n*p.K,p.K+p.R*n),Q(n))],['the gap to the ceiling is taken as the catch',Q(p.K-n)]]); },
  ln:(x,p,r)=>p.R+' × '+qs(x)+' ÷ (1 + '+(p.R-1)+' × '+qs(x)+'/'+p.K+') − '+qs(x)+' = '+r});
/* floor: how firmly the ceiling holds, the size of the slope −r(K/A − 1) */
nl('24·bio2.firm',{cite:'the floor technique',mk:()=>({r:pick([Q(1,5),Q(1,10),Q(1,2),Q(1,4)])}),
  say:(p,x,nm)=>'a colony that needs company grows by P′ = rP(P/A − 1)(1 − P/K) with r = '+qs(p.r)+', and its ceiling is '+nm+' times its floor; give the size of the rule’s slope at the ceiling, where it is negative',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=100?qm(p.r,Q(n-1)):null; },
  w:(x,p)=>W_r24bio2(qm(p.r,qsub(x,Q(1))),[['the floor’s slope, r(1 − A/K), is used',qm(p.r,qsub(Q(1),qi(x)))],['the 1 is not taken away, so r·K/A',qm(p.r,x)],['the slope at nought, r, is used',p.r],['the 1 is added, not taken away',qm(p.r,qa(x,Q(1)))]]),
  ln:(x,p,r)=>'|F′(K)| = r(K/A − 1) = '+qs(p.r)+' × ('+qs(x)+' − 1) = '+r});
/* release: the threshold S/(R − 1) */
nl('24·bio2.thresh',{cite:'the release technique',mk:()=>({R:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'growers release '+nm+' million sterile males each generation into a wild fly population that multiplies '+p.R+' times a generation with none released; give the wild count, in millions, below which it collapses',
  f:(x,p)=>P_r24bio2(x)?qd(x,Q(p.R-1)):null,
  w:(x,p)=>W_r24bio2(qd(x,Q(p.R-1)),[['the release is divided by R, not R − 1',qd(x,U_r24bio2(p.R))],['the release is multiplied by R − 1',qm(x,Q(p.R-1))],['the release is divided by R + 1',qd(x,Q(p.R+1))],['the release itself is taken as the threshold',x]]),
  ln:(x,p,r)=>'N* = S/(R − 1) = '+qs(x)+' ÷ '+(p.R-1)+' = '+r});
/* release: next generation's wild count, R N · N/(N + S) */
nl('24·bio2.nextgen',{cite:'the release technique',mk:()=>pick([{R:5,S:9},{R:3,S:2},{R:4,S:6},{R:2,S:2},{R:5,S:3}]),
  say:(p,x,nm)=>'a wild fly population of '+nm+' million multiplies '+p.R+' times a generation with no release, and '+p.S+' million sterile males are set free each generation; give next generation’s wild count, in millions',
  f:(x,p)=>P_r24bio2(x)?qd(qm(U_r24bio2(p.R),qm(x,x)),qa(x,U_r24bio2(p.S))):null,
  w:(x,p)=>W_r24bio2(qd(qm(U_r24bio2(p.R),qm(x,x)),qa(x,U_r24bio2(p.S))),[['the fertile share is taken as N/S, not N/(N + S)',qd(qm(U_r24bio2(p.R),qm(x,x)),U_r24bio2(p.S))],['the release is left out, so RN',qm(U_r24bio2(p.R),x)],['the sterile share is used, S/(N + S)',qd(qm(Q(p.R*p.S),x),qa(x,U_r24bio2(p.S)))]]),
  ln:(x,p,r)=>p.R+' × '+qs(x)+' × '+qs(x)+'/('+qs(x)+' + '+p.S+') = '+r});
/* patch: the held share at rest, 1 − e/c, from c as a multiple of e */
nl('24·bio2.held',{cite:'the patch technique',mk:()=>({}),
  say:(p,x,nm)=>'a frog settles empty ponds at a rate '+nm+' times the rate at which a pond loses its frogs, p′ = cp(1 − p) − ep; give the share of ponds held at rest',
  f:x=>P_r24bio2(x)&&x.p>x.q&&x.q<=12?qsub(Q(1),qi(x)):null,
  w:x=>W_r24bio2(qsub(Q(1),qi(x)),[['the loss over the settling, e/c, is given',qi(x)],['the rest is read as c/(c + e)',qd(x,qa(x,Q(1)))],['every pond is taken to be held',Q(1)],['the 1 is left out and e/c doubled',qsub(Q(1),qd(Q(2),x)).p>0?qsub(Q(1),qd(Q(2),x)):null]]),
  ln:(x,p,r)=>'p* = 1 − e/c = 1 − 1/'+qs(x)+' = '+r});
/* patch: the weaker kind needs a settling rate above c₁²/e */
nl('24·bio2.quick',{cite:'the patch technique',mk:()=>({e:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'the stronger of two frogs settles ponds at '+nm+' a year and a pond is lost at '+qs(p.e)+' a year; give the settling rate the weaker frog must pass to get started, c₁²/e',
  f:(x,p)=>P_r24bio2(x)&&qlt(p.e,x)?qd(qm(x,x),p.e):null,
  w:(x,p)=>W_r24bio2(qd(qm(x,x),p.e),[['the stronger’s rate is not squared',qd(x,p.e)],['the loss rate is left out',qm(x,x)],['the stronger’s own rate is taken as enough',x]]),
  ln:(x,p,r)=>'c₂ > c₁²/e = '+qs(x)+'² ÷ '+qs(p.e)+' = '+r});
/* host-wasp: hosts at rest from wasps at rest, H* = λP* ÷ (λ − 1) */
nl('24·bio2.hosts',{cite:'the host-wasp technique',mk:()=>({l:pick([2,3,4,5])}),
  say:(p,x,nm)=>'wasps searching at random rest at '+nm+' a patch, and missed caterpillars multiply '+p.l+' times a year, H′ = λHe^(−aP), P′ = H(1 − e^(−aP)); give the caterpillars a patch at rest',
  f:(x,p)=>P_r24bio2(x)?qd(qm(U_r24bio2(p.l),x),Q(p.l-1)):null,
  w:(x,p)=>W_r24bio2(qd(qm(U_r24bio2(p.l),x),Q(p.l-1)),[['the wasps are multiplied by λ alone',qm(U_r24bio2(p.l),x)],['the wasps are divided by λ − 1',qd(x,Q(p.l-1))],['hosts and wasps are taken to rest at the same count',x]]),
  ln:(x,p,r)=>'H* = λP* ÷ (λ − 1) = '+p.l+' × '+qs(x)+' ÷ '+(p.l-1)+' = '+r});
/* spared-rare: share in the diet from the share on offer, odds for odds times the liking c */
nl('24·bio2.diet',{cite:'the spared-rare technique',mk:()=>({c:pick([2,3,Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a prey colour makes up '+nm+' of what a thrush finds on offer, and with no switching the odds in its diet are '+qs(U_r24bio2(p.c))+' times the odds on offer; give the colour’s share of the diet',
  f:(x,p)=>P_r24bio2(x)&&qlt(x,Q(1))?qd(qm(U_r24bio2(p.c),x),qa(qm(U_r24bio2(p.c),x),qsub(Q(1),x))):null,
  w:(x,p)=>W_r24bio2(qd(qm(U_r24bio2(p.c),x),qa(qm(U_r24bio2(p.c),x),qsub(Q(1),x))),[['the liking multiplies the share, not the odds',qm(U_r24bio2(p.c),x)],['the odds are left as odds, not turned back to a share',qd(qm(U_r24bio2(p.c),x),qsub(Q(1),x))],['the liking is left out',x]]),
  ln:(x,p,r)=>'odds '+qs(U_r24bio2(p.c))+' × '+qs(x)+'/(1 − '+qs(x)+'), as a share = '+r});
sd('24·bio2.counts','24·bio2','stocks, releases and rates',()=>pick([pick([100,250,500,200,300]),pick([2,3,4,5,9,20]),pick([Q(1,2),Q(1,5),Q(1,3),Q(3,2),Q(1,4)]),pick([1,2,3,6,10,69])]));
//@st
const SI_r24bio2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24bio2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24bio2(v);
const V_r24bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24bio2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r24bio2=(a,b)=>qa(a,qn(b));
const CT_r24bio2=(n,R,K)=>SUB_r24bio2(qd(qm(Q(R*K),n),qa(Q(K),qm(Q(R-1),n))),n);
/* stock-rule: this year's spawners to the steady catch under the levelling rule */
T('24·bio2.catchst','24·bio2','fish','fish caught a year','the stock-rule technique',
  (q,c)=>{ const o=pk([[3,1000],[2,1000],[3,600],[4,900],[3,2000]].filter(([R,K])=>q.v.p<K*q.v.q&&OK_r24bio2(CT_r24bio2(q.v,R,K)))); return o?{R:o[0],K:o[1]}:null; },
  p=>'that is this year’s spawners in a fish stock that breeds once a year by the levelling rule N′ = RN/(1 + (R − 1)N/K), with R = '+p.R+' and a rest at K = '+p.K.toLocaleString('en-US')+'; the catch that leaves the stock where it was is next year’s count less this year’s: find it in fish caught a year',
  (p,x)=>CT_r24bio2(x,p.R,p.K),
  (p,x)=>V_r24bio2(CT_r24bio2(x,p.R,p.K),[[qd(qm(Q(p.R*p.K),x),qa(Q(p.K),qm(Q(p.R-1),x))),'next year’s whole stock is taken as the catch'],[qm(Q(p.R-1),x),'crowding is left out, so the catch is (R − 1)N'],[SUB_r24bio2(qd(qm(Q(p.R*p.K),x),qa(Q(p.K),qm(Q(p.R),x))),x),'R is put in the crowding term instead of R − 1']]));
/* lag: the lag of a population at the boundary to the period of its steady swing, four lags */
T('24·bio2.period','24·bio2','years','years','the lag technique',
  q=>qf(q.v)>=1/2&&qf(q.v)<=40&&OK_r24bio2(qm(q.v,Q(4)))?{}:null,
  ()=>'that is the lag between crowding and its cut to breeding in a population near its ceiling, at just the lag where a steady swing keeps going, growth rate times lag equal to a quarter turn; the swing’s period is four lags: find it in years',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r24bio2(qm(x,Q(4)),[[qm(x,Q(2)),'the period is taken as two lags, as a loop that flips sign each lag'],[x,'the period is taken as one lag'],[qd(x,Q(4)),'the lag is taken as four periods']]));
//@src
S('24·bio2.s_run','24·bio2','fish','spawners up a river',()=>{ const n=pk([100,200,250,300,500,600]), w=pk(WHO); return {v:Q(n),story:w+' counts the salmon that come up a river to spawn at '+AT()+': '+n+' fish.'}; });
S('24·bio2.s_lag','24·bio2','years','shrubs that regrow slowly',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' finds that the shrubs browsed by deer at '+AT()+' take '+n+' year'+(n===1?'':'s')+' to grow back.'}; });
