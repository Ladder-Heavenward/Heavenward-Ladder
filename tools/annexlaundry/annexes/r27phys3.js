/* 27·phys3 How Do Matrices Carry Light Through a Lens System? (physics, rung 27). Techniques: ray-grid, bending-plane, opening,
   stretching-lens, three-lens, image-lens, same-time.
   Numbers from the page: two lenses of 30 mm, 20 mm apart, give the grid (1/3, 20; −2/45, 1/3), a focal length of 22.5 mm and a back
   focus 7.5 mm; a 200 mm objective 50 mm wide with a 20 mm eyepiece 220 mm behind it: power 10, the eye 22 mm behind, a beam 5 mm wide;
   a −100 mm lens 50 mm before the focus moves it to 100 mm and stretches by F/(F − x) = 2; crown V = 60 and flint V = 36 for a 10-dioptre
   pair give 25 and −15; a lens at an image between 200 and 20 mm: 1/f = 1/200 + 1/20; d₁ + 1.5 d₂ = 4 + 1.5 × 6 = 13. Other focal
   lengths, gaps and widths are made-up cases.
   No link: the three-lens technique's three-lens solve and the flatness sum need a whole 3 × 3 system with no single number to carry;
   its two-lens part is linked. */
//@nl
const W_r27phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27phys3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ray-grid: two equal thin lenses of focal length f, a gap d = kf apart: power 2/f − d/f², focal length f² ÷ (2f − d) = f ÷ (2 − k) */
nl('27·phys3.pair',{cite:'the ray-grid technique',mk:()=>({k:pick([Q(1,2),Q(2,3),Q(1),Q(1,3),Q(3,2)])}),
  say:(p,x,nm)=>'an eyepiece is two equal thin lenses of focal length '+nm+' mm, set apart by '+(qe(p.k,Q(1))?'one whole focal length':qs(p.k)+' of that focal length')+'; its ray grid’s power is minus the bottom left entry, P₁ + P₂ − dP₁P₂: give its focal length in mm',
  f:(x,p)=>qpos(x)?G_r27phys3(qd(x,qsub(Q(2),p.k))):null,
  w:(x,p)=>W_r27phys3(qd(x,qsub(Q(2),p.k)),[['the gap is left out, as for lenses in contact',qd(x,Q(2))],['the gap’s term is added to the power, not taken off',qd(x,qa(Q(2),p.k))],['the focal lengths are added',qm(x,Q(2))],['the gap is added to one focal length',qm(x,qa(Q(1),p.k))]]),
  ln:(x,p,r)=>'d = '+qs(qm(x,p.k))+', f = '+qs(x)+'² ÷ (2 × '+qs(x)+' − '+qs(qm(x,p.k))+') = '+r});
/* bending-plane: for the same pair the back focus is −A/C = f(f − d) ÷ (2f − d) past the last lens, f(1 − k) ÷ (2 − k) */
nl('27·phys3.back',{cite:'the bending-plane technique',mk:()=>({k:pick([Q(1,2),Q(2,3),Q(1,3),Q(1,4)])}),
  say:(p,x,nm)=>'two equal thin lenses of focal length '+nm+' mm stand '+qs(p.k)+' of that focal length apart; their ray grid has A = 1 − d/f and C = −(2/f − d/f²): give the back focus, −A/C, in mm past the last lens',
  f:(x,p)=>qpos(x)?G_r27phys3(qd(qm(x,qsub(Q(1),p.k)),qsub(Q(2),p.k))):null,
  w:(x,p)=>W_r27phys3(qd(qm(x,qsub(Q(1),p.k)),qsub(Q(2),p.k)),[['the focal length is taken as measured from the last lens',qd(x,qsub(Q(2),p.k))],['the gap is left out of the bottom',qd(qm(x,qsub(Q(1),p.k)),Q(2))],['A is put below, not above',qd(x,qm(qsub(Q(1),p.k),qsub(Q(2),p.k)))],['the gap is taken off the focal length, as for one lens',qm(x,qsub(Q(1),p.k))]]),
  ln:(x,p,r)=>'d = '+qs(qm(x,p.k))+': '+qs(x)+'('+qs(x)+' − '+qs(qm(x,p.k))+') ÷ (2 × '+qs(x)+' − '+qs(qm(x,p.k))+') = '+r});
