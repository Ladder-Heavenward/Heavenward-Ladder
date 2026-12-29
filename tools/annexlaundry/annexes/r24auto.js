/* 24·auto How Do Springs and Dampers Smooth a Road? (road vehicles, rung 24). Techniques: ride-rate, bob, damping-share, quarter-car,
   flat-ride. Numbers from the page: the wheel rate as the spring's times the motion ratio squared (live in 12·mech3), the ride rate
   1/k_r = 1/k_w + 1/k_t (tyre 200 000 N/m); ω = √(k/m) and f ≈ 0.5/√δ with δ in metres; the edge 2√(km) and the share ζ = c over it;
   the wheel hop √((k_w + k_t)/m_u) (40 kg unsprung); the rear's lag of a wheelbase over the speed (2.7 m at 25 m/s, 0.108 s) and its
   catch-up after the lag times f_r/(f_r − f_f) (1.35 × 0.108/0.15). Other rates, masses, sags, dampers and speeds are made-up cases.
   All techniques linked; the motion ratio itself is left to 12·mech3's live link. */
//@nl
const W_r24auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r24auto=v=>{ if(!v||v.p<=0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* bob: a corner sitting down δ bobs at about 0.5/√δ a second, δ in metres; here δ in centimetres, so 5/√δ */
nl('24·auto.bob',{cite:'the bob technique',mk:()=>({}),
  say:(p,x,nm)=>'a car’s corner sits down '+nm+' cm on its springs and tyre; it bobs at about 0.5/√δ a second with δ in metres: give the bobs a second',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(400))) return null; const s=RT_r24auto(x); return s?(r=>r.q<=12&&r.p<=999?r:null)(qd(Q(5),s)):null; },
  w:x=>{ const s=RT_r24auto(x); return s?W_r24auto(qd(Q(5),s),[['the square root is not taken',qd(Q(5),x)],['the rule is put upside down',qd(s,Q(5))],['the sag is left in centimetres',qd(Q(1,2),s)],['the 0.5 is left out',qd(Q(10),s)]]):[]; },
  ln:(x,p,r)=>'0.5 ÷ √('+qs(x)+'/100) = 5 ÷ √'+qs(x)+' = '+r});
/* damping-share: ζ = c/(2√(km)) */
nl('24·auto.zeta',{cite:'the damping-share technique',mk:()=>pick([{k:'36',K:'36 000',m:250,e:6000},{k:'40',K:'40 000',m:400,e:8000},{k:'22.5',K:'22 500',m:400,e:6000},{k:'32',K:'32 000',m:500,e:8000},{k:'30',K:'30 000',m:300,e:6000}]),
  say:(p,x,nm)=>'a car’s corner of '+p.m+' kg rides on '+p.k+' kilonewtons a metre, and its damper resists with '+nm+' newton seconds a metre at the wheel; give its damping share, c over 2√(km)',
  f:(x,p)=>qpos(x)&&qlt(x,Q(30000))?(r=>r.q<=12&&r.p<=999?r:null)(qd(x,Q(p.e))):null,
  w:(x,p)=>W_r24auto(qd(x,Q(p.e)),[['the 2 is left out',qd(x,Q(p.e/2))],['the share is put upside down',qd(Q(p.e),x)],['the 2 is put on top',qd(x,Q(p.e*2))]]),
  ln:(x,p,r)=>'2√('+p.K+' × '+p.m+') = '+p.e+': '+qs(x)+' ÷ '+p.e+' = '+r});
