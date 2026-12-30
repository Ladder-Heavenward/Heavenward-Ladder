/* 30·stat9 How Do You Find Order Hidden in a Table? (describing data, rung 30). Techniques: bunching, peak, shared-slip, fork,
   bracket, keeping-set, record-curve, near-curve. Numbers from the page: a gap is an empty cell between two marks of one column (7 gaps
   in the dug order, 0 in R, T, P, S, Q); orders grow as the factorial of the rows; the share decided is sure over possible, 4/6; with
   many columns there are too many sets to try; each column is rescaled to spread widths from its own average; the squared gap between
   two curves totals π times the squared distance between the records. Spans, counts, averages and widths are made-up cases.
   No amount with a unit on the page, so no stations: number links only.
   No link: the peak, shared-slip and fork techniques order rows and read slips and branches, which are not amounts. */
//@nl
const W_r30stat9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bunching: the orders of n rows to try, n! */
nl('30·stat9.orders',{cite:'the bunching technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of marks has '+nm+' rows to put in time order by trying every order; give how many orders there are, an order and its reverse counted apart',
  f:x=>{ const n=wh(x); if(!n||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r30stat9(Q(f),[['the rows are squared',Q(n*n)],['each row is taken as in or out, two ways',Q(Math.pow(2,n))],['an order and its reverse are counted once',Q(f/2)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* bunching: a column's marks spread over a span of rows, first mark to last; the gaps are the empty cells between */
nl('30·stat9.gaps',{cite:'the bunching technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'in a table of marks, one column’s '+p.m+' marks lie in a span of '+nm+' rows, counting the rows of its first and last mark; give the gaps in that column',
  f:(x,p)=>{ const s=wh(x); return s&&s>p.m&&s<=60?Q(s-p.m):null; },
  w:(x,p)=>{ const s=wh(x); return W_r30stat9(Q(s-p.m),[['the span is given',Q(s)],['only the two end marks are taken off',Q(s-2)],['the marks are counted, not the gaps',Q(p.m)],['the end rows are taken off as well as the marks',Q(s-p.m-1)]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.m+' = '+r});
/* bracket: the share decided is the sure set over the possible set */
nl('30·stat9.decided',{cite:'the bracket technique',mk:()=>({s:pick([2,3,4])}),
  say:(p,x,nm)=>'the classes of alike rows put '+p.s+' rows surely in a set and '+nm+' possibly in it; give the share decided',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=12?Q(p.s,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat9(Q(p.s,n),[['the share is turned over',Q(n,p.s)],['the undecided share is given',Q(n-p.s,n)],['the undecided rows are put over the sure ones',Q(n-p.s,p.s)]]); },
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' = '+r});
/* keeping-set: c columns give 2ᶜ sets of columns to check */
nl('30·stat9.sets',{cite:'the keeping-set technique',mk:()=>({}),
  say:(p,x,nm)=>'a table has '+nm+' columns, and every set of them is to be checked for keeping the brackets; give how many sets there are, the empty and the full set included',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r30stat9(Q(Math.pow(2,n)),[['the columns are squared',Q(n*n)],['the orders of the columns are counted',f<=999?Q(f):null],['each column is taken as in or out, and the two choices added',Q(2*n)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* record-curve: a reading rescaled into spread widths from its column's average */
nl('30·stat9.rescale',{cite:'the record-curve technique',mk:()=>({a:pick([5,10,20]),w:pick([2,4,5])}),
  say:(p,x,nm)=>'a column of a table has average '+p.a+' and spread width '+p.w+'; give a reading of '+nm+' rescaled into widths from the average',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)?qd(qsub(x,Q(p.a)),Q(p.w)):null,
  w:(x,p)=>W_r30stat9(qd(qsub(x,Q(p.a)),Q(p.w)),[['the average is not taken off',qd(x,Q(p.w))],['the gap is not divided by the width',qsub(x,Q(p.a))],['the gap is multiplied by the width',qm(qsub(x,Q(p.a)),Q(p.w))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ '+p.w+' = '+r});
/* near-curve: the squared gap between two curves totals π times the squared distance between the records */
nl('30·stat9.near',{cite:'the near-curve technique',mk:()=>({b:pick([1,2]),c:pick([1,2,3])}),
  say:(p,x,nm)=>'two rescaled records of three columns differ by '+nm+' in the first column, '+p.b+' in the second and '+p.c+' in the third; give the total of the squared gap between their curves over −π to π, as a multiple of π',
  f:(x,p)=>qpos(x)?qa(qm(x,x),Q(p.b*p.b+p.c*p.c)):null,
  w:(x,p)=>W_r30stat9(qa(qm(x,x),Q(p.b*p.b+p.c*p.c)),[['the gaps are added, not squared',qa(x,Q(p.b+p.c))],['the first column’s √2 is divided out twice',qa(qm(qm(x,x),Q(1,2)),Q(p.b*p.b+p.c*p.c))],['sine and cosine squared are taken to total 2π each',qm(Q(2),qa(qm(x,x),Q(p.b*p.b+p.c*p.c)))]]),
  ln:(x,p,r)=>qs(x)+'² + '+p.b+'² + '+p.c+'² = '+r});
sd('30·stat9.counts','30·stat9','rows, spans, columns and gaps',()=>pick([pick([3,4,5,6]),pick([6,7,8,9,10,12]),pick([Q(1,2),1,2,3]),pick([12,15,25,30])]));
