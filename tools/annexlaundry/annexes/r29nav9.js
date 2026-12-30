/* 29·nav9 How Does a Spinning Wheel Hold a Direction? (navigation, rung 29). Techniques: wander, gyrocompass, roll-wheel, boomerang,
   fork-gyro, two-beam.
   Numbers from the page: the earth part of a free gyro's wander, 15.04 sin φ degrees an hour; its travel part, V_E tan φ ÷ 60 degrees
   an hour for V_E in knots; the speed tip, about 1 degree for each 16 knots north at the equator, growing as 1 ÷ cos φ; a disc wheel
   I = ½mr², spin store H = Iω, push on the hull = H times the cradle's tip rate (about a radian a second); the fork's sideways push
   2Ωv for each kilogram; the laser loop's split 4AΩ ÷ (λP).
   Latitudes 30, 45 and 60 degrees are chosen where sin, tan and cos are exact; wheel radii, spin rates, tine speeds, loop sides and
   the 500 nm light are made-up cases.
   No link: the boomerang's circle R = I ÷ (kρ) has no numbers on the page; the 84 minute swing of the gyrocompass needs π and a root. */
//@st
const D1_r29nav9=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29nav9=v=>!!v&&v.p>0&&nice(v)&&D1_r29nav9(v);
const V_r29nav9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29nav9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wander: hours to the degrees a free gyro's axle turns against local north from the earth part alone, 15.04 sin 30° = 7.52 an hour */
const E_r29nav9=x=>[[qm(x,Q(376,25)),'the sine of the latitude is left out, as if the whole earth turn showed'],[qm(x,Q(15,2)),'a day of 24 hours is used for one turn of the earth, giving 15 degrees an hour, not 15.04'],[qm(x,Q(752,25)),'the rate is divided by sin φ instead of multiplied']];
T('29·nav9.earth','29·nav9','hours','degrees of angle','the wander technique',
  q=>{ const r=qm(q.v,Q(188,25)); return OK_r29nav9(r)&&qf(r)<=900&&V_r29nav9(r,E_r29nav9(q.v)).length===3?{}:null; },
  ()=>'that is how long a free gyro, its axle holding its line among the stars, stands still on the ground at latitude 30 degrees with no set weight; only the up part of the earth’s turn shows, 15.04 sin φ degrees an hour, and sin 30° is ½: find how far the axle turns against local north, in degrees',
  (p,x)=>qm(x,Q(188,25)),
  (p,x)=>V_r29nav9(qm(x,Q(188,25)),E_r29nav9(x)));
