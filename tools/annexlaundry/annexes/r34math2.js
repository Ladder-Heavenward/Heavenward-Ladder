/* 34·math2 How Do You Glue and Cut Spaces? (topology, rung 34). Techniques: centre-cut, threaded-space, free-edge, branch-count,
   cross-cap-model, end-count, twist. No amount with a unit on the page, so number links only, on the counts the page works with:
   the centre cut makes (k + 1)! pieces of each k-piece (six of a triangle) and leaves no piece wider than k/(k + 1) of the old one
   ((2/3)ᵐ after m cuts); χ(S̃) = nχ(S) − Σ(e − 1), two sheets over 2g + 2 points giving g handles; the climbing frame has a handle for
   each rung after the first; a twist along a sends b to b + a. Other counts are cases.
   No link: the threaded-space technique (the cone of z ↦ zⁿ has H₁ = ℤ/n, which hands back the count it is given); the free-edge
   technique (no count, only whether an edge is met by one face); the cross-cap model (its six pinch points and three segments are
   fixed numbers, not a step on a count). */
//@nl
const W_r34math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const FAC_r34math2=[1,1,2,6,24];
const PC_r34math2=[{k:1,w:'edges'},{k:2,w:'triangles'},{k:3,w:'solid pieces with four corners'}];
/* centre-cut: each k-piece becomes (k + 1)! pieces */
nl('34·math2.pieces',{cite:'the centre-cut technique',mk:()=>pick(PC_r34math2),
  say:(p,x,nm)=>'a cutting has '+nm+' '+p.w+', its '+p.k+'-pieces, and each is given the centre cut once, one new piece for each order of its '+(p.k+1)+' corners; give the number of '+p.k+'-pieces after the cut',
  f:(x,p)=>{ const n=wh(x); const f=FAC_r34math2[p.k+1]; return n&&n>=2&&n*f<=999?Q(n*f):null; },
  w:(x,p)=>{ const n=wh(x), f=FAC_r34math2[p.k+1]; return W_r34math2(Q(n*f),[['one new piece is counted for each corner, not each order of the corners',Q(n*(p.k+1))],['the old pieces are counted as well as the new',Q(n*(f+1))],['the orders of only '+p.k+' corners are counted',Q(n*FAC_r34math2[p.k])],['the cut is done twice',Q(n*f*f)],['each edge is halved as in a plain midpoint cut',Q(n*Math.pow(2,p.k))]]); },
  ln:(x,p,r)=>qs(x)+' · '+(p.k+1)+'! = '+qs(x)+' · '+FAC_r34math2[p.k+1]+' = '+r});
/* centre-cut: no new piece is wider than k/(k + 1) of the old, so m cuts leave (k/(k + 1))ᵐ */
nl('34·math2.width',{cite:'the centre-cut technique',mk:()=>({k:pick([1,2,3]),m:pick([1,2])}),
  say:(p,x,nm)=>'a '+p.k+'-piece has width '+nm+', and each centre cut leaves no piece wider than '+p.k+'/'+(p.k+1)+' of the piece it was cut from; after '+(p.m===1?'one cut':'two cuts')+', give the widest a piece can be',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(Math.pow(p.k,p.m),Math.pow(p.k+1,p.m))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r34math2(qm(x,Q(Math.pow(p.k,p.m),Math.pow(p.k+1,p.m))),[['the fraction is turned over',qm(x,Q(Math.pow(p.k+1,p.m),Math.pow(p.k,p.m)))],[p.m===1?'the cut is taken twice':'the fraction is taken once, not once a cut',qm(x,Q(Math.pow(p.k,3-p.m),Math.pow(p.k+1,3-p.m)))],['the distance from the centre to one corner’s far side, 1/(k + 1), is taken',qm(x,Q(1,Math.pow(p.k+1,p.m)))],['each cut is taken to halve the width, as for an edge',qm(x,Q(1,Math.pow(2,p.m)))]]),
  ln:(x,p,r)=>qs(x)+' · ('+p.k+'/'+(p.k+1)+')'+(p.m===2?'²':'')+' = '+r});
