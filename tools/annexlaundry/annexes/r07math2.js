/* 7·math2 What Stays the Same No Matter How You Move? (puzzles and recreations). Techniques: barrier, colour-count, place-parity,
   slant-colour, block-colour, imbalance, quarter. No amount with a unit on the page, so no stations and no sources: number links only,
   on the counts the page works with (the count of I's doubled by rule two, cut by three by rule three; 62 squares, 32 dark and 30
   light, so at most 30 tiles of two; five odd places, two used by the even gaps, three left; 9, 10, 9, 8 slabs of the four slant
   colours on 6 by 6; 14 dark blocks of 27 in the 6 by 6 by 6 box, 112 cells; (4ⁿ − 1)/3 L-tiles on 2ⁿ by 2ⁿ, 21 on 8 by 8).
   No link: the imbalance technique sums signed gaps of ±2 to an even-or-odd verdict, not to an amount a learner could read off. */
//@nl
const W3_r07math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* barrier: rule two writes everything after the M out twice, doubling the count of I's */
nl('7·math2.double',{cite:'the barrier technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'a word of the letter game holds '+nm+' I’s, and the rule that writes everything after the M out twice is used '+(p.j===1?'once':p.j===2?'twice':'three times')+'; give the count of I’s, whose remainder by 3 is never 0 if it was not before',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=2&&k*Math.pow(2,p.j)<=999?Q(k*Math.pow(2,p.j)):null; },
  w:(x,p)=>{ const k=wh(x); return k===null?[]:W3_r07math2(Q(k*Math.pow(2,p.j)),[['each use is taken to add two I’s',k+2*p.j],['the uses are multiplied in, not doubled each time',k*2*p.j],['one doubling too few is made',k*Math.pow(2,p.j-1)],['one doubling too many is made',k*Math.pow(2,p.j+1)]]); },
  ln:(x,p,r)=>qs(x)+' · 2'+(p.j===1?'':p.j===2?'²':'³')+' = '+r});
/* barrier: rule three swaps three I's for one U, so the count falls by 3 and keeps its remainder by 3 */
nl('7·math2.threes',{cite:'the barrier technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'a word of the letter game holds '+nm+' I’s, and the rule that swaps three I’s in a row for one U is used '+(p.j===1?'once':p.j===2?'twice':'three times')+'; give the count of I’s left, with the same remainder by 3',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k-3*p.j>=1&&k<=999?Q(k-3*p.j):null; },
  w:(x,p)=>{ const k=wh(x); return k===null?[]:W3_r07math2(Q(k-3*p.j),[['each use is taken to remove one I',k-p.j],['the U each use puts in is counted as an I',k-2*p.j],['the count is divided by 3, not cut by 3',Q(k,3)],['the count is left alone, as by rules one and four',k]]); },
  ln:(x,p,r)=>qs(x)+' − 3 · '+p.j+' = '+r});
