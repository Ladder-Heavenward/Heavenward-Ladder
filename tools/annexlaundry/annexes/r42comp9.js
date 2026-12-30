/* 42·comp9 How Does a Database Join Two Tables Fast? (computing). Techniques: pair-loop, sort-walk, slot-join, join-order, ear,
   two-pass, column-at-a-time, pattern-join. Numbers only from the page: every pair 10⁵ × 10⁴ checks; an index costs log₂ of the inner
   size, 10⁵ × 14 looks; sorting n log₂ n; a run of two loans and one reader gives 2 rows; a walk or a slot join costs
   |R| + |S| + rows out; a join estimated as |R| · |S| over the larger count of distinct values, 10⁵ · 100 / 10⁴ = 1000; 2ᵏ sets of
   tables, not k! orders; a triangle of N-row tables gives at most 2N³ᐟ² rows, while a pair can carry N²/4. Table sizes here are
   made-up cases. No unit on the page: number links only.
   No link: ear tests a shape, not an amount; pattern-join turns a pattern into a join, one sifted copy per link, a count that would
   come back unchanged. */
//@nl
const W_r42comp9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r42comp9=n=>{ let j=0; while(Math.pow(2,j)<n) j++; return Math.pow(2,j)===n?j:null; };
/* pair-loop: with no index, every outer row reads every inner row */
nl('42·comp9.pairs',{cite:'the pair-loop technique',mk:()=>({s:pick([3,4,5,6,8,10,12,20])}),
  say:(p,x,nm)=>'a join takes each of '+nm+' rows of an outer table and reads all '+p.s+' rows of an inner table with no index; give how many pairs it checks',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp9(Q(n*p.s),[['the two sizes are added, as for a walk',n+p.s],['each pair is taken to be checked from both sides',2*n*p.s],['only the outer rows are counted',n],['the inner table is taken to be halved, as with an index',n*Math.ceil(Math.log2(p.s))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' = '+r});
/* pair-loop: with an index on the inner join column, each outer row costs log₂ of the inner size */
nl('42·comp9.index',{cite:'the pair-loop technique',mk:()=>({j:pick([3,4,5,6,7,8,10])}),
  say:(p,x,nm)=>'a join takes each of '+nm+' rows of an outer table and finds its partners in an inner table of '+Math.pow(2,p.j).toLocaleString('en-US')+' rows by an index, halving each time; give how many looks it takes, leaving out the partners',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.j<=999?Q(n*p.j):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp9(Q(n*p.j),[['the whole inner table is read for each row',n*Math.pow(2,p.j)],['the halvings are added once, not for every row',n+p.j],['the halvings are counted for one row only',p.j],['each halving is taken to cost two looks',2*n*p.j]]); },
  ln:(x,p,r)=>qs(x)+' × log₂ '+Math.pow(2,p.j)+' = '+qs(x)+' × '+p.j+' = '+r});
/* sort-walk: sorting n rows costs about n log₂ n */
nl('42·comp9.sort',{cite:'the sort-walk technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of '+nm+' rows, a power of two, is sorted by its join column before the walk; give about how many steps the sort takes',
  f:x=>{ const n=wh(x); if(n===null||n<4) return null; const j=L2_r42comp9(n); return j!==null&&n*j<=999?Q(n*j):null; },
  w:x=>{ const n=wh(x), j=L2_r42comp9(n); return W_r42comp9(Q(n*j),[['the sort is taken to cost one step a row',n],['every pair of rows is compared',n*n],['the halvings are counted once, not for every row',n+j],['the log is taken of half the rows',n*(j-1)]]); },
  ln:(x,p,r)=>qs(x)+' × log₂ '+qs(x)+' = '+qs(x)+' × '+L2_r42comp9(wh(x))+' = '+r});
/* sort-walk: a run of a rows with one value meets a run of b with the same, giving a × b rows */
nl('42·comp9.run',{cite:'the sort-walk technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'walking two sorted tables, the fingers meet a run of '+nm+' loans and a run of '+p.b+' readers with the same reader id; give how many rows that id adds to the join',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a*p.b<=999?Q(a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42comp9(Q(a*p.b),[['the two runs are added',a+p.b],['each loan is paired with one reader only',a],['the run of readers alone is counted',p.b],['the fingers are taken to pass one row of each run',1]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.b+' = '+r});
/* slot-join: on average the two sizes plus the rows out */
nl('42·comp9.slots',{cite:'the slot-join technique',mk:()=>({s:pick([20,30,40,50,60,100]),o:pick([5,10,15,25,40])}),
  say:(p,x,nm)=>'a join puts a table of '+p.s+' rows into slots and reads past it a table of '+nm+' rows, giving '+p.o+' rows out; give about how many steps it takes on average',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.s&&n+p.s+p.o<=999?Q(n+p.s+p.o):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp9(Q(n+p.s+p.o),[['the rows out are left out',n+p.s],['every pair is paid for',n*p.s],['the build side is left out',n+p.o],['the larger table is put into slots twice',2*n+p.s+p.o]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.s+' + '+p.o+' = '+r});
/* join-order: a join is estimated as the product of the sizes over the larger count of distinct values */
nl('42·comp9.estimate',{cite:'the join-order technique',mk:()=>pick([{s:100,a:10,b:20},{s:50,a:25,b:10},{s:60,a:12,b:30},{s:200,a:100,b:40},{s:30,a:5,b:15},{s:40,a:20,b:8}]),
  say:(p,x,nm)=>'a table of '+nm+' rows is joined with a table of '+p.s+' rows; the join column takes '+p.a+' distinct values in the first and '+p.b+' in the second: give the planner’s estimate of the rows out',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const v=Q(n*p.s,Math.max(p.a,p.b)); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x), M=Math.max(p.a,p.b), m=Math.min(p.a,p.b); return W_r42comp9(Q(n*p.s,M),[['the smaller count of distinct values is used',Q(n*p.s,m)],['the product of the sizes is given',n*p.s],['both counts of distinct values divide',Q(n*p.s,M*m)],['the sizes are added, not multiplied',Q(n+p.s,M)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' ÷ '+Math.max(p.a,p.b)+' = '+r});
/* join-order: a table over sets of k tables has 2ᵏ entries, not k! orders */
nl('42·comp9.sets',{cite:'the join-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a planner chooses the order to join '+nm+' tables by a table over sets of tables; give how many sets it fills, the empty set among them',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); let f=1; for(let i=2;i<=k;i++) f*=i; return W_r42comp9(Q(Math.pow(2,k)),[['every order is counted',f],['the power is turned round',k*k],['the sets are taken as two a table',2*k],['one table too many is counted',Math.pow(2,k+1)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* two-pass: on a tree of k tables, each of the k − 1 tree links is trimmed once up and once down */
nl('42·comp9.trims',{cite:'the two-pass technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree-shaped join has '+nm+' tables hung on its tree; give how many trims one pass up and one pass down make',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&2*(k-1)<=999?Q(2*(k-1)):null; },
  w:x=>{ const k=wh(x); return W_r42comp9(Q(2*(k-1)),[['only the pass up is counted',k-1],['a trim is counted for each table, twice',2*k],['a trim is counted for each table',k],['the top table is trimmed by itself too',2*k-1]]); },
  ln:(x,p,r)=>'two trims a tree link: 2 × ('+qs(x)+' − 1) = '+r});
/* column-at-a-time: three tables of N rows in a triangle give at most 2N³ᐟ² rows */
nl('42·comp9.tri',{cite:'the column-at-a-time technique',mk:()=>({}),
  say:(p,x,nm)=>'three tables of '+nm+' rows each, a square number, are joined in a triangle; give the most rows the answer can have, by the bound of two times N to the power 3/2',
  f:x=>{ const N=wh(x); if(N===null||N<4) return null; const k=Math.round(Math.sqrt(N)); return k*k===N&&2*k*k*k<=999?Q(2*k*k*k):null; },
  w:x=>{ const N=wh(x), k=Math.round(Math.sqrt(N)); return W_r42comp9(Q(2*k*k*k),[['the factor 2 is dropped',k*k*k],['the rows two tables can carry are given',Q(N*N,4)],['the power is taken as 1/2',2*k],['every row of all three tables is counted',3*N]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+'³ᐟ² = 2 × '+Math.round(Math.sqrt(wh(x)))+'³ = '+r});
sd('42·comp9.counts','42·comp9','table sizes and counts of tables',()=>pick([pick([4,9,16,25,36,49]),pick([3,4,5,6,7,8]),pick([8,16,32,64,10,20,30,50])]));
