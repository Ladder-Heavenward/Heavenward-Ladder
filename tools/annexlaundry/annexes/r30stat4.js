/* 30·stat4 Can a Chance Be an Area? (statistics, rung 30). Techniques: meeting, clean-tile, half-ring, mean-gap, rule-density,
   noodle. Numbers only from the page: each waits a quarter of the hour, 1 − (3/4)² = 7/16; meeting with chance 1 − (1 − w)²;
   a coin a third as wide as the tile is clean with chance (2/3)²; n points in a half of a ring with chance n over 2 to the
   n − 1, three points ¾; two pegs on a rail one unit long are a third apart on average; the average squared distance in a
   square of side one is 1/6 + 1/6 = 1/3; chords of a circle of radius r average 4r/π, πr/2 and 4r/3 by the three rules.
   Teaching cases: rail and field lengths in metres, circle radii in centimetres, shares of a half, a third and two thirds.
   Stations: mean-gap (a rail's length to the mean gap; a square field's side to the average squared distance, in square metres),
   rule-density (a radius to the average chord when the chord's middle is dropped evenly in the disc).
   Number links: meeting (a waiting share to the chance of meeting), clean-tile (the coin's share of the tile to the chance clean),
   half-ring (a count of points to the chance they lie in a half).
   No link: noodle crossings 2L over πd and the other two chord averages carry π; the disc's mean gap 128r over 45π too. */
//@nl
const W_r30stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* meeting: arrivals dropped evenly in a window, each waiting a share w of it: they meet with chance 1 − (1 − w)² */
nl('30·stat4.meet',{cite:'the meeting technique',mk:()=>({}),
  say:(p,x,nm)=>'two friends each arrive at a moment dropped evenly in the same window, without regard to the other, and each waits a share '+nm+' of the window before leaving; give the chance that they meet',
  f:x=>qpos(x)&&qlt(x,Q(1))?qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x))):null,
  w:x=>{ const u=qsub(Q(1),x); return W_r30stat4(qsub(Q(1),qm(u,u)),[['the chance that they miss is given',qm(u,u)],['the band is taken as twice the wait, the corner triangles’ overlap forgotten',qlt(x,Q(1,2))?qm(Q(2),x):null],['the wait’s share is taken as the chance',x],['only one corner triangle is taken off',qsub(Q(1),qd(qm(u,u),Q(2)))]]); },
  ln:(x,p,r)=>'1 − (1 − '+qs(x)+')² = '+r});
/* clean-tile: a coin whose diameter is a share d of the tile's side is clean with chance (1 − d)² */
nl('30·stat4.clean',{cite:'the clean-tile technique',mk:()=>({}),
  say:(p,x,nm)=>'a coin whose diameter is '+nm+' of a square tile’s side is tossed onto the tiles, its centre dropped evenly; give the chance it lands touching no seam',
  f:x=>qpos(x)&&qlt(x,Q(1))?qm(qsub(Q(1),x),qsub(Q(1),x)):null,
  w:x=>{ const u=qsub(Q(1),x); return W_r30stat4(qm(u,u),[['the share is not squared, as if only one side mattered',u],['the whole diameter is taken off each side',qlt(x,Q(1,2))?qm(qsub(Q(1),qm(Q(2),x)),qsub(Q(1),qm(Q(2),x))):null],['the coin’s own share is squared',qm(x,x)],['half the diameter is taken off in all',qm(qsub(Q(1),qd(x,Q(2))),qsub(Q(1),qd(x,Q(2))))]]); },
  ln:(x,p,r)=>'(1 − '+qs(x)+')² = '+r});
