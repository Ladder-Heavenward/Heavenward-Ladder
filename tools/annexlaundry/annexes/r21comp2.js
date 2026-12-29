/* 21·comp2 How Do You Wrap a Fence Around Scattered Posts? (computing, rung 21). Techniques: band, turning-jaws, smallest-circle,
   empty-circle, the stack's biggest rectangle, empty-disc outline, depth, unbeaten, farthest-point (and the least-area way).
   The page's lengths are coordinates in a made-up field, so no stations and no sources: number links on the coordinates, distances,
   heights and areas the page works with. Numbers only from the page: D(A, B, C) = (B − A)₁(C − A)₂ − (B − A)₂(C − A)₁; trees at
   (s, 0), (s, 6) and (2, 3) give the centre x = (s² + 5)/(2(s − 2)), 41/8 at s = 6; the outline disc's centre stands √(α² − (|AB|/2)²)
   above the midpoint (1.25 and 1 give 0.75); bars and the stack; a point's triangle with its neighbours (18g4). Lines and slants are
   taken along 3-4-5 triangles so every distance is exact.
   No link: depth and the unbeaten points are found by looking at the whole cloud, not by a step on one number; the sort-and-walk's
   "about two turn tests a point" is a rough count. */
//@nl
const W_r21comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||q.p===0||!(q.q>=1)||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* band: the turn test D(A, B, C) for A = (0, 0), B = (b1, b2), C = (x, c) */
nl('21·comp2.turn',{cite:'the band technique',mk:()=>({b1:pick([3,4,5,6]),b2:pick([1,2,3]),c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a walk goes from A = (0, 0) to B = ('+p.b1+', '+p.b2+') and on to C, whose first coordinate is '+nm+' and second '+p.c+'; give the turn test D(A, B, C) = (B − A)₁(C − A)₂ − (B − A)₂(C − A)₁, positive for a left turn',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(Q(p.b1*p.c),qm(Q(p.b2),x)); return qpos(r)?r:null; },
  w:(x,p)=>{ const r=qsub(Q(p.b1*p.c),qm(Q(p.b2),x)); return W_r21comp2(r,[['the two products are taken the wrong way round',qn(r)],['C’s two coordinates are swapped',qsub(qm(Q(p.b1),x),Q(p.b2*p.c))],['the two products are added',qa(Q(p.b1*p.c),qm(Q(p.b2),x))]]); },
  ln:(x,p,r)=>p.b1+' · '+p.c+' − '+p.b2+' · '+qs(x)+' = '+r});
/* turning-jaws: the gap from a side along 3x − 4y = 0 (or 4x − 3y = 0) to the farthest corner (x, 0) */
nl('21·comp2.width',{cite:'the turning-jaws technique',mk:()=>pick([{a:3,b:4},{a:4,b:3}]),
  say:(p,x,nm)=>'one jaw lies along a side of the band on the line '+p.a+'x − '+p.b+'y = 0, and the farthest corner across is at (x, 0) with x '+nm+'; give the gap between the jaws, the corner’s distance from the line',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a,5)):null,
  w:(x,p)=>W_r21comp2(qm(x,Q(p.a,5)),[['the line’s value at the corner is not divided by √('+p.a+'² + '+p.b+'²)',qm(x,Q(p.a))],['it is divided by '+p.a+'² + '+p.b+'², not its root',qm(x,Q(p.a,25))],['the corner’s distance from the origin is taken',x],['the other number of the line is used',qm(x,Q(p.b,5))]]),
  ln:(x,p,r)=>'|'+p.a+' · '+qs(x)+' − '+p.b+' · 0| ÷ √('+p.a+'² + '+p.b+'²) = '+r});
/* smallest-circle: two points at the ends of the diameter, one x east and k·x north of the other */
nl('21·comp2.circle',{cite:'the smallest-circle technique',mk:()=>pick([{k:Q(3,4),h:Q(5,4)},{k:Q(4,3),h:Q(5,3)},{k:Q(5,12),h:Q(13,12)},{k:Q(12,5),h:Q(13,5)}]),
  say:(p,x,nm)=>'the smallest circle round two pots has them at the ends of a diameter; one pot is '+nm+' m east of the other and '+qs(p.k)+' as far north; give the sprinkler’s reach, the circle’s radius, in metres',
  f:(x,p)=>qpos(x)?qm(x,qd(p.h,Q(2))):null,
  w:(x,p)=>W_r21comp2(qm(x,qd(p.h,Q(2))),[['the north part is forgotten',qd(x,Q(2))],['the east and north parts are added, not squared and rooted',qm(x,qd(qa(Q(1),p.k),Q(2)))],['the diameter is given, not the radius',qm(x,p.h)]]),
  ln:(x,p,r)=>'½ √('+qs(x)+'² + ('+qs(p.k)+' · '+qs(x)+')²) = ½ · '+qs(p.h)+' · '+qs(x)+' = '+r});
