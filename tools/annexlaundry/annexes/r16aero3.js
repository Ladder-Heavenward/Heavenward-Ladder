/* 16·aero3 What Holds a Wing On? (aircraft, rung 16). Techniques: root-bending, bending-flange, rib, twist-box, shell, pressure-hull,
   strap-and-dome. Numbers only from the page: lift falling straight from root to tip, root bending = half-wing lift × span ÷ 3
   (343 kN, 15 m); box 3 m wide and 0.6 m deep, flange squeeze M ÷ h; two webs 0.6 m deep at 250 MPa, t = S ÷ (2hτ); lift 0.6 m ahead
   of the box's middle, wall flow q = T ÷ 2A, skin shear q ÷ t (8 mm); wrinkling load as one over the panel length squared; cabin
   difference 55 kPa, radius 1.95 m, skin 1.6 mm, hoop pr/t; a door 1.9 m by 0.8 m. Other spans, depths, radii, thicknesses and
   door sizes are made-up cases.
   No link: the shell technique (its bending sum π r³ t needs π and rung 21's sum round the ring); the straps and domes (no amount
   computed beyond the door's push, which is linked under the strap-and-dome technique). */
//@st
const SI_r16aero3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const NP_r16aero3=['kilonewton metres of bending','kilonewton metres of turning'];
const OK_r16aero3=(v,u)=>nice(v)&&(NP_r16aero3.includes(u)||SI_r16aero3(v));
const V_r16aero3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16aero3(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16aero3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16aero3=a=>a.p/a.q;
SING['kilonewton metres of bending']='kilonewton metre of bending';
SING['kilonewtons a metre of wall']='kilonewton a metre of wall';
/* root-bending: kilonewtons of lift on one wing to the root bending, the lift acting a third of the way out */
T('16·aero3.root','16·aero3','kilonewtons','kilonewton metres of bending','the root-bending technique',
  q=>{ if(F_r16aero3(q.v)>3000) return null; const b=pk([15,12,18,9,21,6].filter(b=>OK_r16aero3(qm(q.v,Q(b,3)),'kilonewton metres of bending'))); return b?{b}:null; },
  p=>'that is the lift on one wing of a plane, the shear at its root, with the lift per metre falling in a straight line from the root to nothing at the tip '+p.b+' m out; the bending at the root is the area under the shear, which puts the lift a third of the way out: find the root bending in kilonewton metres',
  (p,x)=>qm(x,Q(p.b,3)),
  (p,x)=>V_r16aero3(qm(x,Q(p.b,3)),[[qm(x,Q(p.b)),'the lift is taken to act at the tip'],[qm(x,Q(p.b,2)),'the lift is taken to act halfway out, as if it were even along the span'],[qm(x,Q(p.b,6)),'the 6 of the bending curve is used on the shear at the root']],'kilonewton metres of bending'));
/* bending-flange: kilonewton metres of bending to kilonewtons of squeeze in the top skin, M ÷ h */
T('16·aero3.flange','16·aero3','kilonewton metres of bending','kilonewtons','the bending-flange technique',
  q=>{ if(F_r16aero3(q.v)>20000) return null; const h=pk([Q(3,5),Q(1,2),Q(4,5),Q(2,5),Q(3,4)].filter(h=>OK_r16aero3(qd(q.v,h)))); return h?{h}:null; },
  p=>'that is the bending at a section of a wing box '+D_r16aero3(p.h)+' m deep between its top and bottom skins; the top is squeezed and the bottom stretched, each by the bending over the depth: find the squeeze in the top skin, in kilonewtons',
  (p,x)=>qd(x,p.h),
  (p,x)=>V_r16aero3(qd(x,p.h),[[qm(x,p.h),'the bending is multiplied by the depth'],[qd(x,qm(Q(2),p.h)),'the squeeze is split between the top and bottom skins'],[qd(x,Q(3)),'the box’s width, 3 m, is used for its depth']]));
/* bending-flange: kilonewtons of root shear to the thickness of each of two spar webs, S ÷ (2hτ) in millimetres */
T('16·aero3.web','16·aero3','kilonewtons','millimetres','the bending-flange technique',
  q=>{ if(F_r16aero3(q.v)>20000) return null; const k=pk([[Q(3,5),250],[Q(1,2),250],[Q(4,5),250],[Q(1,2),200],[Q(2,5),250]].filter(([h,t])=>OK_r16aero3(qd(q.v,qm(h,Q(2*t)))))); return k?{h:k[0],t:k[1]}:null; },
  p=>'that is the shear at the root of a wing, carried by two spar webs each '+D_r16aero3(p.h)+' m deep at an allowed shear of '+p.t+' megapascals, and kilonewtons over metres times megapascals give millimetres: find how thick each web must be, in millimetres',
  (p,x)=>qd(x,qm(p.h,Q(2*p.t))),
  (p,x)=>V_r16aero3(qd(x,qm(p.h,Q(2*p.t))),[[qd(x,qm(p.h,Q(p.t))),'one web is taken to carry the whole shear'],[qd(x,Q(2*p.t)),'the web’s depth is left out'],[qm(qd(x,Q(2*p.t)),p.h),'the depth is multiplied, not divided']]));
/* twist-box: kilonewtons of lift acting ahead of the box to the twist it puts on the wing */
T('16·aero3.arm','16·aero3','kilonewtons','kilonewton metres of turning','the twist-box technique',
  q=>{ if(F_r16aero3(q.v)>20000) return null; const a=pk([Q(3,5),Q(1,2),Q(2,5),Q(3,10)].filter(a=>OK_r16aero3(qm(q.v,a),'kilonewton metres of turning'))); return a?{a}:null; },
  p=>'that is the lift on a wing, acting about a quarter of the way back from the nose, '+D_r16aero3(p.a)+' m ahead of the middle of its box, so it twists the wing nose-up as well as bending it: find that twist in kilonewton metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r16aero3(qm(x,p.a),[[qd(x,p.a),'the lift is divided by the distance'],[qm(x,qd(p.a,Q(2))),'only half the distance is taken'],[qm(x,qm(p.a,Q(2))),'the distance is doubled, as if the twist ran round both sides']],'kilonewton metres of turning'));
/* twist-box: kilonewton metres of twist to the flow round the closed wall of the box, T ÷ 2A */
T('16·aero3.flow','16·aero3','kilonewton metres of turning','kilonewtons a metre of wall','the twist-box technique',
  q=>{ if(F_r16aero3(q.v)>20000) return null; const k=pk([[Q(3),Q(3,5)],[Q(2),Q(1,2)],[Q(2),Q(3,5)],[Q(5,2),Q(2,5)],[Q(3,2),Q(1,2)]].filter(([w,d])=>OK_r16aero3(qd(q.v,qm(Q(2),qm(w,d)))))); return k?{w:k[0],d:k[1]}:null; },
  p=>'that is the twist on a wing box '+D_r16aero3(p.w)+' m wide and '+D_r16aero3(p.d)+' m deep, closed by its two skins and two spar webs; the box carries the twist as a flow round its wall, the twist over twice the area inside: find that flow in kilonewtons a metre of wall',
  (p,x)=>qd(x,qm(Q(2),qm(p.w,p.d))),
  (p,x)=>V_r16aero3(qd(x,qm(Q(2),qm(p.w,p.d))),[[qd(x,qm(p.w,p.d)),'the 2 is left out'],[qd(x,qm(Q(2),qa(p.w,p.d))),'the width and depth are added, not multiplied'],[qm(x,qm(Q(2),qm(p.w,p.d))),'the twist is multiplied by twice the area']]));
/* twist-box: kilonewtons a metre of wall flow to megapascals of shear in a skin t mm thick */
T('16·aero3.skin','16·aero3','kilonewtons a metre of wall','megapascals','the twist-box technique',
  q=>{ if(F_r16aero3(q.v)>5000) return null; const t=pk([8,5,4,6,10,3,2].filter(t=>OK_r16aero3(qd(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the flow of twist round the wall of a closed wing box whose skin is '+p.t+' mm thick, and kilonewtons a metre over millimetres give megapascals: find the shear in the skin, in megapascals',
  (p,x)=>qd(x,Q(p.t)),
  (p,x)=>V_r16aero3(qd(x,Q(p.t)),[[qm(x,Q(p.t)),'the flow is multiplied by the thickness'],[qd(x,Q(2*p.t)),'the flow is shared between the two skins'],[qd(x,Q(1000*p.t)),'the kilo is put on the thickness as well']]));
/* rib: kilonewtons a panel takes before wrinkling, with ribs k times closer: times k² */
T('16·aero3.rib','16·aero3','kilonewtons','kilonewtons','the rib technique',
  q=>{ if(F_r16aero3(q.v)>5000) return null; const k=pk([Q(2),Q(3,2),Q(4,3),Q(5,4),Q(3)].filter(k=>OK_r16aero3(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is the squeeze a panel of wing skin and stringers between two ribs takes before it wrinkles; the ribs are set '+qs(p.k)+' times closer together, and the wrinkling load grows as one over the panel’s length squared: find the squeeze the shorter panel takes before wrinkling, in kilonewtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r16aero3(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the load is taken to grow in step with the closeness'],[qd(x,qm(p.k,p.k)),'the shorter panel is taken to wrinkle sooner'],[qm(x,qm(p.k,qm(p.k,p.k))),'the closeness is cubed']]));
/* pressure-hull: kilopascals of cabin difference to megapascals of hoop pull, pr/t with r in metres and t in millimetres */
T('16·aero3.hoop','16·aero3','kilopascals','megapascals','the pressure-hull technique',
  q=>{ if(F_r16aero3(q.v)>200) return null; const k=pk([[Q(39,20),Q(8,5)],[Q(2),Q(8,5)],[Q(2),Q(2)],[Q(3,2),Q(6,5)],[Q(5,2),Q(2)],[Q(3),Q(5,2)],[Q(3,2),Q(1)]].filter(([r,t])=>OK_r16aero3(qm(q.v,qd(r,t))))); return k?{r:k[0],t:k[1]}:null; },
  p=>'that is the difference in pressure across the skin of a pressurised body of radius '+D_r16aero3(p.r)+' m whose skin is '+D_r16aero3(p.t)+' mm thick; the skin is pulled round the body by pr/t, and kilopascals times metres over millimetres give megapascals: find that pull in megapascals',
  (p,x)=>qm(x,qd(p.r,p.t)),
  (p,x)=>V_r16aero3(qm(x,qd(p.r,p.t)),[[qm(x,qd(p.r,qm(Q(2),p.t))),'the pull along the body, half the round pull, is given'],[qm(x,qd(qm(Q(2),p.r),p.t)),'the diameter is used for the radius'],[qm(x,qd(p.t,p.r)),'the radius and thickness are swapped']]));
/* strap-and-dome: kilopascals of cabin difference to the kilonewtons pressing a door outward, the pressure times its area */
T('16·aero3.door','16·aero3','kilopascals','kilonewtons','the strap-and-dome technique',
  q=>{ if(F_r16aero3(q.v)>200) return null; const k=pk([[Q(19,10),Q(4,5)],[Q(2),Q(1)],[Q(3,2),Q(4,5)],[Q(1),Q(3,5)],[Q(6,5),Q(1,2)]].filter(([a,b])=>OK_r16aero3(qm(q.v,qm(a,b))))); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is the difference in pressure across a cabin door '+D_r16aero3(p.a)+' m by '+D_r16aero3(p.b)+' m; the air presses it outward with the pressure times its area, which is why the door is a plug that the pressure seats: find that push in kilonewtons',
  (p,x)=>qm(x,qm(p.a,p.b)),
  (p,x)=>V_r16aero3(qm(x,qm(p.a,p.b)),[[qm(x,qa(p.a,p.b)),'the sides are added, not multiplied'],[qm(x,qd(qm(p.a,p.b),Q(2))),'the push is taken on half the door'],[qd(x,qm(p.a,p.b)),'the pressure is divided by the area']]));
//@src
S('16·aero3.s_lift','16·aero3','kilonewtons','the lift on one wing',()=>{ const n=pk([120,150,200,240,300,360,450,600]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that one wing of a narrow-body jet carries '+n+' kilonewtons of lift in level flight.'}; });
S('16·aero3.s_cabin','16·aero3','kilopascals','a cabin’s pressure difference',()=>{ const n=pk([30,40,45,50,55,60]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a jet holds its cabin '+n+' kilopascals above the air outside at cruise.'}; });
