/* 29·comp How Does a Screen Shade a World It Draws? (computing, rung 29). Techniques: outline, hiding-count, shadow-store,
   swept-wall, openness, distance-step, fog-ray, ball-picture, two-picture, steered-walk.
   Numbers from the page: hiding counts change by one up or one down at each outline; a ball's distance |p − c| − a, a step by that
   distance, never twice it; C ← C + (1 − A)αc and A ← A + (1 − A)α, see-through share 1 − A the running product of 1 − α
   (0.5 and 0.5 leave 1/4); the angle-ruled flattening draws a point at kθ from the middle; slit gap pD/e and depth De/(e − s)
   (e = 65 mm; D = 600, s = 13 gives 750 mm); heading turned ℓ/r over a walk ℓ, r = 22 m; real turn = screen turn/g (g = 1.5 turns a
   half turn on screen into 120°). Viewer distances 390, 520 and 650 mm (whole multiples of 65), bends other than 22 m, flattening
   scales, openness shares and opacities are cases.
   No link: the outline and shadow-store tests give yes or no, not an amount; the openness share needs many rays' cosines;
   the slit pitch 2pD/(D + g) needs more figures than a card shows. */
//@nl
const W_r29comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fog-ray: the see-through share after one more sample of opacity α is x(1 − α) */
nl('29·comp.fog',{cite:'the fog-ray technique',mk:()=>({a:pick([Q(1,2),Q(1,4),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a ray stepped front to back through smoke has see-through share '+nm+' so far, and the next sample has opacity '+qs(p.a)+'; give the see-through share after it',
  f:(x,p)=>{ if(!(x.p>0)||x.p>x.q) return null; const r=qm(x,qa(Q(1),qn(p.a))); return r.q<=12?r:null; },
  w:(x,p)=>W_r29comp(qm(x,qa(Q(1),qn(p.a))),[['the sample’s opacity is multiplied in, not one less it',qm(x,p.a)],['the opacity is taken away from the share',qa(x,qn(p.a))],['what stands in front is forgotten',qa(Q(1),qn(p.a))]]),
  ln:(x,p,r)=>'1 − A after = '+qs(x)+' · (1 − '+qs(p.a)+') = '+r});
/* fog-ray: the colour a sample adds is dimmed by the see-through share, x α c */
nl('29·comp.adds',{cite:'the fog-ray technique',mk:()=>{ const s=pick([[Q(1,2),Q(1)],[Q(1,2),Q(1,2)],[Q(1,3),Q(1)],[Q(2,3),Q(1,2)],[Q(1,2),Q(2,3)],[Q(3,4),Q(2,3)],[Q(1,4),Q(1)]]); return {a:s[0],c:s[1]}; },
  say:(p,x,nm)=>'a ray stepped front to back through smoke has see-through share '+nm+' so far, and the next sample has opacity '+qs(p.a)+' and colour '+qs(p.c)+'; give how much colour it adds',
  f:(x,p)=>{ if(!(x.p>0)||x.p>x.q) return null; const r=qm(x,qm(p.a,p.c)); return r.q<=12?r:null; },
  w:(x,p)=>W_r29comp(qm(x,qm(p.a,p.c)),[['the sample is not dimmed by what stands in front',qm(p.a,p.c)],['the colour is left out',qm(x,p.a)],['the opacity is left out',qm(x,p.c)]]),
  ln:(x,p,r)=>'(1 − A)αc = '+qs(x)+' · '+qs(p.a)+' · '+qs(p.c)+' = '+r});
/* distance-step: a point x from a ball's centre steps by x − a */
nl('29·comp.step',{cite:'the distance-step technique',mk:()=>({a:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a ray’s point is '+nm+' units from the centre of the only ball in a scene, of radius '+p.a+'; give the step the ray takes next',
  f:(x,p)=>{ if(!(x.p>p.a*x.q)) return null; const r=qa(x,Q(-p.a)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r29comp(qa(x,Q(-p.a)),[['the step is taken to the centre',x],['the step is doubled, which can jump through the surface',qm(Q(2),qa(x,Q(-p.a)))],['the radius is added',qa(x,Q(p.a))]]),
  ln:(x,p,r)=>'step = |p − c| − a = '+qs(x)+' − '+p.a+' = '+r});
/* hiding-count: one up behind each outline passed, one down out of each */
nl('29·comp.hide',{cite:'the hiding-count technique',mk:()=>({u:pick([1,2,3]),d:pick([0,1,2])}),
  say:(p,x,nm)=>'an edge being walked starts with hiding count '+nm+'; it then passes behind '+p.u+' outline '+(p.u===1?'edge':'edges')+' and comes out from behind '+p.d+'; give its hiding count after',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>12) return null; const r=n+p.u-p.d; return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r29comp(Q(n+p.u-p.d),[['every crossing is counted up',Q(n+p.u+p.d)],['up and down are swapped',Q(n-p.u+p.d)],['the starting count is left out',Q(p.u-p.d)],['only the last crossing is counted',Q(n+(p.d?-1:1))]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.u+' − '+p.d+' = '+r});
sd('29·comp.counts','29·comp','see-through shares, counts and distances',()=>pick([pick([Q(1),Q(1,2),Q(3,4),Q(1,4),Q(2,3)]),pick([1,2,3,4]),pick([6,8,10,13,15])]));
//@st
const F_r29comp=v=>v.p/v.q;
const SI_r29comp=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r29comp(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r29comp=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r29comp(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-picture: a slit grating a gap pD/e in front of pixel columns of width p */
const WG_r29comp=(x,D)=>V_r29comp(qm(x,Q(D,65)),[[qm(x,Q(65,D)),'the eye spacing and the distance are swapped'],[qm(x,Q(D)),'the eye spacing is left out'],[qm(x,Q(D,130)),'the eye spacing is doubled, as if from one eye to the middle and back']]);
T('29·comp.gap','29·comp','millimetres','millimetres','the two-picture technique',
  (q,c)=>{ const v=F_r29comp(q.v); if(v<=0||v>2) return null; const D=pk([390,520,650].filter(D=>SI_r29comp(qm(q.v,Q(D,65)))&&WG_r29comp(q.v,D).length===3)); return D?{D}:null; },
  p=>'that is the width of each pixel column on a screen whose columns alternate between the eyes, seen from '+p.D+' mm by eyes 65 mm apart; a slit grating sits a gap pD/e in front: find that gap, in millimetres',
  (p,x)=>qm(x,Q(p.D,65)),
  (p,x)=>WG_r29comp(x,p.D));
/* two-picture: a point drawn with eye offset s appears at depth De/(e − s) */
T('29·comp.depth','29·comp','millimetres','millimetres','the two-picture technique',
  (q,c)=>{ const v=F_r29comp(q.v); if(v<=0||v>=60) return null; const D=pk([390,520,600,650].filter(D=>{ const r=qd(Q(D*65),qa(Q(65),qn(q.v))); return SI_r29comp(r)&&V_r29comp(r,[[qd(Q(D*65),qa(Q(65),q.v)),''],[qd(qm(Q(D),qa(Q(65),qn(q.v))),Q(65)),''],[qa(Q(D),q.v),''],[qd(Q(D*65),q.v),'']]).length===3; })); return D?{D}:null; },
  p=>'that is the eye offset of a point drawn on a screen '+p.D+' mm from a viewer whose eyes are 65 mm apart, the right eye’s drawing that far right of the left eye’s; the two lines of sight meet at depth De/(e − s): find how far from the eyes the point appears, in millimetres',
  (p,x)=>qd(Q(p.D*65),qa(Q(65),qn(x))),
  (p,x)=>V_r29comp(qd(Q(p.D*65),qa(Q(65),qn(x))),[[qd(Q(p.D*65),qa(Q(65),x)),'the offset is added, which puts the point in front of the screen'],[qd(qm(Q(p.D),qa(Q(65),qn(x))),Q(65)),'the fraction is turned upside down'],[qa(Q(p.D),x),'the offset is added to the screen’s distance'],[qd(Q(p.D*65),x),'the offset alone is put below']]));
/* steered-walk: a walk of l metres on a circle of radius r turns the heading by l/r radians */
const WB_r29comp=(x,r)=>V_r29comp(qd(x,Q(r)),[[qm(x,Q(r)),'the walk is multiplied by the radius'],[qd(x,Q(2*r)),'the room’s width 2r is used'],[qd(qm(x,Q(2)),Q(r)),'the heading is taken to turn twice the bend']]);
T('29·comp.bend','29·comp','metres','radians','the steered-walk technique',
  q=>{ const v=F_r29comp(q.v); if(v<=0||v>500) return null; const r=pk([22,20,25,10].filter(r=>SI_r29comp(qd(q.v,Q(r)))&&WB_r29comp(q.v,r).length===3)); return r?{r}:null; },
  p=>'that is how far a walker in a headset walks straight in the picture while the scene is turned so that in the room the path is a circle of radius '+p.r+' m, a bend of 1/'+p.r+' a metre: find how far the heading turns, in radians',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>WB_r29comp(x,p.r));
/* steered-walk: the scene turns g times as far as the head, so the real turn is the screen turn over g */
const WT_r29comp=(x,g)=>V_r29comp(qd(x,g),[[qm(x,g),'the gain is multiplied in, not divided out'],[x,'the screen turn is taken as the real turn'],[qm(x,qa(g,Q(-1))),'only the extra the gain adds is given']]);
T('29·comp.turn','29·comp','degrees of angle','degrees of angle','the steered-walk technique',
  q=>{ const v=F_r29comp(q.v); if(v<=0||v>720) return null; const g=pk([Q(3,2),Q(5,4),Q(2),Q(6,5),Q(4,3)].filter(g=>SI_r29comp(qd(q.v,g))&&WT_r29comp(q.v,g).length===3)); return g?{g}:null; },
  p=>'that is how far a walker in a headset turns on the screen, with a turn gain of '+qs(p.g)+', the scene turning that many times as far as the head: find how far the head really turns, in degrees',
  (p,x)=>qd(x,p.g),
  (p,x)=>WT_r29comp(x,p.g));
/* ball-picture: the angle-ruled flattening draws a point at angle θ a distance kθ from the middle */
const WF_r29comp=(x,k)=>V_r29comp(qm(x,Q(k)),[[qd(Q(k),x),'the scale is divided by the angle'],[qm(x,Q(k,2)),'the angle is halved, as if from the edge of the view'],[qm(x,Q(2*k)),'the angle is doubled, as if measured across the view'],[qa(x,Q(k)),'the angle is added to the scale']]);
T('29·comp.flat','29·comp','radians','millimetres','the ball-picture technique',
  q=>{ const v=F_r29comp(q.v); if(v<=0||v>10) return null; const k=pk([10,20,50,100,150,200].filter(k=>SI_r29comp(qm(q.v,Q(k)))&&WF_r29comp(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the angle of a point from the view direction, sent onto the ball round the eye; the angle-ruled flattening draws it at k times that angle from the picture’s middle, with k = '+p.k+' mm a radian: find how far from the middle it is drawn, in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>WF_r29comp(x,p.k));
/* openness: the even sky light at a spot is multiplied by its openness A */
const WO_r29comp=(x,a)=>V_r29comp(qm(x,a),[[qd(x,a),'the light is divided by the openness'],[qm(x,qa(Q(1),qn(a))),'the share shut out is used'],[x,'the openness is left out']]);
T('29·comp.open','29·comp','lux','lux','the openness technique',
  q=>{ const v=F_r29comp(q.v); if(v<=0||v>100000) return null; const a=pk([Q(3,4),Q(1,2),Q(2,5),Q(1,4),Q(4,5)].filter(a=>SI_r29comp(qm(q.v,a))&&WO_r29comp(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is the even light a grey sky gives an open floor in a drawn room, and a spot under the sofa has openness '+qs(p.a)+', the cosine-weighted share of its short rays that meet nothing: find the light the spot is drawn with, in lux',
  (p,x)=>qm(x,p.a),
  (p,x)=>WO_r29comp(x,p.a));
//@src
S('29·comp.s_pixel','29·comp','millimetres','a screen’s pixel columns',()=>{ const c=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:c[0],story:w+' measures the pixel columns of a small screen at '+AT()+': each is '+c[1]+' mm wide.'}; });
S('29·comp.s_walk','29·comp','metres','a walk in a headset',()=>{ const n=pk([11,22,33,44,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' walks straight down a drawn hall in a headset at '+AT()+': '+n+' metres.'}; });
