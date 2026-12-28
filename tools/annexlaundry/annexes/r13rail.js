/* 13·rail How Do Train Brakes Reach Every Car? (trains, rung 13). Techniques: train-pipe, meeting-point, refill, emergency, vacuum-brake,
   motor-brake, rail-current. Numbers only from the page: pipe at 620 kPa; an empty wagon's load valve gives 0.4 of the pressure;
   tank 60 L, cylinder 24 L (or 30 L), outside air 100 kPa, tank and cylinder meeting at 443 kPa, with a second tank of 60 L at 517;
   a vacuum held about 70 kPa below the outside air, at most the whole 100; a train of 4,000 tonnes on a 1 in 100 hill, its drag 0.002,
   at 15 m/s, shedding about 4.7 MW; a motor brake's pull is its power over the speed; a rail brake's power is its pull times the speed.
   Other volumes, piston areas, train weights and speeds are cases.
   No link: the refill technique is the meeting-point sum again from a lower tank, so it has no link of its own. */
//@st
const SI_r13rail=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13rail=(v,u)=>u?SI_r13rail(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13rail=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13rail(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13rail=v=>v.p/v.q, sub_r13rail=(a,b)=>qa(a,qn(b)), KP_r13rail=[3,-3,9], KN_r13rail=[3,-6,9], KW_r13rail=[3,-9,9];
/* train-pipe: a loaded wagon's cylinder pressure to the empty wagon's, cut to 0.4 by the load valve */
T('13·rail.load','13·rail','kilopascals','kilopascals','the train-pipe technique',
  q=>F_r13rail(q.v)>=50&&F_r13rail(q.v)<=1000&&OK_r13rail(qm(q.v,Q(2,5)),KP_r13rail)?{}:null,
  ()=>'that is the cylinder pressure a freight wagon’s brake works at when the wagon is loaded; empty, a valve that feels how far its springs are squeezed cuts the pressure to 0.4 of that, so the shoes cannot lock its wheels: find the empty wagon’s cylinder pressure, in kilopascals',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V3_r13rail(qm(x,Q(2,5)),[[qm(x,Q(3,5)),'the pressure is cut by 0.4, not to it'],[qm(x,Q(5,2)),'the pressure is divided by 0.4'],[x,'the same brake strength is kept empty and full']],KP_r13rail));
/* meeting-point: the pipe's gauge pressure, which fills the tank, to where tank and cylinder meet, p × Vt ÷ (Vt + Vc) on the gauge */
T('13·rail.meet','13·rail','kilopascals','kilopascals','the meeting-point technique',
  q=>{ if(!(F_r13rail(q.v)>=50&&F_r13rail(q.v)<=1000)) return null; const c=pk([[60,24],[60,30],[60,20],[60,40]].filter(([t,c])=>OK_r13rail(qm(q.v,Q(t,t+c)),KP_r13rail))); return c?{t:c[0],c:c[1]}:null; },
  p=>'that is the gauge pressure of a full train pipe, to which a wagon’s '+p.t+'-litre tank is filled, while its '+p.c+'-litre brake cylinder stands open to the outside air at 100 kilopascals whole; let the pipe fall far enough and the tank pours into the cylinder until they share one pressure, a fixed amount of air keeping its whole pressure times its volume: find that meeting pressure on the gauge, in kilopascals',
  (p,x)=>qm(x,Q(p.t,p.t+p.c)),
  (p,x)=>V3_r13rail(qm(x,Q(p.t,p.t+p.c)),[[qa(qm(x,Q(p.t,p.t+p.c)),Q(100)),'the whole pressure is given, the outside air not taken off again'],[qm(x,Q(p.c,p.t+p.c)),'the two volumes are swapped'],[qm(x,Q(p.t,p.c)),'the tank is divided by the cylinder alone']],KP_r13rail));
/* emergency: the pipe's gauge pressure to the emergency meeting point, two tanks into one cylinder, p × 2Vt ÷ (2Vt + Vc) */
T('13·rail.emerg','13·rail','kilopascals','kilopascals','the emergency technique',
  q=>{ if(!(F_r13rail(q.v)>=100&&F_r13rail(q.v)<=1000)) return null; const c=pk([[60,24],[60,30],[60,20],[60,40]].filter(([t,c])=>OK_r13rail(qm(q.v,Q(2*t,2*t+c)),KP_r13rail))); return c?{t:c[0],c:c[1]}:null; },
  p=>'that is the gauge pressure to which a wagon’s two '+p.t+'-litre tanks are filled, the second kept for emergencies alone; in an emergency both pour into the '+p.c+'-litre brake cylinder, which stood open to the outside air, until all three share one pressure: find that pressure on the gauge, in kilopascals',
  (p,x)=>qm(x,Q(2*p.t,2*p.t+p.c)),
  (p,x)=>V3_r13rail(qm(x,Q(2*p.t,2*p.t+p.c)),[[qm(x,Q(p.t,p.t+p.c)),'the emergency tank is forgotten, as in an ordinary application'],[qa(qm(x,Q(2*p.t,2*p.t+p.c)),Q(100)),'the whole pressure is given, the outside air not taken off again'],[qm(x,Q(p.t,2*p.t+p.c)),'only one tank’s air is shared over all three spaces'],[qm(x,Q(2*p.t,p.t+p.c)),'the second tank’s air is counted but not its room']],KP_r13rail));
/* vacuum-brake: how far the pipe is held below the outside air to the push on a piston, difference × area */
T('13·rail.vac','13·rail','kilopascals','kilonewtons','the vacuum-brake technique',
  q=>{ if(!(F_r13rail(q.v)>=5&&F_r13rail(q.v)<=100)) return null; const a=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(1,10),'0.1']].filter(([a])=>OK_r13rail(qm(q.v,a),KN_r13rail))); return a?{a:a[0],t:a[1]}:null; },
  p=>'that is how far below the outside air a vacuum brake holds its train pipe and the space above each piston; to brake, air is let into the pipe below the pistons, and the push is that difference times a piston’s area, here '+p.t+' square metres: find the push on one piston, in kilonewtons',
  (p,x)=>qm(x,p.a),
  (p,x)=>V3_r13rail(qm(x,p.a),[[qm(Q(100),p.a),'the whole outside pressure is used, not the difference'],[qm(sub_r13rail(Q(100),x),p.a),'the pressure left in the pipe is used, not the difference'],[qd(x,p.a),'the difference is divided by the area']],KN_r13rail));
