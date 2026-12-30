/* 29·inde How Does a Line Keep Track of Where a Part Is and Which Way It Faces? (industrial engineering, rung 29). Techniques: pose,
   chain, undo, fixed-camera, wrist-camera.
   Numbers from the page: a hole at (120, 40) on a pallet turned 90° and shifted by (500, 300) sits at (460, 420), since a quarter
   turn carries (p₁, p₂) to (−p₂, p₁); the station turned 180° in the hall, so the pallet's turn there is 270°, turns in a plane
   adding; the robot bolted at (1500, −900), a quarter turn, sees the hall's (1540, −420) at (480, −40), the undoing being
   Rᵀ(p − t), not Rᵀp − t; the camera's marks 200 mm apart show 400 px apart, 0.5 mm a pixel, shift (95, 610) mm.
   Other shifts, turns and mark spacings are made-up cases.
   No link: the wrist-camera technique solves A X = X B for a turn and a shift in space, not a single amount; the six numbers a
   fixture fixes are a fact, not worked from an amount. */
//@st
const SI_r29inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r29inde=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r29inde(v);
const V_r29inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r29inde=(a,b)=>qa(a,qn(b));
const F_r29inde=v=>v.p/v.q;
/* fixed-camera: pixels between two covers to millimetres, by the scale from two marks, robot length over camera length */
const CM_r29inde=[[200,400],[100,400],[300,400],[200,500],[240,300],[150,600]];
const WC_r29inde=(x,c)=>{ const s=Q(c[0],c[1]); return V_r29inde(qm(x,s),[[x,'the camera’s pixels are sent as robot millimetres'],[qd(x,s),'the scale is turned over, pixels a millimetre'],[qa(qm(x,s),Q(95)),'the calibration’s shift is added to a length, as if it were a point']]); };
T('29·inde.cam','29·inde','pixels','millimetres','the fixed-camera technique',
  q=>{ const c=pk(CM_r29inde.filter(c=>OK_r29inde(qm(q.v,Q(c[0],c[1])))&&WC_r29inde(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the distance in the picture between two covers lying on a flat belt, seen by a camera looking square down; two marks the robot set '+p.c[0]+' mm apart showed '+p.c[1]+' pixels apart, and the calibration’s shift is (95, 610) mm: find the distance between the covers in millimetres',
  (p,x)=>qm(x,Q(p.c[0],p.c[1])),
  (p,x)=>WC_r29inde(x,p.c));
/* pose: a point's first number on the pallet to its second number in the station, after a quarter turn and a shift (t₁, t₂) */
const SH_r29inde=[[500,300],[400,250],[600,150],[800,200]];
const WP_r29inde=(x,t)=>V_r29inde(qa(x,Q(t[1])),[[qa(x,Q(t[0])),'the shift’s first number is added, not its second'],[x,'the shift is left out'],[M_r29inde(Q(t[1]),x),'the turn is taken the wrong way, so the first number comes in with its sign changed'],[qa(x,Q(t[0]+t[1])),'both numbers of the shift are added']]);
T('29·inde.carry','29·inde','millimetres','millimetres','the pose technique',
  (q,c)=>{ const t=pk(SH_r29inde.filter(t=>OK_r29inde(qa(q.v,Q(t[1])))&&WP_r29inde(q.v,t).length===3)); return t?{t}:null; },
  p=>'that is the first number of a hole in the pallet’s own frame; the pallet is turned a quarter turn, 90°, in the station, which carries a point (p₁, p₂) to (−p₂, p₁), and then shifted by ('+p.t[0]+', '+p.t[1]+') mm: find the hole’s second number in the station’s frame, in millimetres',
  (p,x)=>qa(x,Q(p.t[1])),
  (p,x)=>WP_r29inde(x,p.t),{par:1});
/* undo: a hole's second number in the hall to its first number seen from a robot bolted at (t₁, t₂), turned a quarter turn:
   Rᵀ(p − t) with Rᵀ carrying (a, b) to (b, −a), so the first robot number is p₂ − t₂ */
const RB_r29inde=[[1500,-900],[400,-300],[300,-100],[600,-200],[500,-400]];
const WU_r29inde=(x,t)=>V_r29inde(M_r29inde(x,Q(t[1])),[[x,'the robot’s shift is left out'],[M_r29inde(x,Q(t[0])),'the pose is undone by Rᵀp − t, the shift not turned back'],[qa(x,Q(t[1])),'the shift is added, not taken off'],[M_r29inde(x,Q(t[0]+t[1])),'both numbers of the shift are taken off']]);
T('29·inde.undo','29·inde','millimetres','millimetres','the undo technique',
  (q,c)=>{ const t=pk(RB_r29inde.filter(t=>OK_r29inde(M_r29inde(q.v,Q(t[1])))&&WU_r29inde(q.v,t).length===3)); return t?{t}:null; },
  p=>'that is the second number of a hole in the hall’s frame; a robot is bolted down at ('+p.t[0].toLocaleString('en-US')+', −'+(-p.t[1])+') mm, turned a quarter turn, and its pose is undone by Rᵀ(p − t), where Rᵀ carries (a, b) to (b, −a): find the hole’s first number as the robot sees it, in millimetres',
  (p,x)=>M_r29inde(x,Q(p.t[1])),
  (p,x)=>WU_r29inde(x,p.t),{par:1});
/* chain: a pallet's turn in its station to its turn in the hall, turns in a plane adding, counted below 360° */
const WT_r29inde=(x,a)=>{ const s=qa(x,Q(a)), r=F_r29inde(s)>=360?M_r29inde(s,Q(360)):s; return V_r29inde(r,[[F_r29inde(x)>a?M_r29inde(x,Q(a)):M_r29inde(Q(a),x),'one turn is taken from the other, not added'],[Q(a),'the station’s turn in the hall is given'],[F_r29inde(s)>=360?s:qa(s,Q(360)),F_r29inde(s)>=360?'the sum is not brought below a whole turn':'a whole turn is added for no reason'],[x,'the station’s turn is left out']]); };
T('29·inde.turn','29·inde','degrees of angle','degrees of angle','the chain technique',
  (q,c)=>{ const v=F_r29inde(q.v); if(!(v>0&&v<360)) return null; const a=pk([90,180,270].filter(a=>{ const s=v+a; return s!==360&&WT_r29inde(q.v,a).length===3; })); return a?{a}:null; },
  p=>'that is the turn of a pallet in its station’s frame; the station is turned '+p.a+'° in the hall’s frame, and turns in a plane add, so the pallet’s turn in the hall is the sum, counted below 360°: find it in degrees',
  (p,x)=>{ const s=qa(x,Q(p.a)); return F_r29inde(s)>=360?M_r29inde(s,Q(360)):s; },
  (p,x)=>WT_r29inde(x,p.a),{par:1});
//@src
S('29·inde.s_turn','29·inde','degrees of angle','a pallet turned on a turntable',()=>{ const n=pk([30,45,60,90,120,135,150]), w=pk(WHO); return {v:Q(n),story:w+' watches a turntable on a pallet line at '+AT()+' turn a pallet '+n+'° in its station.'}; });
S('29·inde.s_cam','29·inde','pixels','a camera over a belt',()=>{ const n=pk([40,80,100,120,200,240,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' reads a camera looking down on a belt of covers at '+AT()+': two covers show '+n+' pixels apart.'}; });
