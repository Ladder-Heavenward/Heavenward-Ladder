/* 43·math8 How Do You Schedule Everyone to Meet Once? (combinatorics and counting). Techniques: venue-square, sure-ticket,
   square-design, self-marking. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the
   page works with. Numbers only from the page: a venue square of side n seats n + 1 players, (n + 1)n/2 pairs, (n + 1)/2 games a round;
   a pair cover needs at least ⌈(v/k)⌈(v − 1)/(k − 1)⌉⌉ blocks (7 for 7 in threes); a square design has k(k − 1) = λ(v − 1), and a
   finite plane of order n has n² + n + 1 points; a self-marking code of prime length k over n letters has at most (n^k − n)/k words.
   No link: the square test (k − λ a square for even v) and the sum of two squares test give yes or no, not a number. */
//@nl
const W_r43math8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* venue-square: an n by n grid seats n + 1 players, and every pair of them sits in one cell */
nl('43·math8.pairs',{cite:'the venue-square technique',mk:()=>({}),
  say:(p,x,nm)=>'a venue square of side '+nm+' has a row for each round and a column for each table, with one more player than its side, and every two players meet in exactly one cell; give how many cells hold a pair',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=43?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r43math8(Q(n*(n+1)/2),[['every cell of the grid is taken to hold a pair',n*n],['the pairs are counted among n players, the extra player left out',n*(n-1)/2],['each pair is counted twice, once from each player',n*(n+1)],['only one round’s games are counted',(n+1)/2]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) · '+qs(x)+' ÷ 2 = '+r});
/* venue-square: the empty cells, the grid less the pairs */
nl('43·math8.empty',{cite:'the venue-square technique',mk:()=>({}),
  say:(p,x,nm)=>'a venue square of side '+nm+' seats one more player than its side, each round seating every player in pairs; give how many cells of the whole grid stand empty',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=43?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r43math8(Q(n*(n-1)/2),[['the cells that hold a pair are given instead',n*(n+1)/2],['only one round’s empty tables are counted',(n-1)/2],['the games of a round are taken away from every cell',n*n-(n+1)/2]]); },
  ln:(x,p,r)=>qs(x)+'² − ('+qs(x)+' + 1) · '+qs(x)+' ÷ 2 = '+r});
/* sure-ticket: the fewest blocks of k that cover every pair of v things, at least ⌈(v/k)⌈(v − 1)/(k − 1)⌉⌉ */
nl('43·math8.cover',{cite:'the sure-ticket technique',mk:()=>({k:pick([3,3,4,5])}),
  say:(p,x,nm)=>'a pair cover puts '+nm+' things into blocks of '+p.k+', every two things together in some block; give the least number of blocks the count allows',
  f:(x,p)=>{ const v=wh(x); if(!v||v<=p.k||v>200) return null; const r=Math.ceil((v-1)/(p.k-1)); return Q(Math.ceil(v*r/p.k)); },
  w:(x,p)=>{ const v=wh(x), r=Math.ceil((v-1)/(p.k-1)); return W_r43math8(Q(Math.ceil(v*r/p.k)),[['each thing is put in one block only',Math.ceil(v/p.k)],['the blocks one thing needs are given, not the whole count',r],['the inner rounding up is left out',Math.ceil(v*(v-1)/(p.k*(p.k-1)))],['each thing’s blocks are added without sharing out by k',v*r]]); },
  ln:(x,p,r)=>{ const v=wh(x), q=Math.ceil((v-1)/(p.k-1)); return '⌈('+qs(x)+' − 1)/'+(p.k-1)+'⌉ = '+q+', ⌈'+qs(x)+' · '+q+'/'+p.k+'⌉ = '+r; }});
/* square-design: k(k − 1) = λ(v − 1), so the things number 1 + k(k − 1)/λ */
nl('43·math8.things',{cite:'the square-design technique',mk:()=>({l:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a square design has blocks of '+nm+' things, as many blocks as things, and every two things together in exactly '+p.l+' '+(p.l===1?'block':'blocks')+'; give how many things it has',
  f:(x,p)=>{ const k=wh(x); if(!k||k<3||k>32) return null; const t=k*(k-1); return t%p.l===0&&1+t/p.l<=999?Q(1+t/p.l):null; },
  w:(x,p)=>{ const k=wh(x), t=k*(k-1); return W_r43math8(Q(1+t/p.l),[['the thing itself is left out of the count',t%p.l?null:t/p.l],['k(k − 1) is taken as k squared',k*k%p.l?null:1+k*k/p.l],['λ multiplies instead of dividing',1+t*p.l],['each block is counted as its own things, the blocks times k',k*k]]); },
  ln:(x,p,r)=>'v = 1 + '+qs(x)+' · ('+qs(x)+' − 1) ÷ '+p.l+' = '+r});
/* square-design: a finite plane of order n has n² + n + 1 points */
nl('43·math8.plane',{cite:'the square-design technique',mk:()=>({}),
  say:(p,x,nm)=>'a finite plane of order '+nm+' has every two points on one line and every two lines meeting once; give how many points it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n+n+1):null; },
  w:x=>{ const n=wh(x); return W_r43math8(Q(n*n+n+1),[['the points are taken as the order squared',n*n],['the 1 is left off',n*n+n],['the points on a line are squared',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+'² + '+qs(x)+' + 1 = '+r});
/* self-marking: over n letters at a prime length k, at most (n^k − n)/k words */
nl('43·math8.words',{cite:'the self-marking technique',mk:()=>({k:pick([2,3,3,5])}),
  say:(p,x,nm)=>'a self-marking code uses '+nm+' letters and words of the prime length '+p.k+'; give the most words the necklace count allows',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>12) return null; const a=Math.pow(n,p.k); return a<=3000?Q((a-n)/p.k):null; },
  w:(x,p)=>{ const n=wh(x), a=Math.pow(n,p.k); return W_r43math8(Q((a-n)/p.k),[['the words are not shared out among the turns of each necklace',a-n],['the words all of one letter are kept',a%p.k?null:a/p.k],['every word of the length is allowed',a],['one word is taken from every necklace, the one-letter ones too',(a-n)/p.k+n]]); },
  ln:(x,p,r)=>'('+qs(x)+'^'+p.k+' − '+qs(x)+') ÷ '+p.k+' = '+r});
sd('43·math8.counts','43·math8','sides, letters and block sizes',()=>pick([pick([3,5,7,9,11,13]),pick([2,3,4,5,6]),pick([7,9,13,14,16,21])]));
