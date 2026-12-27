/* 7·math3 Who Really Wins at the Dice and Card Table? (probability). Techniques: every-case, keep, roll-again, overcount, pool,
   hidden-count, waiting-pattern, beat-share, forced-card. The coins are stakes in a game, not an amount with a unit of the live web,
   so no stations and no sources: number links only, on the counts the page works with (75 rolls with exactly one six among three
   dice; a keep of 1/40 on the even-or-odd call; 11 of 36 rolls of two dice with a six; prices 1 to 1, 2 to 1, 3 to 1 as 1/2, 1/3, 1/4;
   a pool of 1,200 less a take of one sixth, 1,000; 15 rolls of three dice with exactly two sixes; HHH against THH, 7 starts of 8;
   C(45, 2) = 990 hands; a free card played half the time, 12 deals to 6). Fractions are shown as fractions.
   All techniques linked. */
//@nl
const W3_r07math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r07math3=(a,n)=>Math.pow(a,n);
/* every-case: exactly one six among d dice: choose the die, the others avoid six, d · 5^(d − 1) */
nl('7·math3.one',{cite:'the every-case technique',mk:()=>({}),
  say:(p,x,nm)=>'dice, '+nm+' of them, are rolled together and every roll is listed, all equally likely; give how many rolls show exactly one six',
  f:x=>{ const d=wh(x); return d!==null&&d>=2&&d<=4?Q(d*P_r07math3(5,d-1)):null; },
  w:x=>{ const d=wh(x); return d===null?[]:W3_r07math3(Q(d*P_r07math3(5,d-1)),[['which die shows the six is forgotten',P_r07math3(5,d-1)],['the rolls with at least one six are counted',P_r07math3(6,d)-P_r07math3(5,d)],['the rolls with no six are counted',P_r07math3(5,d)],['one six in six of all rolls is taken',P_r07math3(6,d-1)]]); },
  ln:(x,p,r)=>{ const d=wh(x); return d+' choices of die · 5'+(d-1===1?'':d-1===2?'²':'³')+' = '+r; }});
/* keep: the even-or-odd call is fair, but the house keeps one coin in twenty of every win: keep 1/2 · 1/20 = 1/40 a coin */
nl('7·math3.keep',{cite:'the keep technique',mk:()=>({}),
  say:(p,x,nm)=>'coins, '+nm+' in all, are staked on the even-or-odd call of two dice, a fair call on which the house keeps one coin in twenty of every win; give the coins lost on average',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9999?Q(n,40):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math3(Q(n,40),[['the one in twenty is taken off every coin, won or lost',Q(n,20)],['half the coins are taken to be lost',Q(n,2)],['the keep is taken as one coin in forty of the wins only',Q(n,80)],['one coin is taken to be lost in every ten',Q(n,10)]]); },
  ln:(x,p,r)=>'keep 1/2 · 1/20 = 1/40 a coin: '+qs(x)+' ÷ 40 = '+r});
/* roll-again: rolling d dice again, the outcomes with at least one six are 6^d − 5^d */
nl('7·math3.again',{cite:'the roll-again technique',mk:()=>({}),
  say:(p,x,nm)=>'dice, '+nm+' of them, are rolled again to reach a six; give how many of their equally likely outcomes show at least one six',
  f:x=>{ const d=wh(x); return d!==null&&d>=2&&d<=4?Q(P_r07math3(6,d)-P_r07math3(5,d)):null; },
  w:x=>{ const d=wh(x); return d===null?[]:W3_r07math3(Q(P_r07math3(6,d)-P_r07math3(5,d)),[['the outcomes with no six are counted',P_r07math3(5,d)],['each die’s six outcomes are added up',d*P_r07math3(6,d-1)],['every outcome is counted',P_r07math3(6,d)],['only exactly one six is counted',d*P_r07math3(5,d-1)]]); },
  ln:(x,p,r)=>{ const d=wh(x); const e=d===2?'²':d===3?'³':'⁴'; return '6'+e+' − 5'+e+' = '+P_r07math3(6,d)+' − '+P_r07math3(5,d)+' = '+r; }});
