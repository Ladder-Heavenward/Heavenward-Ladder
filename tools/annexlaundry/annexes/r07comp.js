/* 7·comp How Do You Search Every Possibility Without Trying Them All? (algorithms). Techniques: backtracking, cross-out, line,
   exact-cover, jump-back, group-listing, repair. No amount with a unit on the page, so number links only, on the counts it works with:
   4 · 4 · 4 · 4 = 256 blind boards, 4! = 24 with columns different; a row of 5 cells with three arrangements; needs with 2 and 3
   offers, stages multiplying; 3 · 3 = 9 evenings for the two choices skipped by jumping back. Powers as rung 5i allows.
   No link: the cross-out technique empties lists of values by clashes, the group-listing technique keeps two lists of people and
   the repair technique moves one blank at a time; none of them turns a number in hand into another. */
//@nl
const W3_r07comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FAC_r07comp=n=>n<=1?1:n*FAC_r07comp(n-1);
/* backtracking: one queen a row with the columns kept different leaves n! boards */
nl('7·comp.perm',{cite:'the backtracking technique',mk:()=>({}),
  say:(p,x,nm)=>'queens go one to a row on a board '+nm+' squares by '+nm+', and no two may share a column; give how many full boards there are before any diagonal is checked',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=6?Q(FAC_r07comp(n)):null; },
  w:x=>{ const n=wh(x); return W3_r07comp(Q(FAC_r07comp(n)),[['the columns are not kept different',Math.pow(n,n)],['the squares of the board are counted',n*n],['the rows and columns are added up as stages, not multiplied',n+n]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* backtracking: a dead end after k queens crosses out every full board that begins that way, n to the power (n − k) */
nl('7·comp.cross',{cite:'the backtracking technique',mk:()=>({n:pick([4,5,6])}),
  say:(p,x,nm)=>'queens go one to a row, any column, on a board '+p.n+' squares by '+p.n+', and a part-answer of '+nm+' '+(/^1$/.test(String(nm))?'queen':'queens')+' is already a dead end; give how many full boards it crosses out at once',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<p.n&&Math.pow(p.n,p.n-k)<=999?Q(Math.pow(p.n,p.n-k)):null; },
  w:(x,p)=>{ const k=wh(x), r=Math.pow(p.n,p.n-k); return W3_r07comp(Q(r),[['the placed rows are counted, not the rows still open',Math.pow(p.n,k)],['the open rows are multiplied by the columns, not raised',(p.n-k)*p.n],['one open row is missed',Math.pow(p.n,p.n-k-1)],['the dead end is taken to cross out only itself',1]]); },
  ln:(x,p,r)=>p.n+' to the power ('+p.n+' − '+qs(x)+') = '+r});
/* line: a line of n cells with a single run of r has n − r + 1 arrangements */
nl('7·comp.ways',{cite:'the line technique',mk:()=>({r:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a line of '+nm+' cells has the clue '+p.r+', one run of '+p.r+' black cells, and no cell is known yet; give how many arrangements fit',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<=60?Q(n-p.r+1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07comp(Q(n-p.r+1),[['the run’s first place at the far end is missed',n-p.r],['every cell is taken as a place to start',n],['the run’s length is given',p.r]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.r+' + 1 = '+r});
/* line: the cells black in every arrangement of a single run of r in n cells, 2r − n when the run is longer than half */
nl('7·comp.forced',{cite:'the line technique',mk:()=>({r:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'a line of '+nm+' cells has the clue '+p.r+', one run of '+p.r+' black cells; give how many cells are black in every arrangement',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<2*p.r?Q(2*p.r-n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07comp(Q(2*p.r-n),[['the whole run is filled',p.r],['the arrangements are counted instead',n-p.r+1],['the cells left white are counted',n-p.r],['the run is set against half the line',p.r-Math.floor(n/2)]]); },
  ln:(x,p,r)=>'2 × '+p.r+' − '+qs(x)+' = '+r});
/* exact-cover: choices in stages multiply, so a narrow first stage keeps the search small */
nl('7·comp.stages',{cite:'the exact-cover technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a rota search takes first a need with '+nm+' offers left, and each offer taken leaves a need with '+p.k+' offers next; give how many part-answers of two choices it can reach',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07comp(Q(n*p.k),[['the stages are added, not multiplied',n+p.k],['only the first stage is counted',n],['the second stage is raised to the first',Math.pow(p.k,n)<=999?Math.pow(p.k,n):null]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* jump-back: the choices skipped between the dead end and its cause, k options each, would all be retried by plain backing up */
nl('7·comp.skip',{cite:'the jump-back technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'between a dead end and the latest choice on its cause list lie '+nm+' '+(/^1$/.test(String(nm))?'choice':'choices')+', each with '+p.k+' options and none on the cause list; give how many ways of setting them plain backing up tries, every one dead, where jumping back tries none',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&Math.pow(p.k,n)<=999?Q(Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07comp(Q(Math.pow(p.k,n)),[['the options are added over the choices',p.k*n],['the power is turned round',Math.pow(n,p.k)],['the choices themselves are counted',n]]); },
  ln:(x,p,r)=>p.k+' to the power '+qs(x)+' = '+r});
sd('7·comp.sizes','7·comp','board sizes, line lengths and choices',()=>pick([pick([1,2,3,4,5]),pick([3,4,5,6]),pick([5,6,7,8,9,10,12])]));
