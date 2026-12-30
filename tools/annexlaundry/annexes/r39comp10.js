/* 39·comp10 How Many Steps Must a Sort Take? (computing, rung 39). Techniques: repeat-floor, answer-aware, charging, tag-sort-strip,
   replay, fixed-wiring, hidden-cost, wide-merge.
   Numbers from the page: every pair n(n − 1)/2, a scan n − 1; 3ᵐ ≥ n! (three answers a comparison); sort and walk n log₂ n + 2n,
   wrap n · h; best ≤ 2 × shortest first; insertion comparisons ≤ inversions + n − 1; key inside 2n log₂ n against n; a knockout
   n − 1 games then at most ⌈log₂ n⌉ a place; 2ⁿ checks of 0s and 1s, rounds 1 + 2 + … + k for 2ᵏ wires, 8 wires 19 boxes in 6 rounds,
   time ≥ max(work/p, span); beads the sum of the numbers; 64 GB over 1 GB is 64 runs, passes 1 + ⌈log_k r⌉.
   No stations: every amount the techniques work on is a count (comparisons, games, rounds, passes); the drive's gigabytes have no unit
   in the web, and runs are counted from them by a number link. Number links on the counts the page works with. */
//@nl
const W_r39comp10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r39comp10=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return k; };
const FA_r39comp10=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const P2_r39comp10=n=>n>=1&&(n&(n-1))===0;
/* repeat-floor: the fewest comparisons m with 3ᵐ ≥ n!, three answers a comparison */
nl('39·comp10.floor',{cite:'the repeat-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a method that learns only by comparing, each answer less, equal or more, must settle whether a list of '+nm+' items holds a repeat; give the fewest comparisons m with 3 to the power m at least n!, its floor on some list',
  f:x=>{ const n=wh(x); if(!n||n<3||n>12) return null; const F=FA_r39comp10(n); let m=0; while(Math.pow(3,m)<F) m++; return Q(m); },
  w:x=>{ const n=wh(x); if(!n||n<3||n>12) return []; const F=FA_r39comp10(n); let m=0; while(Math.pow(3,m)<F) m++; let b=0; while(Math.pow(2,b)<F) b++; return W_r39comp10(Q(m),[['two answers a comparison are counted, as for sorting',b],['only the scan of neighbours is counted',n-1],['every pair is counted',n*(n-1)/2],['the items, not their orders, are counted against 3ᵐ',LG3_r39comp10(n)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+FA_r39comp10(Math.min(12,wh(x)||1)).toLocaleString('en-US')+' ≤ 3 to the power '+r+', the least such power'});
const LG3_r39comp10=n=>{ let m=0; while(Math.pow(3,m)<n) m++; return m; };
/* repeat-floor: comparing every pair takes n(n − 1)/2 */
nl('39·comp10.pairs',{cite:'the repeat-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' numbers is checked for a repeat by comparing every pair; give how many comparisons that takes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(n*(n-1)/2),[['each pair is counted twice',n*(n-1)],['the scan of sorted neighbours is counted instead',n-1],['each item is compared with every item, itself too',n*n]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* answer-aware: sort and walk n log₂ n + 2n */
nl('39·comp10.walk',{cite:'the answer-aware technique',mk:()=>({}),
  say:(p,x,nm)=>'a fence is found round '+nm+' points by sorting them, about n log₂ n steps, and walking round, 2n more; give the count',
  f:x=>{ const n=wh(x); return n&&P2_r39comp10(n)&&n>=4&&n<=128?Q(n*LG_r39comp10(n)+2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(n*LG_r39comp10(n)+2*n),[['the walk is left out',n*LG_r39comp10(n)],['the walk is counted once round, n steps',n*LG_r39comp10(n)+n],['the sort is counted as n² steps',n*n+2*n]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+LG_r39comp10(wh(x))+' + 2 · '+qs(x)+' = '+r});
/* answer-aware: wrapping tests every point for each corner, n · h */
nl('39·comp10.wrap',{cite:'the answer-aware technique',mk:()=>({h:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a fence round '+nm+' points has '+p.h+' corners, and wrapping finds each next corner by testing every point; give the tests it makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.h&&n*p.h<=999?Q(n*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp10(Q(n*p.h),[['the corners and points are added',n+p.h],['the points are tested once only',n],['every pair of points is tested',n*(n-1)/2]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.h+' = '+r});
/* charging: a best schedule takes at most twice what shortest first took */
nl('39·comp10.charge',{cite:'the charging technique',mk:()=>({}),
  say:(p,x,nm)=>'a hall is booked shortest first, and that rule takes '+nm+' meetings; each taken meeting receives at most two charges from a best schedule, one on each end: give the most meetings a best schedule could hold',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(2*n),[['shortest first is taken to be best',n],['one charge on each taken meeting is allowed, plus one',n+1],['the bound is taken the wrong way, half',n%2===0?n/2:null],['three charges a meeting are allowed',3*n]]):[]; },
  ln:(x,p,r)=>'best ≤ 2 × '+qs(x)+' = '+r});
/* charging: insertion sort's comparisons are at most the inversions plus n − 1 */
nl('39·comp10.insert',{cite:'the charging technique',mk:()=>({n:pick([5,6,8,10,12,20])}),
  say:(p,x,nm)=>'insertion sort runs on a list of '+p.n+' items that holds '+nm+' inversions; each comparison but the last of each walk is charged to the inversion its swap removes: give the most comparisons it makes',
  f:(x,p)=>{ const i=wh(x); return i!==null&&i>=1&&i<=p.n*(p.n-1)/2?Q(i+p.n-1):null; },
  w:(x,p)=>{ const i=wh(x); return i?W_r39comp10(Q(i+p.n-1),[['the last comparison of each walk is left out',i],['one comparison is added for every item',i+p.n],['each inversion is charged twice',2*i+p.n-1]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.n+' − 1 = '+r});
/* tag-sort-strip: n key workings in place of about 2n log₂ n */
nl('39·comp10.tag',{cite:'the tag-sort-strip technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' items is sorted by a costly key; worked out inside each comparison that takes 2n log₂ n key workings, tagged once each n: give how many times fewer the tagging takes',
  f:x=>{ const n=wh(x); return n&&P2_r39comp10(n)&&n>=4&&n<=4096?Q(2*LG_r39comp10(n)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(2*LG_r39comp10(n)),[['one key a comparison is counted',LG_r39comp10(n)],['the log is left out',2],['the key workings saved are given as the items',n]]):[]; },
  ln:(x,p,r)=>'2n log₂ n ÷ n = 2 · log₂ '+qs(x)+' = '+r});
/* replay: ranking all n by a knockout and replays, at most (n − 1) + (n − 1)⌈log₂ n⌉ games */
nl('39·comp10.replay',{cite:'the replay technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' players is ranked by one knockout and then, for each next place, a replay of the games on the winner’s path; give the most games played',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q((n-1)+(n-1)*LG_r39comp10(n)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q((n-1)+(n-1)*LG_r39comp10(n)),[['the first knockout is forgotten',(n-1)*LG_r39comp10(n)],['the whole knockout is played again for each place',(n-1)*n],['one replay too many is counted',n-1+n*LG_r39comp10(n)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1) + ('+qs(x)+' − 1) · '+LG_r39comp10(wh(x))+' = '+r});
/* fixed-wiring: checking on 0s and 1s takes 2ⁿ inputs */
nl('39·comp10.checks',{cite:'the fixed-wiring technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed wiring of compare-swaps on '+nm+' wires is checked on every input of 0s and 1s; give how many inputs that is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(Math.pow(2,n)),[['every order of the inputs is counted',FA_r39comp10(n)],['two inputs a wire are added, not multiplied',2*n],['the wires are squared',n*n]]):[]; },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* fixed-wiring: 2ᵏ wires built up from pairs take 1 + 2 + … + k rounds */
nl('39·comp10.rounds',{cite:'the fixed-wiring technique',mk:()=>({}),
  say:(p,x,nm)=>'a sorting wiring for '+nm+' wires is built up from pairs by merging odd and even places, merging blocks of 2ʲ taking j rounds; give its rounds',
  f:x=>{ const n=wh(x); if(!n||!P2_r39comp10(n)||n<4||n>1024) return null; const k=LG_r39comp10(n); return Q(k*(k+1)/2); },
  w:x=>{ const n=wh(x); if(!n) return []; const k=LG_r39comp10(n); return W_r39comp10(Q(k*(k+1)/2),[['each doubling is taken as one round',k],['the last merge alone is counted twice over',k*k],['the doubled sum is not halved',k*(k+1)]]); },
  ln:(x,p,r)=>{ const k=LG_r39comp10(wh(x)); return '1 + 2 + … + '+k+' = '+k+' · '+(k+1)+' ÷ 2 = '+r; }});
/* fixed-wiring: with p workers the time is at least the larger of work/p and the span */
nl('39·comp10.time',{cite:'the fixed-wiring technique',mk:()=>pick([{b:19,s:6,n:8},{b:5,s:3,n:4}]),
  say:(p,x,nm)=>'a wiring sorts '+p.n+' wires with '+p.b+' boxes in '+p.s+' rounds, worked by '+nm+' workers; give the least number of steps it can take, the larger of the boxes over the workers and the rounds',
  f:(x,p)=>{ const w=wh(x); return w&&w>=1&&w<=12?(w*p.s>=p.b?Q(p.s):Q(p.b,w)):null; },
  w:(x,p)=>{ const w=wh(x); return w?W_r39comp10(w*p.s>=p.b?Q(p.s):Q(p.b,w),[['the rounds are forgotten',Q(p.b,w)],['the boxes over the workers are forgotten',Q(p.s)],['the two bounds are added',qa(Q(p.b,w),Q(p.s))],['the workers are taken to change nothing',Q(p.b)]]):[]; },
  ln:(x,p,r)=>'max('+p.b+' ÷ '+qs(x)+', '+p.s+') = '+r});
/* hidden-cost: beads on an abacus cost the sum of the numbers */
nl('39·comp10.beads',{cite:'the hidden-cost technique',mk:()=>({}),
  say:(p,x,nm)=>'a list holds each of the numbers 1 to '+nm+' once, in some order, and is sorted by beads dropping on an abacus; give how many beads are placed, the cost on a machine',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp10(Q(n*(n+1)/2),[['one bead a number is counted',n],['the beads are counted as the largest number squared',n*n],['the largest row is left out',n*(n-1)/2]]):[]; },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+r});
/* wide-merge: passes = 1 + ⌈log_k r⌉ */
nl('39·comp10.passes',{cite:'the wide-merge technique',mk:()=>({k:pick([2,4,8,16])}),
  say:(p,x,nm)=>'a file too big for memory is cut into '+nm+' sorted runs in one pass, then merged '+p.k+' runs at a time; give the passes over the drive in all',
  f:(x,p)=>{ const r=wh(x); if(!r||r<2||r>4096) return null; let m=0; while(Math.pow(p.k,m)<r) m++; return Q(1+m); },
  w:(x,p)=>{ const r=wh(x); if(!r) return []; let m=0; while(Math.pow(p.k,m)<r) m++; return W_r39comp10(Q(1+m),[['the pass that makes the runs is left out',m],['two runs at a time are taken',1+LG_r39comp10(r)],['one pass a run is counted',r]]); },
  ln:(x,p,r)=>'1 + ⌈log_'+p.k+' '+qs(x)+'⌉ = '+r});
/* wide-merge: memory-sized runs, the file over the memory */
nl('39·comp10.runs',{cite:'the wide-merge technique',mk:()=>({m:pick([1,2,4])}),
  say:(p,x,nm)=>'a file of '+nm+' gigabytes is sorted with '+p.m+' gigabyte'+(p.m===1?'':'s')+' of main memory, one memory-sized run at a time; give how many runs the first pass makes',
  f:(x,p)=>{ const g=wh(x); return g&&g%p.m===0&&g/p.m>=2&&g<=4000?Q(g/p.m):null; },
  w:(x,p)=>{ const g=wh(x); return g?W_r39comp10(Q(g/p.m),[['the file is multiplied by the memory',g*p.m],['the runs are taken twice memory',p.m*2<=g?g/(2*p.m):null],['one run is counted for the whole file',1]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
sd('39·comp10.sizes','39·comp10','list and file sizes',()=>pick([pick([4,5,6,7,8,9,10,12]),pick([4,8,16,32,64,128,256]),pick([4,8,16]),pick([3,5,8,10,15,20,30])]));
