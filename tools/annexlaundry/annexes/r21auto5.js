/* 21·auto5 Why Does a Car Understeer or Oversteer? (road vehicles, rung 21). Techniques: two-wheel, extra-steer, circle,
   answer-speed, runaway-speed. Numbers only from the page: radius 60 m at 15 m/s, 1500 kg, 2.7 m between the axles, balance point
   1.1 m behind the front and 1.6 m ahead of the rear; pull v²/R; steer L/R + K times the pull in g; K read from 0.2 g and 0.4 g;
   steering ratio 15; answer per radian v/(L + Kv²/g), greatest at the answer speed, v over 2L there; an oversteering car's bottom
   L(1 − v²/vc²) reaching nothing at the runaway speed. Other radii, masses, wheelbases, steers and ratios are cases.
   No link of its own for the extra-steer figure from loads and stiffnesses (the page's figures are rounded decimals with no exact
   case), nor for the answer and runaway speeds themselves (square roots of gL/K, never exact with g = 9.81). */
//@nl
const W3_r21auto5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* circle: the rise in road-wheel steer between two steady pulls, over the pull's rise, is the extra-steer figure */
nl('21·auto5.circle',{cite:'the circle technique',mk:()=>pick([[Q(1,5),Q(2,5)],[Q(1,10),Q(3,10)],[Q(1,4),Q(1,2)],[Q(1,5),Q(1,2)],[Q(1,10),Q(1,2)]]),
  say:(p,x,nm)=>'on a fixed circle a car’s road-wheel steer rises by '+nm+' degrees from a steady sideways pull of '+qs(p[0])+' g to one of '+qs(p[1])+' g; give its extra-steer figure, in degrees for each g',
  f:(x,p)=>qpos(x)?qd(x,qsub(p[1],p[0])):null,
  w:(x,p)=>W3_r21auto5(qd(x,qsub(p[1],p[0])),[['the rise in steer is taken as the figure itself',x],['the rise is multiplied by the rise in pull',qm(x,qsub(p[1],p[0]))],['the rise is divided by the higher pull alone',qd(x,p[1])],['the rise is divided by the two pulls added',qd(x,qa(p[0],p[1]))]]),
  ln:(x,p,r)=>'K = '+qs(x)+' ÷ ('+qs(p[1])+' − '+qs(p[0])+') = '+r});
