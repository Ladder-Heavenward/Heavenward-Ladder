/* 39·comp12 How Does a Map Find the Nearest Café? (computing, rung 39). Techniques: halving-tree, lookout, sweep, strip, shadow, ear,
   nested-graphs, leash.
   Numbers from the page: ⌈log₂ n⌉ levels (17 for 100,000 cafés); d(q, x) ≥ d(q, v) − μ for an inside point (6 − 3 > 2); 2n + k events;
   a box δ by 2δ holds at most eight points; nets [0, 4] × [0, 2] and [2, 6] × [1, 3] cover 4 + 6 + 4 = 14 m², the covered length times
   the gap between stops; one direction square to each side of the two polygons; n − 2 triangles, 5 × 180° = 900°; E ≤ 3V − 6;
   a leash table of mn cells. Other sizes are cases, said as cases.
   Station: the sweep's covered area (metres of covered length to square metres between two stops). No new units.
   No link: the leash itself came out as √5 on the page, not exact, so only its table's cells are linked. */
//@nl
const W_r39comp12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r39comp12=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return k; };
/* halving-tree: ⌈log₂ n⌉ levels of splits */
nl('39·comp12.levels',{cite:'the halving-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a map of '+nm+' points is split at the middle value, turning between x and y, until each box holds one point; give the levels of splits, ⌈log₂ n⌉',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(LG_r39comp12(n)):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const k=LG_r39comp12(n); return W_r39comp12(Q(k),[['the log is rounded down',Math.pow(2,k)===n?null:k-1],['the points are halved once only',Math.floor(n/2)],['x and y are each given all the levels',2*k]]); },
  ln:(x,p,r)=>'2 to the power '+r+' ≥ '+qs(x)+', the least such power'});
