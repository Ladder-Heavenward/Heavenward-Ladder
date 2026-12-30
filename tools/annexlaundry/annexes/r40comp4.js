/* 40·comp4 Can a Loom Follow a Program? (computer hardware, rung 40). Techniques: card-row (already linked live: 40·comp4.cards from
   rows in the weave to bits on the cards, 40·comp4.turns, source 40·comp4.loom).
   Added: the repeat as a loop, a number link on the cards a ring saves. Numbers from the page: a straight chain of 1,000 cards against
   a ring of 4 run 250 times; a 2/2 twill repeats every 4 rows. Other rows and repeats are cases.
   No link: the loom's lack of a branch is a yes-or-no point, with nothing to count. No new units. */
//@nl
const W_r40comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* card-row, repeats as loops: a ring of the repeat in place of one card a row saves rows − repeat cards */
nl('40·comp4.saved',{cite:'the card-row technique',mk:()=>({k:pick([4,6,8,10,12,20])}),
  say:(p,x,nm)=>'a cloth of '+nm+' rows repeats every '+p.k+' rows; give how many cards a ring of one repeat saves against a straight chain of one card a row',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n%p.k===0&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp4(Q(n-p.k),[['the times the ring goes round are given',n/p.k],['the whole straight chain is counted as saved',n],['the ring’s own cards are given',p.k],['one card is kept back for the join',n-p.k-1]]):[]; },
  ln:(x,p,r)=>'straight chain − ring = '+qs(x)+' − '+p.k+' = '+r});
sd('40·comp4.rows','40·comp4','rows of cloth',()=>pick([24,40,48,60,80,120,240,360,400]));
