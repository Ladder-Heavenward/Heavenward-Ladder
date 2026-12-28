/* 20·math3 Which Shapes Can Tile a Floor? (mathematics, rung 20). Techniques: odd-sides, joined-centres, star,
   slide-and-half-turn, edge-match, turn-pair, swap. No amount with a unit a walk could carry (tiles, nails and words are pictures
   of the geometry), so number links only, on the numbers the page computes with: each angle (n − 2) · 180°/n (108° for the
   pentagon, 120° for the hexagon); 360°/n at a tile's centre in the centre floor; gcd(n, k) loops (7 and 2: one; 6 and 2: two);
   a point angle 180° − 360°k/n (36° for 5 and 2) and their sum 180°(n − 2k); 2^(nm) floors of two-way tiles; places i and L + 1 − i
   (five letters: 6 − i); half the moves swap (8 = 4 + 4).
   No link: slide-and-half-turn (a test on arcs, a yes or no); the rest of odd-sides beyond the angle (which sets survive is a list). */
//@nl
const W3_r20math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r20math3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const G_r20math3=(a,b)=>b?G_r20math3(b,a%b):a;
/* odd-sides: each angle of a regular polygon of n sides, (n − 2) · 180° ÷ n */
nl('20·math3.angle',{cite:'the odd-sides technique',mk:()=>({}),
  say:(p,x,nm)=>'a regular polygon has '+nm+' sides, and cuts from one corner into triangles; give each of its angles, in degrees',
  f:x=>{ const n=wh(x); if(!(n>=3)||n>60) return null; const r=Q((n-2)*180,n); return OK_r20math3(r)?r:null; },
  w:x=>{ const n=wh(x); return W3_r20math3(Q((n-2)*180,n),[['the sum of the angles is not shared among the corners',(n-2)*180],['the turn at the centre is given, not the corner’s angle',Q(360,n)],['the polygon is cut into n − 1 triangles',Q((n-1)*180,n)],['the polygon is cut into n triangles',180]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 2) × 180° ÷ '+qs(x)+' = '+r});
/* joined-centres: the new tile's angle at the centre of an old n-sided tile is 360° ÷ n */
nl('20·math3.centre',{cite:'the joined-centres technique',mk:()=>({}),
  say:(p,x,nm)=>'in a floor whose corners are all alike, the centres of tiles that share a side are joined; give the angle the new tiles have at the centre of an old tile with '+nm+' sides, in degrees',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(360,n):null; },
  w:x=>{ const n=wh(x); return W3_r20math3(Q(360,n),[['the old tile’s own corner angle is given',Q((n-2)*180,n)],['a half turn is shared out, not a whole turn',Q(180,n)],['the sides are taken as the angle',n]]); },
  ln:(x,p,r)=>'360° ÷ '+qs(x)+' = '+r});
/* star: every kth of n nails: gcd(n, k) loops */
nl('20·math3.loops',{cite:'the star technique',mk:()=>({k:pick([2,3,4,6])}),
  say:(p,x,nm)=>'round a circle '+nm+' nails are equally spaced, and a thread is wound from each nail to the one '+p.k+' places on; give how many separate loops it makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.k&&n<=60?Q(G_r20math3(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x), g=G_r20math3(n,p.k); return W3_r20math3(Q(g),[['every star is taken to be drawn in one stroke',1],['the step is taken as the number of loops',p.k],['the nails in one loop are given, not the loops',n/g],['the nails are divided by the step',n%p.k===0?n/p.k:null]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.k+') = '+r});
/* star: each point of the star angle 180° − 360°k/n */
nl('20·math3.point',{cite:'the star technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a star is drawn by joining every '+(p.k===2?'second':'third')+' of '+nm+' points equally spaced on a circle; give the angle at each of its points, in degrees',
  f:(x,p)=>{ const n=wh(x); if(!(n>2*p.k)||n>36) return null; const r=qa(Q(180),Q(-360*p.k,n)); return OK_r20math3(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20math3(qa(Q(180),Q(-360*p.k,n)),[['the thread’s turn at the point is given, not the point’s angle',Q(360*p.k,n)],['all the points together are given',180*(n-2*p.k)],['a half turn is used where the whole turn belongs',qa(Q(180),Q(-180*p.k,n))]]); },
  ln:(x,p,r)=>'180° − 360° × '+p.k+' ÷ '+qs(x)+' = '+r});
/* edge-match: n tiles each laid two ways: 2ⁿ floors */
nl('20·math3.floors',{cite:'the edge-match technique',mk:()=>({}),
  say:(p,x,nm)=>'a floor of '+nm+' square tiles is laid, each tile with two arcs as printed or turned a quarter turn, chosen at random; give how many different floors can be laid',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r20math3(Q(Math.pow(2,n)),[['the choices are added, not multiplied',2*n],['the tiles are squared, not two raised to them',n*n],['the first tile is taken as fixed',Math.pow(2,n-1)],['four turns are counted for each tile',Math.pow(4,n)]]); },
  ln:(x,p,r)=>'2 ways a tile, '+qs(x)+' tiles: 2^'+qs(x)+' = '+r});
/* turn-pair: in a word of L letters kept by a half turn, place i goes to place L + 1 − i */
nl('20·math3.pair',{cite:'the turn-pair technique',mk:()=>({L:pick([5,6,7,8,9,10,11,12])}),
  say:(p,x,nm)=>'a word of '+p.L+' letters is lettered to read the same after a half turn; give the place, counting from 1, that the letter in place '+nm+' must be paired with',
  f:(x,p)=>{ const i=wh(x); return i&&i<=p.L&&2*i!==p.L+1?Q(p.L+1-i):null; },
  w:(x,p)=>{ const i=wh(x); return W3_r20math3(Q(p.L+1-i),[['the places are counted from 0 at the far end',p.L-i],['the letter is taken to keep its own place',i],['the far end is counted one too far',p.L+2-i]]); },
  ln:(x,p,r)=>p.L+' + 1 − '+qs(x)+' = '+r});
/* swap: in a finite two-coloured pattern with a colour swap, half the moves swap the colours */
nl('20·math3.swap',{cite:'the swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a finite two-coloured pattern has '+nm+' moves that keep its shapes, and at least one of them swaps the colours; give how many moves swap the colours',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=96?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W3_r20math3(Q(n/2),[['every move but doing nothing is taken to swap',n-1],['only the flips are taken to swap, a quarter of the moves',n%4===0?n/4:null],['all the moves are taken to swap',n]]); },
  ln:(x,p,r)=>qs(x)+' = keeps + swaps, as many of each: '+qs(x)+' ÷ 2 = '+r});
sd('20·math3.counts','20·math3','sides, nails and tile counts',()=>pick([3,4,5,6,7,8,9,10,12,16]));
