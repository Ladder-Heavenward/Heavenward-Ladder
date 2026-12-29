/* 21·space4 How Does a Spacecraft Turn Without Pushing? (spacecraft, rung 21). Techniques: kept-spin, wheel, tipping-gyro, widest-axis,
   gravity-boom, coil, empty-and-stop, spin-up, despin. Numbers only from the page: a satellite of spin sum 2000 kg m², a wheel of spin sum
   0.04 kg m²; outside twists adding about 1.7 N m s a day, a 20 N m s wheel; a 1 N thruster on a 1 m arm; a gyro store of 4760 N m s swung
   at 0.05 rad/s, a small one of 15 N m s at 1 rad/s; a spinning craft of spin sum 10 and 40 kg m² holding 62.8 N m s; torque rods of at most
   3 ten-thousandths of a newton metre, about half that on average; a coil of 200 turns, 0.1 A, 0.01 m²; a ring with its mass at the rim,
   I ≈ mr²; propellant Iω over the arm over the exhaust speed, 3000 m/s. Other spin sums, rates, arms and coils are made-up cases.
   New units: newton metre seconds (the spin store; no unit of the web means it), ways out to radians a second, days, minutes, seconds,
   joules, kilograms and newton metres of turning push; kilogram square metres (the spin sum, as other batches name it), ways out to the
   store and back to kilograms.
   No link: the gravity boom's twist itself needs n², never exact at the page's heights (its sin 2θ share is linked); the coil's twist
   needs the field in millionths of a tesla, too small for the walk. */
//@nl
const W_r21space4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* gravity-boom: a boom tilted from upright by an angle whose tangent is t feels the share sin 2θ = 2t/(1 + t²) of the largest twist */
nl('21·space4.tilt',{cite:'the gravity-boom technique',mk:()=>({}),
  say:(p,x,nm)=>'a gravity boom is tilted from upright by an angle whose tangent is '+nm+', and gravity’s slope twists it back in step with sin 2θ; give sin 2θ, the share of the largest twist it feels',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const r=qd(qm(Q(2),x),qa(Q(1),qm(x,x))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const r=qd(qm(Q(2),x),qa(Q(1),qm(x,x))); return W_r21space4(r,[['the tangent is doubled as if it were the angle, sin 2θ taken as 2θ',qm(Q(2),x)],['the 2 of the double angle is left out',qd(x,qa(Q(1),qm(x,x)))],['the cosine of twice the angle is used',qd(qsub(Q(1),qm(x,x)),qa(Q(1),qm(x,x)))],['the tangent is taken as the share',x],['the share is turned upside down',qd(qa(Q(1),qm(x,x)),qm(Q(2),x))]]); },
  ln:(x,p,r)=>'sin 2θ = 2 tan θ ÷ (1 + tan²θ) = 2 × '+qs(x)+' ÷ (1 + '+qs(qm(x,x))+') = '+r});
/* coil: a coil's strength is its turns times its current times its area, in amp square metres */
nl('21·space4.coil',{cite:'the coil technique',mk:()=>pick([{i:Q(1,10),a:Q(1,100),is:'0.1',as:'0.01'},{i:Q(1,5),a:Q(1,50),is:'0.2',as:'0.02'},{i:Q(1,2),a:Q(1,20),is:'0.5',as:'0.05'},{i:Q(1),a:Q(1,100),is:'1',as:'0.01'}]),
  say:(p,x,nm)=>'a flat coil of '+nm+' turns carries '+p.is+' amps round an area of '+p.as+' square metres; give its strength, turns times current times area, in amp square metres',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)) return null; const r=qm(qm(Q(n),p.i),p.a); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const r=qm(qm(x,p.i),p.a); return W_r21space4(r,[['the area is left out',qm(x,p.i)],['the current is left out',qm(x,p.a)],['the turns are left out, as if the coil had one',qm(p.i,p.a)],['half the turns are taken, as if each turn counted on one side only',qd(r,Q(2))],['the turns are doubled for the two sides of each loop',qm(r,Q(2))]]); },
  ln:(x,p,r)=>'NIA = '+qs(x)+' × '+p.is+' × '+p.as+' = '+r});
