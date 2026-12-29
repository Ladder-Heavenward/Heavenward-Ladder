/* 21·mech How Does a Crank Turn a Wheel Into a Push? (mechanical engineering, rung 21). Techniques: place, piston-speed, pause,
   slot, turn-all-the-way, crank-load. Numbers only from the page: x = r cos θ + √(l² − r² sin² θ), a stroke of 2r (162 mm, r = 81);
   at a quarter turn x = √(l² − r²), past mid-stroke by l − √(l² − r²); speed rω sin θ (1 + r cos θ/√(l² − r² sin² θ)); mean speed
   two strokes a turn (0.162 m at 1500 turns a minute: 8.1 m/s); mid-stroke where cos θ = r/(2l); s + l ≤ p + q (2, 7, 6, 5); slowing
   at the top rω²(1 + r/l), force m a (0.4 kg); flywheel m = ΔE/(v² · share) (500 J, 40 m/s, 2%). Rod-to-crank ratios are the
   exact ones of right triangles (5/3, 13/5, 17/8, 25/7, 4/3 with sin θ = 4/5); other cranks, strokes and masses are made-up cases.
   Already in the live web for this page: the slot's piston speed, the stroke as 2r and the shaking force's scaling with speed
   and crank; these links add the rod's share. All techniques linked. */
//@nl
const W_r21mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21mech=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* pause: the piston is at mid-stroke where cos θ = r/(2l), here with the rod k times the crank */
nl('21·mech.mid',{cite:'the pause technique',mk:()=>({}),
  say:(p,x,nm)=>'a crank drives a piston through a rod '+nm+' times as long as the crank; give the cosine of the crank’s angle when the piston is at mid-stroke',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=6?Q(1,2*n):null; },
  w:x=>{ const n=wh(x); return W_r21mech(Q(1,2*n),[['the 2 is left out',Q(1,n)],['the ratio is turned over',Q(n,2)],['one less r/(2l) is given, the share of the cosine’s range left',Q(2*n-1,2*n)]]); },
  ln:(x,p,r)=>'cos θ = r/(2l) = 1/(2 × '+qs(x)+') = '+r});
/* turn-all-the-way: the shortest bar s turns all the way only if s + l ≤ p + q, so the longest bar may be at most p + q − s */
nl('21·mech.grashof',{cite:'the turn-all-the-way technique',mk:()=>pick([{p:6,q:5},{p:8,q:7},{p:9,q:6},{p:10,q:8}]),
  say:(p,x,nm)=>'a loop of four bars has a shortest bar of '+nm+' and two middle bars of '+p.p+' and '+p.q+'; give the longest the fourth bar may be for the shortest to turn all the way round',
  f:(x,p)=>{ const s=wh(x); return s&&s<p.q&&p.p+p.q-s>p.p?Q(p.p+p.q-s):null; },
  w:(x,p)=>W_r21mech(Q(p.p+p.q-x.p),[['the shortest bar is added, not taken away',p.p+p.q+x.p],['the shortest bar is left out',p.p+p.q],['the shortest bar is taken away twice',p.p+p.q-2*x.p]]),
  ln:(x,p,r)=>'l ≤ p + q − s = '+p.p+' + '+p.q+' − '+qs(x)+' = '+r});
