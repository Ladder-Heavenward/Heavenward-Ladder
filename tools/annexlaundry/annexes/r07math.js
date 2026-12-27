/* 7·math Can a Knight Visit Every Square Just Once? (puzzles and recreations). Techniques: leaper, letter, rule-change, fewest-onward,
   colour, most-pieces, fewest-pieces, turning, step-back. No amount with a unit on the page, so no stations and no sources: number
   links only, on the counts the page works with (columns a leaper with a shared divisor reaches; the rook's 14 squares; the onward
   counts adding to 336 = 8 · 7 · 6; 13 dark squares of 5 by 5; 16 kings in blocks of 2 by 2; 9 kings guarding 8 by 8, not 64 ÷ 9;
   24 tiles from 81 paintings in three colours; a rook kept to even distances; each unused tile in four turns).
   All techniques linked. */
//@nl
const W3_r07math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* leaper: a and b share the divisor g, so the column changes by multiples of g: columns 0, g, 2g, ... below n */
nl('7·math.columns',{cite:'the leaper technique',mk:()=>pick([{a:2,b:4,g:2},{a:3,b:6,g:3},{a:2,b:6,g:2},{a:4,b:6,g:2},{a:3,b:9,g:3}]),
  say:(p,x,nm)=>'a ('+p.a+', '+p.b+') leaper starts in column 0 of a board '+nm+' columns wide and tall enough for any detour; '+p.a+' and '+p.b+' share the divisor '+p.g+', so every leap changes the column by a multiple of '+p.g+': give how many columns it can ever land in',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.g+1&&n<=999?Q(Math.floor((n-1)/p.g)+1):null; },
  w:(x,p)=>{ const n=wh(x); if(n===null) return []; const r=Math.floor((n-1)/p.g)+1; return W3_r07math(Q(r),[['the shared divisor is forgotten, so every column is taken as reached',n],['column 0 itself is not counted',r-1],['the columns are divided by the divisor and the start forgotten',Q(n,p.g)],['the columns are taken to split by colour, half each',Math.ceil(n/2)],['a column is counted past the edge',r+1]]); },
  ln:(x,p,r)=>'columns 0, '+p.g+', '+(2*p.g)+', … below '+qs(x)+': '+r});
/* letter: a rook, WW, covers its row and its column, 2(n − 1) squares on an empty n by n board, from every square */
nl('7·math.rook',{cite:'the letter technique',mk:()=>({}),
  say:(p,x,nm)=>'a rook, written WW, stands on an empty board '+nm+' squares each way, and its doubled W runs along its row and its column as long as the way is clear; give how many squares it covers',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(2*(n-1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(2*(n-1)),[['its own square is counted, once in each line',2*n],['only its row is counted',n-1],['every other square of the board is counted',n*n-1],['its own square is counted once',2*n-1]]); },
  ln:(x,p,r)=>'row and column: 2 · ('+qs(x)+' − 1) = '+r});
/* rule-change: same colour only, so a rook in a corner keeps the even distances: 2 · ⌊(n − 1)/2⌋ */
nl('7·math.evenrook',{cite:'the rule-change technique',mk:()=>({}),
  say:(p,x,nm)=>'a rook stands in a corner of an empty board '+nm+' squares each way, under the changed rule that every move must end on a square of the colour it started from, so it may move only even distances; give how many squares it covers',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=400?Q(2*Math.floor((n-1)/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(2*Math.floor((n-1)/2)),[['the rule change is not filtered, so the ordinary rook is counted',2*(n-1)],['the odd distances are kept and the even ones dropped',2*Math.ceil((n-1)/2)],['only its row is counted',Math.floor((n-1)/2)],['the even distances are counted along one line and the odd along the other',n-1]]); },
  ln:(x,p,r)=>'even distances 2, 4, … up to '+qs(x)+' − 1, on two lines: 2 · '+Math.floor((wh(x)-1)/2)+' = '+r});
/* fewest-onward: before any square is used, the onward counts add to the knight's moves, 8 · (n − 1) · (n − 2) */
nl('7·math.onward',{cite:'the fewest-onward technique',mk:()=>({}),
  say:(p,x,nm)=>'on a board '+nm+' squares each way, before any square is visited, every square is marked with the knight’s moves onward from it; give what the marks add to, counted by the boxes of 2 by 3 whose far corners a leap joins: two ways, two corners, two senses',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(8*(n-1)*(n-2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(8*(n-1)*(n-2)),[['every square is given eight moves, edges and all',8*n*n],['each leap is counted in one sense only',4*(n-1)*(n-2)],['only the boxes one way are counted, one leap each',(n-1)*(n-2)],['the boxes are counted as '+n+' by '+(n-1)+', not '+(n-1)+' by '+(n-2),8*n*(n-1)]]); },
  ln:(x,p,r)=>'2 · 2 · '+(wh(x)-1)+' · '+(wh(x)-2)+' · 2 = '+r});
