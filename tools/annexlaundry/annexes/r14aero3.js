/* 14·aero3 How Does a Glider Stay Up? (aircraft, rung 14). Techniques: sink-curve, thermal, speed-to-fly, ballast, kite, canopy.
   Numbers only from the page: Evita's sink curve w = 0.0025v² − 0.10v + 1.6 (m/s), speed to fly v² = (1.6 + m) ÷ 0.0025; sink while
   circling 0.7 m/s (0.6 is the slowest straight sink); ballast 400 kg to 500 kg, speeds by the root of the
   weight ratio (other weight pairs are cases chosen so the root is exact); kite pull as the wind squared (8 and 12 m/s); round canopy
   drag figure 0.8, air 1.225 kg a cubic metre, g 9.8, 6 m/s descent. Other speeds, sinks and weights are cases.
   No link: the speed-to-fly technique (an exact speed to fly needs a root; the climb a speed is set for, 0.0025v² − 1.6, has four
   decimals that the rung-8 display refuses, so a link was all but never dealt); the thermal technique's pull-up, (v1² − v2²) ÷ 19.6,
   is exact only for rare speed pairs, so it is left to the climb link; the kite's lightest wind needs a root of a non-square. */
//@st
const OK_r14aero3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14aero3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14aero3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14aero3=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14aero3(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
const W_r14aero3=v=>qa(qa(qm(qm(v,v),Q(1,400)),qn(qm(v,Q(1,10)))),Q(8,5));
/* sink-curve: airspeed to sink on the fitted curve */
const F_r14aero3_sink=(p,x)=>W_r14aero3(x),
  X_r14aero3_sink=(p,x)=>V_r14aero3(F_r14aero3_sink(p,x),'metres a second',[[qa(qm(qm(x,x),Q(1,400)),Q(8,5)),'the middle term, −0.10 v, is dropped'],[qa(qm(x,Q(1,200)),Q(-1,10)),'the slope of the curve, 0.005 v − 0.10, is read instead of the curve'],[qa(qa(qm(qm(x,x),Q(1,400)),qm(x,Q(1,10))),Q(8,5)),'the minus on 0.10 v is read as a plus'],[qa(qm(qm(x,x),Q(1,400)),qn(qm(x,Q(1,10)))),'the 1.6 is left out'],[qa(qa(qm(qm(x,x),Q(1,40)),qn(qm(x,Q(1,10)))),Q(8,5)),'the 0.0025 is read as 0.025'],[Q(3,5),'the slowest sink, 0.6, is read off for every speed']]);
T('14·aero3.sink','14·aero3','metres a second','metres a second','the sink-curve technique',
  (q,c)=>qf(q.v)>=10&&qf(q.v)<=60?P_r14aero3([{}],F_r14aero3_sink,X_r14aero3_sink,'metres a second',q.v):null,
  p=>'that is the airspeed of a glider whose sink curve, fitted from steady flights in still air, is w = 0.0025 v² − 0.10 v + 1.6, both in metres a second: find its sink at that speed, in metres a second',
  F_r14aero3_sink,X_r14aero3_sink);
/* thermal: the air's rise to the glider's climb while circling, less the sink while circling (added, not multiplied) */
const F_r14aero3_climb=(p,x)=>qa(x,qn(p.s)),
  X_r14aero3_climb=(p,x)=>V_r14aero3(F_r14aero3_climb(p,x),'metres a second',[[qa(x,p.s),'the sink is added to the rise'],[qa(x,Q(-3,5)),'the slowest straight sink, 0.6, is used, not the sink while circling'],[x,'the glider’s own sink is left out'],[qa(x,qn(qm(p.s,Q(2)))),'the sink is taken off twice']]);
T('14·aero3.climb','14·aero3','metres a second','metres a second','the thermal technique',
  q=>qf(q.v)<=6?P_r14aero3([Q(7,10),Q(4,5),Q(1,2),Q(9,10),Q(1)].filter(s=>qf(q.v)>qf(s)+0.05).map(s=>({s})),F_r14aero3_climb,X_r14aero3_climb,'metres a second',q.v):null,
  p=>'that is how fast the air rises in the middle of a thermal; a glider circling in it near its slowest-sink speed sinks through that air at '+qs(p.s)+(qe(p.s,Q(1))?' metre':' metres')+' a second: find how fast it climbs, in metres a second',
  F_r14aero3_climb,X_r14aero3_climb,{par:1});
/* ballast: a speed on the light curve to the same point ballasted, times the root of the weight ratio */
const F_r14aero3_ball=(p,x)=>qm(x,p.k),
  X_r14aero3_ball=(p,x)=>V_r14aero3(F_r14aero3_ball(p,x),'metres a second',[[qm(x,Q(p.b,p.a)),'the speed is taken to grow as the weight ratio, not its square root'],[qm(x,qa(Q(1),qm(qa(Q(p.b,p.a),Q(-1)),Q(1,2)))),'the root is taken as half the rise in weight'],[qd(x,p.k),'the heavier glider is taken to fly slower'],[qm(x,qm(p.k,p.k)),'the root is squared twice over']]);
T('14·aero3.ballast','14·aero3','metres a second','metres a second','the ballast technique',
  q=>qf(q.v)<=60?P_r14aero3([[400,484,Q(11,10)],[405,500,Q(10,9)],[320,405,Q(9,8)],[300,363,Q(11,10)],[360,490,Q(7,6)],[400,625,Q(5,4)]].map(([a,b,k])=>({a,b,k})),F_r14aero3_ball,X_r14aero3_ball,'metres a second',q.v):null,
  p=>'that is a speed on the sink curve of a glider weighing '+p.a+' kg; water in its wings raises it to '+p.b+' kg, and at the same lift figure every speed and every sink grows by the square root of the weight ratio: find the matching speed with the water aboard, in metres a second',
  F_r14aero3_ball,X_r14aero3_ball);
/* kite: the line's pull grows as the wind squared */
const F_r14aero3_kite=(p,x)=>qm(x,Q(p.b*p.b,p.a*p.a)),
  X_r14aero3_kite=(p,x)=>V_r14aero3(F_r14aero3_kite(p,x),'newtons',[[qm(x,Q(p.b,p.a)),'the pull is taken to grow as the wind, not its square'],[qm(x,Q(p.b*p.b*p.b,p.a*p.a*p.a)),'the wind is cubed'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the ratio of the winds is turned over']]);
T('14·aero3.kite','14·aero3','newtons','newtons','the kite technique',
  q=>qf(q.v)<=5000?P_r14aero3([[8,12],[12,8],[6,9],[8,10],[10,12],[4,6],[6,8],[10,8],[5,10]].map(([a,b])=>({a,b})),F_r14aero3_kite,X_r14aero3_kite,'newtons',q.v):null,
  p=>'that is the pull on a kite’s line in a wind of '+p.a+' metres a second; the wind is the kite’s airspeed, and at the same working lift figure the pull grows as the wind squared: find the pull in a wind of '+p.b+' metres a second, in newtons',
  F_r14aero3_kite,X_r14aero3_kite);
/* canopy: the mass carried to a round canopy's flat area, S = 2mg ÷ (1.225 v² 0.8) = 20m ÷ v² */
const F_r14aero3_can=(p,x)=>qm(x,Q(20,p.v*p.v)),
  X_r14aero3_can=(p,x)=>V_r14aero3(F_r14aero3_can(p,x),'square metres',[[qm(x,Q(10,p.v*p.v)),'the 2 in twice the weight is left out'],[qm(x,Q(20,p.v)),'the descent is not squared'],[qm(x,Q(64,5*p.v*p.v)),'the drag figure multiplies instead of divides'],[qm(x,Q(100,49*p.v*p.v)),'the mass is used as the weight, without g']]);
T('14·aero3.canopy','14·aero3','kilograms','square metres','the canopy technique',
  q=>qf(q.v)>=10&&qf(q.v)<=2000?P_r14aero3([4,5,6].map(v=>({v})),F_r14aero3_can,X_r14aero3_can,'square metres',q.v):null,
  p=>'that is the mass a round canopy carries; it should come down at '+p.v+' metres a second, and falling steadily its drag, ½ × 1.225 × '+p.v+'² × its flat area × 0.8, equals the weight, the mass times 9.8: find the canopy’s flat area, in square metres',
  F_r14aero3_can,X_r14aero3_can);
//@src
S('14·aero3.s_air','14·aero3','metres a second','a glider’s airspeed',()=>{ const n=pk([14,16,18,20,22,24,25,26,40]), w=pk(WHO); return {v:Q(n),story:w+' reads a glider’s airspeed in a steady glide at '+AT()+': '+n+' metres a second.'}; });
S('14·aero3.s_rise','14·aero3','metres a second','a thermal',()=>{ const n=pk([[Q(6,5),'1.2'],[Q(2),'2'],[Q(3),'3'],[Q(37,10),'3.7'],[Q(4),'4']]), w=pk(WHO); return {v:n[0],story:w+' reads from a sounding at '+AT()+' that a thermal rises at '+n[1]+' metres a second in its middle.'}; });
S('14·aero3.s_jump','14·aero3','kilograms','a wearer with pack',()=>{ const n=pk([72,80,90,100,108]), w=pk(WHO); return {v:Q(n),story:w+' weighs a parachutist with pack at '+AT()+': '+n+' kilograms.'}; });
