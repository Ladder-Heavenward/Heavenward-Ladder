/* 28·comp2 How Is a 3D Model Stored and Simplified? (computing, rung 28). Techniques: half-edge, shape-recipe, case-table,
   shrink-free smoothing, edge-collapse, mean-place, angle-keeping, frame-tree, line-pair.
   Numbers from the page: two half-edges to each edge (8 edges, 16 half-edges); a strip of n triangles takes n + 2 corners, not 3n;
   V − E + F = 2 for a closed surface; depths 104, 97, 95, 102 against the 100 m line, crossing at 4/7 and 2/7 of an edge, the share (deep gap) over (deep gap + shallow gap); a pass
   moves a wave by 1 − λκ, κ = 1 − cos(2πk/n); an inner collapse removes 1 corner, 3 edges and 2 faces (a million to 2000 in
   499,000 collapses); the mean places 3Pₓ = Qₓ and 5Qₓ = Pₓ + 2, Pₓ = 1/7, Qₓ = 3/7; a point's share along a line and its
   distance across. Other depths, sizes and shares are made-up cases; the smoothing share λ = 1/2 is a made-up case.
   No link: the shape-recipe technique's first surface is one of the distances already in hand, so a link would give its input
   back; the angle-keeping technique solves a whole system of complex misses; the frame-tree technique multiplies grids of moves,
   points with two coordinates, not one number. */
