/* 7·math4 Who Wins When Everyone Thinks Ahead? (games and strategy). Techniques: doomed-vote, not-knowing, no-loss, step-shape.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with (a crew of
   n needs half its votes, her own counted: 7 needs 4, 9 and 10 need 5; with c coins the crews that survive are 2c plus a power of two,
   6, 10, 18, 34 for one coin; cards one apart, 4 and 3, settled at the third answer; a bar (a, b) bitten back to the step shape).
   No link: the no-loss technique gives a verdict, won or drawn for the first player, and names no amount or move. */
//@nl
const W3_r07math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* doomed-vote: a split passes with at least half the votes, the proposer's own counted: ⌈n/2⌉ */
nl('7·math4.votes',{cite:'the doomed-vote technique',mk:()=>({}),
  say:(p,x,nm)=>'a crew of '+nm+' pirates votes on its most senior pirate’s split, which passes if at least half vote yes, her own vote counted; give the fewest yes votes, hers included, that pass it',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math4(Q(Math.ceil(n/2)),[['more than half is taken, not at least half',Math.floor(n/2)+1],['her own vote is left out of the count',Math.ceil(n/2)+1],['every pirate is taken to have to agree',n],['the votes she must buy are given, her own left out',Math.ceil(n/2)-1],['half is left as a fraction',Q(n,2)]]); },
  ln:(x,p,r)=>'at least half of '+qs(x)+', her own counted: '+r});
/* doomed-vote: with c coins the crews that survive past 2c are 2c plus a power of two */
nl('7·math4.survive',{cite:'the doomed-vote technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a crew shares gold coins, '+nm+' in all, by the senior pirate’s split; past twice the coins, the crews that survive are twice the coins plus a power of two, each after a run of doomed proposers twice as long as the last; give the surviving crew that is twice the coins plus 2 to the power '+p.k,
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=1&&2*c+Math.pow(2,p.k)<=999?Q(2*c+Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const c=wh(x); return c===null?[]:W3_r07math4(Q(2*c+Math.pow(2,p.k)),[['the coins are not doubled',c+Math.pow(2,p.k)],['the power is taken as twice '+p.k,2*c+2*p.k],['the doubled coins and the power are multiplied',2*c*Math.pow(2,p.k)],['the power is one step short',2*c+Math.pow(2,p.k-1)]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 2'+(p.k===2?'²':p.k===3?'³':p.k===4?'⁴':'⁵')+' = '+(2*wh(x))+' + '+Math.pow(2,p.k)+' = '+r});
/* not-knowing: cards one apart, the larger on the player asked first; after k answers of no, whoever answers knows exactly when
   the number he sees is at most k + 1; the first yes comes at answer x − 1 when x is even, x when x is odd */
nl('7·math4.knows',{cite:'the not-knowing technique',mk:()=>({}),
  say:(p,x,nm)=>'two players each wear a card with a whole number at least 1, told aloud that the numbers are one apart; the player asked first wears '+nm+' and the other one less, and they are asked in turn whether they know their own number; give at which answer the first yes comes',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?Q(n%2===0?n-1:n):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const r=n%2===0?n-1:n; return W3_r07math4(Q(r),[['the first player’s own number is given',n],['the other player’s number is given',n-1],['one answer too many is counted',r+1],['the first player is taken to know at once',1],['the answers are counted in pairs, one round each',Math.ceil(r/2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'the first player sees '+(n-1)+', the other '+n+'; whoever answers at answer a knows once he sees at most a: '+r; }});
/* step-shape: a bar (a, b) of two rows with a > b + 1 is bitten in the top row back to (b + 1, b), the step shape */
nl('7·math4.bite',{cite:'the step-shape technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a chocolate bar of two rows, the top left square burnt, has '+nm+' squares left in its top row and '+p.b+' in its bottom row; give how many squares the bite that leaves a step shape, the top row one longer than the bottom, takes',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=p.b+2&&a<=999?Q(a-p.b-1):null; },
  w:(x,p)=>{ const a=wh(x); return a===null?[]:W3_r07math4(Q(a-p.b-1),[['the rows are made equal, not a step',a-p.b],['the top row is left two longer',a-p.b-2],['the whole top row past the burnt square is taken',a-1],['the bottom row is taken as what to bite',p.b]]); },
  ln:(x,p,r)=>'top row '+qs(x)+' down to '+p.b+' + 1: '+qs(x)+' − '+(p.b+1)+' = '+r});
sd('7·math4.counts','7·math4','crews, coins, cards and rows',()=>pick([pick([1,2,3]),pick([4,5,6,7,9,10]),pick([6,8,12])]));
