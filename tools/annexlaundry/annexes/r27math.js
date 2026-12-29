/* 27·math How Do You Find Where Lines in Space Meet? (mathematics, rung 27). Techniques: meeting, clipping, clearance, dot-grid,
   edge-volume, slanted-axes, log-polar, true-length.
   Numbers from the page: t = (c − n · P)/(n · v); clearance |(Q − P) · (u × w)| / |u × w|; a · b = ½(|a|² + |b|² − |a − b|²);
   a three-sided pyramid is a sixth of the slanted box on its edges; |X|² = x² + y² + 2xy cos θ in slanted axes (60°: 3 and 5 slabs give 49);
   a rafter whose top view is √13 m and rise 6 m is 7 m long. Cross vectors with whole lengths, (1, 2, 2) and (2, 3, 6), are made-up cases.
   No link: clipping compares a list of face bounds, one per face, rather than carrying one amount; log-polar slides by ln k, which is
   exact only for a power of e. */
//@nl
const W_r27math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27math=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* meeting: a line P + tv meets the plane n · X = c at t = (c − n · P)/(n · v) */
nl('27·math.meet',{cite:'the meeting technique',mk:()=>({a:pick([0,1,2,3,4]),b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a line P + tv runs into the plane n · X = '+nm+', with n · P = '+p.a+' and n · v = '+p.b+'; give t where it meets the plane',
  f:(x,p)=>{ const d=qa(x,Q(-p.a)); return d.p>0?G_r27math(qd(d,Q(p.b))):null; },
  w:(x,p)=>{ const d=qa(x,Q(-p.a)); return W_r27math(qd(d,Q(p.b)),[['n · P is left out',qd(x,Q(p.b))],['n · P is added, not taken off',qd(qa(x,Q(p.a)),Q(p.b))],['the gap is multiplied by n · v, not divided',qm(d,Q(p.b))]]); },
  ln:(x,p,r)=>'t = ('+qs(x)+' − '+p.a+') ÷ '+p.b+' = '+r});
/* clearance: the part of Q − P along u × w, over the length of u × w */
nl('27·math.clear',{cite:'the clearance technique',mk:()=>pick([{c:'(1, 2, 2)',L:3},{c:'(2, 1, 2)',L:3},{c:'(2, 3, 6)',L:7},{c:'(1, 4, 8)',L:9},{c:'(4, 4, 7)',L:9}]),
  say:(p,x,nm)=>'two skew lines have u × w = '+p.c+', and the gap between their starts has (Q − P) · (u × w) = '+nm+'; give their clearance',
  f:(x,p)=>x.p>0?G_r27math(qd(x,Q(p.L))):null,
  w:(x,p)=>W_r27math(qd(x,Q(p.L)),[['the dot is divided by the squared length of the cross',qd(x,Q(p.L*p.L))],['the dot is taken as the clearance, not divided',x],['the dot is multiplied by the cross’s length',qm(x,Q(p.L))]]),
  ln:(x,p,r)=>'|u × w| = '+p.L+': '+qs(x)+' ÷ '+p.L+' = '+r});
/* dot-grid: a dot from distances alone, a · b = ½(|a|² + |b|² − |a − b|²) */
nl('27·math.dot',{cite:'the dot-grid technique',mk:()=>{ const c=pick([[9,16],[9,26],[16,26],[4,4],[25,25],[36,36],[9,25],[16,36]]); return {A:c[0],B:c[1]}; },
  say:(p,x,nm)=>'two corners are '+p.A+' and '+p.B+' away from a third, in squared distance, and '+nm+' apart from each other, squared; give the dot of the two vectors from the third corner',
  f:(x,p)=>{ const d=qa(Q(p.A+p.B),qn(x)); return x.p>0&&d.p>0?G_r27math(qd(d,Q(2))):null; },
  w:(x,p)=>{ const d=qa(Q(p.A+p.B),qn(x)); return W_r27math(qd(d,Q(2)),[['the half is forgotten',d],['the squared distance between them is added, not taken off',qd(qa(Q(p.A+p.B),x),Q(2))],['half the squared distance is taken as the dot',qd(x,Q(2))]]); },
  ln:(x,p,r)=>'½('+p.A+' + '+p.B+' − '+qs(x)+') = '+r});
/* edge-volume: a three-sided pyramid is a sixth of the slanted box on its three edges */
nl('27·math.vol',{cite:'the edge-volume technique',mk:()=>({}),
  say:(p,x,nm)=>'the slanted box on three edges from one corner has volume '+nm+', the size of the determinant of the edges; give the volume of the three-sided pyramid on those edges',
  f:x=>x.p>0?G_r27math(qd(x,Q(6))):null,
  w:x=>W_r27math(qd(x,Q(6)),[['a third of the box is taken, as for a pyramid on the whole box’s base',qd(x,Q(3))],['half the box is taken, as for a slanted prism',qd(x,Q(2))],['the pyramid is taken as a quarter',qd(x,Q(4))]]),
  ln:(x,p,r)=>'V = |det M| ÷ 6 = '+qs(x)+' ÷ 6 = '+r});
/* slanted-axes: |X|² = x² + y² + 2xy cos θ */
nl('27·math.slant',{cite:'the slanted-axes technique',mk:()=>{ const a=pick([[60,1,'½'],[120,-1,'−½'],[90,0,'0']]); return {y:pick([2,3,4,5]),th:a[0],c:a[1],cs:a[2]}; },
  say:(p,x,nm)=>'axes of length 1 meet at '+p.th+'°, so cos θ = '+p.cs+'; a point lies '+nm+' along one axis and '+p.y+' along the other, read by sliding; give its squared distance from the corner',
  f:(x,p)=>x.p>0?G_r27math(qa(qa(qm(x,x),Q(p.y*p.y)),qm(x,Q(p.c*p.y)))):null,
  w:(x,p)=>{ const s=qa(qm(x,x),Q(p.y*p.y)); return W_r27math(qa(s,qm(x,Q(p.c*p.y))),[['the axes are taken as square, the cross term left out',s],['cos θ is taken as 1, so the two are simply added and squared',qa(s,qm(x,Q(2*p.y)))],['the sign of the cross term is turned',qa(s,qm(x,Q(-p.c*p.y)))],['the 2 in 2xy cos θ is forgotten',qa(s,qm(x,Q(p.c*p.y,2)))],['the second count is not squared',qa(qa(qm(x,x),Q(p.y)),qm(x,Q(p.c*p.y)))]]); },
  ln:(x,p,r)=>qs(x)+'² + '+p.y+'² + 2 · '+qs(x)+' · '+p.y+' · '+p.cs+' = '+r});
sd('27·math.counts','27·math','plane constants, dots and slab counts',()=>pick([2,3,4,5,6,8,9,10,12,18,24]));
//@st
const D_r27math=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
const S4_r27math=v=>{ const f=qf(v); return f>0&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* true-length: turned parallel to the front wall, the rafter shows its rise and its top-view length at right angles */
T('27·math.true','27·math','metres','metres','the true-length technique',
  (q,c)=>{ const t=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10],[8,15,17],[15,8,17]].filter(([a,h,L])=>{ const s=qd(q.v,Q(h)); return nice(qm(s,Q(a)))&&nice(qm(s,Q(L)))&&S4_r27math(qm(s,Q(a)))&&S4_r27math(qm(s,Q(L)))&&S4_r27math(qa(q.v,qm(s,Q(a))))&&qf(q.v)<=200; })); if(!t) return null; const s=qd(q.v,Q(t[1])); return {top:qm(s,Q(t[0])),L:qm(s,Q(t[2]))}; },
  p=>'that is how far a straight rafter rises from its foot to its top, and its top view, its drop onto the floor, is '+D_r27math(p.top)+' m long; turned about an upright axis until it lies parallel to the front wall, it shows the rise and the top-view length at right angles: find its true length in metres',
  (p,x)=>p.L,
  (p,x)=>[[p.top,'the length is read off the top view'],[qa(x,p.top),'the rise and the top-view length are added'],[x,'the rise is taken as the length, as the front view would show a line square to the wall']]);
//@src
S('27·math.s_rafter','27·math','metres','a hip rafter of a roof',()=>{ const n=pk([3,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' measures how far a hip rafter rises from the eaves to the ridge at '+AT()+': '+n+' metres.'}; });
