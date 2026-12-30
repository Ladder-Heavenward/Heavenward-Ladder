/* 30·stat18 How Far Can Ranks and Shuffles Take a Test? (statistics, rung 30). Techniques: largest-gap, bell-check,
   whole-band, many-group rank, ordered-trend, distance-shuffle, two-table.
   Numbers only from the page: waits said even from 0 to 10 minutes, five waits, gaps k/5 − t/10 (largest 0.7); ranks 1 to N,
   total N(N² − 1)/12 = 143 for N = 12; in blocks 12/(bk(k + 1)) × Σ R² − 3b(k + 1), 52.5 − 48 = 4.5 for b = 4, k = 3, Σ R² = 210;
   three levels of three pots, 27 pairs in order; 8 patches, all pairs 383, total 383/8; five ponds, ten pairs.
   Minutes and grams appear only as readings to be tested, so no stations: number links only.
   No link: bell-check needs a bell's running total, not exact; whole-band's half-width √(ln(2/α)/(2n)) is not exact;
   the trend's bell test divides by a width from a formula held in trust. */
//@nl
const W_r30stat18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat18=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const AB_r30stat18=v=>v&&v.p<0?qn(v):v;
const ORD_r30stat18=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'];
/* largest-gap: at the k-th of n sorted waits, the sample's running share k/n against the claimed share t/10 */
nl('30·stat18.gap',{cite:'the largest-gap technique',mk:()=>{ const n=pick([2,5,10]); return {n,k:rint(1,n)}; },
  say:(p,x,nm)=>'waits said to be even from 0 to 10 minutes are timed '+p.n+' times and sorted, and the '+ORD_r30stat18[p.k-1]+' of them is '+nm+' minutes; give the gap there between the sample’s running share, just after the step, and the claimed share',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(10),x)) return null; const v=AB_r30stat18(qsub(Q(p.k,p.n),qd(x,Q(10)))); return OK_r30stat18(v)?v:null; },
  w:(x,p)=>W_r30stat18(AB_r30stat18(qsub(Q(p.k,p.n),qd(x,Q(10)))),[['the share just before the step is used',AB_r30stat18(qsub(Q(p.k-1,p.n),qd(x,Q(10))))],['the claimed share alone is given',qd(x,Q(10))],['the sample’s share alone is given',Q(p.k,p.n)]]),
  ln:(x,p,r)=>p.k+'/'+p.n+' against '+qs(x)+'/10: gap = '+r});
/* many-group rank: ranks 1 to N have a fixed total of squares, N(N² − 1)/12 */
nl('30·stat18.ranktot',{cite:'the many-group rank technique',mk:()=>({}),
  say:(p,x,nm)=>'readings in several groups are ranked together from 1 to '+nm+'; give the total of the ranks’ squares from their average, the fixed total the split is set against',
  f:x=>{ const N=wh(x); return N&&N>=3&&N<=18?Q(N*(N*N-1),12):null; },
  w:x=>{ const N=wh(x); return W_r30stat18(Q(N*(N*N-1),12),[['the ranks themselves are added',N*(N+1)/2],['the spread of one rank is given, not the total',Q(N*N-1,12)],['the ranks’ squares are added from 0, not from their average',N*(N+1)*(2*N+1)/6],['N squared less one is not divided by 12',N*(N*N-1)]]); },
  ln:(x,p,r)=>{ const N=wh(x); return N+' × ('+N+'² − 1) ÷ 12 = '+r; }});
/* many-group rank in blocks: 12/(bk(k + 1)) × Σ R² − 3b(k + 1) */
nl('30·stat18.blocks',{cite:'the many-group rank technique',mk:()=>({b:pick([3,4]),k:3}),
  say:(p,x,nm)=>p.k+' mixes are ranked 1 to '+p.k+' within each of '+p.b+' fields, and the squared rank sums of the mixes add to '+nm+'; give the number to set against χ², 12/(bk(k + 1)) times that less 3b(k + 1)',
  f:(x,p)=>{ const n=wh(x); if(!n||n>999) return null; const v=qsub(Q(12*n,p.b*p.k*(p.k+1)),Q(3*p.b*(p.k+1))); return OK_r30stat18(v)?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat18(qsub(Q(12*n,p.b*p.k*(p.k+1)),Q(3*p.b*(p.k+1))),[['3b(k + 1) is not taken off',Q(12*n,p.b*p.k*(p.k+1))],['the fields are left out of the scale',qsub(Q(12*n,p.k*(p.k+1)),Q(3*p.b*(p.k+1)))],['k is used where k + 1 belongs',qsub(Q(12*n,p.b*p.k*p.k),Q(3*p.b*p.k))]]); },
  ln:(x,p,r)=>'12 ÷ ('+p.b+' × '+p.k+' × '+(p.k+1)+') × '+qs(x)+' − 3 × '+p.b+' × '+(p.k+1)+' = '+r});
/* ordered-trend: with L ordered levels of n pots, the pairs one lower and one higher number C(L, 2) × n² */
nl('30·stat18.pairs',{cite:'the ordered-trend technique',mk:()=>({L:pick([3,4])}),
  say:(p,x,nm)=>p.L+' ordered levels of fertiliser have '+nm+' pots each; give how many pairs of pots, one from a lower level and one from a higher, the trend count looks at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=10?Q(p.L*(p.L-1)/2*n*n):null; },
  w:(x,p)=>{ const n=wh(x), N=p.L*n; return W_r30stat18(Q(p.L*(p.L-1)/2*n*n),[['every pair of pots is counted, same level or not',N*(N-1)/2],['each level is paired with every level, itself too',p.L*n*n],['one pair of levels is counted',n*n]]); },
  ln:(x,p,r)=>(p.L*(p.L-1)/2)+' pairs of levels × '+qs(x)+'² = '+r});
/* distance-shuffle: the total of squares is the sum over all pairs of squared distances, over the number of things */
nl('30·stat18.total',{cite:'the distance-shuffle technique',mk:()=>({n:pick([4,6,8])}),
  say:(p,x,nm)=>'the squared unlikenesses over every pair of '+p.n+' meadow patches add to '+nm+'; give the total of squares for the split',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(p.n)); return OK_r30stat18(v)?v:null; },
  w:(x,p)=>W_r30stat18(qd(x,Q(p.n)),[['the sum is divided by the pairs, not the patches',qd(x,Q(p.n*(p.n-1)/2))],['the sum is not divided',x],['the sum is divided by the patches less one',qd(x,Q(p.n-1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* two-table: a table of distances over n things holds n(n − 1)/2 entries, one a pair */
nl('30·stat18.entries',{cite:'the two-table technique',mk:()=>({}),
  say:(p,x,nm)=>'two distance tables are kept over the same ponds, '+nm+' of them; give how many entries each table holds, one for each pair of ponds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r30stat18(Q(n*(n-1)/2),[['each pond is paired with every pond, itself too',n*n],['each pair is counted twice, both ways round',n*(n-1)],['one entry is counted for each pond',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
sd('30·stat18.counts','30·stat18','waits, counts and sums',()=>pick([pick([3,4,5,8,12]),pick([Q(1,2),1,Q(3,2),2,3]),pick([120,150,210,240,300]),pick([383,40,60])]));
