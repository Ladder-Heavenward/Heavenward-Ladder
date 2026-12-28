/* 18·auto How Do Suspension Links Move a Wheel? (road vehicles, rung 18). Techniques: link, swing-point, lean-point, dive-holding,
   lean-bar. Numbers only from the page: six movements, a link takes one, an A-arm or a strut two; the upper arm falls 1 in 4 toward
   the middle and meets the level lower arm 1,400 mm in, swing length 1500; footprint 750 from the middle, swing point 150 up gives a
   lean point 75 up; 800 kg at 7 m/s² over a 1500 mm track, 280 N through the arms; 8,400 N of braking push, side swing point 300 up
   and 2,000 behind, 1,260 N through the arms; a bar of 40 N per mm at its ends with ratio 0.7; lean rates 35 and 15 sharing 2,500 N,
   1,750 and 750, a difference of 50 mm. Other masses, heights, slopes and rates are cases.
   All techniques linked; the dive share as one product (0.7 × 300/2000 × 2600/550) is not exact with the page's numbers, so the
   dive-holding link stops at the load the arms carry. */
//@nl
const W3_r18auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r18auto=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* link: a carrier's six movements less one for each single rod, or two for each A-arm, one for the steering rod */
nl('18·auto.links',{cite:'the link technique',mk:()=>({a:pick([0,0,1])}),
  say:(p,x,nm)=>p.a?'a wheel’s carrier, free in space, has six movements, and it is held by '+nm+' A-shaped '+(wh(x)===1?'arm':'arms')+' and a steering rod; give the movements left to it':'a wheel’s carrier, free in space, has six movements, and it is held by '+nm+' single '+(wh(x)===1?'rod':'rods')+', each with a swivelling joint at each end; give the movements left to it',
  f:(x,p)=>{ const n=wh(x); if(!n) return null; return p.a?(n<=2?Q(6-2*n-1):null):(n<=5?Q(6-n):null); },
  w:(x,p)=>{ const n=wh(x); return p.a?W3_r18auto(Q(6-2*n-1),[['each A-arm is taken to hold one movement, not two',6-n-1],['the steering rod is left out',6-2*n],['the movements taken are given, not those left',2*n+1],['the steering rod is counted as two, like an arm',6-2*n-2],['each A-arm is counted as one and the steering rod left out',6-n]])
    :W3_r18auto(Q(6-n),[['the rods are counted as the movements left',n],['each rod is taken to hold two movements, like an A-arm',6-2*n],['the carrier is taken to have three movements, the slides only',3-n],['each rod is taken to add a movement',6+n]]); },
  ln:(x,p,r)=>p.a?'6 − 2 × '+qs(x)+' − 1 = '+r:'6 − '+qs(x)+' = '+r});
