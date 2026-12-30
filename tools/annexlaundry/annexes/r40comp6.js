/* 40·comp6 Can Pancakes Be Sorted With One Spatula? (algorithms, rung 40). Techniques: three-marker, slow-sort counting,
   nearest-smaller, largest-first flipping, three-reversal, cycle, siding.
   No amount with a unit on the page (marbles, posts, pancakes, cells and wagons are counts), so no stations and no sources: number
   links on the counts the page works with. Numbers from the page: the unlooked stretch shrinks by one a turn, n looks; the slow sort
   triples its calls each level, 3ᵏ at the bottom; a shuffling sort waits n! shuffles on average; at most 2n pile moves; at most 2n − 3
   flips; reversing a stretch swaps its ends inward; gcd(6, 2) = 2 cycles of 3; trains of five from eight wagons, 8 × 7 × 6 × 5 × 4.
   Row lengths, turns and levels are cases. All seven techniques linked. */
//@nl
const W_r40comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const g_r40comp6=(a,b)=>b?g_r40comp6(b,a%b):a;
/* three-marker: the unlooked stretch shrinks by one each turn, whatever the colour */
nl('40·comp6.unlooked',{cite:'the three-marker technique',mk:()=>({t:pick([1,2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a row of '+nm+' marbles is split into three colours by three markers; give how many marbles are still unlooked after '+p.t+' '+(p.t===1?'turn':'turns'),
  f:(x,p)=>{ const n=wh(x); return n&&n>p.t&&n<=999?Q(n-p.t):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp6(Q(n-p.t),[['a turn that swaps a blue to the back is taken to leave the stretch as it was, as if it were looked at twice',n],['each swap is taken to shrink the stretch from both ends',n-2*p.t],['the turns are given, not the marbles left',p.t],['the first turn is not counted',n-p.t+1]]):[]; },
  ln:(x,p,r)=>'one fewer each turn: '+qs(x)+' − '+p.t+' = '+r});
/* slow-sort counting: each level triples the calls, so k levels end with 3ᵏ calls at the bottom */
nl('40·comp6.calls',{cite:'the slow-sort counting technique',mk:()=>({}),
  say:(p,x,nm)=>'a sort that calls itself three times on two thirds of its row goes down '+nm+' levels; give the calls at the bottom level',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=6?Q(Math.pow(3,k)):null; },
  w:x=>{ const k=wh(x); return k?W_r40comp6(Q(Math.pow(3,k)),[['the calls are taken to add 3 a level',3*k],['each level is taken to double the calls',Math.pow(2,k)],['the top call is taken as level 1',Math.pow(3,k-1)]]):[]; },
  ln:(x,p,r)=>'3 to the power '+qs(x)+' = '+r});
/* slow-sort counting: a shuffling sort waits on average n! shuffles, one over the chance 1/n! */
nl('40·comp6.shuffles',{cite:'the slow-sort counting technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' different items is shuffled at random until it is sorted; give the shuffles it waits on average',
  f:x=>{ const n=wh(x); if(!n||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); if(!n) return []; let f=1; for(let i=2;i<=n;i++) f*=i; return W_r40comp6(Q(f),[['the orders are counted as the square of the items',n*n],['one item is taken to be fixed, so one order of the rest is counted',f/n],['each item is taken to be up or down, two ways each',Math.pow(2,n)],['half the orders are taken as the wait, as for a search',f/2]]); },
  ln:(x,p,r)=>'one order of '+qs(x)+'! is sorted, so the wait is '+qs(x)+'! = '+r});
/* nearest-smaller: each item on the pile once and off at most once, at most 2n pile moves */
nl('40·comp6.pile',{cite:'the nearest-smaller technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' fence posts is passed once with a pile, to find for each post the nearest earlier one that is shorter; give the most pile moves the pass can take',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp6(Q(2*n),[['each post is taken to go on and never come off',n],['every post is looked back on from every later one',n*(n-1)/2],['the looks back are counted, about n²/2',n%2===0?n*n/2:null]]):[]; },
  ln:(x,p,r)=>'each post on once and off at most once: 2 × '+qs(x)+' = '+r});
/* largest-first flipping: at most 2n − 3 flips */
nl('40·comp6.flips',{cite:'the largest-first flipping technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack of '+nm+' pancakes of different sizes is sorted largest first with one spatula; give the most flips it can take',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(2*n-3):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp6(Q(2*n-3),[['two flips are counted for every pancake',2*n],['the last two are given two flips, not one',2*n-2],['one flip is counted for each pancake',n]]):[]; },
  ln:(x,p,r)=>'2 × ('+qs(x)+' − 2) + 1 = '+r});
/* three-reversal: reversing a stretch of m cells takes ⌊m/2⌋ swaps; all, first k, rest */
nl('40·comp6.reversals',{cite:'the three-reversal technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a row of '+nm+' cells is turned round so its last '+p.k+' '+(p.k===1?'item comes':'items come')+' first, by reversing the whole row, then the first '+p.k+', then the rest; each reversal swaps its two ends inward until the swaps meet: give the swaps',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=999?Q(Math.floor(n/2)+Math.floor(p.k/2)+Math.floor((n-p.k)/2)):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=Math.floor(n/2)+Math.floor(p.k/2)+Math.floor((n-p.k)/2); return W_r40comp6(Q(r),[['the row is shifted one place, '+p.k+' times, one move a cell each time',n*p.k],['only the first reversal is counted',Math.floor(n/2)],['each reversal is taken to swap every cell of its stretch',n+p.k+(n-p.k)],['the parts are not reversed again',Math.floor(n/2)+Math.floor(p.k/2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '⌊'+n+'/2⌋ + ⌊'+p.k+'/2⌋ + ⌊'+(n-p.k)+'/2⌋ = '+Math.floor(n/2)+' + '+Math.floor(p.k/2)+' + '+Math.floor((n-p.k)/2)+' = '+r; }});
/* cycle: turning n cells by k places makes gcd(n, k) cycles */
nl('40·comp6.cycles',{cite:'the cycle technique',mk:()=>({k:pick([2,3,4,6,8,9,10,12])}),
  say:(p,x,nm)=>'a row of '+nm+' cells is turned left by '+p.k+' places along its cycles, each cell taking from the cell '+p.k+' on, counted round the end; give how many cycles must be followed',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999&&g_r40comp6(n,p.k)>1?Q(g_r40comp6(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const g=g_r40comp6(n,p.k); return W_r40comp6(Q(g),[['one cycle from cell 0 is taken to move every item',1],['the cells in each cycle are given',n/g],['the turn is taken as the count of cycles',p.k],['the row length over the turn is taken',n%p.k===0?n/p.k:null]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.k+') = '+r});
/* siding: trains of r wagons in order from m, m × (m − 1) × … , r factors */
nl('40·comp6.trains',{cite:'the siding technique',mk:()=>({r:pick([2,3])}),
  say:(p,x,nm)=>'a yard holds '+nm+' different wagons, and a train is '+p.r+' of them in order; give how many trains there are for a search to list',
  f:(x,p)=>{ const m=wh(x); if(!m||m<=p.r) return null; let t=1; for(let i=0;i<p.r;i++) t*=m-i; return t<=999?Q(t):null; },
  w:(x,p)=>{ const m=wh(x); if(!m) return []; let t=1; for(let i=0;i<p.r;i++) t*=m-i; let f=1; for(let i=2;i<=p.r;i++) f*=i; return W_r40comp6(Q(t),[['a wagon is let in more than once',Math.pow(m,p.r)],['the order is taken not to matter',t/f],['the wagons and places are multiplied',m*p.r],['one factor too few is taken',t/(m-p.r+1)]]); },
  ln:(x,p,r)=>{ const m=wh(x); return Array.from({length:p.r},(_,i)=>m-i).join(' × ')+' = '+r; }});
sd('40·comp6.counts','40·comp6','counts of items, cells, wagons and levels',()=>pick([pick([3,4,5,6]),pick([6,8,9,10,12,15,18,20,24,30]),pick([7,11,16,25,40])]));
