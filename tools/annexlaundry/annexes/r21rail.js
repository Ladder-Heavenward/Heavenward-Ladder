/* 21·rail How Does a Train Take a Curve? (trains, rung 21). Techniques: cone, stiff-wheelbase, meeting-angle, throw, climb-ratio.
   Numbers only from the page: treads coned 0.05, wheel radius 0.45 m, half-spacing 0.75 m, y = r₀a/(λR) (6.75 mm at 1000 m, 22.5 at 300);
   8 mm of flange play; a stiff wheelbase L stands L²/(8R) off (6 m at 150 m: 30 mm; half the wheelbase, a quarter of the offset);
   bogie of 2.5 m at 250 m meets the rail at b/(2R) = 0.005 rad; pivots 16 m apart, car 23 m, R = 200 m: pull-in s²/(8R) = 160 mm,
   swing-out (L² − s²)/(8R); climb ratio (tan δ − μ)/(1 + μ tan δ). Other radii, slopes, loads and friction shares are cases; the flange
   face is given by its tangent, a plain fraction, so the ratio stays exact.
   All techniques linked. */
//@nl
const W_r21rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21rail=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* stiff-wheelbase: a wheelbase k times as long stands k² times as far off the curve */
nl('21·rail.quarter',{cite:'the stiff-wheelbase technique',mk:()=>({}),
  say:(p,x,nm)=>'a stiff wheelbase is made '+nm+' times as long on the same curve; give the factor by which the middle offset of the track from the frame grows',
  f:x=>qpos(x)&&x.p<=12&&x.q<=4&&!qe(x,Q(1))?R_r21rail(qm(x,x)):null,
  w:x=>W_r21rail(qm(x,x),[['the offset is taken to grow as the wheelbase',x],['the factor is doubled, not squared',qm(x,Q(2))],['the offset is taken to grow as the cube',qm(qm(x,x),x)],['the offset is taken to shrink as the wheelbase grows',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'offset ∝ L²: '+qs(x)+'² = '+r});
/* meeting-angle: axles held square in a bogie of wheelbase b meet the rail at b/(2R) radians */
nl('21·rail.attack',{cite:'the meeting-angle technique',mk:()=>({R:pick([100,125,200,250,500])}),
  say:(p,x,nm)=>'a pivoted bogie has its two axles '+nm+' m apart on a curve of radius '+p.R+' m; give the angle at which each axle meets the rail, in thousandths of a radian',
  f:(x,p)=>qpos(x)&&qlt(x,Q(21))?R_r21rail(qm(x,Q(500,p.R))):null,
  w:(x,p)=>W_r21rail(qm(x,Q(500,p.R)),[['the whole angle the chord spans is taken, not half of it',qm(x,Q(1000,p.R))],['the half is taken twice',qm(x,Q(250,p.R))],['the wheelbase is squared, as for an offset',qm(qm(x,x),Q(500,p.R))],['the radius is put over the wheelbase',qd(Q(p.R*1000),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'1000 × b/(2R) = 1000 × '+qs(x)+' ÷ (2 × '+p.R+') = '+r});
/* throw: a car L long on pivots s apart swings out at its ends by (L² − s²)/(8R) */
nl('21·rail.swing',{cite:'the throw technique',mk:()=>({L:pick([20,23,24,26]),R:pick([200,250,500,1000])}),
  say:(p,x,nm)=>'a car '+p.L+' m long rides on bogie pivots '+nm+' m apart round a curve of radius '+p.R+' m; give how far its ends swing out beyond the track’s middle line, in millimetres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.L))&&x.q<=2?R_r21rail(qm(qa(Q(p.L*p.L),qn(qm(x,x))),Q(125,p.R))):null,
  w:(x,p)=>W_r21rail(qm(qa(Q(p.L*p.L),qn(qm(x,x))),Q(125,p.R)),[['the middle pull-in is not taken away: L²/(8R)',Q(125*p.L*p.L,p.R)],['the middle pull-in is given instead',qm(qm(x,x),Q(125,p.R))],['the pull-in is added, not taken away',qm(qa(Q(p.L*p.L),qm(x,x)),Q(125,p.R))],['the 8 below the line is taken as 2',qm(qa(Q(p.L*p.L),qn(qm(x,x))),Q(500,p.R))]]),
  ln:(x,p,r)=>'1000 × ('+p.L+'² − '+qs(x)+'²) ÷ (8 × '+p.R+') = '+r});
sd('21·rail.lengths','21·rail','wheelbases and pivot spacings, in metres',()=>pick([2,Q(5,2),3,4,5,6,10,12,14,16,18]));
//@st
const F_r21rail=a=>a.p/a.q, sub_r21rail=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21rail=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21rail(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cone: metres of curve radius to millimetres of side shift, y = r₀a/(λR) */
const CO_r21rail=[[Q(9,20),'0.45',Q(1,20),'0.05'],[Q(1,2),'0.5',Q(1,20),'0.05'],[Q(9,20),'0.45',Q(1,40),'0.025'],[Q(2,5),'0.4',Q(1,20),'0.05']];
T('21·rail.shift','21·rail','metres','millimetres','the cone technique',
  (q,c)=>{ const R=F_r21rail(q.v); if(R<100||R>5000) return null; const k=pk(CO_r21rail.filter(a=>{ const v=qd(qm(a[0],Q(750)),qm(a[2],q.v)); return OK_r21rail(v)&&F_r21rail(v)<=150; })); return k?{r:k[0],rs:k[1],l:k[2],ls:k[3]}:null; },
  p=>'that is the radius of a curve, and a wheelset whose treads are cones of slope '+p.ls+', '+p.rs+' m in radius at the middle, with its contact points 1.5 m apart, rolls round it with no slip when shifted sideways by r₀a/(λR), a being half that spacing: find the side shift in millimetres',
  (p,x)=>qd(qm(p.r,Q(750)),qm(p.l,x)),
  (p,x)=>V_r21rail(qd(qm(p.r,Q(750)),qm(p.l,x)),[[qd(qm(p.r,Q(1500)),qm(p.l,x)),'the whole spacing of the contact points is used for a'],[qd(Q(750),qm(p.l,x)),'the wheel’s radius is left out'],[qd(qm(p.r,Q(750)),x),'the cone slope is left out'],[qm(qd(qm(p.r,Q(750)),x),p.l),'the cone slope is multiplied, not divided']]));
/* stiff-wheelbase: metres of stiff wheelbase to millimetres of middle offset, L²/(8R) */
T('21·rail.offset','21·rail','metres','millimetres','the stiff-wheelbase technique',
  (q,c)=>{ const L=F_r21rail(q.v); if(L<1||L>15) return null; const R=pk([80,100,120,150,160,200,250,300,400,500,600,800,1000].filter(R=>{ const v=qm(qm(q.v,q.v),Q(125,R)); return OK_r21rail(v)&&F_r21rail(v)<=200; })); return R?{R}:null; },
  p=>'that is the stiff wheelbase of an engine, the distance between the outer axles held in one frame, on a curve of radius '+p.R+' m; the frame is a chord of the curve, and the track at its middle stands off it by about L²/(8R): find that offset in millimetres',
  (p,x)=>qm(qm(x,x),Q(125,p.R)),
  (p,x)=>V_r21rail(qm(qm(x,x),Q(125,p.R)),[[qm(x,Q(125,p.R)),'the wheelbase is not squared'],[qm(qm(x,x),Q(1000,p.R)),'the 8 below the line is left out'],[qm(qm(x,x),Q(125,4*p.R)),'half the wheelbase is taken as the chord'],[qm(qm(x,x),Q(250,p.R)),'the offset is counted on both sides of the frame']]));
/* stiff-wheelbase: millimetres of middle offset to millimetres of side play the middle axle needs, less its flange play */
T('21·rail.sideplay','21·rail','millimetres','millimetres','the stiff-wheelbase technique',
  q=>{ const s=F_r21rail(q.v); if(s>200) return null; const fp=pk([4,6,8].filter(f=>s>f+1&&OK_r21rail(sub_r21rail(q.v,Q(f))))); return fp?{fp}:null; },
  p=>'that is how far the track at the middle of a stiff frame of axles stands off the frame on a curve, and the middle axle’s flanges allow '+p.fp+' mm of play: find the side play its bearings must give, in millimetres',
  (p,x)=>sub_r21rail(x,Q(p.fp)),
  (p,x)=>V_r21rail(sub_r21rail(x,Q(p.fp)),[[qa(x,Q(p.fp)),'the flange play is added, not taken away'],[x,'the flange play is forgotten'],[sub_r21rail(x,Q(2*p.fp)),'the flange play is counted twice'],[Q(p.fp),'the flange play is taken as the side play']]),{par:1});
/* throw: metres between bogie pivots to millimetres of middle pull-in, s²/(8R) */
T('21·rail.pullin','21·rail','metres','millimetres','the throw technique',
  (q,c)=>{ const s=F_r21rail(q.v); if(s<2||s>40) return null; const R=pk([50,80,100,120,150,160,200,250,300,400,500,600,800,1000,1250,1500,2000].filter(R=>{ const v=qm(qm(q.v,q.v),Q(125,R)); return OK_r21rail(v)&&F_r21rail(v)<=600; })); return R?{R}:null; },
  p=>'that is the spacing of the bogie pivots of a long car on a curve of radius '+p.R+' m; the pivots follow the track’s middle line, so the car’s centre line is a chord between them and its middle stands inside the track by about s²/(8R): find that middle pull-in in millimetres',
  (p,x)=>qm(qm(x,x),Q(125,p.R)),
  (p,x)=>V_r21rail(qm(qm(x,x),Q(125,p.R)),[[qm(x,Q(125,p.R)),'the spacing is not squared'],[qm(qm(x,x),Q(500,p.R)),'the 8 below the line is taken as 2'],[qm(qm(x,x),Q(250,p.R)),'the pull-in is counted on both sides'],[qm(qm(x,x),Q(125,4*p.R)),'half the spacing is taken as the chord']]));
/* climb-ratio: kilonewtons of downward wheel load to kilonewtons of sideways push at which the flange climbs */
const CL_r21rail=[[Q(2),'2',Q(1,2),'0.5'],[Q(3),'3',Q(1,3),'one third'],[Q(4,3),'4/3',Q(1,2),'0.5'],[Q(3),'3',Q(1,4),'0.25']];
T('21·rail.climb','21·rail','kilonewtons','kilonewtons','the climb-ratio technique',
  q=>{ const L=F_r21rail(q.v); if(L<1||L>1000) return null; const k=pk(CL_r21rail.filter(a=>OK_r21rail(qm(q.v,qd(qa(a[0],qn(a[2])),qa(Q(1),qm(a[2],a[0]))))))); return k?{t:k[0],ts:k[1],m:k[2],ms:k[3]}:null; },
  p=>'that is the downward load on a wheel whose flange leans on the rail’s corner, on a face whose slope has tangent '+p.ts+', with a friction share of '+p.ms+'; the flange starts to climb when the sideways push over the load passes (tan δ − μ)/(1 + μ tan δ): find that sideways push in kilonewtons',
  (p,x)=>qm(x,qd(qa(p.t,qn(p.m)),qa(Q(1),qm(p.m,p.t)))),
  (p,x)=>V_r21rail(qm(x,qd(qa(p.t,qn(p.m)),qa(Q(1),qm(p.m,p.t)))),[[qm(x,p.t),'the friction is left out: the tangent alone'],[qm(x,qa(p.t,qn(p.m))),'the line below, 1 + μ tan δ, is forgotten'],[qd(x,qd(qa(p.t,qn(p.m)),qa(Q(1),qm(p.m,p.t)))),'the ratio is turned upside down'],[qm(x,qd(qa(p.t,p.m),qa(Q(1),qm(p.m,p.t)))),'friction is taken to hold the flange down, so μ is added on top']]));
//@src
S('21·rail.s_curve','21·rail','metres','a curve on a track plan',()=>{ const n=pk([150,200,250,300,500,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the radius of a curve off a track plan at '+AT()+': '+n.toLocaleString('en-US')+' m.'}; });
S('21·rail.s_base','21·rail','metres','an engine’s stiff frame',()=>{ const n=pk([3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures an old engine at '+AT()+': the outer axles of its stiff frame are '+n+' m apart.'}; });
S('21·rail.s_load','21·rail','kilonewtons','a wheel’s load',()=>{ const n=pk([40,60,80,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads a measuring wheelset at '+AT()+': the wheel presses down on the rail with '+n+' kilonewtons.'}; });