/* overcount: a price of a to b quotes the chance b/(a + b) */
nl('7·math3.price',{cite:'the overcount technique',mk:()=>({b:pick([1,1,2])}),
  say:(p,x,nm)=>'a bookmaker quotes a price of '+nm+' to '+p.b+', a stake of '+p.b+' winning that many more with the stake back; give the price’s quoted chance',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=99?Q(p.b,a+p.b):null; },
  w:(x,p)=>{ const a=wh(x); return a===null?[]:W3_r07math3(Q(p.b,a+p.b),[['the two numbers of the price are taken the wrong way round',Q(a,a+p.b)],['the stake is set over the win, not over both',Q(p.b,a)],['the price is read as one chance in its first number',Q(1,a)],['the stake’s return is forgotten, so one is added below',Q(p.b,a+p.b+1)]]); },
  ln:(x,p,r)=>p.b+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
/* pool: the track takes one k-th of the pool, the rest is shared out */
nl('7·math3.pool',{cite:'the pool technique',mk:()=>({k:pick([5,6,8,10])}),
  say:(p,x,nm)=>'a race pool holds '+nm+' coins staked on all the runners, and the track takes one '+(p.k===5?'fifth':p.k===6?'sixth':p.k===8?'eighth':'tenth')+' of it before the rest is shared among the stakes on the winner; give the coins left to share',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k&&n%p.k===0&&n<=99999?Q(n*(p.k-1)/p.k):null; },
  w:(x,p)=>W3_r07math3(qm(x,Q(p.k-1,p.k)),[['the take is given, not what is left',qd(x,Q(p.k))],['the take is taken as '+p.k+' coins',qpos(qsub(x,Q(p.k)))?qsub(x,Q(p.k)):null],['the take is added, not taken off',qm(x,Q(p.k+1,p.k))],['the take is left out',x]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' ÷ '+p.k+' = '+r});
/* hidden-count: exactly j sixes among n hidden dice, C(n, j) · 5^(n − j), as the page counts j = 0, 1, 2, … */
const C_r07math3=(n,j)=>j===1?n:n*(n-1)/2;
nl('7·math3.two',{cite:'the hidden-count technique',mk:()=>({j:pick([1,2])}),
  say:(p,x,nm)=>'dice, '+nm+' of them, lie hidden under a cup, every way they can fall equally likely; give how many ways show exactly '+(p.j===1?'one six':'two sixes'),
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.j+1&&n<=4?Q(C_r07math3(n,p.j)*P_r07math3(5,n-p.j)):null; },
  w:(x,p)=>{ const n=wh(x); if(n===null) return []; const c=C_r07math3(n,p.j), r=c*P_r07math3(5,n-p.j); return W3_r07math3(Q(r),[['the other dice are taken to have one way each',c],['which dice show the sixes is forgotten',P_r07math3(5,n-p.j)],['the other dice are given six faces, not five',c*P_r07math3(6,n-p.j)],[p.j===1?'the ways with at least one six are counted':'the dice showing sixes are chosen in order',p.j===1?P_r07math3(6,n)-P_r07math3(5,n):2*r]]); },
  ln:(x,p,r)=>{ const n=wh(x), e=n-p.j; return 'C('+n+', '+p.j+') · 5'+(e===1?'':e===2?'²':'³')+' = '+C_r07math3(n,p.j)+' · '+P_r07math3(5,e)+' = '+r; }});
/* waiting-pattern: all heads against a tail and then heads; all heads wins only if the first n tosses are heads, 1 start in 2ⁿ */
nl('7·math3.wait',{cite:'the waiting-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a coin is tossed again and again; one player waits for heads '+nm+' times in a row, the other for a tail followed by one fewer heads; of the equally likely ways the first tosses, as many as the first pattern is long, can fall, give in how many the second player wins',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(P_r07math3(2,n)-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math3(Q(P_r07math3(2,n)-1),[['the patterns are equally likely, so half the starts are taken',P_r07math3(2,n-1)],['the first player’s starts are counted',1],['every start is counted',P_r07math3(2,n)],['two heads are taken for each toss, not two ways',2*n-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'all heads wins only from the start, 1 of '+P_r07math3(2,n)+': '+P_r07math3(2,n)+' − 1 = '+r; }});
/* beat-share: an opponent's two cards from u unseen, C(u, 2) = u(u − 1)/2 hands */
nl('7·math3.hands',{cite:'the beat-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a player can see seven cards, and '+nm+' are unseen; one opponent holds two of the unseen cards; give how many hands she might hold, all equally likely',
  f:x=>{ const u=wh(x); return u!==null&&u>=3&&u<=45?Q(u*(u-1)/2):null; },
  w:x=>{ const u=wh(x); return u===null?[]:W3_r07math3(Q(u*(u-1)/2),[['the two cards are counted in order',u*(u-1)],['the unseen cards are squared and halved',Q(u*u,2)],['the seven seen cards are counted in too',(u+7)*(u+6)/2],['one card is counted, not two',u]]); },
  ln:(x,p,r)=>'C('+qs(x)+', 2) = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* forced-card: deals with a free holding are weighted by the share of the time the card seen would be played */
nl('7·math3.forced',{cite:'the forced-card technique',mk:()=>({m:pick([2,3])}),
  say:(p,x,nm)=>'in '+nm+' deals an opponent holds '+(p.m===2?'two':'three')+' cards that would do equally, and plays each of them equally often; give in how many of those deals the card seen is the one she plays',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.m&&n%p.m===0&&n<=9999?Q(n/p.m):null; },
  w:(x,p)=>W3_r07math3(qd(x,Q(p.m)),[['the free card is counted as if it were forced',x],['the deals are multiplied by the choices, not divided',qm(x,Q(p.m))],['one choice too many is counted',qd(x,Q(p.m+1))],['one choice too few is counted',p.m>2?qd(x,Q(p.m-1)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+r});
sd('7·math3.counts','7·math3','counts of dice, coins, deals and cards',()=>pick([pick([2,3,4]),pick([10,12,40,45]),pick([120,600,1200])]));
