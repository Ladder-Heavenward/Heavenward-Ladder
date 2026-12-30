/* 30·comp5 How Does a Camera Tell Shapes From Background? (computing, rung 30). Techniques: best-split, moving-thing, size-sieve,
   middle-line, flooding, texture-count, sliding-outline, shape-reading, bit-match.
   No amount with a unit on the page (greys, dots and bits are counts), so no stations and no sources: number links only.
   Numbers only from the page: α = 0.1 (120 to 120.4); a still dot strays k widths with chance at most 1/k²; black runs 2, 5, 3, 5, 8,
   23 dots; depth one more than the least neighbour, 3 in the middle of a band 5 deep; contrast the average of (i − j)² (7/12 for 12
   pairs); a quarter turn adds 2 to every direction of 8; the spread width of a share of n fair coins √(¼/n).
   No link: best-split scores come out in 256ths; flooding and the sliding outline find walls and places, not amounts. */
//@nl
const W_r30comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RUNS_r30comp5=[2,5,3,5,8];
/* moving-thing: the background moves a share α = 0.1 of the way toward each reading */
nl('30·comp5.update',{cite:'the moving-thing technique',mk:()=>({d:pick([4,10,20,30,40])}),
  say:(p,x,nm)=>'a dot’s running background is '+nm+' and a new reading comes in '+p.d+' above it; with α = 0.1, give the new background',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=250?qa(x,Q(p.d,10)):null; },
  w:(x,p)=>W_r30comp5(qa(x,Q(p.d,10)),[['the background jumps all the way to the reading',qa(x,Q(p.d))],['the background ignores the reading',x],['the share kept is used as the move',qa(x,Q(9*p.d,10))],['the move is taken away, not added',qa(x,Q(-p.d,10))]]),
  ln:(x,p,r)=>qs(x)+' + 0.1 × '+p.d+' = '+r});
