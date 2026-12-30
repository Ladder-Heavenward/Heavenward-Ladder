/* 29·math How Are New Solids Cut From Old Ones? (mathematics, rung 29). Techniques: corner-name, cut-corner, moves, solid-word,
   mirror, angle-sum, cut-and-glue, star-chart.
   No amount with a unit on the page, so no stations and no sources: number links on the counts it works with.
   Numbers from the page: corners = 4π over one corner's shortfall (5.6.6: π/15, 60 corners; 3.8.8: π/6, 24; n.4.4: 2π/n, 2n);
   for {p, q}, pF = 2E = qV and 1/p + 1/q = 1/2 + 1/E (cube 12, icosahedron 30); cutting corners gives 2E corners, 3E edges, F + V faces; edge
   factors d 1, a 2, k and t 3, c and e 4, s 5, b 6, a word's edges the seed's times the product (tkC 108, tI 90); a mirror
   triangle of excess π/30 gives 4π ÷ π/30 = 120 copies, a bead at a corner of angle π/n showing 120/2n times; all-triangle solids
   have 3F = 2E, so V = 2 + F/2.
   No link: the 1/p + 1/q = 1/2 + 1/E form takes only p and q from 3 to 5 and was too rarely dealt, so qV = 2E carries the
   corner-name edges instead; the angle-sum technique's angles between faces (54.74°) are not exact; the star-chart technique counts stars (1, 3,
   59) by drawing, not by working from a number. */
//@nl
const W_r29math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29math=v=>v&&v.p>0&&v.q===1&&v.p<=999?v:null;
/* corner-name: corners = 4π ÷ one corner's shortfall, the shortfall given as a share of π */
nl('29·math.corners',{cite:'the corner-name technique',mk:()=>({}),
  say:(p,x,nm)=>'every corner of a solid has the same corner name, and one corner’s shortfall is '+nm+' of π; give the number of corners',
  f:x=>x.p>0&&qlt(x,Q(2))&&!qe(x,Q(1))?G_r29math(qd(Q(4),x)):null,
  w:x=>W_r29math(qd(Q(4),x),[['the shortfalls are taken to add to 2π, not 4π',qd(Q(2),x)],['the shortfall is multiplied by 4, not divided into it',qm(Q(4),x)],['the 4 is left out',qd(Q(1),x)],['the edges are given, three at each corner shared by two',qd(Q(6),x)]]),
  ln:(x,p,r)=>'V = 4π ÷ '+qs(x)+'π = '+r});
/* corner-name: when q edges meet at every corner, qV = 2E, since each edge has two ends */
nl('29·math.edges',{cite:'the corner-name technique',mk:()=>({q:pick([3,3,4,5])}),
  say:(p,x,nm)=>'a solid has '+nm+' corners, with '+p.q+' edges meeting at every one; each edge has two ends, so qV = 2E: give its number of edges',
  f:(x,p)=>{ const V=wh(x); return V&&V>=4&&(V*p.q)%2===0&&V*p.q/2<=999?Q(V*p.q/2):null; },
  w:(x,p)=>{ const V=wh(x); return W_r29math(Q(V*p.q/2),[['each edge is counted at both its ends',Q(V*p.q)],['the edges are taken as the corners',Q(V)],['three edges are taken at every corner',(3*V)%2===0?Q(3*V/2):null],['the faces are taken to equal the corners, so E = 2V − 2 by V − E + F = 2',Q(2*V-2)]]); },
  ln:(x,p,r)=>'E = '+p.q+' · '+qs(x)+' ÷ 2 = '+r});
/* cut-corner: cutting the corners of a regular solid gives F + V faces, which is E + 2 since V − E + F = 2 */
nl('29·math.cut',{cite:'the cut-corner technique',mk:()=>({}),
  say:(p,x,nm)=>'a regular solid with '+nm+' edges has every corner cut back so each old face becomes a regular polygon of twice the sides; give the number of faces of the new solid',
  f:x=>{ const n=wh(x); return n&&n>=6&&n<=900?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W_r29math(Q(n+2),[['the new corners are given, 2E',Q(2*n)],['the new edges are given, 3E',Q(3*n)],['only the old faces are counted, the edges taken as faces',Q(n)],['the new faces at the corners are left out of V − E + F',Q(n-2)]]); },
  ln:(x,p,r)=>'F + V = E + 2 = '+qs(x)+' + 2 = '+r});
