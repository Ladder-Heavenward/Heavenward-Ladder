/* 14·nav How Far Do You Travel While Speeding Up or Braking? (air navigation, rung 14). Techniques: look-ahead, latest-burn,
   decision-speed, escape, push-and-coast. Numbers only from the page: 400 m, sinking 6 m/s, ground rising 5 in 100 at 80 m/s, closing
   10 m/s; g = 9.8, an engine pushing 29.4 N on each kilogram (the pushes used here are made-up cases), x = v² ÷ 2(a_E − g), the burn v ÷ (a_E − g); gaining
   2 m/s each second, 2 s to act, braking 3 m/s each second, S = V²/4 + 2V + V²/6; an escape motor's burn ½at², coast (at)² ÷ 2g,
   the gap ½(50 − 15)t²; the coast v² ÷ 2g after a short push of total impulse J leaves J ÷ m; sightings 0.9 and 0.5 of the distance, 40 m apart. Other speeds, pushes, grades and
   ratios are made-up cases.
   The decision speed itself is a root of a quadratic, not exact; the stop distance at a failure speed carries the technique. */
//@st
const V_r14nav=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* look-ahead: metres above ground to seconds, height ÷ (sink + grade × speed) */
T('14·nav.look','14·nav','metres','seconds','the look-ahead technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const c=pk([[6,Q(1,20),80],[4,Q(1,20),60],[5,Q(1,25),75],[3,Q(1,10),70],[2,Q(1,20),60],[8,Q(1,50),100],[4,Q(1,40),80]].filter(c=>nice(qd(q.v,qa(Q(c[0]),qm(c[1],Q(c[2]))))))); return c?{s:c[0],r:c[1],v:c[2]}:null; },
  p=>'that is a plane’s height above the ground beneath it; it flies at '+p.v+' m/s, sinking '+p.s+' m/s, over ground that climbs '+qs(p.r)+' of a metre for each metre ahead: find the seconds to the ground at the present closing rate',
  (p,x)=>qd(x,qa(Q(p.s),qm(p.r,Q(p.v)))),
  (p,x)=>V_r14nav(qd(x,qa(Q(p.s),qm(p.r,Q(p.v)))),[[qd(x,Q(p.s)),'the rising ground is left out, height over sink alone'],[qd(x,qm(p.r,Q(p.v))),'the plane’s own sink is left out'],[qf(qm(p.r,Q(p.v)))<p.s?qd(x,qa(Q(p.s),qn(qm(p.r,Q(p.v))))):null,'the ground’s rise is taken off the sink'],[qd(x,qm(Q(2),qa(Q(p.s),qm(p.r,Q(p.v))))),'the time is halved, as if the caution’s twice were part of it']]));
/* latest-burn: metres a second of fall to metres, v² ÷ 2(a_E − g); the engine's push a made-up case, n more than g */
T('14·nav.brake','14·nav','metres a second','metres','the latest-burn technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const n=pk([10,20,25,30,40].filter(n=>nice(qd(qm(q.v,q.v),Q(2*n))))); return n?{n}:null; },
  p=>'that is the speed of a booster falling tail first with its engine off; lit at full the engine pushes '+(p.n+9.8)+' N on each kilogram, and g is 9.8: find the height at which full braking must start, in metres',
  (p,x)=>qd(qm(x,x),Q(2*p.n)),
  (p,x)=>V_r14nav(qd(qm(x,x),Q(2*p.n)),[[qd(qm(x,x),Q(10*p.n+98,5)),'gravity is not taken from the engine’s push'],[qd(qm(x,x),Q(p.n)),'the 2 of the speed-squared link is left out'],[qd(qm(x,x),Q(4*p.n)),'the 2 is put in twice'],[qd(qm(x,x),Q(10*p.n+196,5)),'gravity is added to the engine’s push'],[qd(x,Q(2*p.n)),'the speed is not squared']]));