sd('21·space4.counts','21·space4','tilts and coil turns',()=>pick([pick([Q(1,3),Q(1,2),Q(2),Q(3)]),pick([100,200,250,300,400,500,600])]));
//@st
const B_r21space4=BigInt, PR_r21space4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space4(Math.round(v.p)), d=B_r21space4(v.q); if(k>=0) n*=B_r21space4(10)**B_r21space4(k); else d*=B_r21space4(10)**B_r21space4(-k); if(n%d!==B_r21space4(0)) continue; const t=n/d; if(t>=B_r21space4(10)&&t<B_r21space4(10000)) return true; } return false; };
const V_r21space4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space4=v=>String(+(v.p/v.q).toFixed(4));
SING['newton metre seconds']='newton metre second';
SING['kilogram square metres']='kilogram square metre';
/* kept-spin: a twist held for a time hands over its own size of spin store each second */
T('21·space4.motor','21·space4','newton metres of turning push','newton metre seconds','the kept-spin technique',
  q=>{ const t=pk([5,10,20,30,60,100,120].filter(t=>OK_r21space4(qm(q.v,Q(t)),'newton metre seconds'))); return t?{t}:null; },
  p=>'that is the twist a wheel’s motor gives inside a closed craft, held for '+p.t+' seconds, and the craft feels the same twist the other way; a twist changes a spin store by its own size each second: find the store the craft gains, in newton metre seconds',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r21space4(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the twist is divided by the time'],[qm(x,Q(p.t*p.t)),'the time is squared, as for an angle turned'],[qd(qm(x,Q(p.t)),Q(2)),'the store is halved, as for the first half of a turn only'],[Q(0),'the motor is taken to give the craft no store, being inside it']],'newton metre seconds'));
/* spin store = spin sum × turn rate */
T('21·space4.store','21·space4','kilogram square metres','newton metre seconds','the kept-spin technique',
  q=>{ const w=pk([Q(1,20),Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(2)].filter(w=>OK_r21space4(qm(q.v,w),'newton metre seconds'))); return w?{w}:null; },
  p=>'that is the spin sum of a craft about its turning axis, and it turns at '+DC_r21space4(p.w)+' radian'+(qe(p.w,Q(1))?'':'s')+' a second; its spin store is its spin sum times its turn rate: find the store in newton metre seconds',
  (p,x)=>qm(x,p.w),
  (p,x)=>V_r21space4(qm(x,p.w),[[qd(x,p.w),'the spin sum is divided by the rate'],[qm(x,qm(p.w,p.w)),'the rate is squared, as in the energy of turning'],[qd(qm(x,p.w),Q(2)),'a half is put in, as in the energy of turning'],[x,'the spin sum is taken as the store']],'newton metre seconds'));
/* kept-spin: the store a craft must lose, handed to a wheel of small spin sum, sets the wheel's rate */
T('21·space4.wheelrate','21·space4','newton metre seconds','radians a second','the kept-spin technique',
  q=>{ const i=pk([Q(1,25),Q(1,20),Q(1,10),Q(1,5),Q(1,2),Q(2)].filter(i=>OK_r21space4(qd(q.v,i),'radians a second'))); return i?{i}:null; },
  p=>'that is the spin store a craft must lose to stop a turn, and a motor hands all of it to a reaction wheel of spin sum '+DC_r21space4(p.i)+' kg m², the twists between them equal and opposite: find how fast the wheel must turn, in radians a second',
  (p,x)=>qd(x,p.i),
  (p,x)=>V_r21space4(qd(x,p.i),[[qm(x,p.i),'the store is multiplied by the wheel’s spin sum'],[qd(p.i,x),'the division is turned round'],[qd(x,qm(p.i,Q(2))),'the store is taken to be shared half and half between wheel and craft']],'radians a second'));
/* wheel: a wheel's room in store over the store the steady outside twists bring each day */
T('21·space4.fill','21·space4','newton metre seconds','days','the wheel technique',
  q=>{ const k=pk([Q(1,2),Q(3,2),Q(2),Q(5,2),Q(4)].filter(k=>OK_r21space4(qd(q.v,k),'days')&&qf(qd(q.v,k))>=1)); return k?{k}:null; },
  p=>'that is the store a reaction wheel can take before its top safe speed, and the steady part of the outside twists brings '+DC_r21space4(p.k)+' newton metre second'+(qe(p.k,Q(1))?'':'s')+' a day, the swinging part cancelling over each lap: find how many days until it is full',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r21space4(qd(x,p.k),[[qm(x,p.k),'the room is multiplied by the store a day'],[qd(p.k,x),'the division is turned round'],[qd(x,qm(p.k,Q(2))),'the swinging twists are counted too, as if they doubled the store a day']],'days'));
/* tipping-gyro: a store H swung on its gimbal at Ω twists the craft by HΩ */
T('21·space4.gyro','21·space4','newton metre seconds','newton metres of turning push','the tipping-gyro technique',
  q=>{ const w=pk([Q(1,20),Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(2)].filter(w=>OK_r21space4(qm(q.v,w),'newton metres of turning push'))); return w?{w}:null; },
  p=>'that is the spin store of a wheel kept at a steady speed inside a gimbal, and the gimbal motor swings its axle at '+DC_r21space4(p.w)+' radian'+(qe(p.w,Q(1))?'':'s')+' a second; the craft feels the store times the swing rate: find that twist in newton metres of turning push',
  (p,x)=>qm(x,p.w),
  (p,x)=>V_r21space4(qm(x,p.w),[[qd(x,p.w),'the store is divided by the swing rate'],[qm(x,qm(p.w,p.w)),'the swing rate is squared'],[x,'the store is taken as the twist'],[qd(qm(x,p.w),Q(2)),'a half is put in, as if the swing ran up from rest']],'newton metres of turning push'));
/* widest-axis: energy of turning L²/(2I) for a store L about an axis of spin sum I */
T('21·space4.widest','21·space4','newton metre seconds','joules','the widest-axis technique',
  (q,c)=>{ const i=pk([5,10,20,25,40,50,100].filter(i=>OK_r21space4(qd(qm(q.v,q.v),Q(2*i)),'joules'))); return i?{i}:null; },
  p=>'that is the spin store of a spinning craft about an axis of spin sum '+p.i+' kg m²; its energy of turning is the store squared over twice the spin sum: find that energy in joules',
  (p,x)=>qd(qm(x,x),Q(2*p.i)),
  (p,x)=>V_r21space4(qd(qm(x,x),Q(2*p.i)),[[qd(x,Q(2*p.i)),'the store is not squared'],[qd(qm(x,x),Q(p.i)),'the 2 below is left out'],[x,'the store is taken as the energy'],[qd(qm(x,x),Q(4*p.i)),'the half is put in twice']],'joules'));
/* wheel: emptying by a thruster on an arm takes the store over the thruster's twist */
T('21·space4.dump','21·space4','newton metre seconds','seconds','the wheel technique',
  q=>{ const c=pk([[1,2],[2,1],[2,2],[5,1],[5,2],[10,1],[10,3],[2,3]].filter(([F,r])=>OK_r21space4(qd(q.v,Q(F*r)),'seconds'))); return c?{F:c[0],r:c[1]}:null; },
  p=>'that is the store in a craft’s wheels, emptied by a thruster of '+p.F+' newton'+(p.F===1?'':'s')+' on an arm of '+p.r+' metre'+(p.r===1?'':'s')+' while the wheels slow to keep the craft still: find how long the thruster fires, in seconds',
  (p,x)=>qd(x,Q(p.F*p.r)),
  (p,x)=>V_r21space4(qd(x,Q(p.F*p.r)),[[qd(x,Q(p.F)),'the arm is left out'],[qm(x,Q(p.F*p.r)),'the store is multiplied by the twist'],[qd(qm(x,Q(p.r)),Q(p.F)),'the arm is put on top']],'seconds'));
/* empty-and-stop: rods of most twist k ten-thousandths of a newton metre, half that on average, empty a day's store in 1000H/(3k) minutes */
T('21·space4.rods','21·space4','newton metre seconds','minutes','the empty-and-stop technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=60)) return null; const k=pk([2,3,4,5,6].filter(k=>OK_r21space4(qd(qm(q.v,Q(1000)),Q(3*k)),'minutes'))); return k?{k}:null; },
  p=>'that is the store a craft’s wheels take in each day; its torque rods give at most '+p.k+' ten-thousandths of a newton metre, about half that on average once the blind spot is allowed for, and each second a twist takes off its own size of store: find how long the rods must run each day, in minutes',
  (p,x)=>qd(qm(x,Q(1000)),Q(3*p.k)),
  (p,x)=>V_r21space4(qd(qm(x,Q(1000)),Q(3*p.k)),[[qd(qm(x,Q(500)),Q(3*p.k)),'the most twist is used for the whole run, forgetting the blind spot'],[qd(qm(x,Q(1000)),Q(180*p.k)),'the seconds are divided by 3600, giving hours'],[qd(qm(x,Q(2000)),Q(3*p.k)),'the average is halved twice']],'minutes'));
/* spin-up: a ring with its mass at the rim has spin sum near mr² */
T('21·space4.ring','21·space4','kilograms','kilogram square metres','the spin-up technique',
  q=>{ const r=pk([2,3,4,5,6,10].filter(r=>OK_r21space4(qm(q.v,Q(r*r)),'kilogram square metres'))); return r?{r}:null; },
  p=>'that is the mass of a ring '+p.r+' m in radius with nearly all its mass at the rim; its spin sum is near its mass times its radius squared: find the spin sum in kilogram square metres',
  (p,x)=>qm(x,Q(p.r*p.r)),
  (p,x)=>V_r21space4(qm(x,Q(p.r*p.r)),[[qm(x,Q(p.r)),'the radius is not squared'],[qd(qm(x,Q(p.r*p.r)),Q(2)),'the ring is taken as a solid disc, half mr²'],[qm(x,Q(4*p.r*p.r)),'the width, twice the radius, is squared']],'kilogram square metres'));
/* despin: propellant about the store over the arm over the exhaust speed */
T('21·space4.despin','21·space4','newton metre seconds','kilograms','the despin technique',
  q=>{ const c=pk([[2,2000],[3,2000],[5,2000],[10,2500],[20,2500],[30,3000],[5,3000],[10,3000]].filter(([r,v])=>OK_r21space4(qd(q.v,Q(r*v)),'kilograms'))); return c?{r:c[0],v:c[1]}:null; },
  p=>'that is the spin store of a tumbling body, taken away by thrusters fired against its fixed direction at an arm of '+p.r+' m, their exhaust leaving at '+p.v.toLocaleString('en-US')+' m/s: find the propellant, the store over the arm over the exhaust speed, in kilograms',
  (p,x)=>qd(x,Q(p.r*p.v)),
  (p,x)=>V_r21space4(qd(x,Q(p.r*p.v)),[[qd(x,Q(p.v)),'the arm is left out'],[qd(qm(x,Q(p.r)),Q(p.v)),'the arm is put on top'],[qd(x,Q(2*p.r*p.v)),'the arm is taken as the width across, not the radius']],'kilograms'));
//@src
S('21·space4.s_sat','21·space4','kilogram square metres','an observing satellite’s spin sum',()=>{ const n=pk([500,1000,1500,2000,2500,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads an observing satellite’s spin sum about its turning axis from its design sheet at '+AT()+': '+n.toLocaleString('en-US')+' kilogram square metres.'}; });
S('21·space4.s_wheel','21·space4','newton metre seconds','a reaction wheel’s rated store',()=>{ const n=pk([2,4,5,8,12,20,40]), w=pk(WHO); return {v:Q(n),story:w+' checks the rating of a reaction wheel at '+AT()+': it holds at most '+n+' newton metre seconds.'}; });
