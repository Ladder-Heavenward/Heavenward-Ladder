/* 26·mech2 How Do Ships Push, Steer and Steady Themselves? (mechanical engineering, rung 26). Techniques: walk, counter-turning,
   steering-point, U-tube.
   Numbers from the page: a 24 m launch, pivot a third of the length from the bow with headway (arm 24 − 8 = 16 m) and a quarter from the
   stern with sternway (arm 6 m), walk 1.5 kN; two shafts 6 m apart, 20 kN ahead and 14 kN astern, each 3 m from the middle, turn
   (20 + 14) × 3 = 102 kN m; power per kilogram u(w_in − w_out), the rear propeller taking w_out to about 0; tan α = n sin φ/(R − n cos φ),
   n/R at φ = 90° (0.4); L_eff = 2h + w·A_w/A_d (71.6 = 5 + 18 × 3.7). Lengths, pushes, speeds and duct sizes other than these are cases.
   No link: which way the stern walks is a side, not an amount; the U-tube period 2π√(L/2g) and the length gT²/(2π²) carry π;
   the blades' arrows average to i/2 whatever the case. */
//@nl
const W_r26mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26mech2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* steering-point: the blade at 90° from the offset is tilted by tan α = n/R */
nl('26·mech2.tilt',{cite:'the steering-point technique',mk:()=>({R:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a disc of upright blades has radius '+p.R+' m, and its steering point is moved '+nm+' m off the centre; give tan α, the tilt of the blade a right angle round from the offset, from tan α = n sin φ/(R − n cos φ)',
  f:(x,p)=>x.p>0&&x.p<p.R*x.q?G_r26mech2(qd(x,Q(p.R))):null,
  w:(x,p)=>W_r26mech2(qd(x,Q(p.R)),[['the share is turned over',qd(Q(p.R),x)],['cos φ is taken as 1, so n is taken off R',qd(x,qa(Q(p.R),qn(x)))],['cos φ is taken as −1, so n is added to R',qd(x,qa(Q(p.R),x))]]),
  ln:(x,p,r)=>'φ = 90°: tan α = n/R = '+qs(x)+'/'+p.R+' = '+r});
/* U-tube: the share by which the duct is narrower, from the effective length needed: (L − 2h)/w */
nl('26·mech2.duct',{cite:'the U-tube technique',mk:()=>({h:pick([2,3,4]),w:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a sloshing tank needs an effective length of '+nm+' m of water; each side column stands '+p.h+' m and the duct across is '+p.w+' m long: give how many times narrower than the sides the duct must be',
  f:(x,p)=>x.p>0&&x.p>2*p.h*x.q?G_r26mech2(qd(qa(x,Q(-2*p.h)),Q(p.w))):null,
  w:(x,p)=>W_r26mech2(qd(qa(x,Q(-2*p.h)),Q(p.w)),[['only one side column is taken off',qd(qa(x,Q(-p.h)),Q(p.w))],['the side columns are left in',qd(x,Q(p.w))],['the share is turned over',qd(Q(p.w),qa(x,Q(-2*p.h)))]]),
  ln:(x,p,r)=>'A_w/A_d = (L − 2h)/w = ('+qs(x)+' − '+(2*p.h)+')/'+p.w+' = '+r});
sd('26·mech2.sizes','26·mech2','offsets and effective lengths',()=>pick([pick([Q(1,2),1,Q(3,2),2,Q(4,5),Q(6,5)]),pick([30,40,50,54,60,72])]));
//@st
const SI_r26mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26mech2=v=>!!v&&v.p>0&&v.q>=1&&SI_r26mech2(v);
const NC_r26mech2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r26mech2=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!(ok||OK_r26mech2)(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26mech2=v=>v.p/v.q;
/* walk: the walk's turning effect, force times its arm from the pivot point: 2L/3 with headway, L/4 with sternway; kN m to N m */
const WW_r26mech2=(x,c)=>V_r26mech2(qm(x,qm(c.a,Q(1000))),[[qm(x,qm(c.o,Q(1000))),c.ow],[qm(x,Q(500*c.L)),'the arm is taken from the middle of the boat, half its length'],[qm(x,c.a),'kilonewtons times metres are taken as newton metres']],NC_r26mech2);
T('26·mech2.walk','26·mech2','kilonewtons','newton metres of turning push','the walk technique',
  q=>{ const v=F_r26mech2(q.v); if(v<0.1||v>20) return null; const c=pk([12,18,24,30,36,48].flatMap(L=>[{L,head:1,a:Q(2*L,3),o:Q(L,4),ow:'the sternway pivot, a quarter from the stern, is used while it still has headway'},{L,head:0,a:Q(L,4),o:Q(2*L,3),ow:'the headway pivot, a third from the bow, is used once it moves astern'}]).filter(c=>NC_r26mech2(qm(q.v,qm(c.a,Q(1000))))&&WW_r26mech2(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the sideways walk a propeller going astern puts on the stern of a boat '+p.c.L+' m long that '+(p.c.head?'still has headway, so it seems to turn about a point a third of its length from the bow':'is now moving astern, so it seems to turn about a point a quarter of its length from the stern')+': find the walk’s turning effect on the heading, in newton metres',
  (p,x)=>qm(x,qm(p.c.a,Q(1000))),
  (p,x)=>WW_r26mech2(x,p.c));
/* counter-turning: one shaft ahead, one astern, each d from the middle, turn the ship by (P + A) d */
const WC_r26mech2=(x,c)=>V_r26mech2(qm(qa(x,Q(c.A)),Q(1000*c.d)),[[qm(qa(x,Q(-c.A)),Q(1000*c.d)),'the astern push is taken away, as if both pushed the same way'],[qm(qa(x,Q(c.A)),Q(2000*c.d)),'the whole gap between the shafts is used as each arm'],[qm(x,Q(1000*c.d)),'only the push ahead is counted']],NC_r26mech2);
T('26·mech2.pair','26·mech2','kilonewtons','newton metres of turning push','the counter-turning technique',
  (q,c)=>{ const v=F_r26mech2(q.v); if(v<2||v>40||q.v.q>2) return null; const k=pk([[4,2],[6,3],[8,4],[10,5]].flatMap(([g,d])=>[Math.round(v/2),Math.round(v*2/3),Math.round(v*3/4)].filter(A=>A>=1&&A<v).map(A=>({g,d,A}))).filter(c=>NC_r26mech2(qm(qa(q.v,Q(c.A)),Q(1000*c.d)))&&WC_r26mech2(q.v,c).length===3)); return k?{c:k}:null; },
  p=>'that is the push ahead of one propeller of a ship with two shafts '+p.c.g+' m apart, while the other goes astern with a push of '+p.c.A+' kilonewtons, the two making a turning pair about the middle: find the turning effect, in newton metres',
  (p,x)=>qm(qa(x,Q(p.c.A)),Q(1000*p.c.d)),
  (p,x)=>WC_r26mech2(x,p.c));
/* counter-turning: the rear propeller takes out the swirl w, so u·w comes back a kilogram of water */
SING['joules a kilogram']=SING['joules a kilogram']||'joule a kilogram';
const WU_r26mech2=(x,w)=>V_r26mech2(qm(x,Q(w)),[[qm(x,Q(w,2)),'the swirl is taken to be halved, not taken out'],[qa(x,Q(w)),'the speed and the swirl are added'],[qm(x,Q(w*w)),'the swirl is squared and the blade speed is dropped'],[qm(x,Q(2*w)),'the swirl is counted on the way in and again on the way out']],NC_r26mech2);
T('26·mech2.swirl','26·mech2','metres a second','joules a kilogram','the counter-turning technique',
  q=>{ const v=F_r26mech2(q.v); if(v<1||v>60) return null; const w=pk([1,2,3,4,5].filter(w=>NC_r26mech2(qm(q.v,Q(w)))&&WU_r26mech2(q.v,w).length===3)); return w?{w}:null; },
  p=>'that is the blade speed of a rear propeller set behind another on one shaft line, turning the other way; the water reaches it with a swirl of '+p.w+' metres a second and leaves with none, and the power taken a kilogram is u(w_in − w_out): find it in joules a kilogram',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>WU_r26mech2(x,p.w));
/* U-tube: the effective length of a tank, two side columns and the duct counted that many times narrower: 2h + w·r */
const WL_r26mech2=(x,c)=>V_r26mech2(qa(Q(2*c.h),qm(x,Q(c.r))),[[qa(Q(2*c.h),x),'the duct is counted at its own length'],[qa(Q(c.h),qm(x,Q(c.r))),'only one side column is counted'],[qa(Q(2*c.h),qd(x,Q(c.r))),'the duct is divided by the share, as if narrow water were easier to speed']]);
T('26·mech2.leff','26·mech2','metres','metres','the U-tube technique',
  (q,c)=>{ const v=F_r26mech2(q.v); if(v<4||v>40||q.v.q>2) return null; const k=pk([[2,3],[2,4],[3,2],[3,3],[4,2],[5,3]].map(([h,r])=>({h,r})).filter(c=>OK_r26mech2(qa(Q(2*c.h),qm(q.v,Q(c.r))))&&WL_r26mech2(q.v,c).length===3)); return k?{c:k}:null; },
  p=>'that is the width of a ship’s sloshing tank, the length of the duct joining its sides low across the hull; each side column stands '+p.c.h+' m, and the duct is '+p.c.r+' times narrower than the sides, so its water counts '+p.c.r+' times its length: find the effective length of the water, in metres',
  (p,x)=>qa(Q(2*p.c.h),qm(x,Q(p.c.r))),
  (p,x)=>WL_r26mech2(x,p.c),{par:1});
//@src
S('26·mech2.s_walk','26·mech2','kilonewtons','a launch going astern',()=>{ const n=pk([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)]), w=pk(WHO); return {v:n,story:w+' measures the sideways walk of a harbour launch going astern at '+AT()+': '+String(n.p/n.q)+' kilonewtons.'}; });
S('26·mech2.s_beam','26·mech2','metres','a cargo ship’s beam',()=>{ const n=pk([12,14,16,18,20,24]), w=pk(WHO); return {v:Q(n),story:w+' measures across a cargo ship’s hold for a sloshing tank at '+AT()+': '+n+' m.'}; });
