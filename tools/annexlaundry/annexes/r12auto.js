/* 12·auto How Should a Vehicle Share Its Load? (road vehicles, rung 12). Techniques: tongue, brake-split, rocker-bogie, balanced-pinion,
   two-speed. Numbers only from the page: trailer 8,000 N empty, balance point 0.5 m ahead of the axle, hitch 3 m ahead, 10,000 N with
   1,200 N on the hitch; car 12,000 N, 7,200 N front, balance point 0.5 m up, axles 2.5 m apart, grip 1.0 dry and 0.5 wet, front share
   0.6 + 0.2 × grip; rover side 300 N, body pin 0.4 m from the back wheel and 0.2 m from the bogie's pin, bogie pin midway; ice 0.1 and dry
   0.9 under 3,000 N each, 600 N in all; robot track 0.24 m, wheels 0.3 and 0.2 m/s, turning 0.6 m from its middle. Other distances,
   grips and speeds are cases. All techniques linked. */
//@nl
const W_r12auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* brake-split: the front share of braking that locks both axles together, the front load while braking over the weight */
nl('12·auto.split',{cite:'the brake-split technique',mk:()=>pick([{a:Q(3,5),k:Q(1,5)},{a:Q(1,2),k:Q(1,5)},{a:Q(3,5),k:Q(1,4)},{a:Q(1,2),k:Q(1,6)},{a:Q(2,3),k:Q(1,6)}]),
  say:(p,x,nm)=>'a car carries '+qs(p.a)+' of its weight on the front axle when parked, and its balance point is '+qs(p.k)+' of its wheelbase up; on a road of grip share '+nm+' it brakes as hard as the grip allows: give the front share of the braking that locks both axles at once',
  f:(x,p)=>qpos(x)&&!qlt(Q(3,2),x)?qa(p.a,qm(x,p.k)):null,
  w:(x,p)=>W_r12auto(qa(p.a,qm(x,p.k)),[['the parked share is used, as if no load moved forward',p.a],['the load moved forward is taken off the front, not added',qsub(p.a,qm(x,p.k))],['the grip share is left out of the load moved',qa(p.a,p.k)],['only the load moved forward is given',qm(x,p.k)]]),
  ln:(x,p,r)=>qs(p.a)+' + '+qs(x)+' × '+qs(p.k)+' = '+r});