sd('24·auto.counts','24·auto','sags and damper rates',()=>pick([pick([4,9,16,25,36,64,100]),pick([1200,1600,1800,2400,3000,4000])]));
//@st
const SI_r24auto=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24auto=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24auto(v);
const V_r24auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24auto(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24auto=v=>v.p/v.q;
const RS_r24auto=v=>{ if(!v||v.p<=0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* ride-rate: the wheel rate and the tyre end to end, 1/k_r = 1/k_w + 1/k_t */
const KT_r24auto=[200,180,160,240,225,150];
const RR_r24auto=(x,t)=>qd(qm(x,Q(t)),qa(x,Q(t)));
const WR_r24auto=(x,t)=>V_r24auto(RR_r24auto(x,t),[[qa(x,Q(t)),'the two are added, as springs side by side'],[x,'the tyre is left out'],[qd(qa(x,Q(t)),Q(2)),'the two rates are averaged']]);
T('24·auto.ride','24·auto','kilonewtons a metre','kilonewtons a metre','the ride-rate technique',
  (q,c)=>{ if(F_r24auto(q.v)>100||F_r24auto(q.v)<5) return null; const t=pk(KT_r24auto.filter(t=>OK_r24auto(RR_r24auto(q.v,t))&&WR_r24auto(q.v,t).length===3)); return t?{t}:null; },
  p=>'that is a car spring’s rate felt at the wheel, and below the wheel the tyre acts as a spring of '+p.t+' kilonewtons a metre; a bump pushes both with the same push, so their gives add: find the ride rate the body feels, in kilonewtons a metre',
  (p,x)=>RR_r24auto(x,p.t),
  (p,x)=>WR_r24auto(x,p.t));
/* bob: a corner's ride rate to its bob in radians a second, √(k/m) */
const MS_r24auto=[250,360,400,160,490,640];
const OM_r24auto=(x,m)=>RS_r24auto(qd(qm(x,Q(1000)),Q(m)));
const WO_r24auto=(x,m)=>{ const w=OM_r24auto(x,m); return w?V_r24auto(w,[[qm(w,w),'the square root is not taken'],[qd(w,Q(2)),'the whole car’s mass is used, not the corner’s share'],[qd(Q(1),w),'the mass is put over the rate'],[qm(w,Q(2)),'the corner’s share is taken as half the mass']]):[]; };
T('24·auto.omega','24·auto','kilonewtons a metre','radians a second','the bob technique',
  (q,c)=>{ if(F_r24auto(q.v)>200) return null; const m=pk(MS_r24auto.filter(m=>{ const w=OM_r24auto(q.v,m); return w&&OK_r24auto(w)&&WO_r24auto(q.v,m).length===3; })); return m?{m}:null; },
  p=>'that is the ride rate under one corner of a car whose body puts '+p.m+' kg on that corner; the body bobs like a mass on a spring at √(k/m) radians a second: find that pace',
  (p,x)=>OM_r24auto(x,p.m),
  (p,x)=>WO_r24auto(x,p.m));
/* quarter-car: the wheel rate to the wheel hop, spring and tyre side by side, √((k_w + k_t)/m_u) */
const HP_r24auto=[[200,40],[160,50],[200,10],[180,20],[225,25],[144,40],[240,30]];
const HO_r24auto=(x,t,m)=>RS_r24auto(qd(qm(qa(x,Q(t)),Q(1000)),Q(m)));
const WHP_r24auto=(x,t,m)=>{ const w=HO_r24auto(x,t,m); return w?V_r24auto(w,[[qm(w,w),'the square root is not taken'],[RS_r24auto(qd(qm(x,Q(1000)),Q(m))),'the tyre is left out'],[RS_r24auto(qd(Q(1000*t),Q(m))),'the suspension spring is left out'],[RS_r24auto(qd(qm(RR_r24auto(x,t),Q(1000)),Q(m))),'the two are put end to end, as the body feels them'],[qd(w,Q(2)),'both wheels of the axle are put on one corner’s springs']]):[]; };
T('24·auto.hop','24·auto','kilonewtons a metre','radians a second','the quarter-car technique',
  (q,c)=>{ if(F_r24auto(q.v)>100) return null; const k=pk(HP_r24auto.filter(([t,m])=>{ const w=HO_r24auto(q.v,t,m); return w&&OK_r24auto(w)&&WHP_r24auto(q.v,t,m).length===3; })); return k?{t:k[0],m:k[1]}:null; },
  p=>'that is the rate of a car’s spring felt at the wheel; the wheel and its brake and hub weigh '+p.m+' kg and sit on a tyre of '+p.t+' kilonewtons a metre, and the wheel shakes so fast that spring and tyre hold it side by side: find the wheel hop in radians a second',
  (p,x)=>HO_r24auto(x,p.t,p.m),
  (p,x)=>WHP_r24auto(x,p.t,p.m));
/* flat-ride: the speed to the rear's lag behind the front, a wheelbase over the speed */
const WB_r24auto=[Q(27,10),Q(5,2),Q(3),Q(12,5),Q(13,5),Q(14,5)];
const WL_r24auto=(x,L)=>V_r24auto(qd(L,x),[[qd(x,L),'the speed is put over the wheelbase'],[qd(L,qm(x,Q(2))),'the lag is taken to the middle of the car'],[qd(qm(L,Q(2)),x),'the wheelbase is counted twice, there and back'],[qd(qd(L,x),Q(10)),'a nought is slipped in the division']]);
T('24·auto.lag','24·auto','metres a second','seconds','the flat-ride technique',
  (q,c)=>{ if(F_r24auto(q.v)>60||F_r24auto(q.v)<5) return null; const L=pk(WB_r24auto.filter(L=>OK_r24auto(qd(L,q.v))&&WL_r24auto(q.v,L).length===3)); return L?{L}:null; },
  p=>'that is the speed of a car whose rear wheels are '+qs(p.L).replace(/^(\d+)\/(\d+)$/,(m,a,b)=>String(a/b))+' m behind its front wheels; a ridge across the road reaches the rear a wheelbase over the speed after the front: find that lag in seconds',
  (p,x)=>qd(p.L,x),
  (p,x)=>WL_r24auto(x,p.L));
/* flat-ride: the lag to the time the faster rear needs to catch the front, lag × f_r/(f_r − f_f) */
const FR_r24auto=[[Q(6,5),Q(27,20)],[Q(1),Q(6,5)],[Q(3,2),Q(9,5)],[Q(5,4),Q(3,2)],[Q(1),Q(11,10)],[Q(6,5),Q(3,2)]];
const CT_r24auto=(x,a,b)=>qm(x,qd(b,qa(b,qn(a))));
const WC_r24auto=(x,a,b)=>V_r24auto(CT_r24auto(x,a,b),[[qm(x,qd(a,qa(b,qn(a)))),'the front’s frequency is put on top'],[qd(x,qa(b,qn(a))),'the rear’s frequency is left off the top'],[qm(x,qd(b,a)),'the frequencies are divided, not their difference used'],[qm(x,qd(qa(b,a),qa(b,qn(a)))),'the two frequencies are added on top']]);
const DS_r24auto=v=>v.q===1&&v.p===1?'once':(v.q===1?String(v.p):String(v.p/v.q))+' times';
T('24·auto.catch','24·auto','seconds','seconds','the flat-ride technique',
  q=>{ if(F_r24auto(q.v)>2) return null; const c=pk(FR_r24auto.filter(([a,b])=>OK_r24auto(CT_r24auto(q.v,a,b))&&WC_r24auto(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is how long after the front wheels the rear wheels meet a ridge; the front bobs '+DS_r24auto(p.a)+' a second and the rear, set faster, '+DS_r24auto(p.b)+' a second, so the rear gains on the front and catches it after the lag times the rear frequency over the difference: find that time in seconds',
  (p,x)=>CT_r24auto(x,p.a,p.b),
  (p,x)=>WC_r24auto(x,p.a,p.b));
//@src
S('24·auto.s_spring','24·auto','kilonewtons a metre','a car’s spring at the wheel',()=>{ const n=pk([16,20,24,25,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' works out the rate of a car’s front spring as felt at the wheel at '+AT()+': '+n+' kilonewtons a metre.'}; });
S('24·auto.s_speed','24·auto','metres a second','a car over a ridge',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' drives over a ridge across the road at '+AT()+' at '+n+' metres a second.'}; });
