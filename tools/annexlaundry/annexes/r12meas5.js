/* 12·meas5 How Does a Meter Count Water and Gas? (measuring instruments, rung 12). Techniques: pocket, rotor, bag, meter-test, billing.
   Numbers only from the page: a pocket of 25 mL, 40 turns a litre (other pocket sizes are made-up cases of the same rule); a steady slip
   of 0.2 L an hour (0.5 and 1 L are cases); a rotor pulse of 10 L (1 and 100 L are cases), 1000 L a cubic metre; gas billed at 15 °C,
   288 K, volume as the kelvin temperature (the other gas temperatures are cases picked so the factor is exact); the change-over flow 1.6
   times the smallest, the largest 1.25 times the usual; bands of 5% and 2%; drums rolling over from 99,999 to 00,000; about 39.5 MJ in
   each cubic metre (36, 38, 39 and 40 are cases), 3.6 MJ to the kilowatt hour.
   No link: the gear train's 1/40 is the pocket station's 40 turns a litre seen from the dials; the year's weighted error and the
   British correction factor 1.02264 are not exact enough for the walk; reading clock dials works on pointers, not amounts. */
//@nl
const D_r12meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pocket: a steady slip as a share of the flow, in per cent */
nl('12·meas5.slip',{cite:'the pocket technique',mk:()=>pick([{s:Q(1,5),t:'0.2'},{s:Q(1,2),t:'0.5'},{s:Q(1),t:'1'}]),
  say:(p,x,nm)=>'a pocket meter lets '+p.t+' L an hour slip past its piston uncounted, whatever the flow, and the flow through it is '+nm+' litres an hour; give the per cent by which it reads low',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(Q(100),p.s),x); return sm(r)?r:null; },
  w:(x,p)=>D_r12meas5(qd(qm(Q(100),p.s),x),[['the slip over the flow is not made a per cent',qd(p.s,x)],['the slip in litres is read as the per cent',p.s],['the slip is taken over the flow and the slip together',qd(qm(Q(100),p.s),qa(x,p.s))],['the flow is put over the slip',qd(qm(Q(100),x),p.s)]]),
  ln:(x,p,r)=>'100 × '+p.t+' ÷ '+qs(x)+' = '+r});
/* billing: drums that roll over from 99,999 to 00,000; the use is the new reading plus the full count less the old */
nl('12·meas5.roll',{cite:'the billing technique',mk:()=>({d:pick([3,7,12,25,48])}),
  say:(p,x,nm)=>'a gas meter’s number drums roll over from 99,999 back to 00,000; last time they read '+(100000-p.d).toLocaleString('en-US')+' and now they read '+nm+'; give the cubic metres used',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.d<=999?Q(n+p.d):null; },
  w:(x,p)=>D_r12meas5(Q(x.p+p.d),[['the old reading is left out',x],['only the part before the roll is counted',Q(p.d)],['the step from 99,999 to 00,000 is not counted',Q(x.p+p.d-1)],['the step past 00,000 is counted twice',Q(x.p+p.d+1)]]),
  ln:(x,p,r)=>'a hundred thousand + '+qs(x)+' − '+(100000-p.d).toLocaleString('en-US')+' = '+r});
/* meter-test: a meter that reads k per cent low counts the true volume less k per cent of it */
nl('12·meas5.count',{cite:'the meter-test technique',mk:()=>({k:pick([2,4,5])}),
  say:(p,x,nm)=>'a water meter under test reads '+p.k+' per cent low, its error being what it counts less the true volume over the true volume; the tank it fills holds '+nm+' litres; give the litres the meter counts',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(100-p.k,100)); return sm(r)?r:null; },
  w:(x,p)=>D_r12meas5(qm(x,Q(100-p.k,100)),[['the error is taken the wrong way, as reading high',qm(x,Q(100+p.k,100))],['the per cent is taken off as litres',qa(x,Q(-p.k))],['the error alone is given',qm(x,Q(p.k,100))],['the per cent is taken of what the meter counts, not of the tank',qm(x,Q(100,100+p.k))]]),
  ln:(x,p,r)=>qs(x)+' × (100 − '+p.k+') ÷ 100 = '+r});
sd('12·meas5.counts','12·meas5','flows, readings and tank volumes',()=>pick([1,2,5,10,20,25,40,41,50,100]));
//@st
const OK_r12meas5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['pulses']='pulse';
/* pocket: litres to turns of the piston, a pocket of m millilitres each turn */
T('12·meas5.pocket','12·meas5','litres','turns','the pocket technique',
  q=>{ const m=pk([25,50,20].filter(m=>OK_r12meas5(qm(q.v,Q(1000,m)),'turns'))); return m?{m}:null; },
  p=>'that much water passes a house meter whose rolling piston takes in a pocket of '+p.m+' mL at each turn, and a litre is 1000 mL: find the turns of the piston',
  (p,x)=>qm(x,Q(1000,p.m)),
  (p,x)=>V_r12meas5(qm(x,Q(1000,p.m)),'turns',[[qm(x,Q(p.m)),'the litres are multiplied by the pocket size, not divided by it'],[qm(x,Q(p.m,1000)),'the pocket in litres is multiplied, not divided'],[qm(x,Q(100,p.m)),'a litre is taken as 100 mL'],[qd(x,Q(p.m)),'the millilitres in a litre are forgotten']]));
