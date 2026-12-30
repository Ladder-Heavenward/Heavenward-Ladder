/* 42·math10 How Is a Graph Drawn, Built and Covered? (graphs). Techniques: excess-balance, ear-clipping, straight-redraw,
   average-placing, ear, forest-cover, bag-table. No amount with a unit on the page, so no stations and no sources: number links on
   the counts the page works with. Numbers only from the page: a round through n dots leaves excess n − 2 inside and n − 2 outside;
   n corners cut into n − 2 triangles; every face a triangle gives E = 3V − 6; the cube's free square at s with s = (3 − s + s) ÷ 3,
   s = 1; E − V + 1 ears; K₄ needs 6/3 = 2 forests and K₅ 10/4 rounded up to 3; about n · 2ᵏ steps over bags of k against 2ⁿ.
   All techniques linked. */
//@nl
const W_r42math10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math10=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math10(r,c).length===3?r:null;
/* excess-balance: a round through all n dots leaves excess n − 2 inside and n − 2 outside, 2n − 4 in all */
const C_r42math10ex=n=>[['the faces inside the round are counted alone',n-2],['the excess is taken as the sides, not the sides less two',2*n],['the round’s links are counted once for both sides',n],['each side is taken as n − 1',2*n-2]];
nl('42·math10.excess',{cite:'the excess-balance technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat graph of '+nm+' dots has a round through every dot; give the total excess, sides less two, of all its faces, inside the round and outside it',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=400?Z_r42math10(Q(2*n-4),C_r42math10ex(n)):null; },
  w:x=>W_r42math10(Q(2*wh(x)-4),C_r42math10ex(wh(x))),
  ln:(x,p,r)=>'2 · ('+qs(x)+' − 2) = '+r});
/* ear-clipping: a polygon of n corners falls into n − 2 triangles by n − 3 cuts */
const C_r42math10ec=(n,m)=>m?[['the cuts are counted for the triangles',n-3],['one triangle is counted for each corner',n],['each cut is taken to make one triangle and the last none',n-1]]:[['the triangles are counted for the cuts',n-2],['one cut is counted for each corner',n],['every diagonal is counted',n*(n-3)/2]];
nl('42·math10.clip',{cite:'the ear-clipping technique',mk:()=>({m:pick([0,1])}),
  say:(p,x,nm)=>'a polygon of '+nm+' corners is cut into triangles by cutting off one ear at a time; give how many '+(p.m?'triangles':'cuts')+' it takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=5&&n<=300?Z_r42math10(Q(p.m?n-2:n-3),C_r42math10ec(n,p.m)):null; },
  w:(x,p)=>W_r42math10(Q(p.m?wh(x)-2:wh(x)-3),C_r42math10ec(wh(x),p.m)),
  ln:(x,p,r)=>(p.m?qs(x)+' − 2':qs(x)+' − 3')+' = '+r});
/* straight-redraw: a flat graph with every face a triangle has 3V − 6 links */
const C_r42math10sr=V=>[['the ends of the links are counted, each link twice',6*V-12],['the faces are counted, not the links',2*V-4],['the 6 of the flat bound is left out',3*V],['the links of a tree are given',V-1]];
nl('42·math10.links',{cite:'the straight-redraw technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat drawing of '+nm+' dots is filled with links, keeping it flat, until every face is a triangle; give how many links it then has',
  f:x=>{ const V=wh(x); return V!==null&&V>=4&&V<=330?Z_r42math10(Q(3*V-6),C_r42math10sr(V)):null; },
  w:x=>W_r42math10(Q(3*wh(x)-6),C_r42math10sr(wh(x))),
  ln:(x,p,r)=>'E = 3 · '+qs(x)+' − 6 = '+r});
