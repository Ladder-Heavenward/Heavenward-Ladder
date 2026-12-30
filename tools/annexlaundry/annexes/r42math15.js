/* 42·math15 How Do Graph Tricks Put Things in Order and Tell Them Apart? (graphs). Techniques: likeness, two-sweep, split-pairs,
   greedy-test, strand, count-round, join-graph, cut-and-rejoin, corner-cut. Numbers only from the page: the gap between two finds
   is the sum of the differences of their measurements (A and B: 1 and 2 mm, a gap of 3); k yes-or-no tests give at most 2ᵏ
   patterns, so at least log₂ n tests; n samples make n(n − 1)/2 pairs; 2k holes of odd count take k strands; marks every k
   steps along a pattern of p fall at p / gcd(p, k) places (a twist of 4); a join graph of N chapters has 2N links;
   fewest cut-and-rejoin moves N − (C + I/2).
   The one amount with a unit is a difference in millimetres between two sherds: a station (millimetres to millimetres, added)
   and a source. No link: the two-sweep technique needs a whole tree with its lengths, not one number; the corner-cut technique
   shortens a chain until no corner is free, and the corners left are not fixed by any count. */
//@nl
const W_r42math15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math15=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math15(r,c).length===3?r:null;
const G_r42math15=(a,b)=>b?G_r42math15(b,a%b):a;
const L_r42math15=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return k; };
/* split-pairs: k yes-or-no tests give at most 2ᵏ patterns, so n samples need at least the k with 2ᵏ ≥ n */
const C_r42math15sp=n=>{ const k=L_r42math15(n); return [['one test is taken for each sample',n],['one test is taken for each sample but the last',n-1],['the log is rounded down',Math.pow(2,k)===n?null:k-1],['half the samples are taken as the tests',n%2===0?n/2:null],['the number of pairs is taken',n*(n-1)/2]]; };
nl('42·math15.tests',{cite:'the split-pairs technique',mk:()=>({}),
  say:(p,x,nm)=>'yes-or-no tests are to tell '+nm+' samples apart, each sample answering with a pattern of yeses and noes; give the fewest tests the count of patterns allows',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Z_r42math15(Q(L_r42math15(n)),C_r42math15sp(n)):null; },
  w:x=>W_r42math15(Q(L_r42math15(wh(x))),C_r42math15sp(wh(x))),
  ln:(x,p,r)=>{ const k=L_r42math15(wh(x)); return '2^'+k+' = '+Math.pow(2,k)+' ≥ '+qs(x)+(k>0?' > 2^'+(k-1)+' = '+Math.pow(2,k-1):'')+', so at least '+r; }});
/* greedy-test: n samples make n(n − 1)/2 pairs, the P that greed works down */
const C_r42math15gt=n=>[['each pair is counted from both ends',n*(n-1)],['every sample is paired with every sample, itself included',n*n],['the samples are paired off in a line',n-1],['the samples are split into pairs, each once',n%2===0?n/2:null]];
nl('42·math15.pairs',{cite:'the greedy-test technique',mk:()=>({}),
  say:(p,x,nm)=>'greed chooses tests to split the pairs of '+nm+' samples still together; give how many pairs there are before the first test',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=44?Z_r42math15(Q(n*(n-1)/2),C_r42math15gt(n)):null; },
  w:x=>W_r42math15(Q(wh(x)*(wh(x)-1)/2),C_r42math15gt(wh(x))),
  ln:(x,p,r)=>'P = n(n − 1)/2 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* strand: a plan in one piece with 2k holes of odd count is laid with k strands and no fewer */
const C_r42math15st=h=>[['a strand is taken for each odd hole',h],['one strand is taken for each odd hole but the last',h-1],['an extra strand is added for the start',h/2+1],['the odd holes are taken to need a pretend link each, counted as strands',h*2]];
nl('42·math15.strands',{cite:'the strand technique',mk:()=>({}),
  say:(p,x,nm)=>'a plan of cane runs in one piece has '+nm+' holes with an odd number of runs; give the fewest strands that lay it',
  f:x=>{ const h=wh(x); return h!==null&&h>=2&&h%2===0&&h<=400?Z_r42math15(Q(h/2),C_r42math15st(h)):null; },
  w:x=>W_r42math15(Q(wh(x)/2),C_r42math15st(wh(x))),
  ln:(x,p,r)=>'each strand ends at two odd holes: '+qs(x)+' ÷ 2 = '+r});
/* count-round: marks every k steps along a pattern that repeats every p steps fall at p / gcd(p, k) places */
const C_r42math15cr=(p,k)=>{ const g=G_r42math15(p,k); return [['the greatest common factor is given, not the pattern over it',g],['every place of the pattern is taken to be met',p],['the step over the common factor is taken',k/g],['the pattern is divided by the step',p%k===0?p/k:null]]; };
nl('42·math15.faces',{cite:'the count-round technique',mk:()=>({p:pick([4,6,8,12])}),
  say:(p,x,nm)=>'two canes twisted round each other make one full turn every '+p.p+' holes, and they are tied down every '+nm+' holes; give how many different places of the twist the ties meet',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=2&&k<=120?Z_r42math15(Q(p.p/G_r42math15(p.p,k)),C_r42math15cr(p.p,k)):null; },
  w:(x,p)=>W_r42math15(Q(p.p/G_r42math15(p.p,wh(x))),C_r42math15cr(p.p,wh(x))),
  ln:(x,p,r)=>p.p+' ÷ gcd('+p.p+', '+qs(x)+') = '+p.p+' ÷ '+G_r42math15(p.p,wh(x))+' = '+r});
