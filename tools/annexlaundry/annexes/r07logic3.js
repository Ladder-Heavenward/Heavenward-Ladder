/* 7·logic3 When Does Assuming the Opposite Pay? (proof and deduction). Techniques: self-backing, no-not, two-nots, plan-stealing.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts (nots in front of a
   statement, three coming down to one; the cells of a finite board and its finitely many positions).
   No link: the self-backing and no-not techniques say which line of a proof needs the either-way principle, not an amount. */
//@nl
const W3_r07logic3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-nots: three nots come down to one by rung 1 alone, two do not come down to none, so a run of k ends at 1 if odd, 2 if even */
nl('7·logic3.nots',{cite:'the two-nots technique',mk:()=>({}),
  say:(p,x,nm)=>'a statement has '+nm+' nots in a row in front of it; rung 1’s techs alone bring three nots down to one, and two nots down to none only with not-not-out: give the fewest nots in front that rung 1 alone can bring the run down to',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=20?Q(n%2?1:2):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07logic3(Q(n%2?1:2),[['no nots are taken to come down at all',n],[n%2?'three nots are taken to come down only to two':'two nots are dropped as freely as three, by not-not-out',n%2?2:0],['only one pair of nots comes off',n-2],['one not is taken off',n-1],['two nots are put in front of the line again',n+2]]); },
  ln:(x,p,r)=>qs(x)+' nots, three down to one at a time: '+r});
/* plan-stealing: the game is finite, a board of n cells each empty or holding either colour, so at most 3ⁿ ways to mark it */
nl('7·logic3.positions',{cite:'the plan-stealing technique',mk:()=>({}),
  say:(p,x,nm)=>'a board game has '+nm+' cells, and each cell is empty or holds a stone of either colour; give how many ways the board can be marked, a bound on the positions a finite search must check',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q(Math.pow(3,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07logic3(Q(Math.pow(3,n)),[['an empty cell is forgotten, so two marks a cell',Math.pow(2,n)],['the three marks are added up cell by cell, not multiplied',3*n],['the power is turned round',Math.pow(n,3)],['the empty board is left out',Math.pow(3,n)-1],['each cell is given two marks, as if it could not be empty, and one more board added',Math.pow(2,n)+1]]); },
  ln:(x,p,r)=>'three marks a cell: 3^'+qs(x)+' = '+r});
/* plan-stealing: on a full board the first player has the extra stone when the cells are odd */
nl('7·logic3.stones',{cite:'the plan-stealing technique',mk:()=>({}),
  say:(p,x,nm)=>'a diamond board has '+nm+' cells on each side, and two players fill it in turn, one stone a move, the first player first: give how many stones the first player has placed when the board is full',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=11?Q(Math.ceil(n*n/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07logic3(Q(Math.ceil(n*n/2)),[['the first player’s extra stone is forgotten',Math.floor(n*n/2)],['every cell is counted',n*n],['the cells are taken as the side doubled, not squared',n],['one stone too many is counted',Math.ceil(n*n/2)+1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+'² = '+n*n+' cells, first player '+(n%2?'one more than half':'half')+': '+r; }});
sd('7·logic3.counts','7·logic3','counts of nots and cells',()=>pick([3,4,5,6,7,9]));
