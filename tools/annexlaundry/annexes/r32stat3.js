/* 32·stat3 How Do You Read Chaos From One Measured Series? (statistics, rung 32). Techniques: delay, neighbour-test, pair-count,
   run-match, range-over-spread, box-wobble, switch-level, passed-information, mapping-across. No amount with a real unit is worked
   on the page (counts of caterpillars, readings, pairs and windows), so number links only. Numbers only from the page: more than twice
   the directions in delays; delay points (x_t, x_(t−τ), …, x_(t−(m−1)τ)); pairs of points; C(r) ≈ k r^D (a 112-fold rise over a
   tenfold r); A/B = 150/200; R/S ≈ c n^H, ½ for independent readings; F(16) = 4, F(256) = 32, α = log 8 / log 16 = 0.75;
   φ = Σ x_t x_(t−1) / Σ x²_(t−1), φ₁ ≈ 0.9 below, φ₂ ≈ 0.4 above; passed information = surprise given own past less given both.
   No link: the run-match score −ln(A/B) is never exact for these shares, so only the share is linked; the hidden wasps need a log that
   is not exact; mapping across scores guesses by a correlation that has nothing countable to hand on. */
//@nl
const W_r32stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32stat3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const LG_r32stat3=(n,b)=>{ if(!(n>=1)||!(b>=2)) return null; let k=0, t=1; while(t<n&&k<40){ t*=b; k++; } return t===n?k:null; };
/* delay: more than twice the directions the path fills */
nl('32·stat3.enough',{cite:'the delay technique',mk:()=>({}),
  say:(p,x,nm)=>'a hidden path fills '+nm+' directions; give the smallest number of delays that is more than twice that, enough for almost every reading and delay',
  f:x=>{ const n=wh(x); return n&&n<=200?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat3(Q(2*n+1),[['twice the directions is taken as enough',Q(2*n)],['one more than the directions is taken',Q(n+1)],['as many delays as directions are taken',Q(n)]]):[]; },
  ln:(x,p,r)=>'more than 2 × '+qs(x)+': 2 × '+qs(x)+' + 1 = '+r});