/* moving-thing: of n still readings at most n/k² stray k spread widths */
nl('30·comp5.flag',{cite:'the moving-thing technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a still dot gives '+nm+' readings, and a reading is flagged when it sits more than '+p.k+' spread widths from the background; give the most of them that can be flagged, whatever their shape',
  f:(x,p)=>{ const n=wh(x); return n&&n%(p.k*p.k)===0&&n>=p.k*p.k*2?Q(n/(p.k*p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp5(Q(n/(p.k*p.k)),[['the square is left off',n%p.k===0?n/p.k:null],['the readings kept are given, not the ones flagged',n-n/(p.k*p.k)],['the widths are doubled, not squared',n%(2*p.k)===0?n/(2*p.k):null],['the bell’s far smaller share is taken as a guarantee',null]]); },
  ln:(x,p,r)=>qs(x)+' × 1/'+p.k+'² = '+r});
/* size-sieve: a sieve of length L keeps the black runs at least L long (runs 2, 5, 3, 5, 8) */
nl('30·comp5.sieve',{cite:'the size-sieve technique',mk:()=>({}),
  say:(p,x,nm)=>'one row of a scan has black runs 2, 5, 3, 5 and 8 dots long; give the black dots that survive a sieve of length '+nm,
  f:x=>{ const L=wh(x); if(!L||L<2||L>8) return null; const s=RUNS_r30comp5.filter(r=>r>=L).reduce((a,b)=>a+b,0); return s>0?Q(s):null; },
  w:x=>{ const L=wh(x), s=RUNS_r30comp5.filter(r=>r>=L).reduce((a,b)=>a+b,0); return W_r30comp5(Q(s),[['the runs exactly as long as the sieve are dropped too',RUNS_r30comp5.filter(r=>r>L).reduce((a,b)=>a+b,0)],['every blob is shrunk a little and none removed',RUNS_r30comp5.reduce((a,r)=>a+Math.max(0,r-L+1),0)],['nothing is removed',23],['the dots removed are given',23-s]]); },
  ln:(x,p,r)=>'runs of '+qs(x)+' or more kept: '+r});
/* middle-line: the depth of the middle of a black band n dots deep */
nl('30·comp5.depth',{cite:'the middle-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a long black band is '+nm+' dots deep, with white on both sides; give the depth of its middle line, the steps to the nearest white dot, a dot next to white counting 1',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=99?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x), d=Math.ceil(n/2); return W_r30comp5(Q(d),[['the dot next to white is counted as 0',d-1],['the whole depth of the band is given',n],['the steps to the far side are counted',n-d+1===d?d+1:n-d+1],['the band’s depth is halved and rounded down',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'middle of '+qs(x)+' rows, counting 1 at the edge: '+r});
/* shape-reading: a quarter turn adds 2 to every direction of the code, counted round 8 */
nl('30·comp5.turn',{cite:'the shape-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a step of an outline has direction '+nm+' in the code of 8, 0 for east and one more for each 45° anticlockwise; give its direction after the shape turns a quarter turn anticlockwise',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=7&&d!==6?Q((d+2)%8):null; },
  w:x=>{ const d=wh(x); return W_r30comp5(Q((d+2)%8),[['the count is not taken round 8',d+2],['one is added, an eighth of a turn',(d+1)%8],['the turn is taken clockwise',(d+6)%8],['four is added, half a turn',(d+4)%8]]); },
  ln:(x,p,r)=>qs(x)+' + 2'+(wh(x)>=6?' − 8':'')+' = '+r});
/* shape-reading: the centre of a row of n dots at places 0, 1, … */
nl('30·comp5.centre',{cite:'the shape-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a blob is a straight row of '+nm+' dots at places 0, 1, 2 and on; give the place of its centre, the average place',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=99?Q(n-1,2):null; },
  w:x=>{ const n=wh(x); return W_r30comp5(Q(n-1,2),[['the places are counted from 1',Q(n+1,2)],['the count is halved',Q(n,2)],['the last place is given',n-1],['the places are added and not averaged',n*(n-1)/2]]); },
  ln:(x,p,r)=>'(0 + 1 + … + ('+qs(x)+' − 1)) ÷ '+qs(x)+' = ('+qs(x)+' − 1)/2 = '+r});
/* texture-count: the contrast is the average of (i − j)² over the pairs */
nl('30·comp5.contrast',{cite:'the texture-count technique',mk:()=>({k:pick([1,2,3,4]),j:pick([1,2])}),
  say:(p,x,nm)=>'a pair table counts '+nm+' pairs of neighbouring greys: '+p.k+' '+(p.k===1?'pair is':'pairs are')+' one grey apart, '+p.j+' '+(p.j===1?'pair is':'pairs are')+' two greys apart and the rest are equal; give the contrast',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k+p.j&&n<=12?Q(p.k+4*p.j,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp5(Q(p.k+4*p.j,n),[['the gaps are not squared',Q(p.k+2*p.j,n)],['the pairs off the diagonal alone are averaged',Q(p.k+4*p.j,p.k+p.j)],['the total is not divided by the pairs',p.k+4*p.j],['the pairs one grey apart are taken as equal',Q(4*p.j,n)]]); },
  ln:(x,p,r)=>'('+p.k+' · 1 + '+p.j+' · 4) ÷ '+qs(x)+' = '+r});
/* bit-match: the share of differing bits for n independent fair coins has spread width √(¼ ÷ n) */
nl('30·comp5.width',{cite:'the bit-match technique',mk:()=>({}),
  say:(p,x,nm)=>'two unrelated bit codes behave like '+nm+' independent fair coins; give the spread width of the share of bits that differ',
  f:x=>{ const n=wh(x); if(!n) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&s>=2&&s<=6?Q(1,2*s):null; },
  w:x=>{ const s=Math.round(Math.sqrt(wh(x))); return W_r30comp5(Q(1,2*s),[['the ¼ is left out',Q(1,s)],['the root is not taken',s*s<=12?Q(1,s*s):null],['the spread is given, not its width',Q(1,4*s*s)],['the width of one coin is given',Q(1,2)],['the coins are halved, not the root',Q(2,s*s)]]); },
  ln:(x,p,r)=>'√(¼ ÷ '+qs(x)+') = '+r});
sd('30·comp5.counts','30·comp5','counts of dots, pairs and readings',()=>pick([pick([2,3,4,5,6,7,8]),pick([4,9,16,25,36]),pick([5,7,9,11,12]),pick([36,72,100,120,200])]));
