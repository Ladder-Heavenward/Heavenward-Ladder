/* 29·math8 What Is the Best Way to Pack Coins in a Tray? (mathematics, rung 29). Techniques: cut-and-count, squeeze-between, kissing,
   strip, floor-and-descent, least-push.
   Numbers from the page: n coins of radius r fit a tray of side s when n centres fit the square of side s − 2r with spread 2r, so
   r = ds/(2(1 + d)); best spreads 1 for four points (the corners) and 0.5 for nine (a three by three grid); a square number of tiles packs
   best as a plain grid; 2k + 1 points in k strips give a triangle of area at most 1/(2k); the total of squared distances of n charges on a
   ball of radius 1 is n² − |Σp|²; a cone in a stream of bouncing grains takes a push ½R²/(1 + p²), ¼R² at slope 1. Trays, balances and
   slopes other than the page's are made-up cases.
   No link: the kissing technique bounds a count by angles and cap areas (6 in the plane, 12 to 14 in space), with no amount going in. */
//@nl
const W_r29math8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* squeeze-between: a square number of unit tiles packs best as a plain grid, in a box of side √n */
nl('29·math8.tiles',{cite:'the squeeze-between technique',mk:()=>({}),
  say:(p,x,nm)=>'square tiles 1 unit on a side, '+nm+' of them, a square number, are packed into the smallest square box; the area floor and the plain grid meet: give the box’s side',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r29math8(Q(s),[['the area is taken as the side',Q(n)],['a tile’s width is added for room to tilt',Q(s+1)],['half the tiles are put in each row',Q(n,2)]]); },
  ln:(x,p,r)=>'area floor √'+qs(x)+', met by the grid: '+r});
/* strip: k strips of width 1/k put three of 2k + 1 points in one strip, so some triangle has area at most 1/(2k) */
nl('29·math8.strip',{cite:'the strip technique',mk:()=>({}),
  say:(p,x,nm)=>'trees are planted at '+nm+' points of a square field 1 unit on a side; cut it into as many strips of equal width as make three trees share a strip, and give the ceiling this puts on the smallest triangle among them',
  f:x=>{ const n=wh(x); if(!n||n<5||n>13) return null; const k=Math.floor((n-1)/2); return Q(1,2*k); },
  w:x=>{ const n=wh(x), k=Math.floor((n-1)/2); return W_r29math8(Q(1,2*k),[['the half for a triangle in a strip is left out',Q(1,k)],['as many strips as points are cut',Q(1,2*n)],['one strip fewer than the points is cut',Q(1,2*(n-1))]]); },
  ln:(x,p,r)=>{ const n=wh(x), k=Math.floor((n-1)/2); return n+' points ≥ 2 · '+k+' + 1: '+k+' strips, area ≤ 1/(2 · '+k+') = '+r; }});
/* floor-and-descent: n charges on a ball of radius 1: the squared distances over all pairs total n² − |Σp|² */
nl('29·math8.pairs',{cite:'the floor-and-descent technique',mk:()=>({c:pick([Q(0),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'charges sit on a ball of radius 1, '+nm+' of them, and the average of their places lies '+(p.c.p===0?'at the centre':qs(p.c)+' from the centre')+'; give the total of the squared distances over all pairs, n² − |Σp|²',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=31?qm(Q(n*n),qa(Q(1),qn(qm(p.c,p.c)))):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=qm(Q(n*n),qa(Q(1),qn(qm(p.c,p.c)))); return W_r29math8(r,[['the pairs are counted, not their squared distances',Q(n*(n-1)/2)],['the average’s pull is left out',Q(n*n)],['the average’s distance is taken off unsquared',qm(Q(n*n),qa(Q(1),qn(p.c)))],['|Σp| is taken as the average’s distance, not n times it',qa(Q(n*n),qn(qm(p.c,p.c)))]]); },
  ln:(x,p,r)=>qs(x)+'² − ('+qs(x)+' · '+qs(p.c)+')² = '+r});
/* least-push: a cone of slope p = h/R takes a push of ½R²/(1 + p²), ¼R² at slope 1 */
nl('29·math8.push',{cite:'the least-push technique',mk:()=>({}),
  say:(p,x,nm)=>'a spun cone faces a stream of grains that bounce, and its side has slope '+nm+', its height over its base radius; give its push in units of R², the total of r dr/(1 + p²) out to R',
  f:x=>x.p>0?qd(Q(1),qm(Q(2),qa(Q(1),qm(x,x)))):null,
  w:x=>W_r29math8(qd(Q(1),qm(Q(2),qa(Q(1),qm(x,x)))),[['the slope is not squared',qd(Q(1),qm(Q(2),qa(Q(1),x)))],['the half from the total of r dr is dropped',qd(Q(1),qa(Q(1),qm(x,x)))],['the flat disc’s push is given',Q(1,2)]]),
  ln:(x,p,r)=>'½ / (1 + '+qs(x)+'²) = '+r});
sd('29·math8.nums','29·math8','tiles, trees and slopes',()=>pick([Q(1,2),1,2,3,4,5,7,9,16,25]));
//@st
const S4_r29math8=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* cut-and-count: centimetres of tray side to centimetres of the largest coin radius, r = ds/(2(1 + d)), four coins (d = 1) or nine (d = ½) */
T('29·math8.tray','29·math8','centimetres','centimetres','the cut-and-count technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const n=pk([4,9].filter(n=>{ const d=n===4?Q(1):Q(1,2), r=qd(qm(d,q.v),qm(Q(2),qa(Q(1),d))); return nice(r)&&S4_r29math8(r); })); return n?{n}:null; },
  p=>'that is the side of a square tray for '+(p.n===4?'four equal coins, whose centres spread best to the corners, spread 1 in a unit square':'nine equal coins, whose centres spread best as a three by three grid, spread ½ in a unit square')+'; shrink each coin to its centre, so the centres fit a square of side s − 2r with spread 2r, and r = ds/(2(1 + d)): find the largest radius in centimetres',
  (p,x)=>{ const d=p.n===4?Q(1):Q(1,2); return qd(qm(d,x),qm(Q(2),qa(Q(1),d))); },
  (p,x)=>{ const d=p.n===4?Q(1):Q(1,2); return [[qd(qm(d,x),qa(Q(1),d)),'the diameter is given, not the radius'],[qd(x,Q(2*p.n)),'the side is shared among the coins’ diameters'],[qd(qm(d,x),qa(Q(2),d)),'the 2 is dropped from d(s − 2r) = 2r']]; });
//@src
S('29·math8.s_tray','29·math8','centimetres','a square tray for coins',()=>{ const n=pk([12,18,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' has a square tray for a coin display at '+AT()+': it is '+n+' cm on a side.'}; });