/* delay: the number of delay points a record of N readings makes with m delays spaced τ */
nl('32·stat3.points',{cite:'the delay technique',mk:()=>({m:pick([2,3,4,5]),t:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a record of '+nm+' readings is made into delay points of '+p.m+' delays spaced '+p.t+' reading'+(p.t===1?'':'s')+' apart, each point reaching back (m − 1)τ; give how many delay points it makes',
  f:(x,p)=>{ const n=wh(x), r=n-(p.m-1)*p.t; return n&&r>=2&&n<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat3(Q(n-(p.m-1)*p.t),[['each point is taken to reach back mτ',Q(n-p.m*p.t)],['every reading is taken to start a point',Q(n)],['the spacing of the delays is forgotten',Q(n-(p.m-1))],['the record is cut into separate pieces of m readings',n%p.m===0?Q(n/p.m):null]]):[]; },
  ln:(x,p,r)=>qs(x)+' − ('+p.m+' − 1) × '+p.t+' = '+r});
/* neighbour-test: the false neighbours as a share of the nearest pairs, in percent */
nl('32·stat3.false',{cite:'the neighbour-test technique',mk:()=>({b:pick([50,100,200,250,400,500])}),
  say:(p,x,nm)=>'of '+p.b+' nearest-neighbour pairs in m delays, '+nm+' fly far apart when one more delay is added; give the share of false neighbours, in percent',
  f:(x,p)=>{ const n=wh(x); if(!n||n>p.b) return null; const r=Q(100*n,p.b); return OK_r32stat3(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat3(Q(100*n,p.b),[['the pairs that stay close are counted',Q(100*(p.b-n),p.b)],['the share is left as a share, not a percent',Q(n,p.b)],['the count is taken as the percent',Q(n)]]):[]; },
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ '+p.b+' = '+r});
/* pair-count: all pairs among n delay points, n(n − 1)/2 */
nl('32·stat3.pairs',{cite:'the pair-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a cloud has '+nm+' delay points; give how many pairs of points the pair count runs over, before pairs close in time are left out',
  f:x=>{ const n=wh(x); return n&&n>=3&&n*(n-1)/2<=999?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat3(Q(n*(n-1)/2),[['each pair is counted both ways',Q(n*(n-1))],['each point is paired with itself as well',Q(n*(n+1)/2)],['the points are squared',Q(n*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) ÷ 2 = '+r});
/* pair-count: the number of directions from how far C rises when r rises k-fold, C ≈ k r^D */
nl('32·stat3.dim',{cite:'the pair-count technique',mk:()=>({k:pick([2,3,4,10])}),
  say:(p,x,nm)=>'over the straight stretch of a cloud’s pair count, C grows by a factor of '+nm+' when r grows by a factor of '+p.k+'; give the number of directions the cloud fills, the slope of log C against log r',
  f:(x,p)=>{ const n=wh(x), D=LG_r32stat3(n,p.k); return n&&D&&D>=1&&D<=12?Q(D):null; },
  w:(x,p)=>{ const n=wh(x), D=LG_r32stat3(n,p.k); return D?W_r32stat3(Q(D),[['the rise itself is taken as the number',Q(n)],['the rise is divided by the step in r',Q(n,p.k)],['the logs are put the wrong way up',Q(1,D)],['one is added for the time along the record',Q(D+1)]]):[]; },
  ln:(x,p,r)=>'D = log '+qs(x)+' ÷ log '+p.k+' = '+r});
/* run-match: the share of matching runs that still match one step longer */
nl('32·stat3.runs',{cite:'the run-match technique',mk:()=>({b:pick([10,12,20,24,30,40,60,120,200])}),
  say:(p,x,nm)=>'in a record of drop gaps, '+p.b+' pairs of runs match for m gaps and '+nm+' of them still match at m + 1; give the share that goes on matching, whose minus log is the run-match score',
  f:(x,p)=>{ const n=wh(x); if(!n||n>=p.b) return null; const r=Q(n,p.b); return OK_r32stat3(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat3(Q(n,p.b),[['the share is put the wrong way up',Q(p.b,n)],['the share that breaks is given',Q(p.b-n,p.b)],['the two counts are added below',Q(n,p.b+n)]]):[]; },
  ln:(x,p,r)=>'A/B = '+qs(x)+' ÷ '+p.b+' = '+r});
/* range-over-spread: for independent readings R/S grows as the root of the window */
nl('32·stat3.grow',{cite:'the range-over-spread technique',mk:()=>({}),
  say:(p,x,nm)=>'the windows of a record of independent readings are made '+nm+' times as long; give how many times the range over spread grows, as the window to the power ½',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?Q(r):null; },
  w:x=>{ const n=wh(x), r=Math.round(Math.sqrt(n)); return n?W_r32stat3(Q(r),[['the range is taken to grow as the window',Q(n)],['the window is halved, not rooted',Q(n,2)],['the power of long memory, ¾, is used',null],['the range is taken to stay the same',Q(1)]]):[]; },
  ln:(x,p,r)=>qs(x)+'^½ = '+r});
/* box-wobble: the slope from how far F rises when n rises, both powers of one base */
const BL_r32stat3=(n,k)=>{ for(const b of [2,3,10]){ const a=LG_r32stat3(n,b), c=LG_r32stat3(k,b); if(a&&c) return [a,c]; } return null; };
nl('32·stat3.slope',{cite:'the box-wobble technique',mk:()=>({k:pick([4,8,16,64,256,9,27,100,1000])}),
  say:(p,x,nm)=>'the box wobble F grows by a factor of '+nm+' when the box size grows by a factor of '+p.k+'; give the slope on log paper, log of the first over log of the second',
  f:(x,p)=>{ const n=wh(x), L=n&&n>=2?BL_r32stat3(n,p.k):null; return L?Q(L[0],L[1]):null; },
  w:(x,p)=>{ const n=wh(x), L=n&&n>=2?BL_r32stat3(n,p.k):null; return L?W_r32stat3(Q(L[0],L[1]),[['the rises are divided, not their logs',Q(n,p.k)],['the logs are put the wrong way up',Q(L[1],L[0])],['the log of the rise alone is taken',Q(L[0])],['one half, the slope for independent readings, is given',Q(1,2)]]):[]; },
  ln:(x,p,r)=>'α = log '+qs(x)+' ÷ log '+p.k+' = '+r});
/* switch-level: φ on one side, the sum of products over the sum of squares */
nl('32·stat3.phi',{cite:'the switch-level technique',mk:()=>({s:pick([10,20,40,50,60,100])}),
  say:(p,x,nm)=>'for the weeks after readings below the switch level, the sum of x_t x_(t−1) is '+nm+' and the sum of x²_(t−1) is '+p.s+'; give that side’s memory number φ',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(x,Q(p.s))) return null; const r=qd(x,Q(p.s)); return OK_r32stat3(r)?r:null; },
  w:(x,p)=>W_r32stat3(qd(x,Q(p.s)),[['the sums are put the wrong way up',qd(Q(p.s),x)],['the sum of products is taken as φ',x],['the sum of squares is rooted below',null]]),
  ln:(x,p,r)=>'φ = '+qs(x)+' ÷ '+p.s+' = '+r});
/* switch-level: the next expected departure, φ₁ = 9/10 at or below the level, φ₂ = 2/5 above */
nl('32·stat3.step',{cite:'the switch-level technique',mk:()=>({c:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a reservoir’s departure is '+nm+' this week; with the switch level at '+p.c+', φ = 9/10 for weeks after readings at or below it and φ = 2/5 after readings above it, give next week’s expected departure',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qlt(Q(p.c),x)?Q(2,5):Q(9,10)); return OK_r32stat3(r)?r:null; },
  w:(x,p)=>{ const hi=qlt(Q(p.c),x); return W_r32stat3(qm(x,hi?Q(2,5):Q(9,10)),[['the rule from the other side of the level is used',qm(x,hi?Q(9,10):Q(2,5))],['the two memory numbers are averaged',qm(x,Q(13,20))],['the departure is taken to stay',x]]); },
  ln:(x,p,r)=>qs(x)+(qlt(Q(p.c),x)?' > '+p.c+': 2/5 × ':' ≤ '+p.c+': 9/10 × ')+qs(x)+' = '+r});
/* passed-information: surprise given its own past less surprise given both pasts */
nl('32·stat3.passed',{cite:'the passed-information technique',mk:()=>({h:pick([Q(1,2),Q(1,4),Q(1,3),Q(1,6),Q(1,8),Q(1,10),Q(1,12)])}),
  say:(p,x,nm)=>'the surprise left about a switch’s next state is '+nm+' bit given its own last state, and '+qs(p.h)+' bit given both switches’ last states; give the information passed to it, in bits',
  f:(x,p)=>{ if(!qlt(p.h,x)||qlt(Q(1),x)) return null; const r=qsub(x,p.h); return OK_r32stat3(r)?r:null; },
  w:(x,p)=>W_r32stat3(qsub(x,p.h),[['the surprise given both pasts is given',p.h],['the two surprises are added',qa(x,p.h)],['the surprise given its own past is given',x]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.h)+' = '+r});
sd('32·stat3.seed','32·stat3','directions, readings, counts and rises',()=>pick([pick([2,3,4,5]),pick([100,200,500,64,16,8,4,32,10]),pick([Q(1),Q(3,4),Q(2,3)]),pick([4,9,16,25,100])]));
