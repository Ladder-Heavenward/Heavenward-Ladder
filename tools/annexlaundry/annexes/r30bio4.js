/* 30·bio4 How Far Back Is the Common Ancestor? (biology, rung 30). Techniques: back-tree, next-event, two-count, silent-yardstick,
   match, one-swap, walking-repeat, shared-stretch, age-from-share.
   Numbers from the page: back-tree depth 4N(1 − 1/n), total length 4N(1 + 1/2 + ⋯ + 1/(n − 1)); making at 2 a minute and breaking
   at 0.5 a minute each, total rate 2 + 0.5n; θ from the sites, 11 over 2.28, and a site in j of n copies weighted j(n − j)/(n(n − 1)/2);
   the ratio (14/690)/(21/210); two copies the same form with chance 1/(1 + θ), forms θ/θ + θ/(θ + 1) + ⋯; one new copy takes over
   with chance (1 − r^(−i))/(1 − r^(−N)), i/N with no edge; repeat lengths spread μt, 0.6 at μ = 0.001 giving 600; a shared stretch
   averages 50/g units. Site counts and the other counts in the links are cases.
   Number links only: the page's amounts are generations, copies, sites and map units, and the web has no unit for generations; a new one
   would have no way out. No link: the age-from-share rule −2p ln p/(1 − p) needs a log that is not exact; the next-event wait −ln u/R
   is exact only for u a power of e. */
//@nl
const W_r30bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r30bio4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const H_r30bio4=n=>{ let s=Q(0); for(let i=1;i<=n;i++) s=qa(s,Q(1,i)); return s; };
/* back-tree: depth as a share of 4N, 1 − 1/n */
nl('30·bio4.depth',{cite:'the back-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'in a population with drift alone, '+nm+' copies of a stretch of DNA are traced back until they meet in one; give the back-tree’s average depth as a share of 4N generations',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n-1,n):null; },
  w:x=>{ const n=wh(x); return W_r30bio4(Q(n-1,n),[['the depth is taken as the whole 4N',Q(1)],['only the first meeting’s wait is kept',Q(1,n)],['the last two lines’ wait is taken as the whole depth',Q(1,2)],['the share of the depth is taken as 1/(n − 1) short',Q(n-2,n-1)]]); },
  ln:(x,p,r)=>'depth = 4N(1 − 1/n) = 4N(1 − 1/'+qs(x)+') = '+r+' of 4N'});
/* back-tree: total length as a multiple of 4N, 1 + 1/2 + ⋯ + 1/(n − 1) */
nl('30·bio4.length',{cite:'the back-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'in a population with drift alone, the back-tree of '+nm+' copies is traced; give its average total length, the time added along all its lines, as a multiple of 4N generations',
  f:x=>{ const n=wh(x); if(!n||n<2||n>8) return null; const r=H_r30bio4(n-1); return ok_r30bio4(r)?r:null; },
  w:x=>{ const n=wh(x); return W_r30bio4(H_r30bio4(n-1),[['the depth is given, not the length',Q(n-1,n)],['each line is taken to run the whole 4N',Q(n-1)],['the sum is run to 1/n',H_r30bio4(n)],['the sum is run to 1/(n − 2)',n>2?H_r30bio4(n-2):null]]); },
  ln:(x,p,r)=>'length = 4N(1 + 1/2 + ⋯ + 1/('+qs(x)+' − 1)) = '+r+' × 4N'});
/* next-event: the total rate, making plus breaking for each message */
nl('30·bio4.rate',{cite:'the next-event technique',mk:()=>pick([{m:2,b:Q(1,2)},{m:3,b:Q(1,2)},{m:1,b:Q(1,4)},{m:4,b:1}]),
  say:(p,x,nm)=>'a gene makes copies of its message at '+p.m+' a minute, and each of '+nm+' messages now in the cell breaks down at '+qs(p.b)+' a minute; give the total rate of the next event, a minute',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const r=qa(Q(p.m),qm(p.b,x)); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>W_r30bio4(qa(Q(p.m),qm(p.b,x)),[['the breaking is counted for one message only',qa(Q(p.m),p.b)],['the making is left out',qm(p.b,x)],['the making is counted once for each message too',qm(qa(Q(p.m),p.b),x)],['the rates are multiplied, not added',qm(Q(p.m),qm(p.b,x))]]),
  ln:(x,p,r)=>'R = '+p.m+' + '+qs(p.b)+' × '+qs(x)+' = '+r});