/* empty-circle: centre equally far from trees at (s, 0), (s, 6) and (2, 3): x = (s² + 5)/(2(s − 2)) */
nl('21·comp2.empty',{cite:'the empty-circle technique',mk:()=>({}),
  say:(p,x,nm)=>'two trees stand at (s, 0) and (s, 6), with s '+nm+', and a third at (2, 3); the biggest empty circle is centred on y = 3, equally far from all three; give the first coordinate of its centre',
  f:x=>{ const s=wh(x); return s&&s>=3&&s<=8?Q(s*s+5,2*(s-2)):null; },
  w:x=>{ const s=wh(x); return W_r21comp2(Q(s*s+5,2*(s-2)),[['the centre is put midway between the third tree and the pair',Q(s+2,2)],['the 2 is dropped in solving',Q(s*s+5,s-2)],['the 9 is put on the wrong side',Q(s*s-13,2*(s-2))],['the radius is given, not the centre',Q(s*s-4*s+13,2*(s-2))]]); },
  ln:(x,p,r)=>'(x − '+qs(x)+')² + 9 = (x − 2)²: x = ('+qs(x)+'² + 5) ÷ (2('+qs(x)+' − 2)) = '+r});
/* the stack: the biggest rectangle under three bars a, x, b */
nl('21·comp2.bars',{cite:'the stack method for the biggest empty rectangle',mk:()=>({a:rint(1,9),b:rint(1,9)}),
  say:(p,x,nm)=>'three bars stand side by side, '+p.a+', '+nm+' and '+p.b+' free squares tall, the runs of free grid ending at one row; give the area of the biggest rectangle under them',
  f:(x,p)=>{ const m=wh(x); if(!m||m<1||m>20) return null; const h=[p.a,m,p.b]; let best=0; for(let i=0;i<3;i++) for(let j=i;j<3;j++) best=Math.max(best,Math.min(...h.slice(i,j+1))*(j-i+1)); return Q(best); },
  w:(x,p)=>{ const m=wh(x), h=[p.a,m,p.b]; let best=0; for(let i=0;i<3;i++) for(let j=i;j<3;j++) best=Math.max(best,Math.min(...h.slice(i,j+1))*(j-i+1)); return W_r21comp2(Q(best),[['the tallest bar alone is taken',Math.max(...h)],['the lowest bar is run across all three, though a narrower one wins',3*Math.min(...h)],['the bars are added',p.a+m+p.b],['the middle bar alone is taken',m]]); },
  ln:(x,p,r)=>{ const m=wh(x), h=[p.a,m,p.b], c=[]; for(let i=0;i<3;i++) for(let j=i;j<3;j++) c.push(Math.min(...h.slice(i,j+1))+' · '+(j-i+1)); return 'largest of '+c.join(', ')+' = '+r; }});
/* empty-disc outline: the disc's centre stands √(α² − (|AB|/2)²) above the midpoint, α a set share of the gap */
nl('21·comp2.alpha',{cite:'the empty-disc outline technique',mk:()=>pick([{k:Q(5,8),h:Q(3,8),ks:'five eighths'},{k:Q(5,6),h:Q(2,3),ks:'five sixths'}]),
  say:(p,x,nm)=>'two daisies are '+nm+' m apart, and the outline is tested with a disc whose radius is '+p.ks+' of that gap; give how far the disc’s centre stands from the midpoint of the two, along their perpendicular bisector, in metres',
  f:(x,p)=>qpos(x)?qm(x,p.h):null,
  w:(x,p)=>W_r21comp2(qm(x,p.h),[['the radius itself is given',qm(x,p.k)],['half the gap is given',qd(x,Q(2))],['the half gap is taken from the radius before squaring',qsub(qm(x,p.k),qd(x,Q(2)))]]),
  ln:(x,p,r)=>'√(('+qs(p.k)+' · '+qs(x)+')² − ('+qs(x)+'/2)²) = '+r});
/* farthest-point, least-area way: the triangle a point makes with its two neighbours */
nl('21·comp2.area',{cite:'the farthest-point technique',mk:()=>({d:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a point of a recorded walk stands '+nm+' units off the straight line through its two neighbours, which are '+p.d+' units apart; give the area of the triangle the three make, the score the least-area way drops points by',
  f:(x,p)=>qpos(x)?qm(x,Q(p.d,2)):null,
  w:(x,p)=>W_r21comp2(qm(x,Q(p.d,2)),[['the half is left off',qm(x,Q(p.d))],['the gap between the neighbours is left out',qd(x,Q(2))],['the base and height are added',qa(x,Q(p.d))]]),
  ln:(x,p,r)=>'½ · '+p.d+' · '+qs(x)+' = '+r});
sd('21·comp2.coords','21·comp2','coordinates, gaps and bar heights',()=>pick([2,3,4,5,6,7,8,10,12,Q(1,2),Q(3,2)]));
