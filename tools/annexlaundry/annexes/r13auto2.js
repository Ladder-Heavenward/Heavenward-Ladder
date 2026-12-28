/* 13·auto2 How Is a Car Kept Cool and Comfortable? (road vehicles, rung 13). Techniques: radiator, thermostat, heater, cooling, mount,
   noise, door-loss. Numbers only from the page: 50 kW of waste heat to the coolant, 3.5 kJ a kilogram a degree, a fall of 8 degrees;
   wax melts at 88 °C, fully open at 100 °C; heater core air at 60 °C, outside 0 °C, vents 24 °C; 4 kW from the cabin for 2 kW of work;
   750 turns a minute, each cylinder firing once in two turns, own rate 10 a second; each doubling of mass passes a quarter, a floor passing
   a ten-thousandth and a gap of a thousandth of its area; door 1.2 m by 2.5 m, 0.5 m a second, 20 s, air 1.2 kg a cubic metre and 1 kJ
   a kilogram a degree, 25 degrees, 40 stops an hour. Other flows, temperatures and counts are cases. All techniques linked. */
//@nl
const W_r13auto2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* thermostat: the share open from the degrees above 88 °C, in a straight line to fully open at 100 °C */
nl('13·auto2.wax',{cite:'the thermostat technique',mk:()=>({}),
  say:(p,x,nm)=>'a wax thermostat starts to open at 88 °C, as its wax melts, and is fully open at 100 °C, its opening growing in a straight line between; with the coolant '+nm+' degrees above 88 °C, give the share of the way it is open',
  f:x=>qpos(x)&&qlt(x,Q(12))?qd(x,Q(12)):null,
  w:x=>W_r13auto2(qd(x,Q(12)),[['the share still shut is given',qsub(Q(1),qd(x,Q(12)))],['the share is read from 0 °C, as the temperature over 100',qd(qa(x,Q(88)),Q(100))],['the rise above 88 is taken over a hundred degrees, not twelve',qd(x,Q(100))],['the rise is taken over 10 degrees',qd(x,Q(10))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (100 − 88) = '+r});
/* heater: the share of the air sent through the core, from the weighted mean of the two airs */
nl('13·auto2.flap',{cite:'the heater technique',mk:()=>pick([{h:60,o:0},{h:50,o:0},{h:60,o:10},{h:50,o:5},{h:60,o:-4}]),
  say:(p,x,nm)=>'air leaves a car’s heater core at '+p.h+' °C and the outside air is at '+(p.o<0?'−'+(-p.o):p.o)+' °C; a flap sends a share of the air through the core and the rest round it, and the vents get the weighted mean of the two; for vents at '+nm+' °C, give the share sent through the core',
  f:(x,p)=>{ const t=wh(x); return t&&t>p.o&&t<p.h?Q(t-p.o,p.h-p.o):null; },
  w:(x,p)=>{ const t=wh(x); return W_r13auto2(Q(t-p.o,p.h-p.o),[['the share sent round the core is given',Q(p.h-t,p.h-p.o)],['the outside air is left out: the vents over the core',Q(t,p.h)],['the outside air is taken off the vents only',Q(t-p.o,p.h)],['the share is read as the vents over a hundred degrees',Q(t,100)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+(p.o<0?'(−'+(-p.o)+')':p.o)+') ÷ ('+p.h+' − '+(p.o<0?'(−'+(-p.o)+')':p.o)+') = '+r});
/* cooling: the heat taken from the cabin to the heat the condenser sheds, with the pump's work added */
nl('13·auto2.shed',{cite:'the cooling technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a car’s cooling takes '+nm+' kW of heat from the cabin air and moves '+p.k+' units of heat for each unit of work the engine gives its pump; give the kilowatts the condenser must shed',
  f:(x,p)=>qpos(x)?qa(x,qd(x,Q(p.k))):null,
  w:(x,p)=>W_r13auto2(qa(x,qd(x,Q(p.k))),[['the pump’s work is forgotten',x],['only the pump’s work is given',qd(x,Q(p.k))],['the work is taken off, as if the cooling made cold',qsub(x,qd(x,Q(p.k)))],['the work is taken as '+p.k+' times the heat',qa(x,qm(x,Q(p.k)))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+' ÷ '+p.k+' = '+r});
/* noise: a panel n times as heavy (n a power of two), each doubling passing a quarter of the power */
nl('13·auto2.mass',{cite:'the noise technique',mk:()=>({}),
  say:(p,x,nm)=>'a car’s floor panel is made '+nm+' times as heavy, and each doubling of its mass passes about a quarter of the sound’s power it passed before; give how many times less power it now passes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=16&&(n&(n-1))===0?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r13auto2(Q(n*n),[['the power is taken to fall only as the mass',n],['the quarter is added for each doubling, not multiplied',4*Math.round(Math.log2(n))],['each doubling is taken to halve the power, then the halving is doubled',2*n],['the power is taken to fall as the cube of the mass',n*n*n]]); },
  ln:(x,p,r)=>qs(x)+' times the mass is '+Math.round(Math.log2(wh(x)))+' doubling'+(wh(x)===2?'':'s')+': '+qs(x)+'² = '+r});
/* noise: a gap passes all that strikes it; floor at a ten-thousandth, gap of g thousandths of the area */
nl('13·auto2.gap',{cite:'the noise technique',mk:()=>({}),
  say:(p,x,nm)=>'a car floor passes a ten-thousandth of the sound’s power that strikes it, and a gap of '+nm+' thousandths of its area passes all that strikes it; give how many times the floor’s own leak now gets through in all',
  f:x=>{ const g=wh(x); return g&&g>=1&&g<=60?Q(1+10*g):null; },
  w:x=>{ const g=wh(x); return W_r13auto2(Q(1+10*g),[['the floor’s own leak is left out',10*g],['the gap is taken to pass as little as the floor',g+1],['the gap is taken as a ten-thousandth too',2],['the gap’s share is taken as a hundredth for each thousandth',1+100*g]]); },
  ln:(x,p,r)=>'(0.0001 + '+qs(x)+' × 0.001) ÷ 0.0001 = 1 + 10 × '+qs(x)+' = '+r});
sd('13·auto2.counts','13·auto2','degrees above melting, vent temperatures, gaps and heavier panels',()=>pick([pick([2,3,4,6,9]),pick([20,24,30,35]),pick([1,2,3,5]),pick([2,4,8]),pick([3,4,6,8])]));
//@st
const SI_r13auto2=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13auto2=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r13auto2(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r13auto2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13auto2(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const pick_r13auto2=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13auto2(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
const HZ_r13auto2=[0,0,9], KJ_r13auto2=[3,-9,9], KW_r13auto2=[3,-9,9];
/* radiator: the waste heat to the coolant's fall in the radiator, heat ÷ (flow × 3.5) */
const F_r13auto2_fall=(p,x)=>qd(x,qm(p.m,Q(7,2))),
  W_r13auto2_fall=(p,x)=>V_r13auto2(F_r13auto2_fall(p,x),[[qd(x,p.m),'the 3.5 kJ a kilogram a degree is left out'],[qm(qd(x,p.m),Q(7,2)),'the heat per kilogram per degree multiplies instead of divides'],[qd(x,Q(7,2)),'the flow is left out'],[qm(x,qm(p.m,Q(7,2))),'the flow and the heat per degree multiply the power']]);
T('13·auto2.fall','13·auto2','kilowatts','degrees','the radiator technique',
  q=>pick_r13auto2([Q(1),Q(2),Q(5,2),Q(4),Q(3,2),Q(5)].map(m=>({m})).filter(p=>{ const v=qf(F_r13auto2_fall(p,q.v)); return v>=2&&v<=40; }),F_r13auto2_fall,W_r13auto2_fall,null,q),
  p=>'that is the waste heat an engine passes into its coolant, which takes 3.5 kJ to warm a kilogram by one degree and runs through the radiator at '+qf(p.m)+' kg each second; the heat it carries is the flow times 3.5 times its fall in the radiator: find how far the coolant cools in the radiator, in degrees',
  F_r13auto2_fall,W_r13auto2_fall);
/* mount: an engine's speed to the jolts a second, each cylinder firing once in two turns */
const F_r13auto2_jolt=(p,x)=>qm(x,Q(p.c,120)),
  W_r13auto2_jolt=(p,x)=>V_r13auto2(F_r13auto2_jolt(p,x),[[qm(x,Q(p.c,60)),'each cylinder is taken to fire every turn'],[qm(x,Q(p.c,2)),'the turns a minute are not changed to turns a second'],[qd(x,Q(60)),'one jolt is counted for each turn'],[qm(x,Q(1,120)),'only one cylinder is counted']],HZ_r13auto2);
T('13·auto2.jolt','13·auto2','turns a minute','hertz','the mount technique',
  q=>pick_r13auto2([4,6,8,3].map(c=>({c})),F_r13auto2_jolt,W_r13auto2_jolt,HZ_r13auto2,q),
  p=>'that is the speed of an engine with '+p.c+' cylinders, each firing once in two turns, so the engine fires '+(p.c%2?qs(Q(p.c,2)):p.c/2)+' times each turn and each firing jolts it on its mounts: find the jolts a second, in hertz',
  F_r13auto2_jolt,W_r13auto2_jolt);
/* door-loss: the time a door stands open to the air swapped, area × flow speed × time */
const F_r13auto2_swap=(p,x)=>qm(x,qm(p.a,p.v)),
  W_r13auto2_swap=(p,x)=>V_r13auto2(F_r13auto2_swap(p,x),[[qm(x,p.a),'the flow speed is left out'],[qm(x,p.v),'the door’s area is left out'],[qm(x,qm(p.a,qd(p.v,Q(2)))),'only the half of the door where cold air flows in is counted, though the swap is set by that flow alone'],[qd(qm(x,p.a),p.v),'the flow speed divides instead of multiplies']]);
T('13·auto2.swap','13·auto2','seconds','cubic metres','the door-loss technique',
  q=>pick_r13auto2([[Q(3),'1.2 m by 2.5 m'],[Q(2),'1 m by 2 m'],[Q(12,5),'1.2 m by 2 m']].flatMap(([a,d])=>[Q(1,2),Q(2,5)].map(v=>({a,d,v}))).filter(p=>qf(q.v)<=120),F_r13auto2_swap,W_r13auto2_swap,null,q),
  p=>'that is how long a bus door '+p.d+' stands open on a cold day; cold air flows in low and warm air out high at '+qf(p.v)+' m a second, and the air swapped is the door’s area times the flow speed times the time: find the air swapped, in cubic metres',
  F_r13auto2_swap,W_r13auto2_swap);
/* door-loss: the air swapped to the heat lost, volume × 1.2 kg a cubic metre × 1 kJ a kilogram a degree × the gap */
const F_r13auto2_dheat=(p,x)=>qm(x,Q(6*p.g,5)),
  W_r13auto2_dheat=(p,x)=>V_r13auto2(F_r13auto2_dheat(p,x),[[qm(x,Q(p.g)),'the air’s density is left out'],[qm(x,Q(6,5)),'the temperature gap is left out'],[qm(x,Q(5*p.g,6)),'the volume is divided by the density instead of multiplied'],[qm(x,Q(6*(p.g+5),5)),'the inside temperature is added to the gap']],KJ_r13auto2);
T('13·auto2.dheat','13·auto2','cubic metres','kilojoules','the door-loss technique',
  q=>pick_r13auto2([25,20,30,15].map(g=>({g})),F_r13auto2_dheat,W_r13auto2_dheat,KJ_r13auto2,q),
  p=>'that is the air swapped through an open bus door; air is 1.2 kg a cubic metre and takes about 1 kJ to warm a kilogram by one degree, and the inside is '+p.g+' degrees warmer than the outside: find the heat lost, in kilojoules',
  F_r13auto2_dheat,W_r13auto2_dheat);
/* door-loss: the heat lost at each stop to the steady loss, × stops an hour ÷ 3600 */
const F_r13auto2_dpow=(p,x)=>qm(x,Q(p.n,3600)),
  W_r13auto2_dpow=(p,x)=>V_r13auto2(F_r13auto2_dpow(p,x),[[qm(x,Q(p.n)),'the hour is not changed to seconds'],[qm(x,Q(p.n,60)),'the hour is taken as 60 seconds'],[qd(x,Q(3600)),'the stops an hour are left out'],[qm(x,Q(3*p.n,3600)),'all three doors are counted, though the heat is for one']],KW_r13auto2);
T('13·auto2.dpow','13·auto2','kilojoules','kilowatts','the door-loss technique',
  q=>pick_r13auto2([40,30,60,20,45,36].map(n=>({n})),F_r13auto2_dpow,W_r13auto2_dpow,KW_r13auto2,q),
  p=>'that is the heat lost through one bus door at each stop, and the bus makes '+p.n+' stops an hour; an hour is 3,600 seconds, and a kilojoule each second is a kilowatt: find the steady heat loss through that door, in kilowatts',
  F_r13auto2_dpow,W_r13auto2_dpow);
//@src
S('13·auto2.s_waste','13·auto2','kilowatts','an engine’s waste heat to its coolant',()=>{ const n=pk([35,42,50,56,70]), w=pk(WHO); return {v:Q(n),story:w+' tows a caravan up a long hill near '+AT()+', and the engine passes '+n+' kilowatts of waste heat into its coolant.'}; });
S('13·auto2.s_door','13·auto2','seconds','a bus door held open',()=>{ const n=pk([10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+'’s city bus stops at '+AT()+' and holds a door open for '+n+' seconds.'}; });
S('13·auto2.s_idle','13·auto2','turns a minute','an engine at idle',()=>{ const n=pk([600,750,800,900]), w=pk(WHO); return {v:Q(n),story:w+'’s engine idles at '+AT()+' at '+n+' turns a minute.'}; });