/* two-count: θ from the changed sites, S/(1 + 1/2 + ⋯ + 1/(n − 1)) */
nl('30·bio4.theta',{cite:'the two-count technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'lined up, '+p.n+' copies of one stretch of DNA differ at '+nm+' sites; give θ from the count of changed sites',
  f:(x,p)=>{ const s=wh(x); if(!s||s<1) return null; const r=qd(x,H_r30bio4(p.n-1)); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>W_r30bio4(qd(x,H_r30bio4(p.n-1)),[['the count is not divided at all',x],['the sum is run to 1/n',qd(x,H_r30bio4(p.n))],['the count is divided by n − 1',qd(x,Q(p.n-1))],['the count is divided by n',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>'θ = S/(1 + ⋯ + 1/'+(p.n-1)+') = '+qs(x)+' ÷ '+qs(H_r30bio4(p.n-1))+' = '+r});
/* two-count: a site in j of n copies adds to the pair count in j(n − j) of n(n − 1)/2 pairs */
nl('30·bio4.weigh',{cite:'the two-count technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'among '+p.n+' copies, the changed letter at one site sits in '+nm+' of them; give the share of all the pairs of copies that split there',
  f:(x,p)=>{ const j=wh(x); if(!j||j<1||j>=p.n) return null; const r=Q(2*j*(p.n-j),p.n*(p.n-1)); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>{ const j=wh(x); return W_r30bio4(Q(2*j*(p.n-j),p.n*(p.n-1)),[['the share of copies with the letter is given',Q(j,p.n)],['the pairs are counted in order, so the half is lost',Q(j*(p.n-j),p.n*(p.n-1))],['every changed site is taken to split one pair',Q(2,p.n*(p.n-1))],['the copies without the letter are left out',Q(2*j,p.n*(p.n-1))]]); },
  ln:(x,p,r)=>'j(n − j)/(n(n − 1)/2) = '+qs(x)+' × '+(p.n-wh(x))+' ÷ '+(p.n*(p.n-1)/2)+' = '+r});
/* silent-yardstick: amino changes per amino site over silent changes per silent site */
nl('30·bio4.ratio',{cite:'the silent-yardstick technique',mk:()=>pick([{s:200,a:600,d:4},{s:300,a:900,d:3},{s:100,a:300,d:2},{s:200,a:800,d:2}]),
  say:(p,x,nm)=>'a gene has '+p.s+' sites where a change would be silent and '+p.a+' where it would alter an amino acid; two kinds differ by '+p.d+' silent changes and '+nm+' amino changes; give the ratio of amino changes a site to silent changes a site',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const r=qd(qd(x,Q(p.a)),Q(p.d,p.s)); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>W_r30bio4(qd(qd(x,Q(p.a)),Q(p.d,p.s)),[['the sites are left out, the changes set straight against each other',qd(x,Q(p.d))],['the two counts of sites are swapped',qd(qd(x,Q(p.s)),Q(p.d,p.a))],['the ratio is turned over',qd(Q(p.d,p.s),qd(x,Q(p.a)))]]),
  ln:(x,p,r)=>'('+qs(x)+'/'+p.a+') ÷ ('+p.d+'/'+p.s+') = '+r});
/* match: two copies are the same form with chance 1/(1 + θ) */
nl('30·bio4.same',{cite:'the match technique',mk:()=>({}),
  say:(p,x,nm)=>'at a marker where every change makes a new form, a population at rest has θ = '+nm+'; give the chance that two copies drawn at random are the same form',
  f:x=>{ if(!(x.p>0)) return null; const r=qi(qa(Q(1),x)); return ok_r30bio4(r)?r:null; },
  w:x=>W_r30bio4(qi(qa(Q(1),x)),[['the chance of a mixed pair is given',qd(x,qa(Q(1),x))],['the meeting’s rate 1 is left out',qi(x)],['the change rate is counted twice, once a line',qi(qa(Q(1),qm(Q(2),x)))]]),
  ln:(x,p,r)=>'P(meet first) = 1/(1 + θ) = 1/(1 + '+qs(x)+') = '+r});
/* match: forms in n copies average θ/θ + θ/(θ + 1) + ⋯ + θ/(θ + n − 1) */
const FK_r30bio4=(t,n)=>{ let s=Q(0); for(let i=0;i<n;i++) s=qa(s,qd(t,qa(t,Q(i)))); return s; };
nl('30·bio4.forms',{cite:'the match technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'at a marker where every change makes a new form, θ = '+nm+'; give the average count of forms in a sample of '+p.n+' copies',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=FK_r30bio4(x,p.n); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>W_r30bio4(FK_r30bio4(x,p.n),[['every copy is taken to be its own form',Q(p.n)],['the first term, θ/θ, is left out',qsub(FK_r30bio4(x,p.n),Q(1))],['the sum is run one term too far',FK_r30bio4(x,p.n+1)],['θ is taken as the count of forms',x]]),
  ln:(x,p,r)=>'E K = Σ θ/(θ + i), i from 0 to '+(p.n-1)+', θ = '+qs(x)+': '+r});
/* one-swap: from i of N with fitness r against 1, take-over chance (1 − r^(−i))/(1 − r^(−N)) */
const TK_r30bio4=(i,r,N)=>qd(qsub(Q(1),qi(qpow(r,i))),qsub(Q(1),qi(qpow(r,N))));
nl('30·bio4.take',{cite:'the one-swap technique',mk:()=>pick([{i:1,N:2},{i:1,N:3},{i:2,N:3}]),
  say:(p,x,nm)=>'a crack holds '+p.N+' plants; each season one dies at random and a seed fills the gap, picked by seed setting; '+p.i+' of them '+(p.i===1?'is':'are')+' a new kind that sets seed '+nm+' times as well as the rest; give the chance its kind fills the crack',
  f:(x,p)=>{ if(!(x.p>x.q)) return null; const r=TK_r30bio4(p.i,x,p.N); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>W_r30bio4(TK_r30bio4(p.i,x,p.N),[['the edge is ignored, so i/N',Q(p.i,p.N)],['the large-population chance 1 − 1/r is used',qsub(Q(1),qi(x))],['the sum is not divided by its value at N',qsub(Q(1),qi(qpow(x,p.i)))],['the odds are turned, 1/r up against 1 down',TK_r30bio4(p.i,qi(x),p.N)]]),
  ln:(x,p,r)=>'h = (1 − r^−'+p.i+')/(1 − r^−'+p.N+'), r = '+qs(x)+': '+r});
/* walking-repeat: the spread of lengths is μt, so t = spread ÷ μ */
nl('30·bio4.repeat',{cite:'the walking-repeat technique',mk:()=>({m:pick([1,2,3,4])}),
  say:(p,x,nm)=>'repeat lengths in a group grown from one founding copy spread with a spread of '+nm+' thousandths of a repeat squared, and a copy slips with chance '+p.m+' in a thousand a generation; give the generations since the founder',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.m)); return ok_r30bio4(r)?r:null; },
  w:(x,p)=>{ const r=qd(x,Q(p.m)), s=(()=>{ const a=Math.round(Math.sqrt(r.p)), b=Math.round(Math.sqrt(r.q)); return a*a===r.p&&b*b===r.q?Q(a,b):null; })();
    return W_r30bio4(r,[['the spread is taken to grow with the square of the time',s],['two copies’ difference is used, so the time is halved',qd(x,Q(2*p.m))],['the slip chance multiplies',qm(x,Q(p.m))],['the slip is taken as half up, half down, so μ is halved',qd(x,Q(p.m,2))]].filter(z=>z[1])); },
  ln:(x,p,r)=>'t = spread/μ = '+qs(x)+' ÷ '+p.m+' = '+r+' generations'});
/* shared-stretch: a stretch handed down whole averages 50/g units, so g = 50 ÷ the average */
nl('30·bio4.cousin',{cite:'the shared-stretch technique',mk:()=>({}),
  say:(p,x,nm)=>'two animals share runs handed down whole from one ancestor, averaging '+nm+' units on a map with one swap per hundred units each handing-on; give the generations back to the shared ancestor',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(Q(50),x); return ok_r30bio4(r)?r:null; },
  w:x=>W_r30bio4(qd(Q(50),x),[['the path is counted as g handings-on, not 2g',qd(Q(100),x)],['the path is counted four times over',qd(Q(25),x)],['the average is divided by 50',qd(x,Q(50))]]),
  ln:(x,p,r)=>'average = 100/(2g) ⇒ g = 50/'+qs(x)+' = '+r});
sd('30·bio4.counts','30·bio4','copies, sites, θ and map lengths',()=>pick([pick([2,3,4,5,6]),pick([6,11,12,22]),pick([Q(1,2),1,2,3]),pick([10,24,25,50])]));
