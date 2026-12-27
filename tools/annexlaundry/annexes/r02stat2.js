/* 2·stat2 Which Mix of Causes Is Enough? (statistics, rung 2: whole numbers, adding and taking away only). Techniques: pie, removal,
   table, shrink, gap. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page
   works with (pies a slice sits in, cases and the rows they fill, conditions a row settles, rows with no case). Numbers from the page:
   two pies; eight gardens in seven rows, Joy and Terry sharing one; rows of three conditions joining to rows of two; one row of eight
   with no case.
   No link: the pie technique says which slices are needed (those in every pie), a matter of membership, not of a count. */
//@nl
const W3_r02stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* removal: taking one slice away stops every pie that holds it; the pies without it can still be finished */
nl('2·stat2.drop',{cite:'the removal technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'an outcome has '+nm+' pies, sets of parts each enough for it, and one slice sits in '+p.k+' of them; take that slice away and give how many pies can still be finished',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r02stat2(Q(n-p.k),[['the pies the slice stops are counted instead',p.k],['taking a slice away is taken to stop nothing',n],['taking a slice away is taken to stop every pie',0],['the slice is taken to stop one pie only',n-1]]); },
  ln:(x,p,r)=>'pies left = '+qs(x)+' − '+p.k+' = '+r});
/* table: cases with the same pattern share one row */
nl('2·stat2.rows',{cite:'the table technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the count of cases coded present or absent on each condition is '+nm+', and '+p.k+' of them '+(p.k===1?'repeats':'repeat')+' the pattern of a case already in the table; give how many rows the cases fill',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k+1&&n<=60?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r02stat2(Q(n-p.k),[['each case is given a row of its own',n],['only the repeated cases are counted',p.k],['the repeated cases are counted twice',n+p.k],['the first case of each shared pattern is dropped too',n-2*p.k]]); },
  ln:(x,p,r)=>'rows = '+qs(x)+' − '+p.k+' = '+r});
/* shrink: two rows that differ in one condition only join into one row without that condition */
nl('2·stat2.join',{cite:'the shrink technique',mk:()=>({}),
  say:(p,x,nm)=>'two rows of the outcome’s or each settle '+nm+' conditions and differ in one of them only; join them and give how many conditions the joined row still settles',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=20?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r02stat2(Q(n-1),[['the condition they differ in is kept',n],['a condition is dropped from each row',n-2],['the conditions of both rows are counted',2*n],['the joined row is taken to settle one condition only',1]]); },
  ln:(x,p,r)=>'joined row: '+qs(x)+' − 1 = '+r+' conditions'});
/* gap: a row with no case decides nothing */
nl('2·stat2.empty',{cite:'the gap technique',mk:()=>({k:pick([2,3,4,5,6,7])}),
  say:(p,x,nm)=>'a table over the conditions has '+nm+' rows, and the cases fill '+p.k+' of them; give how many rows have no case, rows that decide nothing',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k&&n<=64?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r02stat2(Q(n-p.k),[['the rows with cases are counted',p.k],['every row is taken to have no case',n],['a row with no case is counted as a yes, so none is left',0],['the rows are added, not taken away',n+p.k]]); },
  ln:(x,p,r)=>'rows with no case = '+qs(x)+' − '+p.k+' = '+r});
sd('2·stat2.counts','2·stat2','counts of pies, cases and rows',()=>pick([3,4,5,6,7,8,8,9,10,12]));
