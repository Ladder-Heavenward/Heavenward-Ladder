/* 9·comp3 How Should Data Be Split Into Tables? (computing). Techniques: owner-ring, walk-numbering, kind-layout, owner's-key,
   three-shadows, split-or-merge. No amount with a unit on the page, so number links only, on the counts it works with: arrive and
   leave numbers (cakes 2 and 11, four kinds below; a new kind moves every later number up by two); three cakes and two loaves leave
   5 empty cells in one table; an order's lines go with it; a cake row split to a key and one column each, joined back.
   No link: owner-ring (its walks are paths through records, not amounts); three-shadows (which triples a join gives back depends on the
   rows themselves, not on a count). */
//@nl
const W3_r09comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* walk-numbering: a node arriving at a with k kinds below it leaves at a + 2k + 1 */
nl('9·comp3.leave',{cite:'the walk-numbering technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a walk round a tree numbers a node '+nm+' on arriving, and the node has '+p.k+' kind'+(p.k===1?'':'s')+' below it; give its leave number',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1?Q(a+2*p.k+1):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r09comp3(Q(a+2*p.k+1),[['each kind below is counted once, not on arriving and leaving',a+p.k+1],['the step out of the node itself is not counted',a+2*p.k],['the step into the node is counted again',a+2*p.k+2]]); },
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.k+' + 1 = '+r});
/* walk-numbering: the kinds below a node, (leave − arrive − 1) ÷ 2 */
nl('9·comp3.below',{cite:'the walk-numbering technique',mk:()=>({a:pick([1,2,3,9,12])}),
  say:(p,x,nm)=>'a walk round a tree numbers a node '+p.a+' on arriving and '+nm+' on leaving; give how many kinds lie below it, those whose arrive numbers fall strictly between',
  f:(x,p)=>{ const l=wh(x); return l&&l>p.a+2&&(l-p.a-1)%2===0?Q((l-p.a-1)/2):null; },
  w:(x,p)=>{ const l=wh(x); return W3_r09comp3(Q((l-p.a-1)/2),[['the numbers between are counted, each kind giving two of them',l-p.a-1],['the gap is halved without leaving out the node’s own step',(l-p.a)/2],['the two numbers are taken away and nothing more',l-p.a]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+' − 1) ÷ 2 = '+r});
/* walk-numbering: a number after an inserted kind moves up by two */
nl('9·comp3.insert',{cite:'the walk-numbering technique',mk:()=>({}),
  say:(p,x,nm)=>'a new kind is put into a tree numbered by a walk, before an old number '+nm+'; give the number it becomes, the new kind taking an arrive and a leave number',
  f:x=>{ const n=wh(x); return n&&n>=1?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W3_r09comp3(Q(n+2),[['the other numbers are kept as they were',n],['the new kind is taken to use one number',n+1],['the new kind is counted twice on each visit',n+4]]); },
  ln:(x,p,r)=>qs(x)+' + 2 = '+r});
/* kind-layout: empty cells in one table for all kinds */
nl('9·comp3.empty',{cite:'the kind-layout technique',mk:()=>({l:pick([1,2,3,4]),dc:pick([1,2]),dl:pick([1,2])}),
  say:(p,x,nm)=>'one table holds every product: '+nm+' cakes, each with '+p.dc+' detail'+(p.dc===1?'':'s')+' of its own, and '+p.l+' '+(p.l===1?'loaf':'loaves')+', each with '+p.dl+' detail'+(p.dl===1?'':'s')+' of its own, beside the name and price they share; give the empty cells',
  f:(x,p)=>{ const c=wh(x); return c&&c>=2?Q(c*p.dl+p.l*p.dc):null; },
  w:(x,p)=>{ const c=wh(x); return W3_r09comp3(Q(c*p.dl+p.l*p.dc),[['each product is taken to leave one empty cell',c+p.l],['each kind is given its own details’ count of empty cells',c*p.dc+p.l*p.dl],['every product is taken to leave all the details empty',(c+p.l)*(p.dc+p.dl)],['only the cakes’ empty cells are counted',c*p.dl]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.dl+' + '+p.l+' × '+p.dc+' = '+r});
/* owner's-key: removing an order removes its line rows with it */
nl('9·comp3.cascade',{cite:'the owner’s-key technique',mk:()=>({}),
  say:(p,x,nm)=>'an order with '+nm+' lines is removed, its lines keyed by the order’s number with a number of their own; give the rows removed in all',
  f:x=>{ const n=wh(x); return n&&n>=2?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W3_r09comp3(Q(n+1),[['the order’s own row is forgotten',n],['the lines are left behind',1],['each line is counted twice, once by order and once by number',2*n+1]]); },
  ln:(x,p,r)=>qs(x)+' lines + the order = '+r});
/* split-or-merge: a key and c columns split to c tables of a key and one column; c − 1 joins rebuild the row */
nl('9·comp3.joins',{cite:'the split-or-merge technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake table of a key and '+nm+' other columns is split to the end, a key and one column in each table; give how many joins put a cake row back together',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=60?Q(c-1):null; },
  w:x=>{ const c=wh(x); return W3_r09comp3(Q(c-1),[['one join is counted for each table',c],['the key is taken as a table of its own to join',c+1],['every pair of tables is joined',c*(c-1)/2],['two joins are counted for each table',2*c]]); },
  ln:(x,p,r)=>qs(x)+' tables, '+qs(x)+' − 1 = '+r});
sd('9·comp3.counts','9·comp3','walk numbers and counts of rows and columns',()=>pick([pick([2,3,4,5]),pick([11,12,17,18]),pick([6,7,8,9])]));