/* join-graph: every chapter end lies in one join or loose end of each edition, so N chapters give 2N links */
const C_r42math15jg=N=>[['one link is taken for each chapter, not each end',N],['the loose ends are left out',2*N-2],['each end is counted once for each edition twice over',4*N],['the joins of both editions are counted, not the links',2*(N-1)]];
nl('42·math15.ends',{cite:'the join-graph technique',mk:()=>({}),
  say:(p,x,nm)=>'two editions bind one set of '+nm+' chapters in different orders, each chapter with a start end and a finish end; give how many links the join graph has',
  f:x=>{ const N=wh(x); return N!==null&&N>=3&&N<=400?Z_r42math15(Q(2*N),C_r42math15jg(N)):null; },
  w:x=>W_r42math15(Q(2*wh(x)),C_r42math15jg(wh(x))),
  ln:(x,p,r)=>'two ends a chapter: 2 · '+qs(x)+' = '+r});
/* cut-and-rejoin: fewest moves N − (C + I/2), C cycles and I odd paths of the join graph */
const C_r42math15cj=(N,p)=>[['the odd paths are left out',N-p.c],['each odd path is counted whole, not as a half',N-p.c-p.i],['the count of cycles and half odd paths is given itself',p.c+p.i/2],['the pieces are counted one fewer, as if N − 1 joins were the start',N-1-p.c-p.i/2]];
nl('42·math15.moves',{cite:'the cut-and-rejoin technique',mk:()=>({c:pick([1,2,3,4]),i:pick([0,2,2])}),
  say:(p,x,nm)=>'two orders of one set of '+nm+' chapters, each with a start and a finish, have a join graph of '+p.c+' '+(p.c===1?'cycle':'cycles')+' and '+p.i+' odd paths; give the fewest cut-and-rejoin moves between them',
  f:(x,p)=>{ const N=wh(x); return N!==null&&N>=p.c+p.i/2+2&&N<=400?Z_r42math15(Q(N-p.c-p.i/2),C_r42math15cj(N,p)):null; },
  w:(x,p)=>W_r42math15(Q(wh(x)-p.c-p.i/2),C_r42math15cj(wh(x),p)),
  ln:(x,p,r)=>'N − (C + I/2) = '+qs(x)+' − ('+p.c+' + '+p.i+'/2) = '+r});
sd('42·math15.counts','42·math15','counts of samples, holes, chapters and steps',()=>pick([3,4,5,6,8,10,12,16,20,24,30]));
//@st
const V_r42math15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* likeness: millimetres of rim difference to millimetres of gap, adding the wall difference */
T('42·math15.gap','42·math15','millimetres','millimetres','the likeness technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>=1)||t>40||![1,2,5,10].includes(q.v.q)) return null; return {d:pk([1,2,3,4,5,6])}; },
  p=>'that is how much the rims of two sherds from one dig differ in width; their walls differ in thickness by '+p.d+' mm, and the gap between two finds is the sum of the differences of their measurements: find the gap in millimetres',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V_r42math15(qa(x,Q(p.d)),[[x,'the walls are left out and only the rims compared'],[qa(x,Q(-p.d)),'the wall difference is taken off instead of added'],[qa(x,Q(2*p.d)),'the wall difference is counted twice'],[qm(x,Q(p.d)),'the two differences are multiplied']]),{par:1});
//@src
S('42·math15.s_sherd','42·math15','millimetres','two sherds from a dig',()=>{ const n=pk([1,2,3,4,5,6,8,9,12]), w=pk(WHO); return {v:Q(n),story:w+' measures two sherds from a dig at '+AT()+': their rims differ in width by '+n+' mm.'}; });
