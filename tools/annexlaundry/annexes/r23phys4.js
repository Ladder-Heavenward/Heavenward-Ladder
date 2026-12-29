/* 23·phys4 What Shapes Can a Lens Take? (physics, rung 23). Techniques: ball-lens, magnifier, ring-lens, ridge-sheet,
   crossed-cylinder, exact-pair, wet-eye, bright-edge. Numbers from the page: a ball's focus nD/(4(n − 1)) from its centre, n = 1.5
   (4 mm → 3 mm); gain 250/f; ring k ends at √(2k(n − 1)fd), so the rings out to r number r²/(2(n − 1)fd); ridges as thick as nR/(n − 1)
   (0.25 mm → 0.75 mm) and a band of slants w(n − 1)/R a strip (0.4 mm ridges, 4 pictures → 0.2 rad); crossed cylinders adding as arrows
   at twice their axes, C² = C₁² + C₂² + 2C₁C₂ cos 2(θ₁ − θ₂), sphere (C₁ + C₂ − C)/2; the exact pair R/n and nR, the cone's sine divided by
   n; the eye's front (1.336 − 1)/R in air, (1.336 − 1.333)/R in water; things through a mask at about 3/4 of their distance; each oil
   halving the fence. Other balls, radii, rings, cylinders and fences are made-up cases. All techniques linked. */
