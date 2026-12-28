/* 14·auto3 How Does an Electric Car Turn Current Into Speed? (road vehicles, rung 14). Techniques: traction-motor, inverter,
   fixed-gear, motor-braking. Numbers only from the page: 400 V battery, top switch closed three quarters of the time gives 300 V;
   four pairs of magnet poles, 80 turns a second needing 320 cycles a second; 300 N·m through 9 to 1 gears at a tyre radius of 0.32 m;
   1,800 kg braking at 3 m/s², a battery taking 90 kW; shares lost in motor, switches and cells multiply each way.
   Other shares, pole pairs, gears, radii, masses and round-trip shares are cases.
   No link: the traction-motor technique compares three rotors in words; the fixed-gear road speed needs 2π. */
//@st
const OK_r14auto3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14auto3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14auto3=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14auto3(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
/* inverter: the battery's push to a leg's average push, the share of time the top switch is closed */
const F_r14auto3_avg=(p,x)=>qm(x,p.s),
  X_r14auto3_avg=(p,x)=>V_r14auto3(F_r14auto3_avg(p,x),'volts',[[qm(x,qa(Q(1),qn(p.s))),'the bottom switch’s share of the time is used'],[x,'the end is taken to sit at the top all the time'],[qd(x,p.s),'the share divides instead of multiplies'],[qm(x,qm(p.s,Q(1,2))),'the share is shared again between the two switches']]);
T('14·auto3.avg','14·auto3','volts','volts','the inverter technique',
  q=>qf(q.v)>=12&&qf(q.v)<=1000?P_r14auto3([[Q(3,4),'three quarters'],[Q(1,2),'half'],[Q(1,4),'a quarter'],[Q(3,5),'three fifths'],[Q(7,8),'seven eighths'],[Q(2,5),'two fifths']].map(([s,w])=>({s,w})),F_r14auto3_avg,X_r14auto3_avg,'volts',q.v):null,
  p=>'that is the steady push of an electric car’s battery; one leg of its inverter joins a coil’s end to the top of the battery or the bottom, and the top switch is closed for '+p.w+' of each switching, the coil’s current following the average: find the end’s average push, in volts',
  F_r14auto3_avg,X_r14auto3_avg);
/* inverter: the rotor's turns a minute to the cycles a second the inverter must make, pole pairs × turns a second */
const F_r14auto3_cyc=(p,x)=>qm(x,Q(p.P,60)),
  X_r14auto3_cyc=(p,x)=>V_r14auto3(F_r14auto3_cyc(p,x),'hertz',[[qm(x,Q(p.P)),'the turns a minute are not turned into turns a second'],[qm(x,Q(1,60)),'the pairs of poles are left out'],[qm(x,Q(2*p.P,60)),'the poles are counted, not the pairs']]);
T('14·auto3.cycles','14·auto3','turns a minute','hertz','the inverter technique',
  q=>qf(q.v)>=60&&qf(q.v)<=30000?P_r14auto3([2,3,4].map(P=>({P})),F_r14auto3_cyc,X_r14auto3_cyc,'hertz',q.v):null,
  p=>'that is the speed of a traction motor whose rotor has '+p.P+' pairs of magnet poles, so it turns once in '+p.P+' cycles of the walking pull: find how many cycles a second the inverter’s pattern must repeat, in hertz',
  F_r14auto3_cyc,X_r14auto3_cyc);
/* fixed-gear: the motor's turning effect to the push at the tyres, through gears G to 1 at tyre radius r */
const F_r14auto3_push=(p,x)=>qd(qm(x,Q(p.G)),p.r),
  X_r14auto3_push=(p,x)=>V_r14auto3(F_r14auto3_push(p,x),'newtons',[[qd(x,p.r),'the gears are left out'],[qm(x,qm(Q(p.G),p.r)),'the radius multiplies instead of divides'],[qm(x,Q(p.G)),'the radius is left out'],[qd(x,qm(Q(p.G),p.r)),'the gears divide the turning effect']]);
T('14·auto3.push','14·auto3','newton metres of turning push','newtons','the fixed-gear technique',
  q=>qf(q.v)>=20&&qf(q.v)<=1000?P_r14auto3([8,9,10].flatMap(G=>[Q(3,10),Q(8,25),Q(1,4),Q(2,5)].map(r=>({G,r}))),F_r14auto3_push,X_r14auto3_push,'newtons',q.v):null,
  p=>'that is the turning effect a traction motor gives from rest; one fixed pair of gears, '+p.G+' to 1, turns the wheels, whose tyres reach '+qf(p.r)+' m from the axle: find the push at the tyres, in newtons',
  F_r14auto3_push,X_r14auto3_push);
/* motor-braking: the power the battery can take to the speed below which the motor takes all the braking, P ÷ (m a) */
const F_r14auto3_brk=(p,x)=>qd(qm(x,Q(1000)),Q(p.m*p.a)),
  X_r14auto3_brk=(p,x)=>V_r14auto3(F_r14auto3_brk(p,x),'metres a second',[[qd(x,Q(p.m*p.a)),'the kilowatts are taken as watts'],[qd(qm(x,Q(2000)),Q(p.m*p.a)),'a half is put in, as for the energy of motion'],[qd(qm(x,Q(1000)),Q(p.m)),'the slowing is left out, so the mass is taken as the braking']]);
T('14·auto3.brake','14·auto3','kilowatts','metres a second','the motor-braking technique',
  q=>qf(q.v)>=10&&qf(q.v)<=400?P_r14auto3([1500,1800,2000,1200].flatMap(m=>[2,3,4].map(a=>({m,a}))),F_r14auto3_brk,X_r14auto3_brk,'metres a second',q.v):null,
  p=>'that is the most power an electric car’s battery can take while braking; the car, '+p.m.toLocaleString('en-US')+' kg, slows at '+p.a+' metres a second each second, so it needs '+(p.m*p.a).toLocaleString('en-US')+' N of braking, and the braking power is that times the speed: find the speed below which the motor takes all the braking, in metres a second',
  F_r14auto3_brk,X_r14auto3_brk);
/* motor-braking: energy the motor takes to what comes back at the wheels later, the round-trip share each way, squared */
const F_r14auto3_back=(p,x)=>qm(x,qm(p.e,p.e)),
  X_r14auto3_back=(p,x)=>V_r14auto3(F_r14auto3_back(p,x),'joules',[[qm(x,p.e),'the losses are counted one way only'],[qm(x,qa(qm(Q(2),p.e),Q(-1))),'the shares lost each way are added, not multiplied'],[x,'every joule taken is taken to come back'],[qm(x,qm(p.e,qm(p.e,p.e))),'the losses are counted three times']]);
T('14·auto3.back','14·auto3','joules','joules','the motor-braking technique',
  q=>P_r14auto3([Q(9,10),Q(4,5),Q(19,20),Q(17,20)].map(e=>({e})),F_r14auto3_back,X_r14auto3_back,'joules',q.v),
  p=>'that is the energy an electric car’s motor sends into its battery while braking; motor, switches and cells together keep '+qf(p.e)+' of it going in and '+qf(p.e)+' of what is left coming out again: find the energy back at the wheels later, in joules',
  F_r14auto3_back,X_r14auto3_back);
//@src
S('14·auto3.s_rpm','14·auto3','turns a minute','a traction motor’s speed',()=>{ const n=pk([3000,4800,6000,9000,12000,15000]), w=pk(WHO); return {v:Q(n),story:w+' reads a traction motor’s speed on a test bed at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('14·auto3.s_batt','14·auto3','volts','a car’s battery',()=>{ const n=pk([350,400,600,800]), w=pk(WHO); return {v:Q(n),story:w+' reads the battery of an electric car at '+AT()+': '+n+' volts.'}; });
S('14·auto3.s_motor','14·auto3','newton metres of turning push','a traction motor',()=>{ const n=pk([200,250,300,350,400]), w=pk(WHO); return {v:Q(n),story:w+' reads from a traction motor’s sheet at '+AT()+' that it gives '+n+' newton metres from rest.'}; });
S('14·auto3.s_take','14·auto3','kilowatts','what a battery takes',()=>{ const n=pk([45,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads on a car’s screen at '+AT()+' that its battery can take '+n+' kilowatts today.'}; });