//@nl
const W_r28comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28comp2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* half-edge: two half-edges to each edge */
nl('28·comp2.half',{cite:'the half-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed surface stored as half-edges has '+nm+' edges, each with a face on either side; give how many half-edge records it holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r28comp2(Q(2*n),[['one record is kept for each edge',Q(n)],['each record is taken to hold four things, so four to an edge',Q(4*n)],['a record is kept for each corner of each edge and each face',Q(3*n)]]):[]; },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* half-edge, the strip: n triangles take n + 2 corners */
nl('28·comp2.strip',{cite:'the half-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a strip of '+nm+' triangles is sent to a screen, each new corner making a triangle with the two before; give how many corners are sent',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=997?Q(n+2):null; },
  w:x=>{ const n=wh(x); return n?W_r28comp2(Q(n+2),[['each triangle is sent with its own three corners',Q(3*n)],['only the first triangle’s first corner is counted extra',Q(n+1)],['two corners are sent for each triangle',Q(2*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 2 = '+r});
/* half-edge, the record check: V − E + F = 2 on a closed surface */
nl('28·comp2.euler',{cite:'the half-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a program checks its records of a closed surface of triangles without holes: it has '+nm+' corners, every face has 3 edges and every edge 2 faces, and corners less edges plus faces is 2; give how many faces it must have',
  f:x=>{ const v=wh(x); return v&&v>=4&&v<=400?Q(2*v-4):null; },
  w:x=>{ const v=wh(x); return v?W_r28comp2(Q(2*v-4),[['the 2 is taken off where it should be added',Q(2*v+4)],['the 2 is left out',Q(2*v)],['the edges are given, not the faces',Q(3*v-6)]]):[]; },
  ln:(x,p,r)=>'V − 3F/2 + F = 2, so F = 2 · '+qs(x)+' − 4 = '+r});
/* case-table: the crossing's share along an edge, from the high corner, (h − level)/(h − low) */
nl('28·comp2.cross',{cite:'the case-table technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'along one edge of a grid square one corner lies '+nm+' m deeper than the 100 m line and the other '+p.k+' m shallower; give where the line crosses the edge, as a share of its length from the deeper corner',
  f:(x,p)=>x.p>0?G_r28comp2(qd(x,qa(x,Q(p.k)))):null,
  w:(x,p)=>W_r28comp2(qd(x,qa(x,Q(p.k))),[['the share is measured from the shallower corner',qd(Q(p.k),qa(x,Q(p.k)))],['the line is put at the middle of the edge',Q(1,2)],['the deeper gap is shared over the shallower gap, not the whole',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* shrink-free smoothing: a pass multiplies a wave by 1 − λκ, κ = 1 − cos(2πk/n), λ = 1/2 */
nl('28·comp2.smooth',{cite:'the shrink-free smoothing technique',mk:()=>pick([{k:1,n:6,K:Q(1,2)},{k:2,n:12,K:Q(1,2)},{k:1,n:4,K:Q(1)},{k:2,n:8,K:Q(1)},{k:1,n:3,K:Q(3,2)},{k:3,n:9,K:Q(3,2)}]),
  say:(p,x,nm)=>'a wave of size '+nm+' runs round a ring of '+p.n+' points with '+p.k+' bump'+(p.k===1?'':'s')+', so κ = 1 − cos(2π · '+p.k+'/'+p.n+') = '+qs(p.K)+'; one pass moves each point half way to the mean of its neighbours: give the size of the wave after the pass',
  f:(x,p)=>x.p>0?G_r28comp2(qm(x,qsub(Q(1),qm(Q(1,2),p.K)))):null,
  w:(x,p)=>W_r28comp2(qm(x,qsub(Q(1),qm(Q(1,2),p.K))),[['the part taken away is given, λκ, not 1 − λκ',qm(x,qm(Q(1,2),p.K))],['the half is left off, 1 − κ',qlt(p.K,Q(1))?qm(x,qsub(Q(1),p.K)):null],['the pass is taken to keep the wave',x],['the share λ is used without κ',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − ½ · '+qs(p.K)+') = '+r});
/* edge-collapse: each inner collapse removes 2 faces */
nl('28·comp2.collapse',{cite:'the edge-collapse technique',mk:()=>({t:pick([20,40,100,200,2])}),
  say:(p,x,nm)=>'a mesh of '+nm+' triangles is thinned to '+p.t+' by collapsing inner edges, each collapse removing 1 corner, 3 edges and 2 faces; give how many collapses it takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.t&&(n-p.t)%2===0&&n<=1998?G_r28comp2(Q((n-p.t)/2)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r28comp2(Q((n-p.t)/2),[['each collapse is taken to remove one face',Q(n-p.t)],['each collapse is taken to remove three, as it does edges',(n-p.t)%3===0?Q((n-p.t)/3):null],['the faces kept are not taken off first',n%2===0?Q(n/2):null],['the target is taken off after halving',n%2===0&&n/2>p.t?Q(n/2-p.t):null]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.t+') ÷ 2 = '+r});
/* mean-place: 3Pₓ = Qₓ and 5Qₓ = Pₓ + s give Qₓ = 3s/14 */
nl('28·comp2.inner',{cite:'the mean-place technique',mk:()=>({}),
  say:(p,x,nm)=>'two inner corners P and Q are placed at the means of their neighbours: P’s are Q and two pinned corners at x = 0, Q’s are P and four pinned corners whose x places add to '+nm+'; so 3Pₓ = Qₓ and 5Qₓ = Pₓ + '+nm+': give Qₓ',
  f:x=>x.p>0?G_r28comp2(qm(x,Q(3,14))):null,
  w:x=>W_r28comp2(qm(x,Q(3,14)),[['P is left out of Q’s mean',qd(x,Q(4))],['P is taken to sit at 0',qd(x,Q(5))],['P’s place is given, not Q’s',qd(x,Q(14))],['P is taken to sit where Q does',qd(x,Q(4))]]),
  ln:(x,p,r)=>'5Qₓ = Qₓ/3 + '+qs(x)+', so Qₓ = 3 · '+qs(x)+' ÷ 14 = '+r});
/* line-pair: a point a distance along a line keeps its share along the matching line */
nl('28·comp2.along',{cite:'the line-pair technique',mk:()=>pick([{L:2,M:4},{L:4,M:6},{L:3,M:2},{L:6,M:4},{L:5,M:10},{L:4,M:3}]),
  say:(p,x,nm)=>'a point lies '+nm+' units along a line '+p.L+' units long, measured from its first end, and on the line; the matching line in the other picture is '+p.M+' units long: give how far along it the warped point lies',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.L))?G_r28comp2(qm(x,Q(p.M,p.L))):null,
  w:(x,p)=>W_r28comp2(qm(x,Q(p.M,p.L)),[['the distance is kept, not the share',x],['the lengths are put the wrong way up',qm(x,Q(p.L,p.M))],['the share along is given, not the distance',qd(x,Q(p.L))]]),
  ln:(x,p,r)=>'u = '+qs(x)+' ÷ '+p.L+', then u × '+p.M+' = '+r});
sd('28·comp2.counts','28·comp2','edges, triangles, depths and places',()=>pick([Q(8),Q(12),Q(30),Q(104),Q(103),Q(106),Q(2),Q(1),Q(120),Q(1000),Q(240),Q(3)]));
//@st
const SI_r28comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28comp2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28comp2(v)&&v.p/v.q<=99999;
const V_r28comp2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28comp2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* case-table: metres of grid spacing to metres from the deeper corner to where the level line crosses */
const CX_r28comp2=[[104,97],[103,99],[106,98],[102,96],[105,95],[101,98],[104,96]];
const WX_r28comp2=(p,x)=>V_r28comp2(qm(x,Q(p.h-100,p.h-p.l)),[[qm(x,Q(100-p.l,p.h-p.l)),'the share is measured from the shallower corner'],[qm(x,Q(1,2)),'the line is put at the middle of the edge'],[qm(x,Q(p.h-100,p.h)),'the deeper corner’s depth is taken as the whole'],[qm(x,Q(p.h-100,100)),'the gap is shared over the level, 100']]);
T('28·comp2.crossing','28·comp2','metres','metres','the case-table technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(CX_r28comp2.filter(([h,l])=>OK_r28comp2(qm(q.v,Q(h-100,h-l)))&&WX_r28comp2({h,l},q.v).length===3)); return c?{h:c[0],l:c[1]}:null; },
  p=>'that is the spacing of a grid of sea depths; along one edge of a square the corners read '+p.h+' m and '+p.l+' m deep, and the 100 m line crosses it at the share (deeper less 100) over (deeper less shallower): find how far from the deeper corner it crosses, in metres',
  (p,x)=>qm(x,Q(p.h-100,p.h-p.l)),
  (p,x)=>WX_r28comp2(p,x));
/* half-edge: faces of a closed mesh of triangles to its edges, 3F/2 */
const WE_r28comp2=(p,x)=>V_r28comp2(qm(x,Q(3,2)),[[qm(x,Q(3)),'each triangle’s three edges are counted as its own'],[x,'one edge is counted for each face'],[qm(x,Q(2)),'half-edges are counted, not edges, as two for each face']]);
T('28·comp2.edges','28·comp2','faces','edges','the half-edge technique',
  q=>q.v.p>0&&q.v.q===1&&q.v.p%2===0&&OK_r28comp2(qm(q.v,Q(3,2)))&&WE_r28comp2({},q.v).length===3?{}:null,
  ()=>'those are the triangles of a closed mesh stored as half-edges; each triangle has three half-edges and each edge two, one for each face beside it: find the edges',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>WE_r28comp2(p,x));
//@src
S('28·comp2.s_grid','28·comp2','metres','a grid of sea depths',()=>{ const n=pk([60,100,140,200,300,500,700]), w=pk(WHO); return {v:Q(n),story:w+' has a chart of sea depths off '+AT()+' on a square grid with corners '+n+' m apart.'}; });
S('28·comp2.s_mesh','28·comp2','faces','a scanned mesh',()=>{ const n=pk([200,400,1000,2000,4000,8000]), w=pk(WHO); return {v:Q(n),story:w+' scans a small carving at '+AT()+' into a closed mesh of '+n.toLocaleString('en-US')+' triangles.'}; });