sd('12·auto.grips','12·auto','grip shares',()=>pick([Q(1,2),Q(1),Q(7,10),Q(4,5),Q(9,10),Q(3,5),Q(1,10)]));
//@st
const SI_r12auto=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r12auto=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r12auto(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r12auto=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12auto(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r12auto=[0,-6], M_r12auto=[0,-9,3];
/* tongue: a trailer's weight to its hitch load, the weight times its balance point's distance ahead of the axle over the hitch's */
const F_r12auto_hitch=(p,x)=>qm(x,qd(p.d,p.h)),
  W_r12auto_hitch=(p,x)=>V_r12auto(F_r12auto_hitch(p,x),[[qm(x,qd(p.h,p.d)),'the arms are turned over'],[qm(x,p.d),'the hitch’s arm is left out'],[qm(x,qd(qa(p.h,qn(p.d)),p.h)),'the axle’s share is given, not the hitch’s'],[qd(x,Q(10)),'the 10 percent rule is given, not the load as packed']],N_r12auto);
T('12·auto.hitch','12·auto','newtons','newtons','the tongue technique',
  q=>{ const cs=[]; [Q(3,10),Q(2,5),Q(1,2),Q(1,4),Q(9,20)].forEach(d=>[Q(3),Q(5,2),Q(2)].forEach(h=>{ const p={d,h}; if(OK_r12auto(F_r12auto_hitch(p,q.v),N_r12auto)&&W_r12auto_hitch(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the weight of a loaded trailer with one axle, its balance point '+qs(p.d)+' m ahead of the axle and its hitch '+qs(p.h)+' m ahead of it; taking turning effects about the axle, the hitch load times its arm matches the weight times its arm: find the hitch load in newtons',
  F_r12auto_hitch,W_r12auto_hitch);
/* brake-split: a car's weight to the load moved onto the front axle when it brakes at the grip limit, weight × grip × height ÷ wheelbase */
const F_r12auto_move=(p,x)=>qm(x,qm(p.mu,qd(p.hh,p.L))),
  W_r12auto_move=(p,x)=>V_r12auto(F_r12auto_move(p,x),[[qm(x,qd(p.hh,p.L)),'the grip share is left out'],[qm(x,qm(p.mu,qd(p.L,p.hh))),'the height and the wheelbase are turned over'],[qm(x,p.mu),'the height and the wheelbase are left out'],[qm(x,qm(p.mu,qd(p.hh,qm(p.L,Q(2))))),'the load moved is split between the axles']],N_r12auto);
T('12·auto.move','12·auto','newtons','newtons','the brake-split technique',
  q=>{ const cs=[]; [Q(1),Q(1,2),Q(7,10),Q(4,5)].forEach(mu=>[[Q(1,2),Q(5,2)],[Q(3,5),Q(3)],[Q(1,2),Q(2)],[Q(2,5),Q(12,5)]].forEach(([hh,L])=>{ const p={mu,hh,L}; if(OK_r12auto(F_r12auto_move(p,q.v),N_r12auto)&&W_r12auto_move(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the weight of a car whose balance point is '+qs(p.hh)+' m up and whose axles are '+qs(p.L)+' m apart; on a road of grip share '+qs(p.mu)+' it brakes as hard as the grip allows, slowing by the grip share times g: find the load moved onto the front axle in newtons',
  F_r12auto_move,W_r12auto_move);
/* rocker-bogie: one side's load to one wheel's, each pin's load shared between its beam's ends in the reverse ratio of the distances */
const F_r12auto_rock=(p,x)=>p.back?qm(x,Q(p.b,p.a+p.b)):qm(x,Q(p.a,2*(p.a+p.b))),
  W_r12auto_rock=(p,x)=>V_r12auto(F_r12auto_rock(p,x),(p.back?[[qm(x,Q(p.a,p.a+p.b)),'the ratio is not reversed: the back wheel’s own distance is put on top'],[qm(x,Q(1,3)),'every wheel is taken to carry a third'],[qm(x,Q(1,2)),'the side’s load is halved between the rocker’s ends']]
    :[[qm(x,Q(p.a,p.a+p.b)),'the bogie pin’s load is not split between its two wheels'],[qm(x,Q(1,3)),'every wheel is taken to carry a third'],[qm(x,Q(p.b,2*(p.a+p.b))),'the ratio is not reversed at the body’s pin']]).concat([[qm(x,Q(1,6)),'the load is split in half at each pin whatever the distances']]),N_r12auto);
T('12·auto.rock','12·auto','newtons','newtons','the rocker-bogie technique',
  q=>{ const cs=[]; [[4,2],[3,3],[3,2],[4,1],[2,1],[5,3]].forEach(([a,b])=>[true,false].forEach(back=>{ const p={a,b,back}; if(OK_r12auto(F_r12auto_rock(p,q.v),N_r12auto)&&W_r12auto_rock(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the load one side of a six-wheeled rover bears; a rocker pinned to the body carries the back wheel at one end, '+(p.a/10)+' m from the body’s pin, and a bogie’s pin at the other, '+(p.b/10)+' m from it, and the bogie’s pin is midway between the middle and front wheels: find the load on '+(p.back?'the back wheel':'the front wheel')+' in newtons',
  F_r12auto_rock,W_r12auto_rock);
/* balanced-pinion: the load on each driven wheel to the most push an open differential can pass, twice what the weaker wheel grips */
T('12·auto.pinion','12·auto','newtons','newtons','the balanced-pinion technique',
  q=>{ const cs=[[Q(1,10),Q(9,10)],[Q(1,5),Q(4,5)],[Q(3,10),Q(7,10)],[Q(1,4),Q(1)],[Q(1,10),Q(1,2)]].map(([w,s])=>({w,s})).filter(p=>OK_r12auto(qm(q.v,qm(p.w,Q(2))),N_r12auto)); return cs.length?pk(cs):null; },
  p=>'that is the load on each driven wheel of a car with an open differential; one wheel stands where its grip share is '+qs(p.w)+' and the other where it is '+qs(p.s)+', and the differential’s pinion, a lever with its pin in the middle, balances only when both wheels push equally: find the most push the pair can pass to the road in newtons',
  (p,x)=>qm(x,qm(p.w,Q(2))),
  (p,x)=>V_r12auto(qm(x,qm(p.w,Q(2))),[[qm(x,p.w),'only the weaker wheel’s push is counted'],[qm(x,qa(p.w,p.s)),'each wheel is taken to push all its grip allows'],[qm(x,qm(p.s,Q(2))),'the stronger wheel is taken to set both'],[qm(x,qd(qa(p.w,p.s),Q(2))),'the mean of the grips is used']],N_r12auto));
/* two-speed: the track of a vehicle steered by two side speeds to the distance of its turning point from its middle */
const F_r12auto_turn=(p,x)=>qm(x,Q(p.l+p.r,2*(p.l-p.r))),
  W_r12auto_turn=(p,x)=>V_r12auto(F_r12auto_turn(p,x),[[qm(x,Q(p.l+p.r,p.l-p.r)),'the whole track is used, not half'],[qm(x,Q(p.l-p.r,2*(p.l+p.r))),'the sum and the difference are swapped'],[qd(x,Q(2)),'the turning point is put at the slow wheel'],[qm(x,Q(p.l,2*p.r)),'the ratio of the speeds is used, not their sum over their difference']],M_r12auto);
T('12·auto.turn','12·auto','metres','metres','the two-speed technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>4) return null; const cs=[[3,2],[4,2],[5,3],[3,1],[5,4],[4,3]].map(([l,r])=>({l,r})).filter(p=>OK_r12auto(F_r12auto_turn(p,q.v),M_r12auto)&&W_r12auto_turn(p,q.v).length>=2); return cs.length?pk(cs):null; },
  p=>'that is the track of a vehicle with no steering, the distance between its two driven sides; it runs its left side at 0.'+p.l+' m/s and its right at 0.'+p.r+' m/s, and turns about a point on the line through its wheels at half the track times the sum of the speeds over their difference: find that point’s distance from its middle in metres',
  F_r12auto_turn,W_r12auto_turn);
//@src
S('12·auto.s_trailer','12·auto','newtons','a loaded trailer',()=>{ const n=pk([6000,8000,10000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded trailer on a scale at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('12·auto.s_track','12·auto','metres','a small robot’s track',()=>{ const n=pk([Q(6,25),Q(3,10),Q(2,5),Q(1,2),Q(3,5)]), w=pk(WHO); return {v:n,story:w+' measures a floor-cleaning robot at '+AT()+': its two driven wheels are '+(n.p/n.q)+' metres apart.'}; });