//@nl
const W_r23phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r23phys4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const F4_r23phys4=v=>v.p/v.q;
const RT_r23phys4=v=>{ if(!v||v.p<0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* magnifier: a lens at the eye gains the reading distance over its focal length */
nl('23·phys4.gain',{cite:'the magnifier technique',mk:()=>({}),
  say:(p,x,nm)=>'a small lens of focal length '+nm+' mm is held at the eye with the thing at its focus, and the reading distance is 250 mm; give the gain, the ratio of the slants',
  f:x=>qpos(x)&&qlt(x,Q(250))?(r=>G_r23phys4(r)?r:null)(qd(Q(250),x)):null,
  w:x=>W_r23phys4(qd(Q(250),x),[['the reading distance is left out',qd(Q(1),x)],['the ratio is put the wrong way up',qd(x,Q(250))],['1 is added, as for a lens held away from the eye',qa(Q(1),qd(Q(250),x))],['the reading distance is taken as 25',qd(Q(25),x)],['the focal length is taken from the diameter of a ball, doubled',qd(Q(125),x)]]),
  ln:(x,p,r)=>'250 ÷ '+qs(x)+' = '+r});
/* ring-lens: the rings of equal depth d out to radius r number r²/(2(n − 1)fd), n = 1.5 */
nl('23·phys4.rings',{cite:'the ring-lens technique',mk:()=>pick([{f:200,d:Q(1,2)},{f:100,d:Q(1,4)},{f:250,d:Q(2,5)},{f:300,d:Q(1,3)}]),
  say:(p,x,nm)=>'a flat sheet of plastic, bend number 1.5, is cut into rings that keep the slope of a lens of focal length '+p.f+' mm, every ring '+String(p.d.p/p.d.q)+' mm deep; ring k ends at √(2k(n − 1)fd): give how many rings it takes to reach '+nm+' mm from the middle, counting a part ring as one',
  f:(x,p)=>{ const r=wh(x); if(!r||r<5||r>200) return null; const k=Math.ceil(F4_r23phys4(qd(Q(r*r),qm(Q(p.f),p.d)))-1e-9); return k>=2&&k<=999?Q(k):null; },
  w:(x,p)=>{ const e=qd(qm(x,x),qm(Q(p.f),p.d)), c=v=>Math.ceil(F4_r23phys4(v)-1e-9), k=c(e); return W_r23phys4(Q(k),[['(n − 1) is left out',c(qd(e,Q(2)))],['the 2 is left out',c(qm(e,Q(2)))],['the radius is not squared',c(qd(x,qm(Q(p.f),p.d)))],['the last part ring is not counted',Math.floor(F4_r23phys4(e)+1e-9)],['the rings are taken as equally wide, each as wide as the first',c(qd(x,RT_r23phys4(qm(Q(p.f),p.d))||Q(1000)))]]); },
  ln:(x,p,r)=>'k = r²/(2(n − 1)fd) = '+qs(x)+'² ÷ ('+p.f+' × '+String(p.d.p/p.d.q)+') = '+qs(qd(qm(x,x),qm(Q(p.f),p.d)))+', so '+r+' rings'});
/* ridge-sheet: the band of slants a picture shows over, w(n − 1)/R with w the ridge's width over N pictures */
nl('23·phys4.band',{cite:'the ridge-sheet technique',mk:()=>pick([{W:Q(2,5),R:Q(1,4)},{W:Q(3,10),R:Q(1,4)},{W:Q(1,2),R:Q(1,4)},{W:Q(3,5),R:Q(1,2)}]),
  say:(p,x,nm)=>'a sheet of ridges '+String(p.W.p/p.W.q)+' mm wide, each of radius '+String(p.R.p/p.R.q)+' mm and bend number 1.5, carries '+nm+' pictures in strips under every ridge; give the band of slants each picture shows over, in radians',
  f:(x,p)=>{ const N=wh(x); if(!N||N<2||N>12) return null; const r=qd(qd(qm(p.W,Q(1,2)),Q(N)),p.R); return G_r23phys4(r)?r:null; },
  w:(x,p)=>{ const r=qd(qd(qm(p.W,Q(1,2)),x),p.R); return W_r23phys4(r,[['(n − 1) is left out',qm(r,Q(2))],['the number of pictures is forgotten, the whole ridge used',qm(r,x)],['n is used for (n − 1)',qm(r,Q(3))]]); },
  ln:(x,p,r)=>'('+String(p.W.p/p.W.q)+' ÷ '+qs(x)+') × 0.5 ÷ '+String(p.R.p/p.R.q)+' = '+r});
/* crossed-cylinder: two cylinders close together add as arrows at twice their axes */
const CY_r23phys4=[{C2:4,a:45,c:Q(0)},{C2:3,a:45,c:Q(0)},{C2:8,a:60,c:Q(-1,2)},{C2:5,a:30,c:Q(1,2)},{C2:3,a:30,c:Q(1,2)},{C2:2,a:90,c:Q(-1)},{C2:12,a:45,c:Q(0)}];
const CC_r23phys4=(x,p)=>RT_r23phys4(qa(qa(qm(x,x),Q(p.C2*p.C2)),qm(qm(Q(2*p.C2),x),p.c)));
nl('23·phys4.cyl',{cite:'the crossed-cylinder technique',mk:()=>pick(CY_r23phys4),
  say:(p,x,nm)=>'two cylinder lenses close together, of '+nm+' and '+p.C2+' dioptres, have their axes '+p.a+'° apart; give the power of the one cylinder they make, adding them as arrows at twice their axis angles',
  f:(x,p)=>{ const C=wh(x); if(!C||C>15) return null; const r=CC_r23phys4(x,p); return r&&G_r23phys4(r)?r:null; },
  w:(x,p)=>{ const C=CC_r23phys4(x,p); return C?W_r23phys4(C,[['the powers are added, as if at the middle angle',qa(x,Q(p.C2))],['the sphere, (C₁ + C₂ − C)/2, is given',qd(qa(qa(x,Q(p.C2)),qn(C)),Q(2))],['the root is not taken',qm(C,C)],['the arrows are set at the axis angles, not twice them',p.a===45?RT_r23phys4(qa(qm(x,x),qa(Q(p.C2*p.C2),qm(x,Q(p.C2))))):null]]):[]; },
  ln:(x,p,r)=>{ const c=CC_r23phys4(x,p); return 'C² = '+qs(x)+'² + '+p.C2+'² + 2 × '+qs(x)+' × '+p.C2+' × cos '+(2*p.a)+'° = '+(c?qs(qm(c,c)):'')+', C = '+r; }});
nl('23·phys4.sphere',{cite:'the crossed-cylinder technique',mk:()=>pick(CY_r23phys4.filter(c=>c.a!==90)),
  say:(p,x,nm)=>'two cylinder lenses close together, of '+nm+' and '+p.C2+' dioptres, have their axes '+p.a+'° apart and make one cylinder on a sphere; give the sphere’s power, (C₁ + C₂ − C)/2',
  f:(x,p)=>{ const C=wh(x); if(!C||C>15) return null; const c=CC_r23phys4(x,p); if(!c) return null; const r=qd(qa(qa(x,Q(p.C2)),qn(c)),Q(2)); return G_r23phys4(r)?r:null; },
  w:(x,p)=>{ const c=CC_r23phys4(x,p); if(!c) return []; const r=qd(qa(qa(x,Q(p.C2)),qn(c)),Q(2)); return W_r23phys4(r,[['the cylinder C is given',c],['the halving is forgotten',qm(r,Q(2))],['the average power of the two is given',qd(qa(x,Q(p.C2)),Q(2))],['the sum of the two is given',qa(x,Q(p.C2))]]); },
  ln:(x,p,r)=>{ const c=CC_r23phys4(x,p); return 'C = '+qs(c)+': ('+qs(x)+' + '+p.C2+' − '+qs(c)+') ÷ 2 = '+r; }});
/* exact-pair: the cone leaving the pair has the sine of its slant divided by n */
nl('23·phys4.cone',{cite:'the exact-pair technique',mk:()=>({n:pick([Q(3,2),Q(2),Q(5,4)]),ns:''}),
  say:(p,x,nm)=>'light leaves the inner point of a ball’s exact pair in a cone whose slant has a sine of '+nm+', inside glass of bend number '+String(p.n.p/p.n.q)+'; give the sine of the slant of the cone that leaves from the outer point',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?(r=>G_r23phys4(r)?r:null)(qd(x,p.n)):null,
  w:(x,p)=>W_r23phys4(qd(x,p.n),[['the sine is multiplied by n',qm(x,p.n)],['the sine is divided by n twice',qd(x,qm(p.n,p.n))],['the cone is taken to leave as wide as it came',x],['the sine is divided by n − 1',qd(x,qa(p.n,Q(-1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+String(p.n.p/p.n.q)+' = '+r});
/* wet-eye: the eye's front dome has power (n₂ − n₁)/R */
nl('23·phys4.eye',{cite:'the wet-eye technique',mk:()=>pick([{m:'air',k:336},{m:'water',k:3}]),
  say:(p,x,nm)=>'the clear dome at the front of an eye has a radius of '+nm+' mm, bend number 1.336 behind it and '+(p.m==='air'?'air, 1, in front':'water, 1.333, in front')+'; give its power in dioptres, (n₂ − n₁)/R with R in metres',
  f:(x,p)=>{ const R=wh(x); return R&&R>=4&&R<=16?(r=>G_r23phys4(r)?r:null)(Q(p.k,R)):null; },
  w:(x,p)=>W_r23phys4(Q(p.k,x.p),[['the bend number in front is left out',Q(p.k===336?1336:1336,x.p)],['the other side is taken as '+(p.k===336?'water':'air'),Q(p.k===336?3:336,x.p)],['the radius is multiplied in, not divided',qd(qm(Q(p.k),x),Q(1000))],['the radius is left in millimetres',Q(p.k,1000*x.p)],['the radius is taken as a diameter',Q(2*p.k,x.p)]]),
  ln:(x,p,r)=>'('+(p.k===336?'1.336 − 1':'1.336 − 1.333')+') ÷ '+qs(x)+' mm = '+r+' D'});
/* bright-edge: each oil between the fence's two ends halves it */
nl('23·phys4.fence',{cite:'the bright-edge technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a grain is fenced between two oils whose bend numbers are '+nm+' thousandths apart, the bright edge moving opposite ways in them; '+p.n+' more oils are tried, each halving the fence: give the fence left, in thousandths',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?(r=>G_r23phys4(r)?r:null)(qd(x,Q(Math.pow(2,p.n)))):null,
  w:(x,p)=>W_r23phys4(qd(x,Q(Math.pow(2,p.n))),[['the first oil is not counted',qd(x,Q(Math.pow(2,p.n-1)))],['one oil too many is counted',qd(x,Q(Math.pow(2,p.n+1)))],['the fence is cut into equal parts, not halved',qd(x,Q(p.n+1))],['the fence is halved only once',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.n===2?'²':p.n===3?'³':'⁴')+' = '+r});
sd('23·phys4.counts','23·phys4','focal lengths, radii and powers',()=>pick([pick([2,3,4,5,8,12]),pick([10,20,30,50]),pick([6,7,8,12]),pick([Q(9,10),Q(3,5),Q(1,2),Q(3,4)])]));
//@st
const SI_r23phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23phys4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23phys4(v);
const V_r23phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r23phys4=v=>v.p/v.q;
/* ball-lens: a ball's diameter to its focal length from the centre, nD/(4(n − 1)) */
const BL_r23phys4=[[Q(3,2),'1.5'],[Q(8,5),'1.6']];
const BF_r23phys4=(x,n)=>qd(qm(n,x),qm(Q(4),qa(n,Q(-1))));
const WB_r23phys4=(x,n)=>{ const f=BF_r23phys4(x,n); return V_r23phys4(f,[[qd(x,Q(2)),'the focus is taken at the radius, half the diameter'],[qm(f,Q(2)),'only one face’s turn is counted'],[qa(f,qd(x,qn(Q(2)))),'the back gap, from the back face, is given'],[qa(f,qd(x,Q(2))),'the distance is taken from the front face']]); };
T('23·phys4.ball','23·phys4','millimetres','millimetres','the ball-lens technique',
  q=>{ if(F_r23phys4(q.v)>50) return null; const c=pk(BL_r23phys4.filter(([n])=>OK_r23phys4(BF_r23phys4(q.v,n))&&WB_r23phys4(q.v,n).length===3)); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is the diameter of a glass ball of bend number '+p.s+' used as a lens; each face turns a ray near its axis by the same amount, so it acts as one thin lens at its centre of focal length nD/(4(n − 1)): find that focal length in millimetres',
  (p,x)=>BF_r23phys4(x,p.n),
  (p,x)=>WB_r23phys4(x,p.n));
/* ridge-sheet: a ridge's radius to the sheet's thickness, nR/(n − 1) with n = 1.5 */
T('23·phys4.thick','23·phys4','millimetres','millimetres','the ridge-sheet technique',
  q=>F_r23phys4(q.v)<=5&&OK_r23phys4(qm(q.v,Q(3)))&&V_r23phys4(qm(q.v,Q(3)),[[qm(q.v,Q(2)),''],[qm(q.v,Q(3,2)),''],[qd(q.v,Q(2)),'']]).length===3?{}:null,
  ()=>'that is the radius of each rod-shaped ridge on a picture sheet of plastic of bend number 1.5, and the sheet is made as thick as the ridges’ focus, nR/(n − 1), so the print sits at it: find the sheet’s thickness in millimetres',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r23phys4(qm(x,Q(3)),[[qm(x,Q(2)),'n is left off the top'],[qm(x,Q(3,2)),'(n − 1) is left off the bottom'],[qd(x,Q(2)),'the radius is multiplied by (n − 1), not divided']]));
/* exact-pair: a ball's radius to the outer point of its exact pair, nR from the centre */
const EP_r23phys4=[[Q(3,2),'1.5'],[Q(8,5),'1.6']];
const WX_r23phys4=(x,n)=>V_r23phys4(qm(x,n),[[qd(x,n),'the inner point, R/n, is given'],[qm(x,qa(n,Q(-1))),'the distance is taken from the face, not the centre'],[qm(x,qm(n,n)),'n is used twice']]);
T('23·phys4.pair','23·phys4','millimetres','millimetres','the exact-pair technique',
  q=>{ if(F_r23phys4(q.v)>50) return null; const c=pk(EP_r23phys4.filter(([n])=>OK_r23phys4(qm(q.v,n))&&WX_r23phys4(q.v,n).length===3)); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is the radius of a glass ball of bend number '+p.s+'; a point inside at R/n from its centre is imaged with no blur at all, for rays of every slant: find in millimetres how far from the centre that image lies',
  (p,x)=>qm(x,p.n),
  (p,x)=>WX_r23phys4(x,p.n));
/* wet-eye: a thing's distance under water to where it seems through a mask, about 3/4 of it */
T('23·phys4.seen','23·phys4','metres','metres','the wet-eye technique',
  q=>F_r23phys4(q.v)<=20&&OK_r23phys4(qm(q.v,Q(3,4)))&&V_r23phys4(qm(q.v,Q(3,4)),[[qm(q.v,Q(4,3)),''],[qd(q.v,Q(4)),''],[q.v,'']]).length===3?{}:null,
  ()=>'that is how far off something is under water, seen through the flat window of a mask that keeps air before the eye; it seems at its distance over the water’s bend number, 1.33, about three quarters as far: find where it seems to be, in metres',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r23phys4(qm(x,Q(3,4)),[[qm(x,Q(4,3)),'the distance is multiplied by the bend number'],[qd(x,Q(4)),'the share it seems nearer by is given'],[x,'a flat window is taken to move nothing']]));
//@src
S('23·phys4.s_ball','23·phys4','millimetres','a glass ball for a lens',()=>{ const n=pk([2,4,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' takes a glass ball from a box of lens balls at '+AT()+': it is '+n+' mm across.'}; });
S('23·phys4.s_pool','23·phys4','metres','something on a pool floor',()=>{ const n=pk([2,4,8,12]), w=pk(WHO); return {v:Q(n),story:w+' swims at '+AT()+' toward a ring lying on the floor of a pool, '+n+' metres away.'}; });
