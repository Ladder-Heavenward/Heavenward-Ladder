/* 4·math7 What Can Counting Squares Tell a Chess Player? (games, rung 4: whole numbers only). Techniques: box, square, face-off,
   third-rank, colour, line, two-jobs, key, checks-only, skeleton, opening.
   Numbers only from the page: the box 3 · 3 = 9, 2 · 3 = 6, 2 · 2 = 4; a king's steps are the larger of the file gap and the rank gap
   (4 and 3 give 4); the pawn's count of moves, one more allowed when the king's side moves first, a pawn on its starting rank drawn from
   the rank ahead; pawn 1, knight 3, bishop 3, rook 5, queen 9; captures on one square in turns, the attacker last when it has more;
   4 checks with 3 answers each, 12 lines. No amount with a unit: number links only.
   No link: face-off and colour decide by odd or even (an answer of yes or no, not a count); third-rank, key, skeleton and opening are
   rules for where pieces stand or which replies are listed, with no number to carry. */
//@nl
const W_r04math7=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>9999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* box: the lone king's box, files wide times ranks tall */
nl('4·math7.box',{cite:'the box technique',mk:()=>({r:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a lone king is shut by a rook’s lines into a box '+nm+' files wide and '+p.r+' ranks tall; give the squares in its box',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=7?Q(a*p.r):null; },
  w:(x,p)=>{ const a=wh(x), b=p.r; return W_r04math7(a*b,[['the files and ranks are added',a+b],['the squares round the edge of the box are counted twice',2*(a+b)],['the rook’s own file and rank are counted in',(a+1)*(b+1)],['one rank is left out',a*(b-1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.r+' = '+r});
/* square: a king's count of steps to a square is the larger of its file gap and rank gap */
nl('4·math7.steps',{cite:'the square technique',mk:()=>({g:rint(2,7)}),
  say:(p,x,nm)=>'a king is '+nm+(' files from a square and '+p.g+(p.g===1?' rank':' ranks'))+' from it, on an empty board; give its count of steps to the square, a diagonal step closing both gaps',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=7?Q(Math.max(a,p.g)):null; },
  w:(x,p)=>{ const a=wh(x), g=p.g, r=Math.max(a,g); return W_r04math7(r,[['the file gap and the rank gap are added',a+g],['the smaller gap is taken',Math.min(a,g)],['the gaps are taken off each other',Math.abs(a-g)],['one step is added for turning off the diagonal',r+1],['the larger gap is doubled',2*r]]); },
  ln:(x,p,r)=>'the larger of '+qs(x)+' and '+p.g+' = '+r});
/* square: the most king steps that still catch a running pawn, one more when the king's side moves first */
nl('4·math7.race',{cite:'the square technique',mk:()=>({first:pick([0,1])}),
  say:(p,x,nm)=>'a white pawn on the rank whose number is '+nm+' runs for rank 8 with nothing in its way, and '+(p.first?'it is the defending king’s move':'it is the pawn’s move')+'; give the most steps the king may be from the pawn’s last square and still catch it',
  f:(x,p)=>{ const r=wh(x); if(r===null||r<2||r>6) return null; const m=r===2?5:8-r; return Q(m+p.first); },
  w:(x,p)=>{ const r=wh(x), m=r===2?5:8-r, R=m+p.first; return W_r04math7(R,[p.first?['the king’s first move is not counted',m]:['the king is given a move first that it does not have',m+1],['the pawn’s rank is taken as its count of moves',r],r===2?['the square is drawn from the starting rank, forgetting the two-square step',6+p.first]:['the pawn’s moves are counted only to rank 7',m-1+p.first],['the king is given two steps more',m+2]]); },
  ln:(x,p,r)=>(wh(x)===2?'from rank 2 the pawn may step two, so draw from rank 3: 5 moves':'8 − '+qs(x)+' = '+(8-wh(x))+' moves')+(p.first?', and one more for the king’s first move: ':', the king not moving first: ')+r});
/* two-jobs: captures on one square go in turns; the attacker makes the last when it has more pieces bearing */
nl('4·math7.swap',{cite:'the two-jobs technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a square holding an enemy piece is guarded by '+p.d+(p.d===1?' defender':' defenders')+' and attacked by '+nm+' attackers, and every capture there is made in turn while a side has a piece to make it; give how many captures are made',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=6?Q(a>p.d?2*p.d+1:2*a):null; },
  w:(x,p)=>{ const a=wh(x), d=p.d, r=a>p.d?2*d+1:2*a; return W_r04math7(r,[['every piece on both sides is taken to capture once',a+d],['only the attackers’ captures are counted',Math.min(a,d+1)],['the side with more is taken to make one capture fewer',r-1],['the side with more is taken to capture twice running at the end',r+1]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)>p.d?' attackers against '+p.d+': the attacker makes the last capture, 2 · '+p.d+' + 1 = ':' attackers, no more than the '+p.d+' defending: the defender takes last, 2 · '+qs(x)+' = ')+r});
/* checks-only: c checks, each with a answers, give c · a lines to search at the first level */
nl('4·math7.tree',{cite:'the checks-only technique',mk:()=>({a:pick([2,3,4])}),
  say:(p,x,nm)=>'in a checks-only puzzle the attacker has '+nm+' checks at the first turn, and each check has '+p.a+' answers; give how many lines the search must look at after the first answer, the stages multiplied',
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=2&&c<=12?Q(c*p.a):null; },
  w:(x,p)=>{ const c=wh(x), a=p.a; return W_r04math7(c*a,[['the checks and answers are added',c+a],['only the checks are counted',c],['the answers are taken to the power of the checks',Math.pow(a,c)],['one answer too many is counted for each check',c*(a+1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.a+' = '+r});
/* line: count material by the values pawn 1, knight 3, bishop 3, rook 5, queen 9 */
nl('4·math7.points',{cite:'the line technique',mk:()=>pick([{s:'a rook and a bishop',v:8,o:'a rook',ov:5},{s:'a queen and a knight',v:12,o:'a queen',ov:9},{s:'two rooks',v:10,o:'one rook',ov:5},{s:'a queen and a rook',v:14,o:'a rook',ov:5}]),
  say:(p,x,nm)=>'a side has '+nm+' pawns and '+p.s+', counting pawn 1, knight 3, bishop 3, rook 5 and queen 9; give its count of material',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=8?Q(n+p.v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math7(n+p.v,[['the pieces are counted one each',n+p.s.split(' and ').length+(p.s==='two rooks'?1:0)],['the pawns are left out',p.v],['only '+p.o+' is counted with the pawns',n+p.ov],['the pawns are counted as 3 each, like a knight',3*n+p.v]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.v+' = '+r});
sd('4·math7.counts','4·math7','counts of files, ranks, pieces and checks',()=>pick([pick([2,3,4,5]),pick([3,4,5,6]),pick([1,2,3,6,7])]));