/* latest-burn: metres a second to seconds of burn, v ÷ (a_E − g) */
T('14·nav.burn','14·nav','metres a second','seconds','the latest-burn technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const n=pk([10,20,25,30,40].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the speed of a booster falling tail first when its engine is lit at full, pushing '+(p.n+9.8)+' N on each kilogram, with g 9.8: find how long the burn lasts until it stops, in seconds',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r14nav(qd(x,Q(p.n)),[[qd(x,Q(10*p.n+98,10)),'gravity is not taken from the engine’s push'],[qd(x,Q(49,5)),'the speed is divided by g alone'],[qd(x,Q(2*p.n)),'the 2 of the speed-squared link is put in'],[qm(x,Q(p.n)),'the speed is multiplied by the push']]));
/* decision-speed: metres a second of failure speed to metres of stop distance, run-up + reaction + braking */
T('14·nav.stop','14·nav','metres a second','metres','the decision-speed technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>90||qf(q.v)<10) return null; const c2=pk([[2,2,3],[2,1,3],[2,2,4],[3,2,4],[2,3,3]].filter(([a,t,b])=>nice(qa(qa(qd(qm(q.v,q.v),Q(2*a)),qm(Q(t),q.v)),qd(qm(q.v,q.v),Q(2*b)))))); return c2?{a:c2[0],t:c2[1],b:c2[2]}:null; },
  p=>'that is the speed at which an airliner’s engine fails on its take-off run; it gained '+p.a+' m/s each second from rest, the crew take '+p.t+' s at that speed to act, and braking loses '+p.b+' m/s each second: find the stop distance from the start of the run, in metres',
  (p,x)=>qa(qa(qd(qm(x,x),Q(2*p.a)),qm(Q(p.t),x)),qd(qm(x,x),Q(2*p.b))),
  (p,x)=>V_r14nav(qa(qa(qd(qm(x,x),Q(2*p.a)),qm(Q(p.t),x)),qd(qm(x,x),Q(2*p.b))),[[qa(qm(Q(p.t),x),qd(qm(x,x),Q(2*p.b))),'the run-up to the failure is left out'],[qa(qd(qm(x,x),Q(2*p.a)),qd(qm(x,x),Q(2*p.b))),'the seconds to act are left out'],[qa(qa(qd(qm(x,x),Q(p.a)),qm(Q(p.t),x)),qd(qm(x,x),Q(p.b))),'the speed-squared link is used without its 2']]));
/* escape: seconds of burn to metres reached, ½at² + (at)² ÷ 2g, the net push k times g */
T('14·nav.escape','14·nav','seconds','metres','the escape technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const k=pk([3,4,5].filter(k=>nice(qm(qm(q.v,q.v),Q(49*k*(k+1),10))))); return k?{k}:null; },
  p=>'that is how long an escape motor burns; after g it gives the capsule a net push of '+(98*p.k/10)+' N on each kilogram, '+p.k+' times g = 9.8, from rest: find the height reached, the burn and then the coast, in metres',
  (p,x)=>qm(qm(x,x),Q(49*p.k*(p.k+1),10)),
  (p,x)=>V_r14nav(qm(qm(x,x),Q(49*p.k*(p.k+1),10)),[[qm(qm(x,x),Q(49*p.k,10)),'only the burn is counted; the coast after it is left out'],[qm(qm(x,x),Q(49*p.k*p.k,10)),'only the coast is counted'],[qm(qm(x,x),Q(98*p.k,10)),'the coast is slowed by the motor’s push, not by g']]));
/* escape: seconds to metres of gap from the rocket below, ½(a₁ − a₂)t² */
T('14·nav.gap','14·nav','seconds','metres','the escape technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const c2=pk([[50,15],[40,10],[45,15],[60,20],[50,20]].filter(([a,b])=>nice(qm(qm(q.v,q.v),Q(a-b,2))))); return c2?{a:c2[0],b:c2[1]}:null; },
  p=>'that is how long an escape motor has burned; the capsule gains '+p.a+' m/s each second and the failing rocket below, from the same place at the same speed, still gains '+p.b+': find the gap between them, in metres',
  (p,x)=>qm(qm(x,x),Q(p.a-p.b,2)),
  (p,x)=>V_r14nav(qm(qm(x,x),Q(p.a-p.b,2)),[[qm(qm(x,x),Q(p.a,2)),'the rocket below is taken to stand still'],[qm(qm(x,x),Q(p.a-p.b)),'the half is left out'],[qm(qm(x,x),Q(p.a+p.b,2)),'the accelerations are added']]));
