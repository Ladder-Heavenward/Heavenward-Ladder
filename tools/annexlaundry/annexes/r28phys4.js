/* 28·phys4 What Does a Moving Wire Make? (physics, rung 28). Techniques: disc, flow-voltage, tether, flat-motor, flip-twist,
   flipped-ring.
   Numbers from the page: a disc gives ½ωBR² (0.5 T, 0.1 m); a pipe's buttons read B d v̄ (2 mV over 0.01 T × 0.2 m gives 1 m/s);
   a tether gives vBL and is dragged by BIL (7700 m/s, 30 microtesla, 5 km, 1 A: 1155 V and 0.15 N); a flat motor's pattern runs at
   2τf (0.2 m, 60 Hz: 24 m/s), its thrust is gap power over that speed (300 kW over 24 m/s) and the slip s = (v_s − v)/v_s heats the
   fin. Other fields, radii, pipe widths, wire lengths and pole steps are made-up cases.
   No link: the flip-twist ratio (q/2m, measured e/m) and the flipped ring's 2Ωr sin(latitude) carry the electron's charge and mass
   and the earth's turning rate 7.29 × 10⁻⁵, none exact; the volume flow needs π; the tether's orbit fall needs GM. */
//@nl
const W_r28phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flat-motor: the slip, the share of the gap power that heats the fin, s = (v_s − v)/v_s */
nl('28·phys4.slip',{cite:'the flat-motor technique',mk:()=>pick([{v:6},{v:12},{v:18},{v:10},{v:15}]),
  say:(p,x,nm)=>'a flat motor’s field pattern walks along the track at '+nm+' m/s and the car’s fin runs at '+p.v+' m/s behind it; the slip s = (v_s − v)/v_s is the share of the gap power that heats the fin: give s',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.v&&n<=200?qd(qsub(x,Q(p.v)),x):null; },
  w:(x,p)=>W_r28phys4(qd(qsub(x,Q(p.v)),x),[['the share that drives the car is given',qd(Q(p.v),x)],['the difference is divided by the car’s speed',qd(qsub(x,Q(p.v)),Q(p.v))],['the difference in speeds is given, not divided',qsub(x,Q(p.v))]]),
  ln:(x,p,r)=>'s = ('+qs(x)+' − '+p.v+') ÷ '+qs(x)+' = '+r});
sd('28·phys4.speeds','28·phys4','pattern speeds in metres a second',()=>pick([20,24,30,36,40,48,60]));
//@st
const S4_r28phys4=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* disc: radians a second of a copper disc to volts from axle to rim, ½ωBR² */
T('28·phys4.disc','28·phys4','radians a second','volts','the disc technique',
  q=>{ const k=pk([[Q(1,2),Q(1,10),'0.5','0.1'],[Q(1),Q(1,10),'1','0.1'],[Q(1,2),Q(1,5),'0.5','0.2'],[Q(1),Q(1,5),'1','0.2'],[Q(1,5),Q(1,2),'0.2','0.5']].filter(([B,R])=>{ const v=qm(q.v,qm(Q(1,2),qm(B,qm(R,R)))); return nice(v)&&S4_r28phys4(v); })); return k?{B:k[0],R:k[1],tb:k[2],tr:k[3]}:null; },
  p=>'that is the turning rate of a copper disc of radius '+p.tr+' m in a steady field of '+p.tb+' tesla straight through it, one brush on the axle and one on the rim; each charge feels v × B along the radius, and the total from axle to rim is ½ωBR²: find the voltage',
  (p,x)=>qm(x,qm(Q(1,2),qm(p.B,qm(p.R,p.R)))),
  (p,x)=>V_r28phys4(qm(x,qm(Q(1,2),qm(p.B,qm(p.R,p.R)))),[[qm(x,qm(p.B,qm(p.R,p.R))),'the half is left off, as if every charge moved at the rim speed'],[qm(x,qm(Q(1,2),qm(p.B,p.R))),'the radius is not squared'],[qm(x,qm(Q(2),qm(p.B,qm(p.R,p.R)))),'the diameter is used for the radius']]));
/* flow-voltage: millivolts across the buttons to the mean speed of the water, v̄ = V/(Bd) */
T('28·phys4.flow','28·phys4','millivolts','metres a second','the flow-voltage technique',
  q=>{ const k=pk([[Q(1,100),Q(1,5),'0.01','0.2'],[Q(1,50),Q(1,5),'0.02','0.2'],[Q(1,100),Q(1,10),'0.01','0.1'],[Q(1,20),Q(1,2),'0.05','0.5'],[Q(1,50),Q(1,2),'0.02','0.5']].filter(([B,d])=>{ const v=qd(q.v,qm(Q(1000),qm(B,d))); return nice(v)&&S4_r28phys4(v)&&qf(v)<=20; })); return k?{B:k[0],d:k[1],tb:k[2],td:k[3]}:null; },
  p=>'that is the voltage between two buttons on the wall of a water pipe '+p.td+' m across, set square to the flow and to a field of '+p.tb+' tesla across the pipe; the water is a moving wire as wide as the pipe, so the buttons read B d v̄: find the mean speed of the water in metres a second',
  (p,x)=>qd(x,qm(Q(1000),qm(p.B,p.d))),
  (p,x)=>V_r28phys4(qd(x,qm(Q(1000),qm(p.B,p.d))),[[qd(x,qm(p.B,p.d)),'the millivolts are not turned into volts'],[qd(x,qm(Q(1000),p.B)),'the pipe’s width is left out'],[qm(qd(x,qm(Q(1000),qm(p.B,p.d))),Q(2)),'the radius is used for the width']]));