/* average-placing: the cube's graph with one face pinned at (±a, ±a); the inner square sits at (±a/3, ±a/3) */
const C_r42math10av=x=>[['the inner square is put halfway out',qd(x,Q(2))],['the bands are taken not to pull the inner square in',x],['the inner dot’s own place is left out of the average of three',qm(x,Q(2,3))],['the average is taken over four, as if the dot were its own neighbour',qd(x,Q(4))]];
nl('42·math10.average',{cite:'the average-placing technique',mk:()=>({}),
  say:(p,x,nm)=>'the cube’s graph is drawn with one face pinned at the corners of a square reaching '+nm+' out from the centre along each axis, and every other dot at the average of its neighbours; give how far out from the centre, along each axis, the inner square’s corners sit',
  f:x=>x&&x.p>0&&x.q>=1?Z_r42math10(qd(x,Q(3)),C_r42math10av(x)):null,
  w:x=>W_r42math10(qd(x,Q(3)),C_r42math10av(x)),
  ln:(x,p,r)=>'s = ('+qs(x)+' − s + s) ÷ 3 = '+r});
/* ear: a graph no single link splits, with V dots and E links, is built from a cycle by E − V + 1 ears */
const C_r42math10ea=(E,V)=>[['the one of the first cycle is forgotten',E-V],['the cycle is counted as an ear too',E-V+2],['one ear is counted for each link',E],['one ear is counted for each dot',V]];
nl('42·math10.ears',{cite:'the ear technique',mk:()=>({V:pick([4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'a graph in one piece that no single link splits has '+p.V+' dots and '+nm+' links; give how many ears it takes to build it from one cycle',
  f:(x,p)=>{ const E=wh(x); return E!==null&&E>p.V&&E<=p.V*(p.V-1)/2?Z_r42math10(Q(E-p.V+1),C_r42math10ea(E,p.V)):null; },
  w:(x,p)=>W_r42math10(Q(wh(x)-p.V+1),C_r42math10ea(wh(x),p.V)),
  ln:(x,p,r)=>qs(x)+' − '+p.V+' + 1 = '+r});
/* forest-cover: a part with n dots and m links needs m ÷ (n − 1) forests, rounded up */
const C_r42math10fc=(m,n)=>[['the share is rounded down',Math.floor(m/(n-1))],['the links are shared over the dots, not the dots less one',Math.ceil(m/n)],['the share is left unrounded',Q(m,n-1)],['one forest is counted for each dot less one',n-1]];
nl('42·math10.forests',{cite:'the forest-cover technique',mk:()=>({n:pick([4,5,6,7,8,9,10,11,12,13])}),
  say:(p,x,nm)=>'a part of a graph has '+p.n+' dots and '+nm+' links; give the fewest forests it needs to cover its links, as that part alone shows',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>p.n&&m<=p.n*(p.n-1)/2?Z_r42math10(Q(Math.ceil(m/(p.n-1))),C_r42math10fc(m,p.n)):null; },
  w:(x,p)=>W_r42math10(Q(Math.ceil(wh(x)/(p.n-1))),C_r42math10fc(wh(x),p.n)),
  ln:(x,p,r)=>qs(x)+' ÷ '+(p.n-1)+' rounded up = '+r});
/* bag-table: about n · 2ᵏ steps for a graph of n dots with bags of at most k */
const C_r42math10bg=(n,k)=>[['every set of dots is tried',n<=10?Math.pow(2,n):null],['one row is kept for each dot of a bag, not each choice',n*k],['the bag size and the dots are swapped',n<=8?k*Math.pow(2,n):null],['the rows of one bag are given',Math.pow(2,k)],['the rows are added to the dots, not multiplied',n+Math.pow(2,k)]];
nl('42·math10.bags',{cite:'the bag-table technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a graph of '+nm+' dots has a tree of bags with at most '+p.k+' dots in a bag; give about how many steps the table over the bags takes, one row for each choice inside a bag',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n*Math.pow(2,p.k)<=999?Z_r42math10(Q(n*Math.pow(2,p.k)),C_r42math10bg(n,p.k)):null; },
  w:(x,p)=>W_r42math10(Q(wh(x)*Math.pow(2,p.k)),C_r42math10bg(wh(x),p.k)),
  ln:(x,p,r)=>qs(x)+' · 2^'+p.k+' = '+r});
sd('42·math10.counts','42·math10','counts of dots, corners and links',()=>pick([pick([5,6,7,8,9,10]),pick([12,14,15,16,18,20,24]),pick([3,6,9,Q(3,2)])]));
