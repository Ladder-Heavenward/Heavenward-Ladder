/* 14·auto4 How Do Electric Buses Recharge on the Route? (road vehicles, rung 14). Techniques: two-wire, feeding, charging-while-
   running, stop-charging, battery-sizing. Numbers only from the page: 750 V, each wire 0.16 ohms a kilometre, the bus 1.5 km from the
   feed (a 0.48-ohm loop; 0.24 fed from both ends); 1.3 kWh a kilometre mild, 1.4 and 1.8 cold; 7 km under wires at 5 m/s, charging at
   100 kW; chargers of 450 and 600 kW; 80 percent of the battery used, 80 percent left at the end of its life.
   Other distances, speeds, powers and shares are cases.
   No link: the two-wire technique is about why two wires, in words; the best charger power is a square root. */
//@st
const OK_r14auto4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14auto4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14auto4=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14auto4(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
/* feeding: the bus's current to the push lost along the loop, current × 0.32 ohms a kilometre of distance from the feed */
const F_r14auto4_lost=(p,x)=>qm(x,qm(Q(8,25),p.L)),
  X_r14auto4_lost=(p,x)=>V_r14auto4(F_r14auto4_lost(p,x),'volts',[[qm(x,qm(Q(4,25),p.L)),'only one wire is counted, not the loop out and back'],[qm(x,Q(8,25)),'the distance from the feed is left out'],[qd(x,qm(Q(8,25),p.L)),'the current is divided by the resistance'],[qm(x,qm(Q(16,25),p.L)),'the loop is counted twice over']]);
T('14·auto4.lost','14·auto4','amps','volts','the feeding technique',
  q=>qf(q.v)>=20&&qf(q.v)<=800?P_r14auto4([Q(1,2),Q(1),Q(3,2),Q(2),Q(5,4)].map(L=>({L})),F_r14auto4_lost,X_r14auto4_lost,'volts',q.v):null,
  p=>'that is the current a trolleybus draws '+qs(p.L)+' km from the point where the substation feeds its wires; each wire has 0.16 ohms a kilometre, and the current goes out on one and back on the other: find the push lost along the wires, in volts',
  F_r14auto4_lost,X_r14auto4_lost);
/* feeding: the push lost to the push at the bus, the substation's 750 V less it (taken away, not multiplied) */
const F_r14auto4_at=(p,x)=>qa(Q(750),qn(x)),
  X_r14auto4_at=(p,x)=>V_r14auto4(F_r14auto4_at(p,x),'volts',[[qa(Q(750),x),'the loss is added to the substation’s push'],[Q(750),'the push at the bus is taken as the substation’s'],[qa(Q(750),qn(qm(x,Q(1,2)))),'only half the loss is taken, for one wire']]);
T('14·auto4.at','14·auto4','volts','volts','the feeding technique',
  q=>qf(q.v)>=1&&qf(q.v)<=300?P_r14auto4([{}],F_r14auto4_at,X_r14auto4_at,'volts',q.v):null,
  p=>'that is the push lost along the two overhead wires between the substation and a trolleybus; the substation holds one wire 750 V above the other: find the push at the bus, in volts',
  F_r14auto4_at,X_r14auto4_at,{par:1});
/* feeding: the current to the power heating the wires, current squared × the loop's resistance */
const F_r14auto4_heat=(p,x)=>qm(qm(x,x),qd(p.R,Q(1000))),
  X_r14auto4_heat=(p,x)=>V_r14auto4(F_r14auto4_heat(p,x),'kilowatts',[[qm(x,qd(p.R,Q(1000))),'the current is not squared'],[qm(qm(x,x),qd(p.R,Q(2000))),'only one wire of the loop is counted'],[qm(qm(x,x),p.R),'the watts are read as kilowatts']]);
T('14·auto4.heat','14·auto4','amps','kilowatts','the feeding technique',
  (q,c)=>qf(q.v)>=20&&qf(q.v)<=800?P_r14auto4([[Q(12,25),'1.5 km from a feed at one end, a loop of 0.48 ohms'],[Q(8,25),'1 km from a feed at one end, a loop of 0.32 ohms'],[Q(6,25),'fed from both ends, two loops of 0.48 ohms side by side making 0.24 ohms'],[Q(4,25),'half a kilometre from a feed at one end, a loop of 0.16 ohms']].map(([R,w])=>({R,w})),F_r14auto4_heat,X_r14auto4_heat,'kilowatts',q.v):null,
  p=>'that is the current a trolleybus draws '+p.w+': find the power heating the wires, the current squared times the resistance, in kilowatts',
  F_r14auto4_heat,X_r14auto4_heat);
/* stop-charging: kilometres to the energy they take, energy a kilometre × distance */
const F_r14auto4_need=(p,x)=>qm(x,p.e),
  X_r14auto4_need=(p,x)=>V_r14auto4(F_r14auto4_need(p,x),'kilowatt-hours',[[qd(x,p.e),'the distance is divided by the energy a kilometre'],[qa(x,p.e),'the energy a kilometre is added'],[qm(x,qe(p.e,Q(13,10))?Q(9,5):Q(13,10)),'the other day’s energy a kilometre is used']]);
T('14·auto4.need','14·auto4','kilometres','kilowatt-hours','the stop-charging technique',
  q=>qf(q.v)<=500?P_r14auto4([[Q(13,10),'in mild weather'],[Q(9,5),'on the coldest day, with the heater on'],[Q(7,5),'on a cool day']].map(([e,w])=>({e,w})),F_r14auto4_need,X_r14auto4_need,'kilowatt-hours',q.v):null,
  p=>'that is how far an electric bus runs before its next charge; it uses '+qf(p.e)+' kWh a kilometre '+p.w+': find the energy the charge must cover, in kilowatt-hours',
  F_r14auto4_need,X_r14auto4_need);
/* charging-while-running: kilometres under the wires to the energy charged meanwhile, power × time, time = distance ÷ speed */
const F_r14auto4_chg=(p,x)=>qm(x,Q(1000*p.P,3600*p.v)),
  X_r14auto4_chg=(p,x)=>V_r14auto4(F_r14auto4_chg(p,x),'kilowatt-hours',[[qm(x,Q(p.P,3600*p.v)),'the kilometres are not turned into metres'],[qm(x,Q(1000*p.P,60*p.v)),'the seconds are turned into hours by 60, not 3,600'],[qm(x,Q(1000*p.P,3600)),'the speed multiplies the time instead of dividing the distance']]);
T('14·auto4.charge','14·auto4','kilometres','kilowatt-hours','the charging-while-running technique',
  q=>qf(q.v)<=30?P_r14auto4([4,5,6,8,10].flatMap(v=>[100,120,150,200].map(P=>({v,P}))),F_r14auto4_chg,X_r14auto4_chg,'kilowatt-hours',q.v):null,
  p=>'that is how far a trolleybus with a battery runs under its wires at '+p.v+' metres a second, charging the battery at '+p.P+' kW all the while: find the energy charged, in kilowatt-hours',
  F_r14auto4_chg,X_r14auto4_chg);
/* stop-charging: the energy a stop must give to the seconds the bus stands, energy ÷ power × 3,600 */
const F_r14auto4_time=(p,x)=>qm(x,Q(3600,p.P)),
  X_r14auto4_time=(p,x)=>V_r14auto4(F_r14auto4_time(p,x),'seconds',[[qm(x,Q(60,p.P)),'the hours are turned into seconds by 60'],[qm(x,Q(1,p.P)),'the hours are left as hours and called seconds'],[qm(x,Q(p.P,3600)),'the power multiplies instead of divides']]);
T('14·auto4.time','14·auto4','kilowatt-hours','seconds','the stop-charging technique',
  q=>qf(q.v)<=200?P_r14auto4([300,360,400,450,600].map(P=>({P})),F_r14auto4_time,X_r14auto4_time,'seconds',q.v):null,
  p=>'that is the energy a battery bus must take on at a stop under a charger of '+p.P+' kW: find how long it must stand there, the energy over the power, in seconds',
  F_r14auto4_time,X_r14auto4_time);
/* battery-sizing: the energy the worst day needs to the battery's size, ÷ the usable share ÷ the share left at the end of life */
const F_r14auto4_bat=(p,x)=>qd(x,qm(p.u,p.l)),
  X_r14auto4_bat=(p,x)=>V_r14auto4(F_r14auto4_bat(p,x),'kilowatt-hours',[[qm(x,qm(p.u,p.l)),'the shares multiply instead of divide'],[qd(x,p.u),'the share left at the end of life is forgotten'],[qm(x,qa(Q(1),qa(qa(Q(1),qn(p.u)),qa(Q(1),qn(p.l))))),'the two shares’ shortfalls are added on, not divided out']]);
T('14·auto4.battery','14·auto4','kilowatt-hours','kilowatt-hours','the battery-sizing technique',
  q=>qf(q.v)>=5&&qf(q.v)<=900?P_r14auto4([[Q(4,5),Q(4,5)],[Q(9,10),Q(4,5)],[Q(4,5),Q(9,10)],[Q(3,4),Q(4,5)]].map(([u,l])=>({u,l})),F_r14auto4_bat,X_r14auto4_bat,'kilowatt-hours',q.v):null,
  p=>'that is the energy a battery bus needs between charges on the worst day; only '+qf(p.u)+' of its battery is used, to spare the cells, and at the end of its life the battery holds '+qf(p.l)+' of what it held new: find the battery’s size new, in kilowatt-hours',
  F_r14auto4_bat,X_r14auto4_bat);
//@src
S('14·auto4.s_route','14·auto4','kilometres','a bus route',()=>{ const n=pk([5,7,12,18,25,36]), w=pk(WHO); return {v:Q(n),story:w+' measures a bus route at '+AT()+': '+n+' kilometres between charges.'}; });
S('14·auto4.s_amps','14·auto4','amps','a trolleybus pulling away',()=>{ const n=pk([150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a trolleybus’s current as it pulls away at '+AT()+': '+n+' amps.'}; });
