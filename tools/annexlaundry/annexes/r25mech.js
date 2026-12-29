/* 25·mech How Does Moving Water Turn a Turbine? (mechanical, rung 25). Techniques: torque (force times arm, power = torque × ω,
   u = ωr), spin, turbine-swirl, speed triangles, best speed. The page names one technique, the turbine-swirl technique, and every
   link cites it.
   Already live: 25·mech.swirl and 25·mech.flow (blade speed to joules a kilogram to watts), the number link 25·mech.power
   (2u(V − u)), 25·mech.wheel and the source 25·mech.runner. This file adds the rest of the page.
   Numbers only from the page: torque F r, power torque × ω, blade speed ωr, torque ṁ(r₁w₁ − r₂w₂), best cup speed V/2.
   Forces, arms, turning rates, flows, radii and swirls are made-up cases.
   No link of its own: the speed triangles' exit swirl 2u − V is folded into 25·mech.power and into the best-speed station. */
//@st
const SI_r25mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r25mech=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25mech(v);
const qsub_r25mech=(a,b)=>qa(a,qn(b));
const V_r25mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r25mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* best speed: a jet's speed to the cup speed that takes out everything, V/2 */
T('25·mech.best','25·mech','metres a second','metres a second of blade speed','the turbine-swirl technique',
  q=>qf(q.v)<=200&&OK_r25mech(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the speed of a jet striking the cups of a wheel; the power per kilogram, 2u(V − u), is greatest when the cups run at half the jet’s speed, and then the water leaves with no swirl: find the best cup speed in metres a second',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r25mech(qd(x,Q(2)),[[x,'the cups are taken to do best running as fast as the jet'],[qd(x,Q(4)),'the half is halved again'],[qm(x,Q(2,3)),'the cups are run at two thirds of the jet, as for a different kind of wheel'],[qm(x,Q(2)),'the faster wheel is taken to give the more power']]));
/* torque: a turning rate to the blade's own speed, u = ωr */
T('25·mech.rim','25·mech','radians a second','metres a second of blade speed','the turbine-swirl technique',
  q=>{ const r=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3,4)].filter(r=>qf(q.v)<=500&&OK_r25mech(qm(q.v,r)))); return r?{r}:null; },
  p=>'that is the turning rate of a turbine’s wheel, and its blades sit '+qs(p.r)+' metre'+(qe(p.r,Q(1))||p.r.p<p.r.q?'':'s')+' from the shaft; the blade’s own speed is the turning rate times the radius: find it in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r25mech(qm(x,p.r),[[qd(x,p.r),'the turning rate is divided by the radius'],[qm(x,qm(p.r,Q(2))),'the diameter is used for the radius'],[x,'the turning rate is taken as the speed'],[qm(x,qm(p.r,p.r)),'the radius is squared']]));
/* torque: a sideways force to the torque it makes at arm r */
T('25·mech.torque','25·mech','newtons','newton metres of turning push','the turbine-swirl technique',
  q=>{ const r=pk([Q(1,2),Q(3,2),Q(2),Q(3),Q(3,4)].filter(r=>OK_r25mech(qm(q.v,r)))); return r?{r}:null; },
  p=>'that force pushes sideways on a wheel’s blades '+qs(p.r)+' metre'+(p.r.p<p.r.q?'':'s')+' from the shaft, and torque is force times arm: find the torque on the shaft in newton metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r25mech(qm(x,p.r),[[qd(x,p.r),'the force is divided by the arm'],[qm(x,qm(p.r,Q(2))),'the arm is measured across the wheel, not from the shaft'],[x,'the force is taken as the torque'],[qa(x,p.r),'the arm is added to the force']]));
/* torque: torque on the shaft to power, torque times the turning rate */
T('25·mech.turn','25·mech','newton metres of turning push','watts','the turbine-swirl technique',
  q=>{ const w=pk([10,20,25,40,50,100].filter(w=>OK_r25mech(qm(q.v,Q(w))))); return w?{w}:null; },
  p=>'that is the torque on a turbine’s shaft, turning at '+p.w+' radians a second, and power is torque times turning rate: find the power in watts',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V_r25mech(qm(x,Q(p.w)),[[qd(x,Q(p.w)),'the torque is divided by the turning rate'],[x,'the torque is taken as the power'],[qm(x,Q(p.w*p.w)),'the turning rate is squared'],[qa(x,Q(p.w)),'the turning rate is added']]));
/* spin: a flow of water to the torque on the wheel, ṁ(r₁w₁ − r₂w₂) */
T('25·mech.spin','25·mech','kilograms a second','newton metres of turning push','the turbine-swirl technique',
  q=>{ const o=pk([[Q(1,2),20,Q(1,2),4],[Q(1),10,Q(1),2],[Q(2),15,Q(2),5],[Q(3,2),12,Q(3,2),0],[Q(1,2),30,Q(1,2),10],[Q(1),8,Q(1,2),4]].filter(([a,w1,b,w2])=>OK_r25mech(qm(q.v,qsub_r25mech(qm(a,Q(w1)),qm(b,Q(w2))))))); return o?{r1:o[0],w1:o[1],r2:o[2],w2:o[3]}:null; },
  p=>'that much water flows each second through a turbine’s wheel; it comes in '+qs(p.r1)+' m from the shaft swirling round at '+p.w1+' metres a second and leaves '+qs(p.r2)+' m out '+(p.w2?'swirling at '+p.w2+' metres a second':'with no swirl')+', and the torque on the wheel is the spin in each second less the spin out, ṁ(r₁w₁ − r₂w₂): find the torque in newton metres',
  (p,x)=>qm(x,qsub_r25mech(qm(p.r1,Q(p.w1)),qm(p.r2,Q(p.w2)))),
  (p,x)=>V_r25mech(qm(x,qsub_r25mech(qm(p.r1,Q(p.w1)),qm(p.r2,Q(p.w2)))),[[qm(x,qm(p.r1,Q(p.w1))),'the spin that leaves is not taken off'],[qm(x,qa(qm(p.r1,Q(p.w1)),qm(p.r2,Q(p.w2)))),'the spin in and out are added'],[qm(x,Q(p.w1-p.w2)),'the radius is left out, so torque is taken as flow times speed'],[qm(x,qsub_r25mech(qm(p.r2,Q(p.w2)),qm(p.r1,Q(p.w1)))),'the torque on the water is given, not on the wheel']]));
//@src
S('25·mech.s_jet','25·mech','metres a second','a jet from a nozzle',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' times the jet leaving a nozzle at the foot of a pipe at '+AT()+': it moves at '+n+' metres a second.'}; });
S('25·mech.s_flow','25·mech','kilograms a second','water through a small turbine',()=>{ const n=pk([5,10,20,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' gauges the water running through a small turbine at '+AT()+': '+n+' kilograms a second.'}; });