/* tether: kilometres of wire to the volts along it, vBL */
T('28·phys4.tether','28·phys4','kilometres','volts','the tether technique',
  q=>{ const k=pk([[7700,30],[7700,20],[7500,40],[7500,20],[7800,25]].filter(([v,b])=>{ const u=qm(q.v,Q(v*b,1000)); return nice(u)&&S4_r28phys4(u)&&qf(q.v)<=20; })); return k?{v:k[0],b:k[1]}:null; },
  p=>'that is the length of a wire hung upright from a satellite running at '+p.v.toLocaleString('en-US')+' m/s across the earth’s field of '+p.b+' microtesla; the wire is a moving wire square to both, so its ends differ by vBL: find that voltage',
  (p,x)=>qm(x,Q(p.v*p.b,1000)),
  (p,x)=>V_r28phys4(qm(x,Q(p.v*p.b,1000)),[[qm(x,Q(p.v*p.b,1000000)),'the kilometres are not turned into metres'],[qm(x,Q(p.v*p.b,2000)),'a half is put in, as for a turning disc'],[qm(x,Q(p.b,1000)),'the speed is left out'],[qm(x,Q(p.v*p.b,100)),'the microtesla are read as tens of microtesla']]));
/* tether: amps through the wire to the backward push on it, BIL */
T('28·phys4.drag','28·phys4','amps','newtons','the tether technique',
  q=>{ const k=pk([[5,30],[10,30],[2,20],[4,25],[5,20],[10,40]].filter(([L,b])=>{ const u=qm(q.v,Q(L*b,1000)); return nice(u)&&S4_r28phys4(u)&&qf(q.v)<=50; })); return k?{L:k[0],b:k[1]}:null; },
  p=>'that is the current the charged gas round the earth lets through a wire '+p.L+' km long, hung from a satellite across a field of '+p.b+' microtesla; the field pushes the wire with BIL, backward against the motion: find that push in newtons',
  (p,x)=>qm(x,Q(p.L*p.b,1000)),
  (p,x)=>V_r28phys4(qm(x,Q(p.L*p.b,1000)),[[qm(x,Q(p.L*p.b,1000000)),'the kilometres are not turned into metres'],[qm(x,Q(p.L*p.b,500)),'the push is counted at both ends'],[qm(x,Q(p.L*p.b,2000)),'a half is put in, as if the current were the mean along the wire'],[qm(x,Q(p.L*p.b,1)),'the microtesla are read as millitesla']]));
/* flat-motor: hertz of the coils' supply to the pattern's speed, 2τf */
T('28·phys4.pattern','28·phys4','hertz','metres a second','the flat-motor technique',
  q=>{ const k=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3']].filter(([t])=>{ const v=qm(q.v,qm(Q(2),t)); return nice(v)&&S4_r28phys4(v)&&qf(v)<=200; })); return k?{t:k[0],s:k[1]}:null; },
  p=>'that is the frequency fed to a row of coils under a track whose pole step is '+p.s+' m; the walking field pattern moves two pole steps each cycle, 2τf: find the pattern’s speed in metres a second',
  (p,x)=>qm(x,qm(Q(2),p.t)),
  (p,x)=>V_r28phys4(qm(x,qm(Q(2),p.t)),[[qm(x,p.t),'the 2 is left off'],[qm(x,qm(Q(4),p.t)),'four pole steps are counted a cycle'],[qd(x,p.t),'the frequency is divided by the pole step']]));
/* flat-motor: kilowatts crossing the gap to the thrust on the fin, P/v_s */
T('28·phys4.thrust','28·phys4','kilowatts','kilonewtons','the flat-motor technique',
  q=>{ const k=pk([[Q(1,5),60,'0.2'],[Q(1,4),40,'0.25'],[Q(1,4),60,'0.25'],[Q(1,10),60,'0.1'],[Q(1,5),100,'0.2'],[Q(1,5),50,'0.2']].filter(([t,f])=>{ const v=qd(q.v,qm(Q(2*f),t)); return nice(v)&&S4_r28phys4(v); })); return k?{t:k[0],f:k[1],ts:k[2],vs:qm(Q(2*k[1]),k[0])}:null; },
  p=>'that is the power crossing the gap of a flat motor whose coils have pole step '+p.ts+' m and are fed at '+p.f+' Hz, so its pattern walks at 2τf = '+qs(p.vs)+' m/s; the thrust is the gap power over the pattern’s speed, whatever the slip: find the thrust in kilonewtons',
  (p,x)=>qd(x,p.vs),
  (p,x)=>V_r28phys4(qd(x,p.vs),[[qm(x,p.vs),'the power is multiplied by the speed'],[qd(x,qd(p.vs,Q(2))),'the 2 of 2τf is left off'],[qd(x,Q(p.f)),'the power is divided by the frequency']]));
//@src
S('28·phys4.s_supply','28·phys4','hertz','a launch track’s coils',()=>{ const n=pk([40,50,60,100]), w=pk(WHO); return {v:Q(n),story:w+' sets the supply to the coils of a launch track at '+AT()+' to '+n+' hertz.'}; });
S('28·phys4.s_meter','28·phys4','millivolts','a flow meter on a water main',()=>{ const n=pk([1,2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads the buttons of a flow meter on a water main at '+AT()+': '+n+' millivolts.'}; });
