/* 42·comp4 How Does a Robot Find a Way Around Obstacles? (computing). Techniques: grow-the-obstacles, sampling, local-steering,
   mending, many-movers, strip-cover, watchers. Numbers only from the page: a disc of radius 0.2 m, a box 1 m by 0.5 m grown to
   1.4 m by 0.9 m; six axes, a hundred steps on each; a guess multiplied by w gives a path at most w times the shortest; cells to the
   power of the number of carts; cells = 1 + 2 × splits + joins (7 for two obstacles); a room of n corners cut into n − 2 triangles
   and seen by n/3 watchers, rounded down. Other radii, mower widths and factors are made-up cases.
   No link: the local-steering technique (a slope and a wall follower) decides where to go, not how much. */
//@nl
const W_r42comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* watchers: a room of n straight-walled corners is always seen whole by n/3 watchers, rounded down */
nl('42·comp4.watch',{cite:'the watchers technique',mk:()=>({}),
  say:(p,x,nm)=>'a room with straight walls has '+nm+' corners and may be very jagged; give how many watchers always suffice to see every point of it',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(Math.floor(n/3)):null; },
  w:x=>{ const n=wh(x); return W_r42comp4(Q(Math.floor(n/3)),[['a third is taken without rounding down',Q(n,3)],['a third is rounded up',Math.ceil(n/3)],['one watcher is set in each triangle of the cut',n-2],['one watcher is set at every corner',n],['half the corners are taken',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'⌊'+qs(x)+'/3⌋ = '+r});
/* watchers: diagonals cut a room of n corners into n − 2 triangles */
nl('42·comp4.tri',{cite:'the watchers technique',mk:()=>({}),
  say:(p,x,nm)=>'a room with straight walls and '+nm+' corners is cut into triangles by diagonals from corner to corner; give how many triangles it is cut into',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=999?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r42comp4(Q(n-2),[['the diagonals are counted, not the triangles',n-3],['one triangle is counted for each corner',n],['one triangle too many is counted',n-1],['a triangle is taken for every three corners',Math.floor(n/3)]]); },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
/* strip-cover: each obstacle gives one split and one join, so cells = 1 + 2 × splits + joins = 1 + 3k */
nl('42·comp4.cells',{cite:'the strip-cover technique',mk:()=>({}),
  say:(p,x,nm)=>'a lawn holds '+nm+' obstacles, none overlapping in the sweep, and a line swept across it meets each in one split and one join; give how many cells the boundaries cut the lawn into',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&3*k+1<=999?Q(3*k+1):null; },
  w:x=>{ const k=wh(x); return W_r42comp4(Q(3*k+1),[['a split is taken to open one cell, not two',2*k+1],['the first cell, before any obstacle, is forgotten',3*k],['joins are taken to open no cell',2*k+1],['a cell is counted for each split and each join only',2*k],['each obstacle is taken to add one cell',k+1]]); },
  ln:(x,p,r)=>'1 + 2 × '+qs(x)+' + '+qs(x)+' = '+r});
/* strip-cover: back-and-forth strips one mower wide across a cell */
nl('42·comp4.strips',{cite:'the strip-cover technique',mk:()=>pick([{w:Q(1,2),s:'half a metre'},{w:Q(1),s:'one metre'},{w:Q(2),s:'two metres'},{w:Q(1,4),s:'a quarter of a metre'}]),
  say:(p,x,nm)=>'a cell of a lawn with no obstacle inside is '+nm+' metres across, and a mower '+p.s+' wide covers it in back-and-forth strips; give the fewest strips that cover it',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,p.w), n=Math.ceil(v.p/v.q); return n>=2&&n<=999?Q(n):null; },
  w:(x,p)=>{ const v=qd(x,p.w), n=Math.ceil(v.p/v.q); return W_r42comp4(Q(n),[['the width is multiplied by the mower’s width',qm(x,p.w)],['the last part-strip is left out',Math.floor(v.p/v.q)===n?n-1:Math.floor(v.p/v.q)],['a strip is taken to cover twice the mower’s width, out and back',Math.ceil(v.p/(2*v.q))],['one strip too many is counted',n+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.w)+', rounded up = '+r});
/* mending: a never-overstating guess multiplied by w gives a path costing at most w times the shortest */
nl('42·comp4.weight',{cite:'the mending technique',mk:()=>({w:pick([Q(3,2),Q(2),Q(5,4),Q(4,3),Q(6,5)])}),
  say:(p,x,nm)=>'the shortest path on a grid costs '+nm+', and A* is run with a guess that never overstates, multiplied by '+qs(p.w)+'; give the most the path it returns can cost',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,p.w); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r42comp4(qm(x,p.w),[['the factor is added, not multiplied',qa(x,p.w)],['the shortest cost is divided by the factor',qd(x,p.w)],['the factor is taken to cost nothing in length',x],['the factor is applied twice',qm(qm(x,p.w),p.w)]]),
  ln:(x,p,r)=>'C ≤ w · C* = '+qs(p.w)+' · '+qs(x)+' = '+r});
/* sampling: a grid of s steps on each of d axes has s to the d cells */
nl('42·comp4.grid',{cite:'the sampling technique',mk:()=>({d:pick([2,3])}),
  say:(p,x,nm)=>'a robot’s placement is '+p.d+' angles, so its place space has '+p.d+' axes, and a grid takes '+nm+' steps on each axis; give how many cells the grid has',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=2&&Math.pow(s,p.d)<=999?Q(Math.pow(s,p.d)):null; },
  w:(x,p)=>{ const s=wh(x); return W_r42comp4(Q(Math.pow(s,p.d)),[['the steps are multiplied by the axes',s*p.d],['the axes are raised to the steps',Math.pow(p.d,s)],['the steps are added over the axes',s+p.d],['one axis too many is counted',Math.pow(s,p.d+1)]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+p.d+' = '+r});
/* many-movers: planning all carts together searches cells to the power of the number of carts */
nl('42·comp4.carts',{cite:'the many-movers technique',mk:()=>({c:pick([2,3])}),
  say:(p,x,nm)=>'a warehouse grid has '+nm+' cells and '+p.c+' carts, each in a cell; give how many ways the carts can stand at one tick when all are planned together, a cart in any cell',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=2&&Math.pow(s,p.c)<=999?Q(Math.pow(s,p.c)):null; },
  w:(x,p)=>{ const s=wh(x); return W_r42comp4(Q(Math.pow(s,p.c)),[['the carts are planned alone and their cells added',s*p.c],['the carts are raised to the cells',Math.pow(p.c,s)],['only one cart’s cells are counted',s],['one cart too many is counted',Math.pow(s,p.c+1)]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+p.c+' = '+r});
sd('42·comp4.counts','42·comp4','counts of corners, obstacles, steps and cells',()=>pick([pick([3,4,5,6,7,8,9,10,12,15,20,30]),pick([1,2,3,4,5]),pick([2,3,4,5,6,8,10]),pick([3,4,5,6,9])]));
//@st
const OK_r42comp4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={metres:[-9,3]};
  const w0=String(u).split(' ')[0], T10=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T10**BigInt(k); else d*=T10**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r42comp4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42comp4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* grow-the-obstacles: the side of an obstacle grown by a disc robot's radius on every side */
T('42·comp4.grow','42·comp4','metres','metres','the grow-the-obstacles technique',
  (q,c)=>{ if(!(qf(q.v)>=0.1&&qf(q.v)<=20)) return null; const r=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(1,2),'0.5']].filter(([r])=>{ const v=qa(q.v,qm(r,Q(2))); return nice(v)&&OK_r42comp4(v,'metres'); })); return r?{r:r[0],rs:r[1]}:null; },
  p=>'that is one side of a box on a floor, and a disc-shaped robot of radius '+p.rs+' m must pass it without touching; tracking only the disc’s centre, the box is grown by the radius on every side: find the grown side in metres',
  (p,x)=>qa(x,qm(p.r,Q(2))),
  (p,x)=>V_r42comp4(qa(x,qm(p.r,Q(2))),'metres',[[qa(x,p.r),'the box is grown on one side only'],[x,'the robot’s centre is planned against the bare box'],[qa(x,qm(p.r,Q(4))),'the disc’s width, not its radius, is added on each side'],[qm(x,qa(Q(1),p.r)),'the side is scaled by the radius instead of grown by it']]),{par:1});
//@src
S('42·comp4.s_box','42·comp4','metres','a box in a robot’s way',()=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(1,2),'0.5'],[Q(3),'3']]), w=pk(WHO); return {v:c[0],story:w+' measures a box on the floor that a cleaning robot must pass, at '+AT()+': one side is '+c[1]+' m long.'}; });