/* motor-brake: a train's steady speed down a hill to the power its motors must shed, weight × net rise × speed */
T('13·rail.motor','13·rail','metres a second','kilowatts','the motor-brake technique',
  q=>{ if(!(F_r13rail(q.v)>=3&&F_r13rail(q.v)<=40)) return null; const cs=[]; [2000,2500,4000,5000].forEach(M=>[[Q(1,125),'1 metre in 100'],[Q(9,500),'1 metre in 50'],[Q(3,500),'1 metre in 125']].forEach(([r,t])=>{ if(OK_r13rail(qm(q.v,qm(Q(M*49,5),r)),KW_r13rail)) cs.push({M,r,t}); })); return cs.length?pk(cs):null; },
  p=>'that is the steady speed of a '+p.M.toLocaleString('en-US')+'-tonne train coming down a long hill, its weight '+(p.M*49/5).toLocaleString('en-US')+' kilonewtons; the hill drops '+p.t+' and the train’s own drag takes the share 2 in 1000, and the motor brakes must shed the weight times the net rise per metre times the speed: find that power, in kilowatts',
  (p,x)=>qm(x,qm(Q(p.M*49,5),p.r)),
  (p,x)=>V3_r13rail(qm(x,qm(Q(p.M*49,5),p.r)),[[qm(x,qm(Q(p.M),p.r)),'the mass is used, not the weight'],[qm(x,qm(Q(p.M*49,5),qa(p.r,Q(1,250)))),'the drag is added to the hill, not taken off'],[qm(x,qm(Q(p.M*49,5),qa(p.r,Q(1,500)))),'the drag is not taken off the hill']],KW_r13rail));
/* motor-brake: the power one engine's motor brake takes to its pull, power over speed */
T('13·rail.pull','13·rail','kilowatts','kilonewtons','the motor-brake technique',
  q=>{ const v=pk([10,12,15,20,25].filter(v=>OK_r13rail(qd(q.v,Q(v)),KN_r13rail))); return v?{v}:null; },
  p=>'that is the power one engine’s motor brake takes while its train comes down a hill at '+p.v+' metres a second, its motors turned into makers of current; the brake’s pull is the power over the speed: find that pull, in kilonewtons',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V3_r13rail(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the power is multiplied by the speed'],[qd(x,Q(p.v*p.v)),'the power is divided by the speed squared'],[qd(x,Q(2*p.v)),'the power is halved, as if for each of two engines']],KN_r13rail));
/* rail-current: the drag of a rail brake's magnets to the power that goes into the rail, pull × speed */
T('13·rail.eddy','13·rail','kilonewtons','kilowatts','the rail-current technique',
  q=>{ if(!(F_r13rail(q.v)<=200)) return null; const v=pk([30,40,50,60,70].filter(v=>OK_r13rail(qm(q.v,Q(v)),KW_r13rail))); return v?{v}:null; },
  p=>'that is the drag of a fast train’s rail brake, a row of magnets hung just above the rail making currents swirl in its steel, at '+p.v+' metres a second; its power, which goes into the rail as heat, is the pull times the speed: find it, in kilowatts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V3_r13rail(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the pull is divided by the speed'],[qm(x,Q(p.v*p.v)),'the speed is squared'],[qm(x,Q(p.v,2)),'the power is halved, as if only one side of the rail took it']],KW_r13rail));
//@src
S('13·rail.s_pipe','13·rail','kilopascals','a full train pipe',()=>{ const n=pk([500,560,600,620,640]), w=pk(WHO); return {v:Q(n),story:w+' charges a freight train’s brake pipe at '+AT()+' to '+n+' kilopascals on the gauge.'}; });
S('13·rail.s_hill','13·rail','metres a second','a freight train on a long hill',()=>{ const n=pk([8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' holds a freight train at a steady '+n+' metres a second down a long hill near '+AT()+'.'}; });
