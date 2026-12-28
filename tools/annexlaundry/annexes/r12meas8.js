/* 12·meas8 How Wet Is the Air or the Wood? (measuring instruments, rung 12). Techniques: hair, wet-and-dry, mirror, film, pin, grain.
   Numbers only from the page: the wet-and-dry step 0.00066 times the air pressure times the drop (air at 100 or 80 kPa, made-up cases
   near the page's 101.3); jars at 33% and 75%, a straight line through the chip's two readings (35 and 73 on the page; the readings in
   the link are made-up cases that keep the line's slope exact); wood's wetness over the oven-dry mass (8.0 over 48.0), grain's over the
   whole wet mass (14 over 100); the wetness shares in the stations are made-up cases.
   No link: the hair's stretch (about two parts in a hundred, unevenly) is not a rule to compute with; the mirror's fullness, the most
   push at the dew point over the most push at the air's temperature, gives no exact share from the page's table (1.40 over 2.34). */
//@nl
const D_r12meas8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* film: a chip's reading put right on the straight line through its readings in the 33% and 75% jars */
nl('12·meas8.line',{cite:'the film technique',mk:()=>pick([{a:36,b:72},{a:33,b:61},{a:35,b:77},{a:30,b:72},{a:31,b:79}]),
  say:(p,x,nm)=>'a fullness chip reads '+p.a+' in a sealed jar over magnesium chloride, which holds the air at 33 per cent, and '+p.b+' in one over common salt, at 75 per cent; in the room it reads '+nm+'; give the true fullness in per cent, on the straight line through the two checks',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(15))||qlt(Q(95),x)) return null; const r=qa(Q(33),qm(qa(x,Q(-p.a)),Q(42,p.b-p.a))); return qpos(r)&&qlt(r,Q(100))&&sm(r)?r:null; },
  w:(x,p)=>D_r12meas8(qa(Q(33),qm(qa(x,Q(-p.a)),Q(42,p.b-p.a))),[['the reading is taken as it is',x],['only the first jar’s offset is put right, not the slope',qa(x,Q(33-p.a))],['the slope is turned over',qa(Q(33),qm(qa(x,Q(-p.a)),Q(p.b-p.a,42)))],['only the second jar’s offset is put right',qa(x,Q(75-p.b))]]),
  ln:(x,p,r)=>'33 + 42/'+(p.b-p.a)+' × ('+qs(x)+' − '+p.a+') = '+r});
/* grain: a wetness over the whole wet mass to the same wetness counted over the dry mass, as wood is */
nl('12·meas8.basis',{cite:'the grain technique',mk:()=>({}),
  say:(p,x,nm)=>'a grain sample’s wetness, counted as water over the whole wet mass, is '+nm+' per cent; give it counted over the dry mass, as wood’s is, in per cent',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(90))) return null; const r=qd(qm(x,Q(100)),qa(Q(100),qm(x,Q(-1)))); return sm(r)?r:null; },
  w:x=>D_r12meas8(qd(qm(x,Q(100)),qa(Q(100),qm(x,Q(-1)))),[['the share is turned the wrong way, over the wet mass plus the water',qd(qm(x,Q(100)),qa(Q(100),x))],['the share is taken as the same either way',x],['the dry share of the mass is given',qa(Q(100),qm(x,Q(-1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (100 − '+qs(x)+') × 100 = '+r});
sd('12·meas8.counts','12·meas8','readings and wetness in per cent',()=>pick([10,20,25,40,45,50,54,60,66,70]));
//@st
const OK_r12meas8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas8=a=>a.p/a.q;
/* wet-and-dry: the wet-bulb drop to the step taken off the most push, 0.00066 × pressure × drop */
T('12·meas8.step','12·meas8','degrees','kilopascals','the wet-and-dry technique',
  q=>{ const v=F_r12meas8(q.v); if(v>20) return null; const P=pk([100,80].filter(P=>OK_r12meas8(qm(q.v,Q(66*P,100000)),'kilopascals'))); return P?{P}:null; },
  p=>'that is the wet-bulb drop of a whirled pair of thermometers, the dry reading less the wet, in air at '+p.P+' kPa; the step taken off the most push at the wet bulb’s temperature is the pressure times the drop times 66 millionths: find the step, in kilopascals',
  (p,x)=>qm(x,Q(66*p.P,100000)),
  (p,x)=>V_r12meas8(qm(x,Q(66*p.P,100000)),'kilopascals',[[qm(x,Q(66,100000)),'the pressure is left out'],[qd(Q(66*p.P,100000),x),'the step is divided by the drop'],[qm(x,Q(66*p.P,10000)),'the 66 millionths are read a place out']]));
/* pin: an oven-dry slice of wood to its mass before drying, at a wetness counted over the dry mass */
T('12·meas8.wood','12·meas8','grams','grams','the pin technique',
  q=>{ const c=pk([[Q(1,5),'20'],[Q(1,4),'25'],[Q(1,10),'10'],[Q(3,20),'15'],[Q(3,10),'30']].filter(c=>OK_r12meas8(qm(q.v,qa(Q(1),c[0])),'grams'))); return c?{w:c[0],t:c[1]}:null; },
  p=>'that is the oven-dry mass of a slice cut from the middle of a drying board, whose wetness, the water over the oven-dry wood, is '+p.t+' per cent: find the slice’s mass before drying, in grams',
  (p,x)=>qm(x,qa(Q(1),p.w)),
  (p,x)=>V_r12meas8(qm(x,qa(Q(1),p.w)),'grams',[[qd(x,qa(Q(1),qm(p.w,Q(-1)))),'the wetness is counted over the wet mass, as grain’s is'],[qm(x,qa(Q(1),qm(p.w,Q(-1)))),'the water is taken off, not added'],[qm(x,p.w),'only the water is found']]));
/* grain: a wet sample to what is left after the oven, at a wetness counted over the whole wet mass */
T('12·meas8.grain','12·meas8','grams','grams','the grain technique',
  q=>{ const c=pk([10,12,14,15,20,25].filter(c=>OK_r12meas8(qm(q.v,Q(100-c,100)),'grams'))); return c?{w:c}:null; },
  p=>'that is the mass of a sample of ground wheat put in the oven by the trade’s rules, and its wetness, the water over the whole wet mass, is '+p.w+' per cent: find the mass left after drying, in grams',
  (p,x)=>qm(x,Q(100-p.w,100)),
  (p,x)=>V_r12meas8(qm(x,Q(100-p.w,100)),'grams',[[qm(x,Q(100,100+p.w)),'the wetness is counted over the dry mass, as wood’s is'],[qm(x,Q(p.w,100)),'only the water is found'],[qm(x,Q(100+p.w,100)),'the water is added, not taken off']]));
//@src
S('12·meas8.s_slice','12·meas8','grams','an oven-dried slice of wood',()=>{ const n=pk([40,48,60,80,120]), w=pk(WHO); return {v:Q(n),story:w+' dries a slice of oak in an oven at '+AT()+' until its mass stops falling: '+n+' grams.'}; });
S('12·meas8.s_grain','12·meas8','grams','a grain sample',()=>{ const n=pk([100,200,250,500]), w=pk(WHO); return {v:Q(n),story:w+' weighs a sample of ground wheat for the oven at '+AT()+': '+n+' grams.'}; });
S('12·meas8.s_bulbs','12·meas8','degrees','a whirled pair of thermometers',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' whirls a wet-and-dry pair of thermometers at '+AT()+': the wet bulb reads '+n+' degrees below the dry.'}; });
