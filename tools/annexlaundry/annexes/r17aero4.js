/* 17·aero4 How Does a Jet Engine Work? (aircraft, rung 17). Techniques: core, three-kinds, bypass, squeeze-and-burn,
   fuel-per-thrust, inlet-and-nozzle, reverser. Numbers only from the page: thrust = air each second × speed added (60 × (600 − 250)
   = 21,000 N); the bypass ratio B is the air round the core over the air through it (10); takeoff thrust grows as √(1 + B); about
   58 g of fuel per newton of thrust each hour at 250 m/s; an inlet warms the air by 1 + 0.2M² (1.128 at 0.8); a nozzle reaches the
   speed of sound at 1 + 0.2 = 1.2; reverse thrust = s × fan thrust − core thrust (0.5 × 0.9 − 0.1 = 0.35 of full thrust).
   Other flows, speeds, ratios and shares are cases.
   No link: the three-kinds technique sorts engines by where their power goes, with no amount to carry; the squeeze-and-burn share
   1 − r^−0.286 is not exact for any squeeze ratio an engine uses. */
//@nl
const W3_r17aero4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17aero4=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* bypass: for the same leftover power the takeoff thrust grows as the square root of one plus the bypass ratio */
nl('17·aero4.root',{cite:'the bypass technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine sends '+nm+' kilograms of air round its core for every kilogram through it; for the same leftover power, standing still, the thrust grows as the square root of one plus the bypass ratio: give how many times a turbojet’s thrust it makes',
  f:x=>{ const n=wh(x); const r=n&&n>=1&&n<=99?RT_r17aero4(n+1):null; return r?Q(r):null; },
  w:x=>{ const n=wh(x), r=RT_r17aero4(n+1); return W3_r17aero4(Q(r),[['the thrust is taken to grow as one plus the bypass ratio',Q(n+1)],['the one for the core’s own air is left out',RT_r17aero4(n)?Q(RT_r17aero4(n)):null],['the root is halved, not taken',Q(n+1,2)],['the bypass ratio itself is taken as the gain',Q(n)]]); },
  ln:(x,p,r)=>'√(1 + '+qs(x)+') = √'+(wh(x)+1)+' = '+r});
sd('17·aero4.ratios','17·aero4','bypass ratios',()=>pick([3,8,15,24,35,48,10,5]));
//@st
const OK_r17aero4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17aero4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kilograms of air a second']='kilogram of air a second';
/* core: the air each second through a turbojet to its thrust, times the speed the jet adds */
T('17·aero4.core','17·aero4','kilograms of air a second','newtons','the core technique',
  q=>{ const C=pk([[600,250],[500,250],[450,250],[700,300],[400,200],[550,250]].filter(([j,v])=>OK_r17aero4(qm(q.v,Q(j-v)),'newtons')&&qf(q.v)<=200)); return C?{j:C[0],v:C[1]}:null; },
  p=>'that is the air a turbojet swallows each second, flying at '+p.v+' m/s; its leftover power leaves as one jet at '+p.j+' m/s, and the thrust is the air each second times the speed added to it: find the thrust, in newtons',
  (p,x)=>qm(x,Q(p.j-p.v)),
  (p,x)=>V_r17aero4(qm(x,Q(p.j-p.v)),'newtons',[[qm(x,Q(p.j)),'the flight speed is not taken off the jet’s'],[qm(x,Q(p.j+p.v)),'the flight speed is added to the jet’s'],[qm(x,Q(p.j-p.v,2)),'half is taken, as in the jet’s power'],[qd(Q(p.j-p.v),x),'the speed added is divided by the air']]));
/* bypass: the air through the core to all the air the engine moves, times one plus the bypass ratio */
T('17·aero4.bypass','17·aero4','kilograms of air a second','kilograms of air a second','the bypass technique',
  q=>{ const B=pk([5,10,12,8,1].filter(B=>OK_r17aero4(qm(q.v,Q(B+1)),'kilograms of air a second')&&qf(q.v)<=150)); return B?{B}:null; },
  p=>'that is the air passing each second through a turbofan’s core, and its bypass ratio, the air sent round the core over the air sent through it, is '+p.B+': find all the air the engine moves each second, in kilograms',
  (p,x)=>qm(x,Q(p.B+1)),
  (p,x)=>V_r17aero4(qm(x,Q(p.B+1)),'kilograms of air a second',[[qm(x,Q(p.B)),'only the air round the core is counted'],[qd(x,Q(p.B)),'the core air is divided by the bypass ratio'],[qa(x,Q(p.B)),'the bypass ratio is added as kilograms'],[qd(x,Q(p.B+1)),'the core air is taken as the whole and shared out']]));
