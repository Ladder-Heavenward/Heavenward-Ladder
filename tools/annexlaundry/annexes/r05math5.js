/* 5·math5 How Do Board Players Count Who Is Ahead? (games, rung 5). Techniques: breath, two-hole, score, swing, shape, rank,
   odds-ladder, mobility, squeeze, colour, turned-copy. Numbers only from the page: a lone stone has 4, 3 or 2 breaths, straight
   three 8 (2 + 3 + 3), bent three 7; a 9 by 9 board, 45 + 36 = 81, second-move points 7 (a half point added rules out a tie):
   Randy by 2; swings 6 and 4, the larger first gains 2; 5 lower to 2 upper is 4 + 1 + 1 = 6 stones; 9 · 8 = 72 positions of two
   pieces on 3 by 3, twelve kinds up to turned copies.
   No units on the page: number links only, on whole counts (second-move points may be a half).
   No link: two-hole, odds-ladder and colour decide yes or no, or an order, not a count; mobility and squeeze turn on whether a
   count is odd or even, which settles who moves last, not a new number. */
//@nl
const W_r05math5=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* breath: a straight line of n stones in the middle of the board has 2n + 2 breaths */
nl('5·math5.breaths',{cite:'the breath technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' stones lies in one straight line in the middle of a Go board; count each empty point next to it once and give its breaths',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=17?Q(2*n+2):null; },
  w:x=>{ const n=wh(x); return W_r05math5(2*n+2,[['each stone is given its 4 breaths, shared points counted twice',4*n],['the two ends are forgotten',2*n],['only one end is counted',2*n+1],['each stone is given 3 breaths, as on an edge',3*n]]); },
  ln:(x,p,r)=>'2 ends + 2 · '+qs(x)+' along the sides = '+r});
/* score: one side counts s points, the other M, and the second player gets second-move points */
nl('5·math5.score',{cite:'the score technique',mk:()=>({k:pick([Q(7),Q(13,2),Q(15,2),Q(5)]),M:pick([20,30,36,40,44,50])}),
  say:(p,x,nm)=>'at the end of a game of Go the first player counts '+nm+' stones and closed-in points and the second counts '+p.M+', and the second player gets '+qs(p.k)+' second-move points; give the first player’s winning margin',
  f:(x,p)=>{ const s=wh(x); if(s===null||s<1||s>400) return null; const r=qsub(Q(s-p.M),p.k); return qpos(r)?r:null; },
  w:(x,p)=>{ const s=wh(x); return W_r05math5(qsub(Q(s-p.M),p.k),[['the second-move points are forgotten',Q(s-p.M)],['the second-move points are given to the first player',qa(Q(s-p.M),p.k)],['the other side’s points are not taken away',qsub(Q(s),p.k)],['the two counts are added, not compared',qsub(Q(s+p.M),p.k)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.M+') − '+qs(p.k)+' = '+r});
/* swing: with two places of swings a and b, playing the larger first gains a − b against playing the smaller */
nl('5·math5.swing',{cite:'the swing technique',mk:()=>({b:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'near the end of a game one place has a swing of '+nm+' points and another a swing of '+p.b+'; give how much playing the larger first gains against playing the smaller first',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&x.q<=2?qsub(x,Q(p.b)):null,
  w:(x,p)=>W_r05math5(qsub(x,Q(p.b)),[['the swings are added',qa(x,Q(p.b))],['the larger swing alone is taken as the gain',x],['the gain is taken as half the difference',qm(qsub(x,Q(p.b)),Q(1,2))],['the larger is counted twice, as if it forced',qsub(qm(x,Q(2)),Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
/* shape: n stones bent into a block round empty points share breaths; three stones bent round a point have 7, not 8 */
nl('5·math5.shape',{cite:'the shape technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight line of stones in the middle of the board has '+nm+' breaths; the end stone is moved round the corner so the bent group closes in a little square with one empty corner, and two stones share a breath there: give the breaths left',
  f:x=>{ const b=wh(x); return b!==null&&b>=8&&b<=36&&b%2===0?Q(b-1):null; },
  w:x=>{ const b=wh(x); return W_r05math5(b-1,[['the shared breath is counted twice, so nothing changes',b],['two breaths are taken off, one for each stone that shares',b-2],['a breath is taken off for each stone',b-(b-2)/2],['the shared breath is added, not taken off',b+1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 shared = '+r});
/* rank: lower rank a down to 1, one step across, then up to upper rank b: a − 1 + 1 + b − 1 stones */
nl('5·math5.rank',{cite:'the rank technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a player is '+nm+' on the lower part of the rank ladder and the other is '+p.b+' on the upper part, with no zero between; give the gap in steps, one stone placed for each',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=3&&a<=30?Q(a+p.b-1):null; },
  w:(x,p)=>{ const a=wh(x); return W_r05math5(a+p.b-1,[['a step is counted for a zero between the parts',a+p.b],['the step across is forgotten',a+p.b-2>0?a+p.b-2:null],['the ranks are taken away as if on one ladder',Math.abs(a-p.b)],['the lower rank is taken as the gap',a]]); },
  ln:(x,p,r)=>(wh(x)-1)+' down + 1 across + '+(p.b-1)+' up = '+r});
/* turned-copy: two pieces on a board of n points, first then second on another point: n · (n − 1) positions before copies merge */
nl('5·math5.positions',{cite:'the turned-copy technique',mk:()=>({}),
  say:(p,x,nm)=>'a small board has '+nm+' points; the first player puts a piece on one and the other on another; give how many positions there are before turned copies are merged',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=31?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r05math5(n*(n-1),[['the second piece may share the first one’s point',n*n],['the pieces are taken as the same, so halved',n*(n-1)/2],['the stages are added, not multiplied',2*n-1],['the turned copies are merged by dividing by 8',n*(n-1)%8===0?n*(n-1)/8:null]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' = '+r});
sd('5·math5.counts','5·math5','counts of stones, points and ranks',()=>pick([pick([2,3,4,5]),pick([8,10]),pick([41,45,50,52]),pick([9,25])]));
