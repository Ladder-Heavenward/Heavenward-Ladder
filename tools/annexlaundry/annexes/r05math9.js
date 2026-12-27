/* 5·math9 Why Does a Self-Working Trick Always Work? (puzzles, rung 5: whole counts). Techniques: turn, kept-quantity, pass-through,
   three-pile, step-stack, riffle, cut-and-turn (with the down-under deal), signal, meeting.
   No amount with a unit worth walking (the ants' 1 cm a second turns centimetres into the same number of seconds), so number links only,
   on the counts the page works with: 100 coins with 10 heads; cups down two at a time; a ruler 60 cm long, ants at 1 cm a second;
   21 cards in three piles of 7, the chosen pile gathered in the middle, place 7 + quo(p, 3); a step stack stepping values by 3 round 13;
   a down-under deal leaving the card at place 2l, the cards a power of two plus l; two values on a clock of 13 whose gaps add to 13.
   No link: the riffle technique keeps colours paired, a yes-or-no about every pair; the meeting technique follows a laid-out row of
   values, which a single count cannot stand for. */
//@nl
const W_r05math9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* turn: take as many coins as there are heads in all, k; the untouched pile is the rest of the coins */
nl('5·math9.coins',{cite:'the turn technique',mk:()=>({k:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'a table holds '+nm+' coins, '+p.k+' of them heads up, and a blindfolded splitter takes a pile to turn over so both piles end with as many heads; give how many coins are left in the pile not taken',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+2&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math9(n-p.k,[['half the coins are taken, as if the piles had to be the same size',n%2?null:n/2],['the heads are taken to stay in the big pile, so all the coins are counted',n],['the turned pile is counted instead of the one left',p.k],['the heads and the coins taken are both taken off',n-2*p.k]]); },
  ln:(x,p,r)=>'take '+p.k+' coins, one for each head: '+qs(x)+' − '+p.k+' = '+r});
/* kept-quantity: cups turned two at a time; an even number down is cleared two by two */
nl('5·math9.cups',{cite:'the kept-quantity technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of cups has '+nm+' standing down, an even number, and every move turns exactly two cups; give the fewest moves that stand them all up',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=200?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r05math9(n/2,[['each move is taken to stand up one cup',n],['a move turning one up and one down cup is counted for each cup',n+1],['the moves are taken as one fewer than the cups down',n-1],['each cup down is taken to need two moves',2*n]]); },
  ln:(x,p,r)=>'turn two cups that are down each move: '+qs(x)+' ÷ 2 = '+r});
/* pass-through: an ant walking right at 1 cm a second, bounces taken as passes, falls off the far end after L − x seconds */
nl('5·math9.ant',{cite:'the pass-through technique',mk:()=>({L:pick([60,60,100,120])}),
  say:(p,x,nm)=>'on a ruler '+p.L+' cm long, an ant starts '+nm+' cm from the left end walking right at 1 cm a second, and ants that meet turn round; letting each walk straight through, give after how many seconds a walker from that start reaches the right end',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<p.L?Q(p.L-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math9(p.L-n,[['the walk to the left end is taken',n],['the bounces are taken to double the walk',2*(p.L-n)],['the whole ruler is walked',p.L],['the start is added to the length',p.L+n]]); },
  ln:(x,p,r)=>'straight walk to the right end: '+p.L+' − '+qs(x)+' = '+r});
/* three-pile: 21 cards dealt into three piles of 7 and gathered with the chosen pile in the middle: place p goes to 7 + quo(p, 3) */
nl('5·math9.deal',{cite:'the three-pile technique',mk:()=>({}),
  say:(p,x,nm)=>'21 cards are counted from place 0 at the top, and a chosen card sits at place '+nm+'; they are dealt into three piles of 7 and gathered with the chosen pile in the middle: give the card’s place after this one deal',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=20?Q(7+Math.floor(n/3)):null; },
  w:x=>{ const n=wh(x), q=Math.floor(n/3); return W_r05math9(7+q,[['the 7 cards of the pile above are left out',q],['the card is taken to keep its place',n],['the pile is put on top, not in the middle',q===0?null:q],['the remainder by 3 is used, not the quotient',7+n%3],['the pile below is counted too',14+q]]); },
  ln:(x,p,r)=>'7 + quo('+qs(x)+', 3) = 7 + '+Math.floor(wh(x)/3)+' = '+r});
/* step-stack: each card is three more in value than the card above, round a clock of 13 (ace 1, king 13) */
nl('5·math9.next',{cite:'the step-stack technique',mk:()=>({}),
  say:(p,x,nm)=>'in a step stack each card’s value is three more than the card above, round a clock of 13 with ace 1 and king 13; the bottom card has value '+nm+', and read as a ring the top card follows it: give the top card’s value',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=13?Q((n+2)%13+1):null; },
  w:x=>{ const n=wh(x), r=(n+2)%13+1; return W_r05math9(r,[['the value is not taken round the clock past the king',n+3],['the step is taken back, three less',(n+9)%13+1],['the suit’s step of one is used for the value',n%13+1],['the clock is taken as 12, not 13',(n+2)%12+1]]); },
  ln:(x,p,r)=>qs(x)+' + 3 = '+(wh(x)+3)+(wh(x)+3>13?', round the clock of 13: '+r:' = '+r)});
/* cut-and-turn's down-under deal: the cards a power of two plus l, l less than that power; the last card left is at place 2l, the bottom when l is 0 */
nl('5·math9.under',{cite:'the cut-and-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a packet of '+nm+' cards is dealt down-under, the top card to the table and the next to the bottom, until one is left; counting places from 1 at the top, give the place of the last card left',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>64) return null; let t=1; while(2*t<=n) t*=2; const l=n-t; return Q(l===0?n:2*l); },
  w:x=>{ const n=wh(x); let t=1; while(2*t<=n) t*=2; const l=n-t, r=l===0?n:2*l; return W_r05math9(r,[['the extra over the power of two is not doubled',l===0?null:l],['the deal is taken to keep the first card, so one place further',r===n?1:r+1],['the place is counted from the bottom',n-r+1],['the power of two is used for the place',t]]); },
  ln:(x,p,r)=>{ const n=wh(x); let t=1; while(2*t<=n) t*=2; const l=n-t; return qs(x)+' = '+t+' + '+l+(l===0?', so the bottom card: place '+r:': place 2 · '+l+' = '+r); }});
/* signal: two values of one suit on a clock of 13; the two gaps add to 13, and the gap sent is the one of 6 or less */
nl('5·math9.gap',{cite:'the signal technique',mk:()=>({}),
  say:(p,x,nm)=>'two cards share a suit, and going forward round a clock of 13 from the first value to the second is a gap of '+nm+'; the hidden card must be at most 6 forward of the one shown: give the gap that the order of the other three cards must send',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=12?Q(n<=6?n:13-n):null; },
  w:x=>{ const n=wh(x), r=n<=6?n:13-n; return W_r05math9(r,[['the gap the other way round is sent, which is over 6',13-r],['the two gaps are taken to add to 12',12-r],['both cards are counted in the gap',r+1],['the gap is counted one short',r-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n<=6?qs(x)+' is 6 or less, so the gap is '+r:qs(x)+' is over 6, so the other way: 13 − '+n+' = '+r; }});
sd('5·math9.counts','5·math9','counts of coins, cups, cards and places',()=>pick([pick([20,30,50,100]),pick([2,4,6,8,10]),pick([10,25,40,45,55]),pick([3,7,11,13,20]),pick([6,9,12]),pick([21,27,30,52])]));