/* colour-count: an n by n board with two light corners off has n²/2 dark and n²/2 − 2 light; a tile of two covers one of each */
nl('7·math2.dominoes',{cite:'the colour-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a chessboard '+nm+' squares each way has two opposite corners sawn off, both light, and every tile of two squares side by side covers one dark and one light; give the most tiles the colour count allows',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n%2===0&&n<=44?Q(n*n/2-2):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math2(Q(n*n/2-2),[['only the area is counted, squares over two',(n*n-2)/2],['the sawn corners are forgotten',n*n/2],['only one light square is taken off',n*n/2-1],['the dark squares are counted, not the light',n*n/2+1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'light squares: '+qs(x)+'² ÷ 2 − 2 = '+(n*n/2)+' − 2 = '+r; }});
/* place-parity: n pairs with gaps 1 to n; n odd places, the ⌊n/2⌋ even gaps take one each, the rest are left */
nl('7·math2.oddleft',{cite:'the place-parity technique',mk:()=>({}),
  say:(p,x,nm)=>'pairs of blocks, '+nm+' of them, are to be set in a row of places numbered from 1, one pair with each gap from 1 to the number of pairs; a pair with an even gap takes one odd place; give how many odd places are left for the pairs with odd gaps',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-Math.floor(n/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math2(Q(n-Math.floor(n/2)),[['the even gaps are taken to use no odd place',n],['the odd places used are counted, not those left',Math.floor(n/2)],['each even gap is taken to use two odd places',n-2*Math.floor(n/2)],['all the places are counted as odd',2*n-Math.floor(n/2)]]); },
  ln:(x,p,r)=>qs(x)+' odd places − '+Math.floor(wh(x)/2)+' even gaps = '+r});
/* slant-colour: on n by n, cells coloured by (r + c) by k; count the cells of colour 0 */
const SL_r07math2=(n,k,c)=>{ let s=0; for(let r=0;r<n;r++) for(let d=0;d<n;d++) if((r+d)%k===c) s++; return s; };
nl('7·math2.slant',{cite:'the slant-colour technique',mk:()=>({k:pick([3,4,5])}),
  say:(p,x,nm)=>'a square yard of slabs is '+nm+' slabs each way, rows and columns numbered from 0, and each slab is coloured by the remainder of its row plus its column by '+p.k+', for straight stones of '+p.k+' slabs; give how many slabs have colour 0',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n%p.k!==0&&n<=40?Q(SL_r07math2(n,p.k,0)):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07math2(Q(SL_r07math2(n,p.k,0)),[['the colours are taken as equal in number',Q(n*n,p.k)],['colour 1 is counted',SL_r07math2(n,p.k,1)],['colour '+(p.k-1)+' is counted',SL_r07math2(n,p.k,p.k-1)],['one slab a row is taken',n]]); },
  ln:(x,p,r)=>'cells with (r + c) by '+p.k+' = 0 on '+qs(x)+' by '+qs(x)+': '+r});
/* block-colour: an n by n by n box cut into m³ blocks of 2 by 2 by 2, m = n/2, the corner blocks dark: ⌈m³/2⌉ dark blocks */
nl('7·math2.blocks',{cite:'the block-colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a box is '+nm+' cells each way and is cut in thought into blocks of 2 by 2 by 2, coloured like a chessboard in three directions, every two touching blocks different and the corner blocks dark; give how many blocks are dark',
  f:x=>{ const n=wh(x); if(n===null||n<2||n%2||n>24) return null; const m=n/2; return Q(Math.ceil(m*m*m/2)); },
  w:x=>{ const n=wh(x); if(n===null) return []; const m=n/2; return W3_r07math2(Q(Math.ceil(m*m*m/2)),[['the blocks are halved, as if the colours were equal',Q(m*m*m,2)],['the light blocks are counted',Math.floor(m*m*m/2)],['every block is counted',m*m*m],['the cells in dark blocks are counted, not the blocks',8*Math.ceil(m*m*m/2)],['the blocks along one edge are counted',m]]); },
  ln:(x,p,r)=>{ const m=wh(x)/2; return qs(x)+' ÷ 2 = '+m+' blocks an edge, '+m+'³ = '+m*m*m+' blocks, '+(m%2?'the corners’ colour has one more: ':'half each: ')+r; }});
/* quarter: L-tiles of three squares on 2ⁿ by 2ⁿ with one square gone: (4ⁿ − 1)/3 */
nl('7·math2.ltiles',{cite:'the quarter technique',mk:()=>({}),
  say:(p,x,nm)=>'a floor is 2 to the power '+nm+' squares each way, with one square taken by a drain, and is tiled by quarters with L-shapes of three squares; give how many L-shapes it takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=5?Q((Math.pow(4,n)-1)/3):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07math2(Q((Math.pow(4,n)-1)/3),[['the drain is forgotten',Q(Math.pow(4,n),3)],['the squares are counted, not the tiles',Math.pow(4,n)-1],['one quarter only is counted',Math.pow(4,n-1)],['the side is counted, not the floor',Math.pow(2,n)],['the L across the centre is counted twice',(Math.pow(4,n)-1)/3+1]]); },
  ln:(x,p,r)=>'(4 to the power '+qs(x)+', less 1) ÷ 3 = ('+Math.pow(4,wh(x))+' − 1) ÷ 3 = '+r});
sd('7·math2.counts','7·math2','counts of letters, pairs and board sides',()=>pick([pick([1,2,4,5,7]),pick([3,5,6,8,10]),pick([2,3,4,5])]));