/* moves: each move multiplies the edges by a fixed factor */
const MV_r29math=[['cut to midpoints',2],['raise pyramids',3],['cut corners',3],['cut edges',4],['pull apart',4],['twist apart',5],['cut deep',6]];
nl('29·math.move',{cite:'the moves technique',mk:()=>{ const m=pick(MV_r29math); return {m:m[0],k:m[1]}; },
  say:(p,x,nm)=>'a solid with '+nm+' edges is given the move “'+p.m+'”; give the number of edges of the new solid',
  f:(x,p)=>{ const n=wh(x); return n&&n>=6?G_r29math(Q(n*p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r29math(Q(n*p.k),[['the edges are taken to stay, as under the swap',Q(n)],['the factor of the next move up the table is used',Q(n*(p.k+1))],['the factor of the move before it is used',Q(n*(p.k-1))],['the factor is added, not multiplied',Q(n+p.k)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* solid-word: a word's edges are the seed's times the product of its moves' factors */
const LT_r29math=[['a',2],['k',3],['t',3],['c',4],['e',4],['s',5],['b',6]];
nl('29·math.word',{cite:'the solid-word technique',mk:()=>{ const a=pick(LT_r29math), b=pick(LT_r29math); return {a:a[0],ka:a[1],b:b[0],kb:b[1]}; },
  say:(p,x,nm)=>'a seed solid has '+nm+' edges, and the solid word puts “'+p.a+p.b+'” in front of its letter, done right to left; with edge factors a 2, k and t 3, c and e 4, s 5, b 6, give the edges of the solid the word names',
  f:(x,p)=>{ const n=wh(x); return n&&n>=6?G_r29math(Q(n*p.ka*p.kb)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r29math(Q(n*p.ka*p.kb),[['the two factors are added, not multiplied',Q(n*(p.ka+p.kb))],['only the first move done, '+p.b+', is counted',Q(n*p.kb)],['only the last move done, '+p.a+', is counted',Q(n*p.ka)],['the seed’s edges are added to the product',Q(n+p.ka*p.kb)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.ka+' × '+p.kb+' = '+r});
/* mirror: three mirrors at π/2, π/2 and π/n cut a triangle of excess π/n, so 4π ÷ π/n = 4n copies cover the ball */
nl('29·math.mirror',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'three mirrors meet at one point with angles π/2, π/2 and π/'+nm+' between them, and the triangle they cut on the unit ball has area equal to its excess; give how many copies of it cover the ball',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=240?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W_r29math(Q(4*n),[['the ball’s area is taken as 2π',Q(2*n)],['each copy and its mirror image are counted apart, though the copies already hold the flips',Q(8*n)],['the ball’s area is taken as π, as for a flat disc of radius 1',Q(n)]]); },
  ln:(x,p,r)=>'excess = π/2 + π/2 + π/'+qs(x)+' − π = π/'+qs(x)+'; 4π ÷ π/'+qs(x)+' = '+r});
/* mirror: a bead at a corner of angle π/n is shared by 2n triangles, so it shows copies ÷ 2n times */
nl('29·math.bead',{cite:'the mirror technique',mk:()=>({n:pick([2,3,5])}),
  say:(p,x,nm)=>'a kaleidoscope shows '+nm+' copies of its triangle over the ball, and a bead sits at the corner of angle π/'+p.n+'; give how many times the bead shows, the corners of the solid',
  f:(x,p)=>{ const c=wh(x); return c&&c%(2*p.n)===0&&c>2*p.n?Q(c/(2*p.n)):null; },
  w:(x,p)=>{ const c=wh(x); return W_r29math(Q(c/(2*p.n)),[['the corner is taken to be shared by n triangles, not 2n',c%p.n===0?Q(c/p.n):null],['the bead is taken to show once in every copy',Q(c)],['a bead on a side is counted, half the copies',c%2===0?Q(c/2):null],['the corner is taken to be shared by 4n triangles',c%(4*p.n)===0?Q(c/(4*p.n)):null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (2 · '+p.n+') = '+r});
/* cut-and-glue: a convex solid of equal-sided triangles has 3F = 2E, so V = 2 + F/2 */
nl('29·math.delta',{cite:'the cut-and-glue technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed solid has '+nm+' faces, all regular triangles, so 3F = 2E; give its number of corners',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=900?Q(2+n/2):null; },
  w:x=>{ const n=wh(x); return W_r29math(Q(2+n/2),[['the 2 of V − E + F is left out',Q(n/2)],['the edges are given, 3F/2',Q(3*n/2)],['the faces are taken as half the edges, so V = 2 + F',Q(2+n)],['the 2 is taken off, not added',n>4?Q(n/2-2):null]]); },
  ln:(x,p,r)=>'V = 2 + E − F = 2 + '+qs(x)+'/2 = '+r});
sd('29·math.counts','29·math','shortfalls, sides, edges and faces',()=>pick([Q(1,6),Q(1,3),Q(2,5),Q(1,2),Q(1,10),Q(1,12),Q(3),Q(4),Q(5),Q(3),Q(4),Q(5),Q(6),Q(12),Q(30),Q(8),Q(20),Q(24),Q(48),Q(120),Q(10),Q(14)]));