sd('21·mech.counts','21·mech','rod ratios and bar lengths',()=>pick([pick([2,3,4,5,6]),pick([1,2,3,4])]));
//@st
const B_r21mech=BigInt, PR_r21mech=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21mech={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21mech){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21mech[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21mech[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21mech(Math.round(v.p)), d=B_r21mech(v.q); if(k>=0) n*=B_r21mech(10)**B_r21mech(k); else d*=B_r21mech(10)**B_r21mech(-k); if(n%d!==B_r21mech(0)) continue; const t=n/d; if(t>=B_r21mech(10)&&t<B_r21mech(10000)) return true; } return false; };
const V_r21mech=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21mech=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21mech(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21mech=(a,b)=>qa(a,qn(b)), gt_r21mech=(a,b)=>a.p*b.q>b.p*a.q;
/* the rod cases: l/r and √(l² − r²)/r for whole right triangles */
const RC_r21mech=[{l:Q(5,3),h:Q(4,3),t:'5/3'},{l:Q(13,5),h:Q(12,5),t:'13/5'},{l:Q(17,8),h:Q(15,8),t:'17/8'},{l:Q(25,7),h:Q(24,7),t:'25/7'}];
/* place: at a quarter turn the piston is √(l² − r²) from the axle */
const QW_r21mech=(p,x)=>V_r21mech(qm(x,p.h),[[qm(x,p.l),'the piston is taken to be at mid-stroke, l from the axle'],[qm(x,qa(p.l,Q(1))),'the piston is put at the far end, l + r'],[qm(x,sub_r21mech(p.l,Q(1))),'the piston is put at the near end, l − r']],'millimetres');
T('21·mech.quarter','21·mech','millimetres','millimetres','the place technique',
  q=>PK_r21mech(RC_r21mech,(p,x)=>qm(x,p.h),QW_r21mech,'millimetres',q),
  p=>'that is the length of a crank whose rod is '+p.t+' times as long; with the crank at a quarter turn the pin is straight above the axle and the rod reaches down to the piston’s line: find the piston’s distance from the axle in millimetres',
  (p,x)=>qm(x,p.h), QW_r21mech);
/* slot: a rod pulls the piston toward the axle by at most l − √(l² − r²), at a quarter turn */
const LW_r21mech=(p,x)=>V_r21mech(qm(x,sub_r21mech(p.l,p.h)),[[qm(x,p.h),'the piston’s distance from the axle is given, not the pull'],[x,'the whole crank is taken as the pull'],[qm(x,qd(Q(1),p.l)),'the pull is taken as r²/l, the root left out']],'millimetres');
T('21·mech.slot','21·mech','millimetres','millimetres','the slot technique',
  q=>PK_r21mech(RC_r21mech,(p,x)=>qm(x,sub_r21mech(p.l,p.h)),LW_r21mech,'millimetres',q),
  p=>'that is the length of a crank whose rod is '+p.t+' times as long; a slotted yoke would swing the piston exactly as r cos θ, and the rod pulls it toward the axle by most at a quarter turn, by l − √(l² − r²): find that pull in millimetres',
  (p,x)=>qm(x,sub_r21mech(p.l,p.h)), LW_r21mech);
/* piston-speed: rω sin θ (1 + r cos θ/√(l² − r² sin² θ)) with l = 4r/3 and sin θ = 4/5, the root then 16r/15 */
const SW_r21mech=(p,x)=>V_r21mech(qm(x,p.k),[[qm(x,Q(4,5)),'the rod’s factor is left out, as for a slot'],[x,'the piston is taken to move at the pin’s speed'],[qm(x,p.w),'the size of the cosine is used for the sine, the rod’s factor left out']],'metres a second');
T('21·mech.speed','21·mech','metres a second','metres a second','the piston-speed technique',
  q=>PK_r21mech([{k:Q(5,4),w:Q(3,5),c:'3/5',b:'before'},{k:Q(7,20),w:Q(3,5),c:'−3/5',b:'past'}],(p,x)=>qm(x,p.k),SW_r21mech,'metres a second',q),
  p=>'that is the speed of a crank’s pin going round; the rod is 4/3 as long as the crank, and the crank is '+p.b+' a quarter turn at an angle with sine 4/5 and cosine '+p.c+'; the piston moves at the pin’s speed times sin θ times (1 + r cos θ/√(l² − r² sin² θ)): find the piston’s speed in metres a second',
  (p,x)=>qm(x,p.k), SW_r21mech);
/* piston-speed: two strokes a turn give the mean speed, 2 × stroke × turns a second */
const MW_r21mech=(p,x)=>V_r21mech(qm(x,qd(p.S,Q(30))),[[qm(x,qd(p.S,Q(60))),'one stroke a turn is counted'],[qm(x,qm(p.S,Q(2))),'the turns a minute are taken as turns a second'],[qm(x,qd(p.S,Q(15))),'four strokes a turn are counted']],'metres a second');
T('21·mech.mean','21·mech','turns a minute','metres a second','the piston-speed technique',
  q=>PK_r21mech([{S:Q(3,25),s:'0.12'},{S:Q(3,20),s:'0.15'},{S:Q(9,100),s:'0.09'},{S:Q(1,10),s:'0.1'}],(p,x)=>qm(x,qd(p.S,Q(30))),MW_r21mech,'metres a second',q),
  p=>'that is how fast a crank turns, driving a piston with a stroke of '+p.s+' m; the piston runs two strokes each turn: find its mean speed in metres a second',
  (p,x)=>qm(x,qd(p.S,Q(30))), MW_r21mech);
/* crank-load: the slowing at the top of the stroke is rω²(1 + r/l) */
const AW_r21mech=(p,x)=>V_r21mech(qm(x,qa(Q(1),p.k)),[[x,'the rod’s term is left out, as for a slot'],[qm(x,sub_r21mech(Q(1),p.k)),'the bottom of the stroke’s value, 1 − r/l, is used'],[qm(x,p.k),'only the rod’s term is kept']],'metres a second gained each second');
T('21·mech.top','21·mech','metres a second gained each second','metres a second gained each second','the crank-load technique',
  q=>PK_r21mech([{k:Q(1,4),t:'4'},{k:Q(1,3),t:'3'},{k:Q(1,5),t:'5'}],(p,x)=>qm(x,qa(Q(1),p.k)),AW_r21mech,'metres a second gained each second',q),
  p=>'that is rω², the pull a crank’s pin needs to go round; the rod is '+p.t+' times as long as the crank, and the piston’s slowing at the top of the stroke is rω²(1 + r/l): find that slowing in metres a second gained each second',
  (p,x)=>qm(x,qa(Q(1),p.k)), AW_r21mech);
/* crank-load: the shaking force is the piston's mass times its slowing */
const FW_r21mech=(p,x)=>V_r21mech(qm(x,p.m),[[qd(x,p.m),'the slowing is divided by the mass'],[qm(qm(x,p.m),Q(2)),'twice a turn is taken as twice the force'],[qd(qm(x,p.m),Q(2)),'the force is halved, as for energy']],'newtons of shaking at the mounts');
T('21·mech.force','21·mech','metres a second gained each second','newtons of shaking at the mounts','the crank-load technique',
  q=>PK_r21mech([{m:Q(2,5),s:'0.4'},{m:Q(1,2),s:'0.5'},{m:Q(1),s:'1'},{m:Q(2),s:'2'}],(p,x)=>qm(x,p.m),FW_r21mech,'newtons of shaking at the mounts',q),
  p=>'that is the slowing of a piston of '+p.s+' kg at the top of its stroke, which the crank must give it by pulling, and the engine’s mounts feel the same pull: find that shaking force in newtons',
  (p,x)=>qm(x,p.m), FW_r21mech);
/* crank-load: a flywheel's mass from the swing in energy, m = ΔE/(v² × share) */
const WW_r21mech=(p,x)=>V_r21mech(qd(x,qm(Q(p.v*p.v),p.s)),[[qd(x,qm(Q(p.v),p.s)),'the rim speed is not squared'],[qd(x,Q(p.v*p.v)),'the share of speed swing is left out'],[qd(qm(x,Q(2)),qm(Q(p.v*p.v),p.s)),'the half of ½ m v² is put in again']],'kilograms');
T('21·mech.fly','21·mech','joules','kilograms','the crank-load technique',
  q=>PK_r21mech([{v:40,s:Q(1,50),t:'2'},{v:20,s:Q(1,50),t:'2'},{v:50,s:Q(1,25),t:'4'},{v:10,s:Q(1,20),t:'5'}],(p,x)=>qd(x,qm(Q(p.v*p.v),p.s)),WW_r21mech,'kilograms',q),
  p=>'that is the swing in energy each turn that a flywheel must take in and give back; its rim runs at '+p.v+' m/s, the speed may swing by '+p.t+'%, and ΔE ≈ m v Δv: find the rim’s mass in kilograms',
  (p,x)=>qd(x,qm(Q(p.v*p.v),p.s)), WW_r21mech);
//@src
S('21·mech.s_crank','21·mech','millimetres','a crank arm',()=>{ const n=pk([30,40,45,60,75,80,90]), w=pk(WHO); return {v:Q(n),story:w+' measures a crank arm at '+AT()+': '+n+' mm from the axle to the pin.'}; });
S('21·mech.s_engine','21·mech','turns a minute','an engine’s speed',()=>{ const n=pk([600,900,1200,1500,1800,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine’s speed at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
