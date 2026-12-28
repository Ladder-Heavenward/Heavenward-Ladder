/* 15·mech How Does a Cam Lift a Valve Smoothly? (mechanical engineering, rung 15). Techniques: lift as a function of u, speed and
   acceleration as slopes, jerk, area-built profile, smooth polynomial. Numbers only from the page: a rise of h = 10 mm over u from 0
   to 1; the steady-then-slowing rise, acceleration +4h then −4h, speed 2h at the middle, lift h/2 there, jumps of 4h, 8h and 4h;
   the smooth rise s = h(10u³ − 15u⁴ + 6u⁵), speed 30h u²(1 − u)², acceleration 60h u(1 − u)(1 − 2u). Other lifts and values of u
   are made-up cases. Speeds and accelerations are in the page's own measure, millimetres for each whole rise of u.
   No link: the straight-line rise (its lift is h·u and its speed jumps without bound, nothing to work), and the smooth rise's peak
   acceleration, about 5.8h, which is not an exact fraction of h. */
//@nl
const W_r15mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* area-built: speed of the steady-then-slowing rise at u, the area under the acceleration up to u */
nl('15·mech.speed',{cite:'the area-built profile technique',mk:()=>({u:pick([Q(1,3),Q(1,6),Q(1,8),Q(2,3),Q(5,6),Q(3,8)])}),
  say:(p,x,nm)=>'a cam lifts a valve '+nm+' mm with an acceleration of 4 times the lift over the first half of the rise and −4 times the lift over the second; give the valve’s speed at u = '+qs(p.u)+', the area under the acceleration up to there',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(100))) return null; return qlt(p.u,Q(1,2))?qm(Q(4),qm(x,p.u)):qm(Q(4),qm(x,qsub(Q(1),p.u))); },
  w:(x,p)=>{ const h=qlt(p.u,Q(1,2)), r=h?qm(Q(4),qm(x,p.u)):qm(Q(4),qm(x,qsub(Q(1),p.u))); return W_r15mech(r,[['the acceleration is read as the speed',qm(x,Q(4))],['the lift, the area under the speed, is given instead',h?qm(Q(2),qm(x,qm(p.u,p.u))):qsub(x,qm(Q(2),qm(x,qm(qsub(Q(1),p.u),qsub(Q(1),p.u)))))],[h?'the area under the acceleration is halved as if it were a triangle':'the slowing in the second half is left out',h?qm(Q(2),qm(x,p.u)):qm(Q(4),qm(x,p.u))],['the greatest speed, at the middle, is given',qm(x,Q(2))]]); },
  ln:(x,p,r)=>qlt(p.u,Q(1,2))?'4 × '+qs(x)+' × '+qs(p.u)+' = '+r:'2 × '+qs(x)+' − 4 × '+qs(x)+' × ('+qs(p.u)+' − 1/2) = '+r});
/* jerk: the largest jump in acceleration of the steady-then-slowing rise, from +4h to −4h at the middle */
nl('15·mech.knock',{cite:'the jerk technique',mk:()=>({}),
  say:(p,x,nm)=>'a cam lifts a valve '+nm+' mm by steady acceleration over the first half of the rise and steady slowing over the second, its acceleration 4 times the lift; give the largest jump in its acceleration, the hardest knock',
  f:x=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(8)):null,
  w:x=>W_r15mech(qm(x,Q(8)),[['the jump at the start, from 0, is taken as the largest',qm(x,Q(4))],['the three jumps are added',qm(x,Q(16))],['the greatest speed is given instead',qm(x,Q(2))]]),
  ln:(x,p,r)=>'from +4 × '+qs(x)+' to −4 × '+qs(x)+': 8 × '+qs(x)+' = '+r});
