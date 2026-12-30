/* 42·comp13 How Does a Machine Search Through Too Many Possibilities? (computing, rung 42). Techniques: next-order, calling-search,
   cover-table, constraint-store, crossing-fill, edge-score.
   Numbers from the page: an order of 1, 2, 3, 4 has its place in dictionary order as its counts of later smaller digits read in
   the places worth 3!, 2!, 1! (1432: 0, 2, 1 → 5); the one-swap listing; eight queens: 8⁸ boards with one queen a row, 8! with
   columns all different; the cover table of a 9 by 9 puzzle: 4 × 81 = 324 columns, 9 × 81 = 729 rows; x + y = 10, x − y ≥ 4
   gives x ≥ 7; four strips give a table of 12 join scores and a page of 3 joins. Other sizes and sums are cases, said as cases.
   No units on the page: number links only.
   No link: the crossing-fill technique works on words and their letters; the counts of words left in a slot depend on a word list. */
//@nl
const W_r42comp13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const fact_r42comp13=n=>n<=1?1:n*fact_r42comp13(n-1);
/* next-order: an arrangement's place in dictionary order is its counts of later smaller items read in the factorial places */
nl('42·comp13.place',{cite:'the next-order technique',mk:()=>{ const n=pick([4,5]); return n===4?{n,b:rint(0,2),c:rint(0,1)}:{n,b:rint(0,3),c:rint(0,2),d:rint(0,1)}; },
  say:(p,x,nm)=>'an order of '+p.n+' different items has, for each item from the first, '+nm+(p.n===4?', '+p.b+' and '+p.c:', '+p.b+', '+p.c+' and '+p.d)+' later items smaller than it (and 0 for the last); give its place in dictionary order, counted from 0',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>p.n-1) return null; return Q(p.n===4?a*6+p.b*2+p.c:a*24+p.b*6+p.c*2+p.d); },
  w:(x,p)=>{ const a=wh(x); if(a===null) return []; const r=p.n===4?a*6+p.b*2+p.c:a*24+p.b*6+p.c*2+p.d;
    return W_r42comp13(Q(r),[['the places are counted from 1, not 0',r+1],['each count is weighted by its place, 3, 2, 1, not by the factorials',p.n===4?a*3+p.b*2+p.c:a*4+p.b*3+p.c*2+p.d],['the counts are weighted by powers of two',p.n===4?a*4+p.b*2+p.c:a*8+p.b*4+p.c*2+p.d],['the first count is weighted by '+p.n+'!, a place too high',p.n===4?a*24+p.b*2+p.c:a*120+p.b*6+p.c*2+p.d]]); },
  ln:(x,p,r)=>(p.n===4?qs(x)+' · 3! + '+p.b+' · 2! + '+p.c+' · 1!':qs(x)+' · 4! + '+p.b+' · 3! + '+p.c+' · 2! + '+p.d+' · 1!')+' = '+r});
/* next-order: the one-swap listing of k items lists k! orders with one swap between each and the next */
nl('42·comp13.swaps',{cite:'the next-order technique',mk:()=>({}),
  say:(p,x,nm)=>'every order of '+nm+' different items is listed with one swap between each order and the next; give how many swaps the whole list makes',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=6?Q(fact_r42comp13(k)-1):null; },
  w:x=>{ const k=wh(x); return k===null?[]:W_r42comp13(Q(fact_r42comp13(k)-1),[['the orders are counted, not the swaps between them',fact_r42comp13(k)],['the swaps of the last item alone are counted',k-1],['the list of the first k − 1 items is counted',fact_r42comp13(k-1)],['the swaps are taken as the pairs of items',k*(k-1)/2]]); },
  ln:(x,p,r)=>qs(x)+'! − 1 = '+r});
/* calling-search: boards with one queen a row and every column different are the orders of the columns, n! */
nl('42·comp13.queens',{cite:'the calling-search technique',mk:()=>({}),
  say:(p,x,nm)=>'queens are set on a board '+nm+' squares a side, one in each row and no two in one column; give how many such boards there are before the slants are checked',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=6?Q(fact_r42comp13(n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp13(Q(fact_r42comp13(n)),[['columns are let repeat, one queen a row only',Math.pow(n,n)],['the squares are counted',n*n],['each queen is given two choices',Math.pow(2,n)],['the last row is left out',fact_r42comp13(n-1)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* cover-table: a puzzle with digits 1 to n in an n by n grid has 4n² needs (columns) and n³ options (rows) */
nl('42·comp13.cols',{cite:'the cover-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a number puzzle has a grid '+nm+' cells a side, each digit once in every row, column and box; give how many columns its cover table has, one for each need',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=12?Q(4*n*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp13(Q(4*n*n),[['the box needs are forgotten',3*n*n],['only the cells are counted',n*n],['the options are counted, a digit in a cell',n*n*n],['four needs are counted for each row of the grid',4*n]]); },
  ln:(x,p,r)=>'4 · '+qs(x)+'² = '+r});
nl('42·comp13.rows',{cite:'the cover-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a number puzzle has a grid '+nm+' cells a side with digits 1 to '+nm+'; give how many rows its cover table has, one for each option of a digit in a cell',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp13(Q(n*n*n),[['the needs are counted instead',4*n*n],['only the cells are counted',n*n],['the rows of an answer are counted, one a cell',n*n+n],['each option is counted for its four 1s',4*n*n*n]]); },
  ln:(x,p,r)=>qs(x)+' digits · '+qs(x)+'² cells = '+r});
/* constraint-store: x + y = s and x − y ≥ d add to 2x ≥ s + d, so x ≥ (s + d) ÷ 2 */
nl('42·comp13.bound',{cite:'the constraint-store technique',mk:()=>({d:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a store holds x + y = '+nm+' and x − y ≥ '+p.d+'; add the two to narrow x, and give the least value x may take',
  f:(x,p)=>x.p>0&&x.q<=6&&qlt(Q(p.d),x)&&x.p<=900?qd(qa(x,Q(p.d)),Q(2)):null,
  w:(x,p)=>W_r42comp13(qd(qa(x,Q(p.d)),Q(2)),[['the bound on y, (sum − difference) ÷ 2, is given',qd(qsub(x,Q(p.d)),Q(2))],['the two are added but 2x is not halved',qa(x,Q(p.d))],['the difference is taken off, not added',qsub(x,Q(p.d))]]),
  ln:(x,p,r)=>'2x ≥ '+qs(x)+' + '+p.d+', so x ≥ '+r});
/* edge-score: every ordered pair of n pieces is scored, n(n − 1) scores; a page in order has n − 1 joins */
nl('42·comp13.pairs',{cite:'the edge-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a heap of '+nm+' strips is to be put back in order, and every right edge is scored against every other strip’s left edge; give how many join scores the table holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=31?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp13(Q(n*(n-1)),[['a strip is scored against itself too',n*n],['each pair is scored once, not both ways',n*(n-1)/2],['the joins of the finished page are counted',n-1]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' = '+r});
nl('42·comp13.joins',{cite:'the edge-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a page of '+nm+' strips is joined greedily, refusing any join that closes a loop; give how many joins the finished page has',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=500?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp13(Q(n-1),[['the joins are taken to close a loop',n],['every ordered pair is counted',n*(n-1)],['the joins are counted from both sides',2*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+' strips in a row: '+qs(x)+' − 1 = '+r});
sd('42·comp13.counts','42·comp13','item counts, grid sides and sums',()=>pick([pick([1,2,3,4]),pick([4,5,6,8,9]),pick([10,12,14,16,20])]));
