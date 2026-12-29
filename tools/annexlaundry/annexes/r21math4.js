/* 21·math4 How Do Polygons and Solids Nest? (geometry, rung 21). Techniques: two-circles, most-area, nested-spheres, model-test,
   passing. Numbers only from the page: a regular polygon with n corners has centre angle 2π/n a side and inner radius R cos(π/n),
   exact for three corners (R/2); a four-cornered panel's area is ½d₁d₂ sin θ, ½d₁d₂ with its diagonals square; the face angles at a
   corner, each π less 2π/p, must add to less than a whole turn; the four-faced solid's outer radius is 3 times its inner; a model is
   judged by each miss as a share of what it predicts ((1.83 − 1.73)/1.73). Angles are given in degrees (21j2) so they stay rational.
   No link: the passing technique's shadows (a hexagon of outer radius √(2/3), a square side 3 − √3) and the radius ratios √3 and
   1.258 are irrational; the two-circles inner radius for any polygon but the three-cornered one needs an irrational cosine. */
//@nl
const W3_r21math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21math4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* two-circles: a regular polygon of n corners cut from its centre into n equal turns, 360/n degrees each */
nl('21·math4.centre',{cite:'the two-circles technique',mk:()=>({}),
  say:(p,x,nm)=>'a regular polygon has '+nm+' corners and is cut from its centre into equal pieces, one for each side; give the angle at the centre of one piece, in degrees',
  f:x=>{ const n=wh(x); if(!n||n<3||n>360) return null; const r=Q(360,n); return ok_r21math4(r)?r:null; },
  w:x=>{ const n=wh(x); return W3_r21math4(Q(360,n),[['half the angle is given, the angle of the right triangle at the centre',Q(180,n)],['the polygon’s own corner angle is given',Q(180*(n-2),n)],['half the polygon’s corner angle is given, the angle of the triangle at a corner',Q(90*(n-2),n)],['the whole turn less one piece is given',Q(360*(n-1),n)]]); },
  ln:(x,p,r)=>'360° ÷ '+qs(x)+' = '+r});
/* nested-spheres: q faces with p corners each meet at a corner; their face angles, each 180 less 360/p degrees, add up */
nl('21·math4.corner',{cite:'the nested-spheres technique',mk:()=>pick([{p:3,w:'three'},{p:4,w:'four'},{p:5,w:'five'},{p:6,w:'six'}]),
  say:(p,x,nm)=>'at one corner of a solid, '+nm+' faces meet, each a regular polygon with '+p.w+' corners; give the sum of the face angles at that corner in degrees (a corner of a solid needs less than 360, or it lies flat)',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>9) return null; const r=Q(n*(180-360/p.p)); return ok_r21math4(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r21math4(Q(n*(180-360/p.p)),[['the outer angle, 360 over the corners, is used for each face',Q(n*360/p.p)],['each face angle is taken as a half turn',Q(180*n)],['one face angle alone is given',Q(180-360/p.p)]]); },
  ln:(x,p,r)=>qs(x)+' × (180 − 360/'+p.p+') = '+r});
/* most-area: a four-cornered panel whose diagonals are square to each other has half their product as its area */
nl('21·math4.panel',{cite:'the most-area technique',mk:()=>({d:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a four-cornered panel has diagonals '+nm+' m and '+p.d+' m long, square to each other; give its area in square metres, two triangles on one diagonal',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(p.d,2)); return ok_r21math4(r)?r:null; },
  w:(x,p)=>W3_r21math4(qm(x,Q(p.d,2)),[['the half is lost, as if it were a rectangle with those sides',qm(x,Q(p.d))],['one triangle only is counted',qm(x,Q(p.d,4))],['the diagonals are added, not multiplied',qd(qa(x,Q(p.d)),Q(2))]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' · '+p.d+' · sin 90° = '+r});
/* model-test: each miss is set against the prediction, the measured value less the predicted, over the predicted */
nl('21·math4.miss',{cite:'the model-test technique',mk:()=>({M:pick([6,8,9,10,12,15,20])}),
  say:(p,x,nm)=>'a model fixed before the data were read predicts '+nm+' for a ratio, and the measurement gives '+p.M+'; give the miss as a share of the prediction',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p>=p.M*x.q) return null; const r=qd(qa(Q(p.M),qm(x,Q(-1))),x); return ok_r21math4(r)?r:null; },
  w:(x,p)=>W3_r21math4(qd(qa(Q(p.M),qm(x,Q(-1))),x),[['the miss is set over the measurement',qd(qa(Q(p.M),qm(x,Q(-1))),Q(p.M))],['the measurement over the prediction is given, not the miss',qd(Q(p.M),x)],['the miss is given as it stands, not as a share',qa(Q(p.M),qm(x,Q(-1)))]]),
  ln:(x,p,r)=>'('+p.M+' − '+qs(x)+') ÷ '+qs(x)+' = '+r});
sd('21·math4.counts','21·math4','corners, faces and diagonals',()=>pick([pick([3,4,5,6,8,10,12]),pick([3,4,5]),pick([2,4,5,6])]));
//@st
/* two-circles: a regular three-cornered plate's outer radius to its inner, R cos(π/3) = R/2 */
T('21·math4.inner','21·math4','centimetres','centimetres','the two-circles technique',
  q=>q.v.p>0&&q.v.q>=1&&q.v.p/q.v.q<=600&&q.v.q<=3?{}:null,
  ()=>'that is the outer radius of a regular three-cornered plate, the circle through its corners; the circle touching its sides has the outer radius times the cosine of half a piece’s centre angle, cos(π/3), which is 1/2: find the inner radius in centimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[qd(x,Q(3)),'the angle π/3 is taken as the share 1/3'],[qm(x,Q(2)),'the cosine is put below, turned over'],[qd(x,Q(4)),'the radius is halved twice, once for the half angle']]);
/* nested-spheres: a regular four-faced solid's inner sphere to its outer, three times the radius */
T('21·math4.sphere','21·math4','centimetres','centimetres','the nested-spheres technique',
  q=>q.v.p>0&&q.v.q>=1&&q.v.p/q.v.q<=300&&q.v.q<=4?{}:null,
  ()=>'that is the radius of the ball that touches every face of a regular solid with four faces at the face’s centre; the ball through its corners has three times that radius, whatever the solid’s size: find the outer radius in centimetres',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>[[qd(x,Q(3)),'the ratio is turned over'],[qm(x,Q(4)),'the count of faces is taken as the ratio'],[qm(x,Q(2)),'the outer radius is taken as the inner ball’s width, twice its radius']]);
//@src
S('21·math4.s_plate','21·math4','centimetres','a three-cornered plate',()=>{ const n=pk([10,12,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' marks a regular three-cornered plate on a disc at '+AT()+', its corners on a circle of radius '+n+' cm.'}; });