/* smooth polynomial: the speed or acceleration of s = h(10u³ − 15u⁴ + 6u⁵) at u, by the power technique */
nl('15·mech.smooth',{cite:'the smooth-rise technique',mk:()=>pick([{k:'speed',u:Q(1,2)},{k:'acc',u:Q(1,4)},{k:'acc',u:Q(1,3)},{k:'acc',u:Q(1,6)}]),
  say:(p,x,nm)=>'a cam lifts a valve '+nm+' mm with the smooth rise s = h(10u³ − 15u⁴ + 6u⁵); read its slopes by the power technique and give the valve’s '+(p.k==='speed'?'speed':'acceleration')+' at u = '+qs(p.u),
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(100))) return null; const u=p.u, v=qsub(Q(1),u); return p.k==='speed'?qm(Q(30),qm(x,qm(qm(u,u),qm(v,v)))):qm(Q(60),qm(x,qm(qm(u,v),qsub(Q(1),qm(Q(2),u))))); },
  w:(x,p)=>{ const u=p.u, v=qsub(Q(1),u), sp=qm(Q(30),qm(x,qm(qm(u,u),qm(v,v)))), ac=qm(Q(60),qm(x,qm(qm(u,v),qsub(Q(1),qm(Q(2),u))))), lift=qm(x,qa(qm(Q(10),qpow(u,3)),qa(qm(Q(-15),qpow(u,4)),qm(Q(6),qpow(u,5)))));
    return p.k==='speed'?W_r15mech(sp,[['the lift is given, not its slope',lift],['the (1 − u)² is left out',qm(Q(30),qm(x,qm(u,u)))],['the steady rise’s greatest speed, 2h, is used',qm(x,Q(2))],['the powers are not brought down in front',qm(x,qa(qm(Q(10),qm(u,u)),qa(qm(Q(-15),qpow(u,3)),qm(Q(6),qpow(u,4)))))]])
      :W_r15mech(ac,[['the factor (1 − 2u) is left out',qm(Q(60),qm(x,qm(u,v)))],['the speed is given, not its slope',sp],['the steady rise’s acceleration, 4h, is used',qm(x,Q(4))],['the 60 is taken as 30',qm(Q(30),qm(x,qm(qm(u,v),qsub(Q(1),qm(Q(2),u)))))]]); },
  ln:(x,p,r)=>p.k==='speed'?'30 × '+qs(x)+' × ('+qs(p.u)+')² × (1 − '+qs(p.u)+')² = '+r:'60 × '+qs(x)+' × '+qs(p.u)+' × (1 − '+qs(p.u)+') × (1 − 2 × '+qs(p.u)+') = '+r});
sd('15·mech.lifts','15·mech','valve lifts in mm',()=>pick([10,8,12,6,9,4,16,18,24]));
//@st
const SI_r15mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15mech=v=>nice(v)&&SI_r15mech(v);
const V_r15mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15mech(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const LF_r15mech=u=>u.p*2<=u.q?qm(Q(2),qm(u,u)):qa(Q(1),qn(qm(Q(2),qm(qa(Q(1),qn(u)),qa(Q(1),qn(u))))));
/* area-built: millimetres of full lift to the lift at u of the steady-then-slowing rise, the area under the speed */
T('15·mech.rise','15·mech','millimetres','millimetres','the area-built profile technique',
  q=>{ if(qf(q.v)>40) return null; const u=pk([Q(1,4),Q(1,3),Q(3,4),Q(2,3),Q(1,5),Q(4,5),Q(1,10)].filter(u=>OK_r15mech(qm(q.v,LF_r15mech(u))))); return u?{u}:null; },
  p=>'that is the full lift of a valve whose cam gives it a steady acceleration of 4 times the lift over the first half of the rise and as steady a slowing over the second, the rise measured by u from 0 to 1; the speed is the area under the acceleration and the lift the area under the speed: find the lift at u = '+qs(p.u)+', in millimetres',
  (p,x)=>qm(x,LF_r15mech(p.u)),
  (p,x)=>{ const h=p.u.p*2<=p.u.q; return V_r15mech(qm(x,LF_r15mech(p.u)),[[h?qm(x,qm(Q(4),p.u)):qm(x,qm(Q(4),qa(Q(1),qn(p.u)))),'the area under the acceleration, the speed, is taken as the lift'],[h?qm(x,qm(Q(4),qm(p.u,p.u))):qa(x,qn(qm(x,qm(Q(4),qm(qa(Q(1),qn(p.u)),qa(Q(1),qn(p.u))))))),'the half in the triangle’s area is left out'],[qm(x,p.u),'the straight-line rise is used'],[h?qm(x,qm(Q(2),p.u)):qm(x,qm(Q(2),qa(Q(1),qn(p.u)))),'the speed is not multiplied by the share of the turn']]); });
//@src
S('15·mech.s_valve','15·mech','millimetres','a valve’s full lift',()=>{ const n=pk([10,8,12,9,6,16]), w=pk(WHO); return {v:Q(n),story:w+' reads the full lift of an engine valve off a cam drawing at '+AT()+': '+n+' millimetres.'}; });