/* extra-steer: the steer added is the figure times the pull in shares of g */
nl('21·auto5.extra',{cite:'the extra-steer technique',mk:()=>({a:pick([Q(1,2),Q(1,4),Q(2,5),Q(3,4),Q(3,10),Q(1,5)])}),
  say:(p,x,nm)=>'a car’s extra-steer figure is '+nm+' degrees for each g, and it rounds a steady bend with a sideways pull of '+qs(p.a)+' g; give the road-wheel steer added on top of the slow car’s, in degrees',
  f:(x,p)=>qpos(x)?qm(x,p.a):null,
  w:(x,p)=>W3_r21auto5(qm(x,p.a),[['the figure is divided by the pull',qd(x,p.a)],['the figure is taken as the steer added at any pull',x],['the steering wheel’s turn, at a steering ratio of 15, is given instead of the road wheels’',qm(qm(x,p.a),Q(15))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' = '+r});
/* answer-speed: an understeering car at r times its answer speed has a bottom L(1 + r²), so its answer is the crawl rule's over 1 + r² */
nl('21·auto5.answer',{cite:'the answer-speed technique',mk:()=>({r:pick([Q(1),Q(2),Q(1,2),Q(3)])}),
  say:(p,x,nm)=>'an understeering car runs at '+(qe(p.r,Q(1))?'its answer speed':qlt(p.r,Q(1))?qs(p.r)+' of its answer speed':qs(p.r)+' times its answer speed')+', where the crawl’s rule, the speed over the wheelbase, gives a turning answer of '+nm+' per second for each radian of steer; the K part makes the bottom L(1 + r²) with r the speed over the answer speed: give the true answer, per second',
  f:(x,p)=>qpos(x)?qd(x,qa(Q(1),qm(p.r,p.r))):null,
  w:(x,p)=>W3_r21auto5(qd(x,qa(Q(1),qm(p.r,p.r))),[['the K part is left out, as for a car at a crawl',x],['the speed’s share is not squared',qd(x,qa(Q(1),p.r))],['the bottom is multiplied in, not divided',qm(x,qa(Q(1),qm(p.r,p.r)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(p.r)+'²) = '+r});
/* runaway-speed: an oversteering car at r times its runaway speed has a bottom L(1 − r²), so its answer grows to the crawl rule's over 1 − r² */
nl('21·auto5.runaway',{cite:'the runaway-speed technique',mk:()=>({r:pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'an oversteering car runs at '+qs(p.r)+' of its runaway speed, where the crawl’s rule, the speed over the wheelbase, gives a turning answer of '+nm+' per second for each radian of steer; its K below nothing makes the bottom L(1 − r²) with r that share: give the true answer, per second',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),qm(p.r,p.r))):null,
  w:(x,p)=>W3_r21auto5(qd(x,qsub(Q(1),qm(p.r,p.r))),[['the K part is left out, as for a car at a crawl',x],['the share is not squared',qd(x,qsub(Q(1),p.r))],['the bottom is multiplied in, not divided',qm(x,qsub(Q(1),qm(p.r,p.r)))],['the K part is added, as for an understeering car',qd(x,qa(Q(1),qm(p.r,p.r)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.r)+'²) = '+r});
sd('21·auto5.counts','21·auto5','extra-steer figures and turning answers',()=>pick([1,2,3,4,5,6,8,10,12,15]));
//@st
const OK_r21auto5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21auto5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21auto5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21auto5=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21auto5(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const PULL_r21auto5='metres a second gained each second';
SING[PULL_r21auto5]=SING[PULL_r21auto5]||'metre a second gained each second';
/* two-wheel: a speed round a bend of radius R to the sideways pull, v² over R (no walk back: a square root) */
const F_r21auto5_pull=(p,x)=>qd(qm(x,x),Q(p.R)),
  W_r21auto5_pull=(p,x)=>V_r21auto5(F_r21auto5_pull(p,x),PULL_r21auto5,[[qd(x,Q(p.R)),'the speed is not squared'],[qd(qm(x,x),Q(p.R*p.R)),'the radius is squared too'],[qd(qm(x,x),Q(2*p.R)),'the radius is doubled, as if it were the bend’s width across'],[qd(Q(p.R),x),'the radius is divided by the speed']]);
T('21·auto5.pull','21·auto5','metres a second',PULL_r21auto5,'the two-wheel technique',
  (q,c)=>q&&q.v&&qf(q.v)>=5&&qf(q.v)<=45?P_r21auto5(q,[40,45,50,60,75,80,90,100,120,150].map(R=>({R})),F_r21auto5_pull,W_r21auto5_pull,PULL_r21auto5):null,
  p=>'that is the steady speed of a car round a level bend of radius '+p.R+' m; every kilogram of it must be pulled toward the centre by the speed squared over the radius: find that sideways pull in metres a second gained each second',
  F_r21auto5_pull,W_r21auto5_pull);
/* two-wheel: the sideways pull to the whole sideways force on the folded car, the mass times the pull */
const F_r21auto5_force=(p,x)=>qm(x,Q(p.m)),
  W_r21auto5_force=(p,x)=>V_r21auto5(F_r21auto5_force(p,x),'newtons',[[qd(Q(p.m),x),'the mass is divided by the pull'],[qm(x,Q(p.m,1000)),'the mass is taken in tonnes'],[qm(x,Q(p.m,2)),'only one axle’s half is counted, as if the axles shared it evenly'],[qd(qm(x,Q(p.m)),Q(10)),'the force is turned into shares of g as well']]);
T('21·auto5.force','21·auto5',PULL_r21auto5,'newtons','the two-wheel technique',
  q=>q&&q.v&&qf(q.v)>=1/2&&qf(q.v)<=12?P_r21auto5(q,[1000,1200,1300,1500,1600,1800,2000].map(m=>({m})),F_r21auto5_force,W_r21auto5_force,'newtons'):null,
  p=>'that is the sideways pull on a car of '+p.m.toLocaleString('en-US')+' kg in a steady bend, its two tyres on each axle folded into one wheel on its middle line; the two axles’ sideways forces must add to the mass times the pull: find that whole sideways force in newtons',
  F_r21auto5_force,W_r21auto5_force);
/* two-wheel: the whole sideways force to the front axle's share, by the lever products about the balance point, b over L */
const F_r21auto5_front=(p,x)=>qm(x,qd(p.b,qa(p.a,p.b))),
  W_r21auto5_front=(p,x)=>V_r21auto5(F_r21auto5_front(p,x),'newtons',[[qd(x,Q(2)),'the force is split evenly between the axles'],[qm(x,qd(p.a,qa(p.a,p.b))),'the two distances are swapped, giving the front the rear’s share'],[qm(x,qd(p.b,p.a)),'the force is multiplied by the arms’ ratio, not by the share']]);
T('21·auto5.front','21·auto5','newtons','newtons','the two-wheel technique',
  q=>q&&q.v&&qf(q.v)>=100&&qf(q.v)<=60000?P_r21auto5(q,[[Q(1),Q(3,2)],[Q(6,5),Q(9,5)],[Q(3,2),Q(1)],[Q(1),Q(7,5)],[Q(6,5),Q(3,2)],[Q(9,10),Q(9,5)],[Q(11,10),Q(8,5)],[Q(5,4),Q(5,4)]].map(([a,b])=>({a,b})),F_r21auto5_front,W_r21auto5_front,'newtons'):null,
  p=>'that is the whole sideways force on a car in a steady bend, its balance point '+qs(p.a)+' m behind the front axle and '+qs(p.b)+' m ahead of the rear; the two axles’ forces must have equal lever products about it: find the front axle’s force in newtons',
  F_r21auto5_front,W_r21auto5_front);
/* circle: the steering wheel's angle to the road wheels' steer, over the steering ratio */
const F_r21auto5_ratio=(p,x)=>qd(x,Q(p.n)),
  W_r21auto5_ratio=(p,x)=>V_r21auto5(F_r21auto5_ratio(p,x),'degrees of angle',[[qm(x,Q(p.n)),'the angle is multiplied by the ratio'],[qd(x,Q(2*p.n)),'the steer is shared between the two front wheels'],[qd(x,Q(p.n-1)),'the ratio is taken one too small']]);
T('21·auto5.ratio','21·auto5','degrees of angle','degrees of angle','the circle technique',
  (q,c)=>q&&q.v&&qf(q.v)>=6&&qf(q.v)<=720?P_r21auto5(q,[12,14,15,16,18,20].map(n=>({n})),F_r21auto5_ratio,W_r21auto5_ratio,'degrees of angle'):null,
  p=>'that is how far a driver turns the steering wheel on a fixed test circle, and the steering ratio is '+p.n+': find the road wheels’ steer, in degrees',
  F_r21auto5_ratio,W_r21auto5_ratio);
/* answer-speed: the answer speed to the turning rate a held steer gives there, the speed over 2L for each radian */
const F_r21auto5_peak=(p,x)=>qm(p.d,qd(x,qm(Q(2),p.L))),
  W_r21auto5_peak=(p,x)=>V_r21auto5(F_r21auto5_peak(p,x),'radians a second',[[qm(p.d,qd(x,p.L)),'the crawl’s answer, the speed over L, is used and the 2 left out'],[qd(x,qm(Q(2),p.L)),'the steer is left out'],[qd(p.d,qd(x,qm(Q(2),p.L))),'the steer is divided by the answer'],[qm(p.d,qd(x,qm(Q(4),p.L))),'the wheelbase is doubled twice']]);
T('21·auto5.peak','21·auto5','metres a second','radians a second','the answer-speed technique',
  (q,c)=>q&&q.v&&qf(q.v)>=5&&qf(q.v)<=60?P_r21auto5(q,[[Q(5,2),Q(1,10)],[Q(2),Q(1,20)],[Q(5,2),Q(1,20)],[Q(27,10),Q(1,20)],[Q(14,5),Q(1,20)],[Q(3),Q(1,10)],[Q(12,5),Q(1,25)],[Q(5,2),Q(1,25)],[Q(3),Q(1,20)],[Q(14,5),Q(1,50)]].map(([L,d])=>({L,d})),F_r21auto5_peak,W_r21auto5_peak,'radians a second'):null,
  p=>'that is an understeering car’s answer speed, where its turning answer to a fixed steer is greatest, the speed over twice the wheelbase for each radian; the wheelbase is '+qs(p.L)+' m and the car holds a road-wheel steer of '+qs(p.d)+' radian: find its turning rate in radians a second',
  F_r21auto5_peak,W_r21auto5_peak);
//@src
S('21·auto5.s_wheel','21·auto5','degrees of angle','a steering wheel on a test circle',()=>{ const n=pk([30,45,60,90,120,180]), w=pk(WHO); return {v:Q(n),story:w+' holds a car steady on a painted test circle at '+AT()+' with the steering wheel turned '+n+' degrees.'}; });
S('21·auto5.s_speed','21·auto5','metres a second','a car on a steady bend',()=>{ const n=pk([12,15,18,20,24,25,30]), w=pk(WHO); return {v:Q(n),story:w+' drives a car round a steady level bend at '+AT()+' at '+n+' metres a second.'}; });
S('21·auto5.s_pull','21·auto5','metres a second gained each second','a meter on a test circle',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter in a car on a test circle at '+AT()+': a sideways pull of '+n+' metres a second gained each second.'}; });