/* opening: a focus-free telescope's eye sits where the eyepiece images the objective, v = fₑ(fₒ + fₑ) ÷ fₒ */
nl('27·phys3.eye',{cite:'the opening technique',mk:()=>({e:pick([10,20,25,40])}),
  say:(p,x,nm)=>'a telescope has an objective of focal length '+nm+' mm and an eyepiece of '+p.e+' mm, the two focal lengths apart, so the objective is the light rim; give how far behind the eyepiece the eye belongs, where the eyepiece images the objective, in mm',
  f:(x,p)=>qpos(x)?G_r27phys3(qd(qm(Q(p.e),qa(x,Q(p.e))),x)):null,
  w:(x,p)=>W_r27phys3(qd(qm(Q(p.e),qa(x,Q(p.e))),x),[['the eye is put at the eyepiece’s focus',Q(p.e)],['the eye is put a whole tube length behind the eyepiece',qa(x,Q(p.e))],['the lens equation’s two terms are added, not taken one from the other',qd(qm(Q(p.e),qa(x,Q(p.e))),qa(x,Q(2*p.e)))],['the eyepiece’s focal length is divided by the power',qd(Q(p.e*p.e),x)]]),
  ln:(x,p,r)=>'1/v = 1/'+p.e+' − 1/('+qs(x)+' + '+p.e+'), v = '+r});
/* three-lens: a pair in contact of total power P with crown V = 60 and flint V = 36 needs the crown at 60P ÷ 24 */
nl('27·phys3.achro',{cite:'the three-lens technique',mk:()=>({}),
  say:(p,x,nm)=>'a pair of thin lenses in contact must have a total power of '+nm+' dioptres and cancel colour, P₁/60 + P₂/36 = 0, crown glass first and flint second; give the crown lens’s power in dioptres',
  f:x=>qpos(x)?G_r27phys3(qm(x,Q(5,2))):null,
  w:x=>W_r27phys3(qm(x,Q(5,2)),[['the power is shared evenly',qd(x,Q(2))],['the flint lens’s size is given',qm(x,Q(3,2))],['the colour figures are added below, not taken one from the other',qm(x,Q(5,8))],['the colour condition is dropped and the whole power given to the crown',x]]),
  ln:(x,p,r)=>'P₂ = −36/60 P₁, so P₁(1 − 3/5) = '+qs(x)+', P₁ = '+r});
/* image-lens: a lens at an image that images the lens before (a mm) onto the lens after (b mm): 1/f = 1/a + 1/b */
nl('27·phys3.field',{cite:'the image-lens technique',mk:()=>({b:pick([20,30,40,60])}),
  say:(p,x,nm)=>'a lens set right at an image inside a tube must image the lens '+nm+' mm before it onto the lens '+p.b+' mm after it; give its focal length in mm',
  f:(x,p)=>qpos(x)?G_r27phys3(qd(qm(x,Q(p.b)),qa(x,Q(p.b)))):null,
  w:(x,p)=>W_r27phys3(qd(qm(x,Q(p.b)),qa(x,Q(p.b))),[['the distances are added',qa(x,Q(p.b))],['the distances are averaged',qd(qa(x,Q(p.b)),Q(2))],['one over the focal length is given',qd(qa(x,Q(p.b)),qm(x,Q(p.b)))],['the nearer distance is taken',Q(Math.min(qf(x),p.b))]]),
  ln:(x,p,r)=>'1/f = 1/'+qs(x)+' + 1/'+p.b+', f = '+r});
/* stretching-lens: a spreading lens of focal length −F placed x before the focus moves it to Fx ÷ (F − x) behind itself */
nl('27·phys3.shift',{cite:'the stretching-lens technique',mk:()=>({x:pick([20,25,30,40,50])}),
  say:(p,x,nm)=>'a spreading lens of focal length −'+nm+' mm is slipped into a telescope’s light cone '+p.x+' mm before the focus; give how far behind the new lens the focus now lies, in mm',
  f:(x,p)=>qpos(x)&&qlt(Q(p.x),x)?G_r27phys3(qd(qm(x,Q(p.x)),qsub(x,Q(p.x)))):null,
  w:(x,p)=>W_r27phys3(qd(qm(x,Q(p.x)),qsub(x,Q(p.x))),[['the focus is taken as unmoved',Q(p.x)],['the lens’s own focal length is given',x],['the two terms of the lens equation are added',qd(qm(x,Q(p.x)),qa(x,Q(p.x)))],['the stretch is given, not the distance',qd(x,qsub(x,Q(p.x)))]]),
  ln:(x,p,r)=>'1/v = −1/'+qs(x)+' + 1/'+p.x+', v = '+r});