/* wander: knots east to the travel part of the wander, V_E tan φ ÷ 60 degrees an hour, over a day of flying */
const TR_r29nav9=[[Q(1),'45 degrees, where tan φ is 1'],[Q(3,4),'a latitude near 36.9 degrees, where tan φ is 3/4']];
const TW_r29nav9=(x,t)=>[[qd(qm(x,t),Q(60)),'the rate an hour is given, not turned into a day’s'],[qm(x,t),'the ÷ 60 and the 24 hours are both left off'],[qm(qm(x,t),Q(4,5)),'the part is counted twice, once for the earth and once for the travel'],[qm(x,Q(2,5)),'tan φ is left out']];
T('29·nav9.travel','29·nav9','knots','degrees a day','the wander technique',
  q=>{ const c=pk(TR_r29nav9.filter(([t])=>{ const r=qm(qm(q.v,t),Q(2,5)); return OK_r29nav9(r)&&qf(q.v)<=1200&&V_r29nav9(r,TW_r29nav9(q.v,t)).length===3; })); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the ground speed of an aircraft flying due east at '+p.s+', steering by a free gyro; the travel part of the gyro’s wander is V_E tan φ ÷ 60 degrees an hour for V_E in knots, since a nautical mile is a minute of arc: find that part over a day of 24 hours of such flying, in degrees a day',
  (p,x)=>qm(qm(x,p.t),Q(2,5)),
  (p,x)=>V_r29nav9(qm(qm(x,p.t),Q(2,5)),TW_r29nav9(x,p.t)));
/* gyrocompass: knots north to the speed tip, about 1 degree a 16 knots at the equator and twice that at 60 degrees */
const GW_r29nav9=(x,k)=>k===1?[[qd(x,Q(8)),'the tip at 60 degrees is used at the equator'],[x,'one degree is taken for each knot'],[qd(x,Q(60)),'the speed is divided by 60, as for a gyro’s travel wander']]
  :[[qd(x,Q(16)),'the latitude is left out, as if at the equator'],[qd(x,Q(32)),'cos φ is multiplied instead of divided'],[qd(x,Q(4)),'cos φ is squared']];
T('29·nav9.tip','29·nav9','knots','degrees of angle','the gyrocompass technique',
  q=>{ const k=pk([1,2].filter(k=>{ const r=qd(qm(q.v,Q(k)),Q(16)); return OK_r29nav9(r)&&qf(r)<=10&&V_r29nav9(r,GW_r29nav9(q.v,k)).length===3; })); return k?{k}:null; },
  p=>'that is the speed of a ship steaming due north '+(p.k===1?'at the equator':'at latitude 60 degrees, where cos φ is ½')+', steered by a gyrocompass; moving over the curved earth turns the frame, so the wheel settles off north by δ with tan δ = v_N ÷ (ΩR cos φ), about 1 degree for each 16 knots at the equator for so small an angle: find how far west of true north it settles, in degrees',
  (p,x)=>qd(qm(x,Q(p.k)),Q(16)),
  (p,x)=>V_r29nav9(qd(qm(x,Q(p.k)),Q(16)),GW_r29nav9(x,p.k)));
/* roll-wheel: kilograms of a disc wheel to the push on the hull, ½ m r² ω times the cradle's rate */
const RC_r29nav9=[[Q(2,5),500,Q(1),'0.4','1'],[Q(3,5),500,Q(1),'0.6','1'],[Q(2,5),600,Q(1,2),'0.4','0.5'],[Q(1,2),400,Q(1),'0.5','1'],[Q(3,5),600,Q(1,2),'0.6','0.5']];
const RR_r29nav9=(x,r,w,k)=>qm(qm(qm(x,qm(r,r)),Q(w,2)),k);
const RW_r29nav9=(x,r,w,k)=>[[qm(qm(qm(x,qm(r,r)),Q(w)),k),'the half of the disc’s ½mr² is left off'],[qm(qm(qm(x,r),Q(w,2)),k),'the radius is not squared'],[qm(qm(x,qm(r,r)),Q(w,2)),k.p===1?'the cradle rate is taken as 1 though it is not':'the cradle rate is left out'],[qm(qm(x,qm(r,r)),qm(Q(w,2),qm(k,k))),'the cradle rate is squared']];
T('29·nav9.roll','29·nav9','kilograms','newton metres of turning push','the roll-wheel technique',
  q=>{ const c=pk(RC_r29nav9.filter(([r,w,k])=>{ const v=RR_r29nav9(q.v,r,w,k); return OK_r29nav9(v)&&qf(q.v)<=5000&&V_r29nav9(v,RW_r29nav9(q.v,r,w,k)).length===3; })); return c?{r:c[0],w:c[1],k:c[2],tr:c[3],tk:c[4]}:null; },
  p=>'that is the mass of a disc wheel of radius '+p.tr+' m spun at '+p.w+' radians a second with its axle upright in a cradle that tips across the roll line; its spin store is H = ½mr²ω, and while the cradle tips at '+p.tk+' radian'+(p.tk==='1'?'':'s')+' a second it pushes on the hull with H times that rate, against the roll: find that turning push in newton metres',
  (p,x)=>RR_r29nav9(x,p.r,p.w,p.k),
  (p,x)=>V_r29nav9(RR_r29nav9(x,p.r,p.w,p.k),RW_r29nav9(x,p.r,p.w,p.k)));
/* fork-gyro: radians a second of the case's turn to the sideways push a kilogram on a tine, 2Ωv */
const FW_r29nav9=(x,v)=>[[qm(x,v),'the 2 of 2Ωv is left off'],[qm(x,qm(Q(4),v)),'the two tines’ pushes are added though they point opposite ways'],[qm(qm(x,x),qm(Q(2),v)),'the turn rate is squared, as in the drive’s aω²'],[qm(Q(2),qm(x,qm(v,v))),'the tine speed is squared']];
T('29·nav9.fork','29·nav9','radians a second','metres a second each second','the fork-gyro technique',
  q=>{ const c=pk([[Q(1,2),'0.5'],[Q(3,5),'0.6'],[Q(1),'1'],[Q(2),'2']].filter(([v])=>{ const r=qm(q.v,qm(Q(2),v)); return OK_r29nav9(r)&&qf(q.v)<=50&&V_r29nav9(r,FW_r29nav9(q.v,v)).length===3; })); return c?{v:c[0],tv:c[1]}:null; },
  p=>'that is the turning rate of a camera’s case about the long line of a tiny fork whose tines are driven to swing at a top speed of '+p.tv+' m/s; each tine feels a sideways push of 2Ωv for each kilogram, at right angles to its swing: find that push a kilogram at top speed, in metres a second each second',
  (p,x)=>qm(x,qm(Q(2),p.v)),
  (p,x)=>V_r29nav9(qm(x,qm(Q(2),p.v)),FW_r29nav9(x,p.v)));
/* two-beam: radians a second across a square laser loop to the beat of its two beams, 4AΩ ÷ (λP) = sΩ ÷ λ */
const BW_r29nav9=(r)=>[[qm(r,Q(4)),'the side is taken as the length round the loop'],[qd(r,Q(4)),'the 4 of 4AΩ is left off'],[qd(r,Q(1000)),'the nanometres are read as micrometres'],[qm(r,Q(2)),'the split of each beam is counted for both']];
T('29·nav9.beam','29·nav9','radians a second','hertz','the two-beam technique',
  q=>{ const c=pk([[Q(1,10),'10 cm'],[Q(1,20),'5 cm'],[Q(1,5),'20 cm']].filter(([s])=>{ const r=qm(q.v,qd(s,Q(1,2000000))); return OK_r29nav9(r)&&V_r29nav9(r,BW_r29nav9(r)).length===3; })); return c?{s:c[0],ts:c[1]}:null; },
  p=>'that is the turning rate across a square laser loop '+p.ts+' on a side, so its area is s² and its length round 4s, with light of wavelength 500 nm; its two opposite beams split in frequency by 4AΩ ÷ (λP), which here is sΩ ÷ λ: find the beat in hertz',
  (p,x)=>qm(x,qd(p.s,Q(1,2000000))),
  (p,x)=>{ const r=qm(x,qd(p.s,Q(1,2000000))); return V_r29nav9(r,BW_r29nav9(r)); });
//@src
S('29·nav9.s_flight','29·nav9','knots','an aircraft’s ground speed',()=>{ const n=pk([160,240,320,400,480,560,600]), w=pk(WHO); return {v:Q(n),story:w+' reads an aircraft’s ground speed off the panel at '+AT()+': '+n+' knots.'}; });
S('29·nav9.s_gyro','29·nav9','hours','a free gyro left standing',()=>{ const n=pk([5,10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+', writing from '+AT()+', plans a test of a free gyro with no set weight: it is to stand for '+n+' hours.'}; });