/* swing-point: the upper arm's line falls 1 in k toward the middle; it meets the level lower arm's line k times the gap further in */
nl('18·auto.meet',{cite:'the swing-point technique',mk:()=>({k:pick([3,4,4,5,6])}),
  say:(p,x,nm)=>'seen from the front, a wheel’s lower arm lies level, and its upper arm’s line falls 1 mm for every '+p.k+' mm toward the car’s middle, starting '+nm+' mm above the lower arm’s line at the carrier; give how far in from that joint, in mm, the two lines meet at the swing point',
  f:(x,p)=>qpos(x)?ok_r18auto(qm(x,Q(p.k))):null,
  w:(x,p)=>W3_r18auto(qm(x,Q(p.k)),[['the gap is divided by the run, not multiplied',qd(x,Q(p.k))],['the gap itself is taken as the distance',x],['the run and the drop are added before multiplying',qm(x,Q(p.k+1))],['the slope is read as 1 in '+(2*p.k),qm(x,Q(2*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* lean-bar: a bar's rate at its ends to its rate felt at the wheel, times the motion ratio squared */
nl('18·auto.bar',{cite:'the lean-bar technique',mk:()=>({r:pick([Q(1,2),Q(2,3),Q(3,4),Q(1,3)])}),
  say:(p,x,nm)=>'a bar across an axle has a rate of '+nm+' newtons per mm at its ends, and its drop links sit at a motion ratio of '+qs(p.r)+' to the wheel; give its rate felt at the wheel, in newtons per mm',
  f:(x,p)=>qpos(x)?ok_r18auto(qm(x,qm(p.r,p.r))):null,
  w:(x,p)=>W3_r18auto(qm(x,qm(p.r,p.r)),[['the motion ratio is counted once, not squared',qm(x,p.r)],['the ratio is divided out, not multiplied in',qd(x,qm(p.r,p.r))],['the bar’s rate at its ends is taken as felt at the wheel',x],['the springs’ halving is applied to the bar too',qm(qd(x,Q(2)),qm(p.r,p.r))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.r)+'² = '+r});
sd('18·auto.counts','18·auto','rods, arm gaps and bar rates',()=>pick([pick([1,2,3,4,5]),pick([50,100,150,200]),pick([24,27,36,40,48,72])]));
//@st
const OK_r18auto=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r18auto=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18auto(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r18auto=(a,b)=>qa(a,qn(b));
/* swing-point: a wheel's rise against the body in mm to how far the top of its tyre moves in, the rise over the swing length */
T('18·auto.tilt','18·auto','millimetres','millimetres','the swing-point technique',
  q=>{ const L=pk([1000,1200,1500,2000,3000].filter(L=>OK_r18auto(qm(q.v,Q(600,L)),'millimetres')&&qf(q.v)<=150)); return L?{L}:null; },
  p=>'that is how far a wheel on two arms rises against the body; it turns about its swing point '+p.L.toLocaleString('en-US')+' mm away, so its top leans inward by the rise over the swing length, and its tyre stands 600 mm tall: find how far the top of the tyre moves in, in millimetres',
  (p,x)=>qm(x,Q(600,p.L)),
  (p,x)=>V_r18auto(qm(x,Q(600,p.L)),'millimetres',[[x,'the top is taken to move in as far as the wheel rises'],[qm(x,Q(p.L,600)),'the lean is turned over, swing length over rise'],[qm(x,Q(1200,p.L)),'the body’s lean from the same rise is counted again'],[qm(x,Q(600,p.L-750)),'the swing length is measured from the car’s middle, not from the wheel']]));
/* lean-point: the swing point's height to the lean point's height, along the line from the footprint through the swing point */
T('18·auto.leanpt','18·auto','millimetres','millimetres','the lean-point technique',
  q=>{ const C=pk([[750,1500],[750,3000],[700,1400],[800,1600],[750,2000],[600,1800],[800,2400]].filter(([w,L])=>OK_r18auto(qm(q.v,Q(w,L)),'millimetres')&&qf(q.v)<=600)); return C?{w:C[0],L:C[1]}:null; },
  p=>'that is the height of a front wheel’s swing point above the road, seen from the front; its tyre’s footprint is '+p.w+' mm from the car’s middle and the swing point is '+p.L.toLocaleString('en-US')+' mm in from the footprint, and the body leans about where the line from the footprint through the swing point crosses the middle: find that lean point’s height in millimetres',
  (p,x)=>qm(x,Q(p.w,p.L)),
  (p,x)=>V_r18auto(qm(x,Q(p.w,p.L)),'millimetres',[[x,'the lean point is taken to be the swing point'],[qm(x,Q(p.L,p.w)),'the slope is turned over'],[qm(x,Q(2*p.w,p.L)),'the whole track is used, not the distance to the middle'],[qm(x,Q(p.L-p.w,p.L)),'the line’s height is read where the swing point’s run is left, not at the middle']]));
/* lean-point: kilograms on an axle to the sideways load move through the arms, mass × sideways acceleration × lean point height ÷ track */
T('18·auto.arms','18·auto','kilograms','newtons','the lean-point technique',
  q=>{ const C=pk([[7,75,1500],[6,100,1500],[8,60,1200],[5,80,1600],[7,50,1400],[6,75,1500]].filter(([a,h,t])=>OK_r18auto(qm(q.v,Q(a*h,t)),'newtons')&&qf(q.v)<=3000&&qf(q.v)>=100)); return C?{a:C[0],h:C[1],t:C[2]}:null; },
  p=>'that is the mass an axle carries in a bend in which the car gains '+p.a+' m/s of sideways speed each second; the balance point is 500 mm up, the lean point '+p.h+' mm up and the track '+p.t.toLocaleString('en-US')+' mm, and the part of the load move from the lean point’s height goes through the arms: find that part in newtons',
  (p,x)=>qm(x,Q(p.a*p.h,p.t)),
  (p,x)=>V_r18auto(qm(x,Q(p.a*p.h,p.t)),'newtons',[[qm(x,Q(p.a*500,p.t)),'the balance point’s height is used, giving the whole load move'],[qm(x,Q(p.a*(500-p.h),p.t)),'the part through the springs is given, not through the arms'],[qm(x,Q(p.a)),'the whole sideways push is given'],[qm(x,Q(2*p.a*p.h,p.t)),'half the track is used']]));
/* dive-holding: the front braking push to the load the tilted arms carry, the push times the side swing point's height over its distance */
T('18·auto.dive','18·auto','newtons','newtons','the dive-holding technique',
  q=>{ const C=pk([[300,2000],[250,2500],[200,1600],[150,1200],[300,2400],[200,2000]].filter(([s,D])=>OK_r18auto(qm(q.v,Q(s,D)),'newtons')&&qf(q.v)<=30000&&qf(q.v)>=1000)); return C?{s:C[0],D:C[1]}:null; },
  p=>'that is the road’s braking push on a car’s front wheels, the brakes bolted to the carriers; seen from the side the arms’ lines meet '+p.D.toLocaleString('en-US')+' mm behind the footprint and '+p.s+' mm up, and lever products about that point give the load the arms carry: find it in newtons',
  (p,x)=>qm(x,Q(p.s,p.D)),
  (p,x)=>V_r18auto(qm(x,Q(p.s,p.D)),'newtons',[[qm(x,Q(p.D,p.s)),'the slope is turned over'],[sub_r18auto(x,qm(x,Q(p.s,p.D))),'the part left to the springs is given'],[qm(x,Q(p.s,2*p.D)),'the lever is taken from the middle of the distance'],[qm(x,Q(p.s+p.D,p.D)),'the height is added to the distance']]));
/* lean-bar: the load move through the springs to the part the front axle takes, in proportion to its lean rate */
T('18·auto.share','18·auto','newtons','newtons','the lean-bar technique',
  q=>{ const C=pk([[35,15],[30,10],[25,15],[20,10],[40,20],[45,15],[24,16]].filter(([f,b])=>OK_r18auto(qm(q.v,Q(f,f+b)),'newtons')&&qf(q.v)<=20000)); return C?{f:C[0],b:C[1]}:null; },
  p=>'that is the load a car moves through its springs in a hard bend; the front axle’s lean rate, springs and bar together, is '+p.f+' newtons per mm and the back’s is '+p.b+', and the axles share the load move in proportion to their lean rates: find the front’s part in newtons',
  (p,x)=>qm(x,Q(p.f,p.f+p.b)),
  (p,x)=>V_r18auto(qm(x,Q(p.f,p.f+p.b)),'newtons',[[qm(x,Q(p.b,p.f+p.b)),'the back’s part is given'],[qd(x,Q(2)),'the move is shared half and half, as with no bar'],[qm(x,Q(p.f,p.b)),'the front rate is put over the back’s, not over both']]));
/* lean-bar: the load move through the springs to the difference in the wheels' heights, over the sum of the lean rates */
T('18·auto.diff','18·auto','newtons','millimetres','the lean-bar technique',
  q=>{ const C=pk([[35,15],[30,10],[25,15],[20,10],[40,20],[30,30],[24,16]].filter(([f,b])=>OK_r18auto(qd(q.v,Q(f+b)),'millimetres')&&qf(q.v)<=10000)); return C?{f:C[0],b:C[1]}:null; },
  p=>'that is the load a car moves through its springs in a hard bend; its axles lean by the same difference between their two wheels’ heights, the front’s lean rate is '+p.f+' newtons per mm and the back’s '+p.b+': find that difference in millimetres',
  (p,x)=>qd(x,Q(p.f+p.b)),
  (p,x)=>V_r18auto(qd(x,Q(p.f+p.b)),'millimetres',[[qd(x,Q(p.f)),'only the front axle is taken to resist the lean'],[qd(x,Q(2*(p.f+p.b))),'the difference is halved again for each side'],[qd(x,Q(p.b)),'only the back axle is taken to resist the lean'],[qm(x,Q(p.f+p.b)),'the load is multiplied by the rates']]));
//@src
S('18·auto.s_axle','18·auto','kilograms','a front axle’s load',()=>{ const n=pk([600,700,750,800,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the front axle of a car at '+AT()+': it carries '+n+' kg.'}; });
S('18·auto.s_brake','18·auto','newtons','the front braking push',()=>{ const n=pk([4800,6000,7200,8400,9600,12000]), w=pk(WHO); return {v:Q(n),story:w+' works out the road’s push on a car’s front wheels in a hard stop at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('18·auto.s_rise','18·auto','millimetres','a wheel rising in a bend',()=>{ const n=pk([20,25,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' measures how far the outside wheel of a car rises against its body in a hard bend at '+AT()+': '+n+' mm.'}; });