/* rotor: pulses to cubic metres, P litres a pulse */
T('12·meas5.pulse','12·meas5','pulses','cubic metres','the rotor technique',
  q=>{ if(q.v.q!==1) return null; const P=pk([1,10,100].filter(P=>OK_r12meas5(qm(q.v,Q(P,1000)),'cubic metres'))); return P?{P}:null; },
  p=>'those pulses come from a rotor meter that sends one pulse for every '+p.P+' L, and a cubic metre is 1000 L: find the volume in cubic metres',
  (p,x)=>qm(x,Q(p.P,1000)),
  (p,x)=>V_r12meas5(qm(x,Q(p.P,1000)),'cubic metres',[[qm(x,Q(p.P)),'the litres are not turned into cubic metres'],[qd(x,Q(p.P*1000)),'the pulses are divided by the pulse size'],[qm(x,Q(p.P,100)),'a cubic metre is taken as 100 L'],[qm(x,Q(1,1000)),'the pulse size is left out']]));
/* bag: a gas volume at the meter's temperature to the volume at 15 °C, 288 K, × 288/K */
T('12·meas5.std','12·meas5','cubic metres','cubic metres','the bag technique',
  q=>{ const c=pk([[-21,252],[-17,256],[-9,264],[-3,270],[7,280],[27,300]].filter(([t,K])=>OK_r12meas5(qm(q.v,Q(288,K)),'cubic metres'))); return c?{t:c[0],K:c[1]}:null; },
  p=>'that is the volume of gas a bag meter counts with the gas at '+(p.t<0?'−'+(-p.t):p.t)+' °C, which is '+p.K+' K; gas is billed at 15 °C, which is 288 K, and a gas at one pressure fills a volume in step with its kelvin temperature: find the volume at 15 °C, in cubic metres',
  (p,x)=>qm(x,Q(288,p.K)),
  (p,x)=>V_r12meas5(qm(x,Q(288,p.K)),'cubic metres',[[x,'the volume is billed as counted, with no correction'],[qm(x,Q(p.K,288)),'the ratio is turned over'],[qm(x,Q(576-p.K,288)),'the difference in kelvin is taken as a share of 288, not of the meter’s temperature'],[p.t>0?qm(x,Q(15,p.t)):null,'the Celsius temperatures are used in the ratio']]));
/* billing: cubic metres at standard conditions to megajoules, E MJ in each cubic metre */
T('12·meas5.energy','12·meas5','cubic metres','megajoules','the billing technique',
  q=>{ const e=pk([[36,'36'],[38,'38'],[39,'39'],[Q(79,2),'39.5'],[40,'40']].filter(e=>OK_r12meas5(qm(q.v,Q(e[0])),'megajoules'))); return e?{E:Q(e[0]),t:e[1]}:null; },
  p=>'that is gas already put to standard conditions, and the supplier measures and states '+p.t+' MJ in each cubic metre: find the energy billed, in megajoules',
  (p,x)=>qm(x,p.E),
  (p,x)=>V_r12meas5(qm(x,p.E),'megajoules',[[qd(x,p.E),'the cubic metres are divided by the energy in each'],[qm(x,Q(18,5)),'the 3.6 MJ of a kilowatt hour is used in place of the gas’s energy'],[qa(x,p.E),'the energy in a cubic metre is added, not multiplied'],[qm(x,qd(p.E,Q(10))),'the energy is read a place out']]));
/* billing: megajoules to kilowatt hours, 3.6 MJ each */
T('12·meas5.kwh','12·meas5','megajoules','kilowatt-hours','the billing technique',
  q=>OK_r12meas5(qm(q.v,Q(5,18)),'kilowatt-hours')?{}:null,
  ()=>'that is the energy in the gas a house used, and the bill counts it in kilowatt hours of 3.6 MJ each: find the kilowatt hours',
  (p,x)=>qm(x,Q(5,18)),
  (p,x)=>V_r12meas5(qm(x,Q(5,18)),'kilowatt-hours',[[qm(x,Q(18,5)),'the megajoules are multiplied by 3.6'],[x,'a megajoule is taken as a kilowatt hour'],[qm(x,Q(1,36)),'the 3.6 is read as 36'],[qm(x,Q(5,18000)),'the megajoules are taken as kilojoules']]));
/* meter-test: the smallest flow to the change-over flow (× 1.6), or the usual flow to the largest (× 1.25) */
T('12·meas5.flows','12·meas5','litres a minute','litres a minute','the meter-test technique',
  q=>{ const c=pk([['smallest','change-over flow',Q(8,5),'1.6'],['usual','largest',Q(5,4),'1.25']].filter(c=>OK_r12meas5(qm(q.v,c[2]),'litres a minute'))); return c?{a:c[0],b:c[1],k:c[2],t:c[3]}:null; },
  p=>'that is the '+p.a+' flow named for a house water meter under test, and the rules set the '+p.b+' at '+p.t+' times it: find the '+p.b+', in litres a minute',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r12meas5(qm(x,p.k),'litres a minute',[[qd(x,p.k),'the flow is divided by '+p.t],[qa(x,p.k),p.t+' is added'],[qm(x,qm(p.k,Q(10))),p.t+' is read a place out']]));
//@src
S('12·meas5.s_flow','12·meas5','litres a minute','a flow on a meter’s test sheet',()=>{ const n=pk([20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a flow named on a house water meter’s test sheet at '+AT()+': '+n+' litres a minute.'}; });
S('12·meas5.s_tank','12·meas5','litres','a meter run into a test tank',()=>{ const n=pk([10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' runs water through a house meter into a test tank at '+AT()+': the tank holds '+n+' litres.'}; });
S('12·meas5.s_gas','12·meas5','cubic metres','gas used between readings',()=>{ const n=pk([20,30,40,48,60,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a gas meter at '+AT()+': '+n+' cubic metres used since the last reading.'}; });
S('12·meas5.s_main','12·meas5','pulses','a city main’s meter',()=>{ const n=pk([300,600,900,1200,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts the pulses from the meter on a city water main at '+AT()+': '+n.toLocaleString('en-US')+' pulses in a quarter hour.'}; });