/* lookout: an inside point is at least d(q, v) − μ from the query */
nl('39·comp12.inside',{cite:'the lookout technique',mk:()=>({m:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a query lies '+nm+' edits from a lookout word whose middle distance is '+p.m+'; give the least number of edits any word inside it can be from the query, by the triangle inequality',
  f:(x,p)=>{ const d=wh(x); return d&&d>p.m&&d<=200?Q(d-p.m):null; },
  w:(x,p)=>{ const d=wh(x); return d?W_r39comp12(Q(d-p.m),[['the middle distance is added',d+p.m],['the query’s distance to the lookout is taken as the bound',d],['the outside bound, μ − d(q, v), is used the wrong way round',p.m-d],['the middle distance alone is taken',p.m]]):[]; },
  ln:(x,p,r)=>'d(q, x) ≥ d(q, v) − μ = '+qs(x)+' − '+p.m+' = '+r});
/* sweep: 2n + k events, n pieces and k crossings */
nl('39·comp12.events',{cite:'the sweep technique',mk:()=>({k:pick([0,1,2,3,5,8,10])}),
  say:(p,x,nm)=>'a line sweeps across '+nm+' straight pieces of road with '+p.k+' crossing'+(p.k===1?'':'s')+' among them, acting at each left end, right end and crossing; give the events',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&2*n+p.k<=999?Q(2*n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp12(Q(2*n+p.k),[['each piece is given one event',n+p.k],['the crossings are left out',2*n],['each crossing is counted twice, once for each piece',2*n+2*p.k]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' + '+p.k+' = '+r});
/* strip: each new point is compared with at most the eight in its box */
nl('39·comp12.strip',{cite:'the strip technique',mk:()=>({}),
  say:(p,x,nm)=>'a sweep in order of x looks for the closest pair of '+nm+' trees, comparing each new tree only with the trees in its box δ wide and 2δ tall, which holds at most eight; give the most comparisons',
  f:x=>{ const n=wh(x); return n&&n>=3&&8*n<=999?Q(8*n):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp12(Q(8*n),[['every pair is compared',n*(n-1)/2],['one comparison a tree is counted',n],['a box 2δ by 2δ is taken, sixteen squares',16*n]]):[]; },
  ln:(x,p,r)=>'8 · '+qs(x)+' = '+r});
/* shadow: one direction square to each side of the two dentless polygons */
nl('39·comp12.shadow',{cite:'the shadow technique',mk:()=>({m:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a dentless polygon of '+nm+' sides and another of '+p.m+' sides are tested by their shadows on the direction square to each side of either; give the most directions tried before it is settled',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp12(Q(n+p.m),[['every pair of sides is tried',n*p.m],['only one polygon’s sides are tried',n],['both ends of each side are taken as a direction',2*(n+p.m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.m+' = '+r});
/* ear: cutting off ears leaves n − 2 triangles */
nl('39·comp12.ears',{cite:'the ear technique',mk:()=>({}),
  say:(p,x,nm)=>'a polygon without holes has '+nm+' corners and is cut into triangles by cutting off one ear at a time; give the triangles',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=999?Q(n-2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp12(Q(n-2),[['one triangle a corner is counted',n],['the last cut is taken to leave two',n-1],['the two ears every polygon has are counted only',2]]):[]; },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
/* ear: the corners' angles add to (n − 2) × 180° */
nl('39·comp12.angles',{cite:'the ear technique',mk:()=>({}),
  say:(p,x,nm)=>'a polygon without holes has '+nm+' corners; cut into triangles by its ears, give the sum of its angles in degrees',
  f:x=>{ const n=wh(x); return n&&n>=3&&(n-2)*180<=999?Q((n-2)*180):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp12(Q((n-2)*180),[['one triangle a corner is counted',n*180],['each triangle is given 360°',(n-2)*360],['one triangle too few is counted',(n-3)*180]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 2) × 180 = '+r});
/* nested-graphs: the mesh has at most 3V − 6 edges */
nl('39·comp12.mesh',{cite:'the nested-graphs technique',mk:()=>({}),
  say:(p,x,nm)=>'weather stations at '+nm+' points are to be joined by the cheapest network, sought among the edges of the mesh of empty circles; give the most edges to sort, 3V − 6',
  f:x=>{ const n=wh(x); return n&&n>=3&&3*n-6<=999?Q(3*n-6):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp12(Q(3*n-6),[['every pair of stations is sorted',n*(n-1)/2],['the 6 is left off',3*n],['a tree’s edges are taken',n-1]]):[]; },
  ln:(x,p,r)=>'3 · '+qs(x)+' − 6 = '+r});
/* leash: the table has mn cells */
nl('39·comp12.leash',{cite:'the leash technique',mk:()=>({n:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'one path is taken at '+nm+' points and the other at '+p.n+'; give the cells of the leash table',
  f:(x,p)=>{ const m=wh(x); return m&&m>=2&&m*p.n<=999?Q(m*p.n):null; },
  w:(x,p)=>{ const m=wh(x); return m?W_r39comp12(Q(m*p.n),[['the points are added',m+p.n],['three cells before each are counted as cells',3*m*p.n],['one path’s points are counted only',m]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.n+' = '+r});
sd('39·comp12.counts','39·comp12','points, corners and pieces',()=>pick([pick([4,5,6,7]),pick([5,6,7,8,9,10]),pick([12,16,20,30,40]),pick([100,200,500])]));
//@st
const OK_r39comp12=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r39comp12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp12(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sweep: metres of covered length on the line to square metres between two stops g metres apart */
T('39·comp12.slab','39·comp12','metres','square metres','the sweep technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>200) return null; const g=pk([Q(1),Q(2),Q(3),Q(4),Q(5),Q(1,2)].filter(g=>OK_r39comp12(qm(q.v,g))&&V_r39comp12(qm(q.v,g),[[qa(q.v,g),''],[qm(q.v,qm(g,g)),''],[qm(q.v,Q(2)),''],[q.v,''],[qd(q.v,g),'']]).length===3)); return g?{g}:null; },
  p=>'that is the length a sweeping line finds covered by overlapping rectangular nets, the same all the way between two stops '+qs(p.g)+' m apart, the sides of the nets: find the area covered between the stops, in square metres',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r39comp12(qm(x,p.g),[[qa(x,p.g),'the length and the gap are added'],[qd(x,p.g),'the length is divided by the gap'],[qm(x,qm(p.g,p.g)),'the gap is squared'],[qm(x,Q(2)),'each net is counted on its own, so the overlap twice'],[x,'the gap is taken as one metre']]));
//@src
S('39·comp12.s_cover','39·comp12','metres','nets over a garden bed',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' lays overlapping nets over beds at '+AT()+', and a line across them meets net along '+n+' metres.'}; });