/* same-time: the time of a path is d₁ + 1.5 d₂ over the speed in air; the constant of a same-time surface */
nl('27·phys3.time',{cite:'the same-time technique',mk:()=>({d:pick([2,4,6,8,10])}),
  say:(p,x,nm)=>'a ray runs '+nm+' mm in air to a glass surface and then '+p.d+' mm inside glass of bend number 1.5; give the surface’s constant d₁ + 1.5 d₂, in mm',
  f:(x,p)=>qpos(x)?G_r27phys3(qa(x,qm(Q(p.d),Q(3,2)))):null,
  w:(x,p)=>W_r27phys3(qa(x,qm(Q(p.d),Q(3,2))),[['the slowing in glass is forgotten',qa(x,Q(p.d))],['the 1.5 is put on the air path',qa(qm(x,Q(3,2)),Q(p.d))],['the whole path is multiplied by 1.5',qm(qa(x,Q(p.d)),Q(3,2))],['the glass path is divided by 1.5',qa(x,qd(Q(p.d),Q(3,2)))]]),
  ln:(x,p,r)=>qs(x)+' + 1.5 × '+p.d+' = '+r});
sd('27·phys3.counts','27·phys3','focal lengths, powers and paths',()=>pick([pick([30,40,50,60,100,200]),pick([4,6,8,10,12]),pick([60,100,150,200])]));
//@st
const SI_r27phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27phys3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27phys3(v)&&qf(v)<=99999;
const V_r27phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stretching-lens: a telescope's focal length to its stretched focal length, F ÷ (F − x) for a −F lens x before the focus */
T('27·phys3.stretch','27·phys3','millimetres','millimetres','the stretching-lens technique',
  q=>{ const c=pk([[100,50],[100,75],[60,40],[100,20],[90,60],[120,40]].filter(([F,x])=>OK_r27phys3(qm(q.v,Q(F,F-x))))); return c?{F:c[0],x:c[1]}:null; },
  p=>'that is the focal length of a telescope; a spreading lens of focal length −'+p.F+' mm is slipped into its light cone '+p.x+' mm before the focus, which stretches the focal length by F/(F − x): find the stretched focal length in millimetres',
  (p,x)=>qm(x,Q(p.F,p.F-p.x)),
  (p,x)=>V_r27phys3(qm(x,Q(p.F,p.F-p.x)),[[qm(x,Q(p.F-p.x,p.F)),'the stretch is turned upside down'],[qm(x,Q(p.F,p.x)),'the stretch is taken as F over x'],[qm(x,Q(p.F+p.x,p.F)),'the lens is taken as gathering, not spreading'],[x,'the lens is taken to stretch nothing']]));
/* opening: millimetres of beam width into a focus-free telescope to the width of the beam that leaves, the width over the power */
T('27·phys3.exit','27·phys3','millimetres','millimetres','the opening technique',
  q=>{ const k=pk([4,5,8,10,12,20,25].filter(k=>qf(q.v)<=400&&OK_r27phys3(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the width of the beam a focus-free telescope of power '+p.k+' takes in; the kept product of height and slant never changes, so the beam that leaves is narrower by the power: find its width in millimetres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r27phys3(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the beam is widened by the power'],[x,'the beam is taken to keep its width'],[qd(x,Q(p.k*p.k)),'the beam is narrowed by the power squared, as light per area falls'],[qd(x,Q(2*p.k)),'the width is halved as well, as for a radius']]));
//@src
S('27·phys3.s_scope','27·phys3','millimetres','a telescope’s focal length',()=>{ const n=pk([500,600,800,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets up a telescope at '+AT()+' whose focal length is '+n.toLocaleString('en-US')+' millimetres.'}; });
S('27·phys3.s_obj','27·phys3','millimetres','a telescope’s objective',()=>{ const n=pk([40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' measures the objective of a small telescope at '+AT()+': it is '+n+' millimetres wide.'}; });
