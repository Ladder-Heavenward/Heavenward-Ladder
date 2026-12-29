/* 22·math2 Can a Weight Show a Goal Is Out of Reach? (puzzles and recreations, rung 22). Techniques: colour-keeper, weight,
   falling-weight, any-order, climbing-weight. Numbers only from the page: the 33-hole cross holds 10, 11, 11 pegs by colour, and a jump
   changes every colour's count by one; two pegs send one up a row, four two rows, eight three, twenty four, five rows out of reach;
   seat i of n weighs i(n + 1 − i), a firing lowers the weight by 2, six coins on the middle of five seats weigh 54, at most 27 firings;
   a dent flip adds twice the dent's area. No amount with a unit, so number links only.
   No link: the any-order technique says which end is reached, not a number; the weight technique's golden weights are not rational. */
//@nl
const W_r22math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.p<0||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* colour-keeper: every jump flips the parity of all three colour counts, starting 10, 11, 11 */
nl('22·math2.odd',{cite:'the colour-keeper technique',mk:()=>({}),
  say:(p,x,nm)=>'a cross board of 33 holes starts with 10, 11 and 11 pegs on its three colours, and every jump changes each colour’s count by one; after '+nm+' jumps, give how many of the three counts are odd',
  f:x=>{ const j=wh(x); return j&&j>=1&&j<=31?Q(j%2?1:2):null; },
  w:x=>{ const j=wh(x), r=j%2?1:2; return W_r22math2(Q(r),[['the counts are taken to keep their parity, as at the start',j%2?2:1],['all three counts are taken to flip together to odd',3],['the jumps are taken to make every count even',0]]); },
  ln:(x,p,r)=>qs(x)+' jumps flip every parity '+qs(x)+' times: '+r+' odd'});
/* colour-keeper: every jump lifts one peg, so p pegs need p − 1 jumps to leave one */
nl('22·math2.jumps',{cite:'the colour-keeper technique',mk:()=>({}),
  say:(p,x,nm)=>'a solitaire board holds '+nm+' pegs, and each jump puts one peg down and lifts two; give how many jumps leave a single peg',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r22math2(Q(n-1),[['the last peg is counted as a jump too',n],['each jump is taken to lift two pegs in all',Math.floor((n-1)/2)],['the first and last pegs are both left out',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* weight: the fewest pegs on or below a line that send one peg up r rows: 2, 4, 8, 20 */
nl('22·math2.army',{cite:'the weight technique',mk:()=>({}),
  say:(p,x,nm)=>'pegs are set on or below a line of an endless board to send one peg '+nm+' rows above it; give the fewest pegs that do it',
  f:x=>{ const r=wh(x); return r&&r>=1&&r<=4?Q([2,4,8,20][r-1]):null; },
  w:x=>{ const r=wh(x), R=[2,4,8,20][r-1]; return W_r22math2(Q(R),[['the doubling is carried on one row too far',Math.pow(2,r)],['two pegs are taken for every row',2*r],['the doubling is started one row early',Math.pow(2,r+1)]]); },
  ln:(x,p,r)=>qs(x)+' row'+(wh(x)===1?'':'s')+' up: '+r+' pegs'});
/* falling-weight: seat i of n weighs i(n + 1 − i) */
nl('22·math2.weight',{cite:'the falling-weight technique',mk:()=>({i:pick([1,2,3])}),
  say:(p,x,nm)=>'a row of '+nm+' seats has a jar past each end, and seat i is weighed i times (the count of seats + 1 − i), the jars 0; give the weight of seat '+p.i,
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.i&&n<=30?Q(p.i*(n+1-p.i)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r22math2(Q(p.i*(n+1-p.i)),[['the one is left out of n + 1',p.i*(n-p.i)],['the seat number is squared',p.i*p.i],['the seat is weighed by its distance to the far end only',n+1-p.i]]); },
  ln:(x,p,r)=>p.i+' · ('+qs(x)+' + 1 − '+p.i+') = '+r});
/* falling-weight: c coins on seat i of n: at most c·i(n + 1 − i)/2 firings */
nl('22·math2.fire',{cite:'the falling-weight technique',mk:()=>{ const n=pick([3,5,7]); return {n,i:(n+1)/2}; },
  say:(p,x,nm)=>'in a row of '+p.n+' seats, seat i weighed i('+(p.n+1)+' − i), the middle seat holds all '+nm+' coins, and each firing lowers the weight by 2; give the most firings there can be',
  f:(x,p)=>{ const c=wh(x); return c&&c>=2&&c<=60?Q(c*p.i*(p.n+1-p.i)/2):null; },
  w:(x,p)=>{ const c=wh(x), w=p.i*(p.n+1-p.i); return W_r22math2(Q(c*w/2),[['the start’s weight is not halved',c*w],['the coins are weighed once, not each',Q(w,2)],['the weight is halved twice',Q(c*w,4)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(p.i*(p.n+1-p.i))+' ÷ 2 = '+r});
/* climbing-weight: a flip adds the dent's area twice */
nl('22·math2.flip',{cite:'the climbing-weight technique',mk:()=>({d:pick([1,2,3,Q(1,2),Q(1,4)])}),
  say:(p,x,nm)=>'a loop of hinged rods encloses '+nm+' square units and has a dent of '+qs(Q(p.d))+' square unit'+(p.d===1||typeof p.d!=='number'?'':'s')+'; the dent is flipped out over its lid: give the area now',
  f:(x,p)=>qpos(x)?qa(x,qm(Q(p.d),Q(2))):null,
  w:(x,p)=>W_r22math2(qa(x,qm(Q(p.d),Q(2))),[['the dent is added once, filled but not bulging',qa(x,Q(p.d))],['the area is taken as kept, like the rods’ lengths',x],['the dent is counted four times',qa(x,qm(Q(p.d),Q(4)))]]),
  ln:(x,p,r)=>qs(x)+' + 2 · '+qs(Q(p.d))+' = '+r});
sd('22·math2.counts','22·math2','jumps, pegs, seats, coins and areas',()=>pick([pick([1,2,3,4]),pick([3,5,6,7,9]),pick([6,10,12,20,32]),pick([5,8,9,12,15])]));