/* half-ring: n points on a ring lie in some half with chance n over 2 to the n − 1 */
nl('30·stat4.half',{cite:'the half-ring technique',mk:()=>({}),
  say:(p,x,nm)=>'points are dropped evenly and independently on a round running track, '+nm+' of them; give the chance that all of them lie in some half of the track',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n,Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r30stat4(Q(n,Math.pow(2,n-1)),[['each case is given a chance of ½ once, not once for each other point',Q(n,2)],['only one point is let lead',Q(1,Math.pow(2,n-1))],['the leader itself is made to land in the half too',Q(n,Math.pow(2,n))]]); },
  ln:(x,p,r)=>qs(x)+' × (½) to the '+qs(x)+' − 1 = '+r});
sd('30·stat4.shares','30·stat4','waiting shares, coin shares and points',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3)]),pick([Q(1,2),Q(1,3),Q(2,3)]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4)]),pick([2,3,4])]));
//@st
const OK_r30stat4=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mean-gap: two points dropped evenly on a segment of length L are L/3 apart on average */
T('30·stat4.gap','30·stat4','metres','metres','the mean-gap technique',
  q=>qf(q.v)>0&&OK_r30stat4(qd(q.v,Q(3)))?{}:null,
  ()=>'that is the length of a rail along which two pegs are dropped evenly and independently; the mean gap is the double integral of their distance over all pairs, divided by the length squared, a third of the length: find the mean gap in metres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r30stat4(qd(x,Q(3)),[[qd(x,Q(2)),'the middle of the rail is taken as the average gap'],[qd(x,Q(6)),'the flip across y = x is forgotten, so only half the square is counted'],[x,'the pegs are taken to sit at the two ends']]));
/* mean-gap: in a square of side s the average squared distance is twice the two spreads s²/12, s²/3 */
T('30·stat4.sqgap','30·stat4','metres','square metres','the mean-gap technique',
  (q,c)=>{ const v=qd(qm(q.v,q.v),Q(3)); return qf(q.v)>0&&qf(q.v)<=60&&OK_r30stat4(v)?{}:null; },
  ()=>'that is the side of a square field in which two points are dropped evenly and independently; along each side their difference has spread s²/12 + s²/12, and the average squared distance adds the two sides’ spreads: find it in square metres',
  (p,x)=>qd(qm(x,x),Q(3)),
  (p,x)=>V_r30stat4(qd(qm(x,x),Q(3)),[[qd(qm(x,x),Q(6)),'only one side’s difference is counted'],[qd(qm(x,x),Q(12)),'the spread of one point’s coordinate is given'],[qd(qm(x,x),Q(9)),'the mean gap along a side, s/3, is squared']]));
/* rule-density: the chord's middle dropped evenly in the disc, density 2p/r², gives an average chord of 4r/3 */
T('30·stat4.chord','30·stat4','centimetres','centimetres','the rule-density technique',
  q=>qf(q.v)>0&&OK_r30stat4(qm(q.v,Q(4,3)))?{}:null,
  ()=>'that is the radius of a circle, and a chord is drawn by dropping its middle evenly in the disc, so the middle’s distance p from the centre has density 2p/r² and the chord is 2√(r² − p²) long; integrated, the average chord is 4r/3: find the average chord in centimetres',
  (p,x)=>qm(x,Q(4,3)),
  (p,x)=>V_r30stat4(qm(x,Q(4,3)),[[qm(x,Q(2)),'every chord is taken to pass through the centre'],[qm(x,Q(2,3)),'the half chord √(r² − p²) is averaged, not the whole'],[qm(x,Q(3,4)),'the 4/3 is turned upside down']]));
//@src
S('30·stat4.s_rail','30·stat4','metres','a length of fence rail',()=>{ const n=pk([3,6,9,12,15,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a straight run of fence rail at '+AT()+': it is '+n+' metres long.'}; });
S('30·stat4.s_hoop','30·stat4','centimetres','a circle drawn on the floor',()=>{ const n=pk([3,6,9,12,15,30,45]), w=pk(WHO); return {v:Q(n),story:w+' draws a circle on the floor at '+AT()+' with a radius of '+n+' centimetres.'}; });