/* push-and-coast: kilograms of rocket to metres of peak, the speed J ÷ m at burnout and the coast (J ÷ m)² ÷ 2g */
T('14·nav.peak','14·nav','kilograms','metres','the push-and-coast technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const J=pk([Q(7,2),Q(7),Q(14),Q(21),Q(28),Q(35)].filter(J=>{ const v=qd(J,q.v), h=qd(qm(v,v),Q(98,5)); return qf(v)<=150&&qf(h)>=1&&nice(h); })); return J?{J}:null; },
  p=>'that is the mass of a small rocket whose motor’s label prints a total impulse of '+qs(p.J).replace('7/2','3.5')+' newton seconds; for a short push the speed at burnout is the impulse over the mass, and the coast after it adds the square of that speed over twice g, 9.8: find the height it coasts after burnout, in metres',
  (p,x)=>{ const v=qd(p.J,x); return qd(qm(v,v),Q(98,5)); },
  (p,x)=>{ const v=qd(p.J,x), r=qd(qm(v,v),Q(98,5)); return V_r14nav(r,[[qd(v,Q(98,5)),'the speed is not squared'],[qd(qm(v,v),Q(49,5)),'the 2 is left out'],[qd(qm(p.J,p.J),Q(98,5)),'the impulse is taken as the speed, the mass left out'],[qd(qm(v,v),Q(196,5)),'the 2 is put in twice'],[qd(qm(v,x),Q(98,5)),'the impulse is used where the speed should be squared']]); });
/* push-and-coast: metres between two sighting stations in line to the peak's height, h = abG ÷ (a − b) */
T('14·nav.sight','14·nav','metres','metres','the push-and-coast technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const c=pk([[Q(9,10),Q(1,2)],[Q(1),Q(1,2)],[Q(3,4),Q(1,2)],[Q(1),Q(3,5)],[Q(4,5),Q(2,5)]].filter(([a,b])=>nice(qd(qm(qm(a,b),q.v),qa(a,qn(b)))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the gap between two sighting stations in line with a rocket’s peak; from the nearer the peak stands '+qs(p.a)+' of its distance high, from the further '+qs(p.b)+': find the peak’s height, in metres',
  (p,x)=>qd(qm(qm(p.a,p.b),x),qa(p.a,qn(p.b))),
  (p,x)=>V_r14nav(qd(qm(qm(p.a,p.b),x),qa(p.a,qn(p.b))),[[qd(qm(p.b,x),qa(p.a,qn(p.b))),'the distance to below the peak is given, not its height'],[qm(p.a,x),'the gap is taken as the distance from the nearer station'],[qd(x,qa(p.a,qn(p.b))),'the gap is divided by the difference of the ratios and left there']]));
//@src
S('14·nav.s_booster','14·nav','metres a second','a booster coming home',()=>{ const n=pk([70,140,210,280]), w=pk(WHO); return {v:Q(n),story:w+' watches the telemetry of a returning booster at '+AT()+': it falls at '+n+' metres a second.'}; });
S('14·nav.s_ground','14·nav','metres','height above the ground',()=>{ const n=pk([200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the radio height of a small plane at '+AT()+': '+n+' metres above the ground.'}; });
S('14·nav.s_pop','14·nav','kilograms','a small rocket',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(7,10),'0.7']]), w=pk(WHO); return {v:n[0],story:w+' weighs a small rocket, motor and all, in a park at '+AT()+': '+n[1]+' kilogram'+(n[1]==='1'?'':'s')+'.'}; });
S('14·nav.s_burn','14·nav','seconds','an escape motor’s burn',()=>{ const n=pk([2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' reads an escape motor’s test sheet at '+AT()+': it burns for '+n+' seconds.'}; });