/* fuel-per-thrust: kilonewtons of thrust to kilograms of fuel burned in an hour, about 58 g a newton each hour at 250 m/s */
T('17·aero4.fuel','17·aero4','kilonewtons','kilograms','the fuel-per-thrust technique',
  q=>OK_r17aero4(qm(q.v,Q(58)),'kilograms')&&qf(q.v)<=15?{}:null,
  ()=>'that is an engine’s thrust in cruise at 250 m/s, where its fuel per thrust, the flight speed over the overall efficiency times the fuel’s heat, comes to about 58 grams for each newton each hour: find the fuel it burns in one hour, in kilograms',
  (p,x)=>qm(x,Q(58)),
  (p,x)=>V_r17aero4(qm(x,Q(58)),'kilograms',[[qm(x,Q(29,5)),'the 58 grams is read as 5.8'],[qm(x,Q(3480)),'the 58 grams is taken for each minute, not each hour'],[qd(Q(58),x),'the fuel per thrust is divided by the thrust'],[qm(x,Q(116)),'the thrust is counted twice, once for each side of the engine']]));
/* inlet-and-nozzle: the outside air's temperature to its temperature slowed fully in the inlet, times 1 + 0.2M² */
T('17·aero4.inlet','17·aero4','kelvin','kelvin','the inlet-and-nozzle technique',
  q=>{ const C=pk([[Q(4,5),'0.8'],[Q(1,2),'0.5'],[Q(3,5),'0.6'],[Q(1),'1']].filter(([M])=>{ const k=qa(Q(1),qm(Q(1,5),qm(M,M))); return qf(q.v)>=150&&qf(q.v)<=400&&OK_r17aero4(qm(q.v,k),'kelvin'); })); return C?{M:C[0],s:C[1]}:null; },
  p=>'that is the temperature of the outside air meeting a jet flying at '+p.s+' of the speed of sound; slowed fully in the inlet, the air warms by the factor 1 + 0.2 times that share squared: find its temperature then, in kelvin',
  (p,x)=>qm(x,qa(Q(1),qm(Q(1,5),qm(p.M,p.M)))),
  (p,x)=>V_r17aero4(qm(x,qa(Q(1),qm(Q(1,5),qm(p.M,p.M)))),'kelvin',[[qm(x,qa(Q(1),qm(Q(1,5),p.M))),'the share of the speed of sound is not squared'],[qm(x,qa(Q(1),qm(p.M,p.M))),'the 0.2 is left out'],[qd(x,qa(Q(1),qm(Q(1,5),qm(p.M,p.M)))),'the factor divides, as if slowing the air cooled it'],[qa(x,qm(Q(1,5),qm(p.M,p.M))),'the factor’s extra is added as kelvin']]));
/* reverser: full forward thrust to reverse thrust, s × fan thrust (0.9 of full) less the core's (0.1) */
T('17·aero4.rev','17·aero4','kilonewtons','kilonewtons','the reverser technique',
  q=>{ const s=pk([Q(1,2),Q(2,5),Q(3,5)].filter(s=>OK_r17aero4(qm(q.v,qsub_r17aero4(qm(s,Q(9,10)),Q(1,10))),'kilonewtons')&&qf(q.v)<=500)); return s?{s}:null; },
  p=>'that is a high-bypass engine’s full forward thrust, 0.9 of it from the fan and 0.1 from the core; on landing only the fan air is turned, and the vanes send '+qs(p.s)+' of its push forward while the core still pushes ahead: find the reverse thrust, in kilonewtons',
  (p,x)=>qm(x,qsub_r17aero4(qm(p.s,Q(9,10)),Q(1,10))),
  (p,x)=>V_r17aero4(qm(x,qsub_r17aero4(qm(p.s,Q(9,10)),Q(1,10))),'kilonewtons',[[qm(x,qm(p.s,Q(9,10))),'the core’s forward push is not taken off'],[qm(x,qa(qm(p.s,Q(9,10)),Q(1,10))),'the core’s push is added to the reverse'],[qm(x,qsub_r17aero4(p.s,Q(1,10))),'the whole thrust is taken as fan thrust'],[qm(x,p.s),'the vanes’ share is taken of the whole thrust and the core forgotten']]));
const qsub_r17aero4=(a,b)=>qa(a,qn(b));
//@src
S('17·aero4.s_stand','17·aero4','kilograms of air a second','an engine on a test stand',()=>{ const n=pk([40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' runs an engine on a test stand at '+AT()+': it swallows '+n+' kilograms of air a second.'}; });
S('17·aero4.s_cruise','17·aero4','kelvin','the air at cruising height',()=>{ const n=pk([220,225,230,240,250]), w=pk(WHO); return {v:Q(n),story:w+' reads the outside air temperature at cruising height on a flight from '+AT()+': '+n+' K.'}; });