/* colour: an n by n board with dark corners has ⌈n²/2⌉ dark squares, the colour an open tour on an odd board starts and ends on */
nl('7·math.dark',{cite:'the colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a board is '+nm+' squares each way, coloured like a chessboard with its corners dark; give how many dark squares it has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=44?Q(Math.ceil(n*n/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(Math.ceil(n*n/2)),[['half the squares are taken, though an odd board has one more dark',Q(n*n,2)],['the light squares are counted',Math.floor(n*n/2)],['every square is counted',n*n],['an odd board’s extra dark square is given to every board',Math.floor(n*n/2)+1],['one row is counted',n]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+(wh(x)*wh(x))+(wh(x)%2?' odd, the corners’ colour has one more: ':' even, half each: ')+r});
/* most-pieces: an n by n board, n even, cuts into (n/2)² blocks of 2 by 2, a clash part each: at most one king a block */
nl('7·math.kings',{cite:'the most-pieces technique',mk:()=>({}),
  say:(p,x,nm)=>'kings are set on an empty board '+nm+' squares each way, no king next to another; the board cuts into blocks of 2 by 2, each holding at most one; give the most kings that fit',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=62?Q(n*n/4):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(n*n/4),[['the squares of one colour are taken, as for knights',n*n/2],['one per row is taken, as for rooks',n],['a block is added at each edge',(n/2+1)*(n/2+1)],['the blocks are counted along one edge only',n/2]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ 2)² blocks, one king each = '+r});
/* fewest-pieces: kings guarding every square of n by n need ⌈n/3⌉², squares 3 apart; the share count ⌈n²/9⌉ is only a bound */
nl('7·math.guard',{cite:'the fewest-pieces technique',mk:()=>({}),
  say:(p,x,nm)=>'kings are to guard every square of a board '+nm+' squares each way, each square holding a king or next to one; squares 3 apart across and up need a king each, and kings in a grid 3 apart cover the board: give the fewest kings that do it',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=90?Q(Math.ceil(n/3)*Math.ceil(n/3)):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const r=Math.ceil(n/3)*Math.ceil(n/3); return W3_r07math(Q(r),[['the share count, squares over nine, is taken as the least',Math.ceil(n*n/9)],['blocks of 2 by 2 are used, as for the most kings',Math.ceil(n/2)*Math.ceil(n/2)],['one row of kings is taken to guard the board',Math.ceil(n/3)],['the share count is left as a fraction',Q(n*n,9)],['a king is added for each edge row',(Math.ceil(n/3)+1)*(Math.ceil(n/3)+1)]]); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ 3⌉² = '+r});
/* turning: k colours on four edges give k⁴ paintings and (k⁴ + k² + 2k)/4 tiles up to turning */
nl('7·math.tiles',{cite:'the turning technique',mk:()=>({}),
  say:(p,x,nm)=>'square tiles have each of their four edges painted one of '+nm+' colours, and two tiles are the same if one turns into the other; sorted by pattern, a painting with all four turns different makes 4 paintings a tile, one alike after a half turn 2 and one colour 1: give how many tiles there are',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=7?Q((k*k*k*k+k*k+2*k)/4):null; },
  w:x=>{ const k=wh(x); if(k===null) return []; const r=(k*k*k*k+k*k+2*k)/4; return W3_r07math(Q(r),[['the paintings are divided by 4, though some turn into themselves',Q(k*k*k*k,4)],['every painting is counted as a tile',k*k*k*k],['the one-colour tiles are left out',r-k],['the tiles alike after a half turn are left out',(k*k*k*k-k*k)/4+k]]); },
  ln:(x,p,r)=>{ const k=wh(x); return '('+k+'⁴ + '+k+'² + 2 · '+k+') ÷ 4 = ('+k*k*k*k+' + '+k*k+' + '+2*k+') ÷ 4 = '+r; }});
/* step-back: at cell c, every unused tile in each of its four turns */
nl('7·math.choices',{cite:'the step-back technique',mk:()=>({c:pick([1,2,3])}),
  say:(p,x,nm)=>'a step-back search lays '+nm+' square tiles, filling the cells in a fixed order, and at each cell tries every unused tile in each of its four turns; give how many choices it has '+(p.c===1?'at the first cell':'at cell '+p.c+', a tile sitting in each cell before it'),
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.c+1&&n<=200?Q(4*(n-p.c+1)):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07math(Q(4*(n-p.c+1)),[['the four turns are forgotten',n-p.c+1],['the tiles already laid are tried again',4*n],['the turns are added, not multiplied',n-p.c+5],['one tile too many is taken as used',4*(n-p.c)]]); },
  ln:(x,p,r)=>(p.c===1?qs(x):'('+qs(x)+' − '+(p.c-1)+')')+' unused tiles × 4 turns = '+r});
sd('7·math.counts','7·math','board sides, colours and tiles',()=>pick([pick([3,5,8]),pick([4,5,6,7,8,9,10,12]),pick([2,3,4])]));
