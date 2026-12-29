/* 23·phys5 How Do You Test and Use a Curved Mirror? (physics, rung 23). Techniques: light-lever, fine-tilt, knife-edge, sun-spot,
   ceiling, edge-ray, grazing, hole-lens. Numbers from the page: a spot moving 2DΔ/b (D = 2 m, b = 10 mm, 400 times); a tip per turn of
   pitch over arm (0.254/25) and a spot 2 × 5000 × that; a parabola's zone crossing at R + r²/(2R); the sphere's step from it
   r⁴/(8R³), the series' second term; the sun's image f/108 wide; the ceiling 1/sin θ in a slice and 1/sin²θ turned, n or n² times that
   in glass, θ = 30° in the trough; the narrowest a beam can go, w₁n₁ sin θ₁/(n₂ sin 90°); a graze below √(2δ); one hole's focus R/(2δ) and
   N holes' R/(2Nδ) (0.2 mm, δ = 2 × 10⁻⁶, 50 holes: 1 m). Other rises, pitches, zones, dishes and hole counts are made-up cases.
   No link: the spot's temperature, a fourth root of C × 1000/σ, and the 1″ autocollimator reading are not exact; the grazing ring's
   annulus needs π. */
//@nl
const W_r23phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r23phys5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r23phys5=v=>{ if(!v||v.p<0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* grazing: X-rays stay out of a surface of bend number 1 − δ at grazes below √(2δ) */
nl('23·phys5.graze',{cite:'the grazing technique',mk:()=>({}),
  say:(p,x,nm)=>'a mirror coating has a bend number for X-rays of 1 − δ, with δ = '+nm+' millionths; give the largest graze, √(2δ), at which X-rays are kept out of it, in thousandths of a radian',
  f:x=>qpos(x)&&qlt(x,Q(500))?(r=>r&&G_r23phys5(r)?r:null)(RT_r23phys5(qm(x,Q(2)))):null,
  w:x=>W_r23phys5(RT_r23phys5(qm(x,Q(2))),[['the square root is not taken',qm(x,Q(2))],['the 2 is left out',RT_r23phys5(x)],['δ itself is taken as the graze',x],['the root of δ is doubled',(r=>r?qm(r,Q(2)):null)(RT_r23phys5(x))],['δ is halved under the root',RT_r23phys5(qd(x,Q(2)))],['the root is doubled',qm(RT_r23phys5(qm(x,Q(2)))||Q(0),Q(2))]]),
  ln:(x,p,r)=>'√(2 × '+qs(x)+') = '+r+' thousandths of a radian'});
/* ceiling: no gathering beats n/sin θ in a slice or n²/sin²θ turned; θ = 30° */
nl('23·phys5.ceil',{cite:'the ceiling technique',mk:()=>pick([{m:'slice'},{m:'turn'}]),
  say:(p,x,nm)=>'light comes in from anywhere within 30° of straight ahead and is gathered inside a stuff of bend number '+nm+'; give the most it can be gathered '+(p.m==='slice'?'in a flat slice, n/sin θ':'by a funnel turned about its axis, n²/sin²θ'),
  f:(x,p)=>qpos(x)&&!qlt(x,Q(1))&&qlt(x,Q(4))?(r=>G_r23phys5(r)?r:null)(p.m==='slice'?qm(x,Q(2)):qm(Q(4),qm(x,x))):null,
  w:(x,p)=>p.m==='slice'?W_r23phys5(qm(x,Q(2)),[['the funnel’s square is used in a slice',qm(Q(4),qm(x,x))],['the bend number is left out',Q(2)],['n is multiplied by the sine, not divided',qd(x,Q(2))]])
    :W_r23phys5(qm(Q(4),qm(x,x)),[['nothing is squared, as in a slice',qm(x,Q(2))],['n is not squared',qm(x,Q(4))],['the bend number is left out',Q(4)],['only one sine is squared',qm(Q(2),qm(x,x))],['n² is multiplied by sin²θ',qd(qm(x,x),Q(4))]]),
  ln:(x,p,r)=>p.m==='slice'?qs(x)+' ÷ sin 30° = '+qs(x)+' × 2 = '+r:qs(x)+'² ÷ sin²30° = '+qs(x)+'² × 4 = '+r});
/* fine-tilt: the tip of a plate a turn of a screw, pitch over arm, in thousandths of a radian */
nl('23·phys5.tip',{cite:'the fine-tilt technique',mk:()=>({c:pick([Q(1,4),Q(1,2),Q(1,5)])}),
  say:(p,x,nm)=>'a mirror plate sits on three balls, one driven by a fine screw of pitch '+String(p.c.p/p.c.q)+' mm, '+nm+' mm from the line through the other two; give the plate’s tip for one turn, in thousandths of a radian',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?(r=>G_r23phys5(r)?r:null)(qd(qm(p.c,Q(1000)),x)):null,
  w:(x,p)=>W_r23phys5(qd(qm(p.c,Q(1000)),x),[['the arm is put over the pitch',qd(x,qm(p.c,Q(1000)))],['the turn of the beam, twice the tip, is given',qd(qm(p.c,Q(2000)),x)],['the tip is left in radians, not thousandths',qd(p.c,x)],['the arm is doubled, as if measured to the far ball',qd(qm(p.c,Q(500)),x)],['the pitch is taken in tenths of a millimetre',qd(qm(p.c,Q(100)),x)]]),
  ln:(x,p,r)=>String(p.c.p/p.c.q)+' ÷ '+qs(x)+' = '+r+' thousandths of a radian'});
sd('23·phys5.counts','23·phys5','deltas, bend numbers and arms',()=>pick([pick([2,8,18,32,50,72]),pick([Q(3,2),Q(4,3),Q(5,4),2]),pick([20,25,50,100])]));
//@st
const SI_r23phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23phys5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23phys5(v);
const V_r23phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r23phys5=v=>v.p/v.q;
/* light-lever: a foot's rise under a mirror stand to the spot's move on a scale, 2DΔ/b */
const LL_r23phys5=[[2000,10],[1000,10],[3000,10],[1000,4],[2000,20],[1500,5]];
const WL_r23phys5=(x,D,b)=>V_r23phys5(qm(x,Q(2*D,b)),[[qm(x,Q(D,b)),'the beam is taken to turn by the mirror’s own turn, not twice it'],[qm(x,Q(4*D,b)),'the doubling is counted twice'],[qm(x,Q(2*D,1000*b)),'the scale’s distance is taken in metres']]);
T('23·phys5.lever','23·phys5','millimetres','millimetres','the light-lever technique',
  q=>{ if(F_r23phys5(q.v)>2) return null; const c=pk(LL_r23phys5.filter(([D,b])=>OK_r23phys5(qm(q.v,Q(2*D,b)))&&WL_r23phys5(q.v,D,b).length===3)); return c?{D:c[0],b:c[1]}:null; },
  p=>'that is how far one foot of a small mirror stand rises, the foot '+p.b+' mm behind the other two, and a thin beam off the mirror lands on a scale '+qs(Q(p.D,1000))+' m away; the mirror tips by the rise over '+p.b+' mm and turns the beam by twice that: find how far the spot moves, in millimetres',
  (p,x)=>qm(x,Q(2*p.D,p.b)),
  (p,x)=>WL_r23phys5(x,p.D,p.b));
/* fine-tilt: a screw's pitch to the spot's move a turn, 2D × pitch over arm */
const FT_r23phys5=[[5000,25],[2000,20],[4000,25],[3000,30],[5000,50],[2000,25]];
const WF_r23phys5=(x,D,a)=>V_r23phys5(qm(x,Q(2*D,a)),[[qm(x,Q(D,a)),'the light lever’s doubling is forgotten'],[qm(x,Q(4*D,a)),'the doubling is counted twice'],[qm(x,Q(2*D,1000*a)),'the wall’s distance is taken in metres'],[qm(x,Q(2*a,D)),'the arm is put over the distance']]);
T('23·phys5.screw','23·phys5','millimetres','millimetres','the fine-tilt technique',
  q=>{ if(F_r23phys5(q.v)>2) return null; const c=pk(FT_r23phys5.filter(([D,a])=>OK_r23phys5(qm(q.v,Q(2*D,a)))&&WF_r23phys5(q.v,D,a).length===3)); return c?{D:c[0],a:c[1]}:null; },
  p=>'that is the pitch of a fine screw that drives one ball of a mirror plate held on a cone, a groove and a flat, '+p.a+' mm from the line through the other two balls; a turn tips the plate by the pitch over that arm, and the beam turns twice that on its way to a wall '+qs(Q(p.D,1000))+' m off: find how far the spot moves a turn, in millimetres',
  (p,x)=>qm(x,Q(2*p.D,p.a)),
  (p,x)=>WF_r23phys5(x,p.D,p.a));
/* knife-edge: a zone's radius to how much farther than R it greys, r²/(2R) */
const KR_r23phys5=[1000,1200,1600,2000,2400];
const WK_r23phys5=(x,R)=>{ const s=qd(qm(x,x),Q(2*R)); return V_r23phys5(s,[[qd(qm(x,x),Q(R)),'the 2 is left out'],[qa(Q(R),s),'the whole distance from the mirror is given, not how much farther'],[qd(x,Q(R)),'the zone’s slope, r/R, is given'],[qd(qm(x,x),Q(4*R)),'the focus, half of R, is taken for the centre of the curve the wrong way']]); };
T('23·phys5.zone','23·phys5','millimetres','millimetres','the knife-edge technique',
  (q,c)=>{ if(F_r23phys5(q.v)>300||F_r23phys5(q.v)<10) return null; const R=pk(KR_r23phys5.filter(R=>OK_r23phys5(qd(qm(q.v,q.v),Q(2*R)))&&WK_r23phys5(q.v,R).length===3)); return R?{R}:null; },
  p=>'that is the radius of a ring of a telescope mirror being shaped as a turned parabola whose curve has radius '+p.R.toLocaleString('en-US')+' mm at its middle; tested with a pinhole and a blade near the centre of the curve, the ring greys evenly r²/(2R) farther out than R: find how much farther, in millimetres',
  (p,x)=>qd(qm(x,x),Q(2*p.R)),
  (p,x)=>WK_r23phys5(x,p.R));
/* knife-edge: a zone's radius to the sphere's step from the parabola there, the series' second term r⁴/(8R³), in micrometres */
const KS_r23phys5=[500,1000,2000,800];
const SS_r23phys5=(x,R)=>qd(qm(qm(qm(x,x),qm(x,x)),Q(1000)),Q(8*R*R*R));
const WS_r23phys5=(x,R)=>{ const s=SS_r23phys5(x,R); return V_r23phys5(s,[[qm(s,Q(4)),'the half of the first term is used again, not an eighth'],[qd(qm(qm(x,x),Q(1000)),Q(2*R)),'the first term, r²/(2R), is given'],[qd(s,Q(1000)),'the answer is left in millimetres'],[qm(s,Q(8)),'the 8 is left out']]); };
T('23·phys5.sphere','23·phys5','millimetres','micrometres','the knife-edge technique',
  (q,c)=>{ if(F_r23phys5(q.v)>300||F_r23phys5(q.v)<10) return null; const R=pk(KS_r23phys5.filter(R=>OK_r23phys5(SS_r23phys5(q.v,R))&&WS_r23phys5(q.v,R).length===3)); return R?{R}:null; },
  p=>'that is the radius of a ring of a mirror whose curve has radius '+p.R.toLocaleString('en-US')+' mm; the binomial series makes a sphere R − √(R² − r²) = r²/(2R) + r⁴/(8R³) + …, so the sphere stands off the parabola there by the second term: find that step in micrometres',
  (p,x)=>SS_r23phys5(x,p.R),
  (p,x)=>WS_r23phys5(x,p.R));
/* sun-spot: a dish's focal length to the width of the sun's image, f/108 */
const WU_r23phys5=x=>V_r23phys5(qd(x,Q(108)),[[qd(x,Q(216)),'the sun’s half-width is used'],[qd(x,Q(54)),'the spread of slants is doubled, as a mirror doubles a tilt'],[qd(qm(x,Q(108)),Q(1000)),'the focal length is multiplied by 108, read in metres'],[qd(x,Q(1080)),'a nought too many is put on the 108']]);
T('23·phys5.spot','23·phys5','millimetres','millimetres','the sun-spot technique',
  q=>F_r23phys5(q.v)<=20000&&OK_r23phys5(qd(q.v,Q(108)))&&WU_r23phys5(q.v).length===3?{}:null,
  ()=>'that is the focal length of a curved dish turned to the sun, which is about as wide as its distance over 108, so its light comes in over slants 1/108 radian wide and the dish puts each slant f times it from the axis: find how wide the sun’s image at the focus is, in millimetres',
  (p,x)=>qd(x,Q(108)),
  (p,x)=>WU_r23phys5(x));
/* ceiling: a beam's width to the narrowest it can be squeezed to, w₁n₁ sin θ₁/n₂ with θ₁ = 30° and n₁ = 1 */
const CN_r23phys5=[[Q(1),'air'],[Q(3,2),'glass of bend number 1.5']];
const WN_r23phys5=(x,n)=>V_r23phys5(qd(x,qm(Q(2),n)),[[qd(x,n),'the sine is left out'],[qd(x,Q(2)),'the bend number at the end is left out'],[qd(qm(x,n),Q(2)),'the bend number is put on top'],[qd(x,qm(Q(4),n)),'the sine is squared, as for a funnel turned about its axis']]);
T('23·phys5.narrow','23·phys5','millimetres','millimetres','the ceiling technique',
  (q,c)=>{ if(F_r23phys5(q.v)>500) return null; const m=pk(CN_r23phys5.filter(([n])=>OK_r23phys5(qd(q.v,qm(Q(2),n)))&&WN_r23phys5(q.v,n).length===3)); return m?{n:m[0],s:m[1]}:null; },
  p=>'that is the width of a beam in air whose rays fan up to 30° either side, in a flat slice; a beam’s width times n times the sine of its half spread can only stay or grow, and at the end it may fan out to 90° inside '+p.s+': find the narrowest it can be squeezed to, in millimetres',
  (p,x)=>qd(x,qm(Q(2),p.n)),
  (p,x)=>WN_r23phys5(x,p.n));
/* edge-ray: a receiver's half-width to the trough's mouth, a′/sin θ with θ = 30° */
T('23·phys5.mouth','23·phys5','millimetres','millimetres','the edge-ray technique',
  (q,c)=>F_r23phys5(q.v)<=500&&OK_r23phys5(qm(q.v,Q(2)))&&V_r23phys5(qm(q.v,Q(2)),[[qd(q.v,Q(2)),''],[qm(q.v,Q(4)),''],[q.v,'']]).length===3?{}:null,
  ()=>'that is the half-width of a strip at the foot of a trough whose walls are built from their edge rays to take in all light within 30° of straight ahead, across it; in a slice its mouth is the strip over the sine of 30°, the ceiling itself: find the mouth’s half-width in millimetres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r23phys5(qm(x,Q(2)),[[qd(x,Q(2)),'the strip is multiplied by the sine, not divided'],[qm(x,Q(4)),'the funnel’s 1/sin²θ is used in a slice'],[x,'the mouth is taken as wide as the strip']]));
/* hole-lens: a hole's radius to the focus of N holes in a row, R/(2Nδ) with δ = 2 × 10⁻⁶, in metres */
const HN_r23phys5=[10,20,25,50,100,40];
const WHL_r23phys5=(x,N)=>V_r23phys5(qm(x,Q(250,N)),[[qm(x,Q(250)),'one hole’s focus is given'],[qm(x,Q(500,N)),'the 2 is left out'],[qm(x,Q(250*N)),'the holes are taken to lengthen the focus'],[qm(x,Q(250000,N)),'the radius is left in millimetres']]);
T('23·phys5.holes','23·phys5','millimetres','metres','the hole-lens technique',
  q=>{ if(F_r23phys5(q.v)>2) return null; const N=pk(HN_r23phys5.filter(N=>OK_r23phys5(qm(q.v,Q(250,N)))&&WHL_r23phys5(q.v,N).length===3)); return N?{N}:null; },
  p=>'that is the radius of the two curved faces of each hollow in a block of light metal, and X-rays have a bend number in it of 1 − δ with δ two millionths; one hollow focuses at R/(2δ) and '+p.N+' in a row add their powers: find the focal length of the row in metres',
  (p,x)=>qm(x,Q(250,p.N)),
  (p,x)=>WHL_r23phys5(x,p.N));
//@src
S('23·phys5.s_rise','23·phys5','millimetres','a rod that grows when warmed',()=>{ const n=pk([Q(1,5),Q(1,4),Q(2,5),Q(1,2),Q(3,4)]), w=pk(WHO); return {v:n,story:w+' warms a brass rod at '+AT()+' and works out that its end rises by '+String(n.p/n.q)+' mm.'}; });
S('23·phys5.s_dish','23·phys5','millimetres','a solar dish',()=>{ const n=pk([540,1080,1620,2160]), w=pk(WHO); return {v:Q(n),story:w+' sets up a curved solar dish at '+AT()+' that gathers sunlight '+n.toLocaleString('en-US')+' mm in front of it.'}; });