/* branch-count: two sheets over the sphere joined above n points: χ = 4 − n, g = (n − 2)/2 */
nl('34·math2.hyper',{cite:'the branch-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a closed two-sided surface covers the sphere with two sheets, which join in pairs above '+nm+' branch points; give its number of handles',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=400?Q((n-2)/2):null; },
  w:x=>{ const n=wh(x); return W_r34math2(Q((n-2)/2),[['2 − χ is not halved',Q(n-2)],['each point takes away e, not e − 1',Q(n-1)],['the sphere’s count is taken once, not once for each sheet',Q(n/2)],['each branch point is taken as a handle',Q(n)]]); },
  ln:(x,p,r)=>'χ = 2 · 2 − '+qs(x)+' · (2 − 1) = '+(4-wh(x)<0?'−'+(wh(x)-4):String(4-wh(x)))+', so g = (2 − χ)/2 = '+r});
/* branch-count: n sheets over the sphere, all n joined above each of k points: g = (k − 2)(n − 1)/2 */
nl('34·math2.full',{cite:'the branch-count technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a closed two-sided surface covers the sphere with '+nm+' sheets, and above each of '+p.k+' branch points all the sheets join at one point; give its number of handles',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>60) return null; const t=(p.k-2)*(n-1); return t%2===0&&t>=2&&t/2<=999?Q(t/2):null; },
  w:(x,p)=>{ const n=wh(x), t=(p.k-2)*(n-1), c=[['2 − χ is not halved',Q(t)]]; const a=(p.k-2)*n+2; if(a%2===0) c.push(['each joining point takes away e, not e − 1',Q(a/2)]); const b=2-n+p.k*(n-1); if(b%2===0) c.push(['the sphere’s count is taken as 1, not 2',Q(b/2)]); c.push(['one handle is counted for each branch point and each sheet past the first',Q(p.k+n-1)]); c.push(['the handles are taken as the sheets less one',Q(n-1)]); return W_r34math2(Q(t/2),c); },
  ln:(x,p,r)=>{ const n=wh(x), c=2*n-p.k*(n-1); return 'χ = '+n+' · 2 − '+p.k+' · ('+n+' − 1) = '+(c<0?'−'+(-c):String(c))+', so g = (2 − χ)/2 = '+r; }});
/* end-count: the frame from a wall has a handle for each rung after the first */
nl('34·math2.rungs',{cite:'the end-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a climbing frame of hollow tubes has two rails joined by '+nm+' rungs, and its surface has one end; give the number of handles of that surface',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r34math2(Q(n-1),[['a handle is counted for every rung, the first too',Q(n)],['the rails are counted as handles as well',Q(n+1)],['each rung is taken to add two handles, one at each rail',Q(2*(n-1))],['the end is counted as a handle too',Q(n)]]); },
  ln:(x,p,r)=>'one handle for each rung after the first: '+qs(x)+' − 1 = '+r});
/* twist: a twist along a sends b to b + a, so a loop of n b's and c a's goes round c + kn times after k twists */
nl('34·math2.twist',{cite:'the twist technique',mk:()=>({c:pick([0,1,2,3]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'on the torus a loop goes '+nm+' times along the tube and '+p.c+' times round it; it is given '+(p.k===1?'one twist':p.k+' twists')+' along the loop round the tube, each sending every pass along to a pass along and once round; give how many times the new loop goes round the tube',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&p.c+p.k*n<=999?Q(p.c+p.k*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math2(Q(p.c+p.k*n),[['the twists are counted once for the whole loop, not once for each pass along',Q(p.c+p.k)],['the loop’s own turns round are forgotten',Q(p.k*n)],['only one twist is counted',Q(p.c+n)],['the passes along are given, not the passes round',Q(n)],['the twist is turned the other way, taking passes round off',Q(p.c-p.k*n)]]); },
  ln:(x,p,r)=>'round count = '+p.c+' + '+p.k+' · '+qs(x)+' = '+r});
sd('34·math2.counts','34·math2','pieces, branch points, sheets and rungs',()=>pick([pick([2,3,4,5,6,7]),pick([4,6,8,10,12])]));
