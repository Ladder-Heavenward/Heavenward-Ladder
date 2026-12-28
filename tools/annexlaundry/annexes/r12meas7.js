/* 12·meas7 How Bright Is It? (measuring instruments, rung 12). Techniques: matching, eye-weight, lux-meter, sunshine, exposure-meter.
   Numbers only from the page: candle strengths stand as the squares of the distances (0.50 m and 1.00 m, 20 to 80 candela); the true
   ratio the middle by multiplying of the two balances; 683 lumens a watt at the eye's peak, 555 nm; a lux is a lumen on each square
   metre, and a lamp of I candela gives I over d squared lux at d metres; the calibration factor true over read (400 over 392); the
   sunshine meter's constant in microvolts for each watt a square metre (8.5); the cone's heater power over the hole's area (1.80 V,
   11.0 mA, 20 mm²); stops from lux × speed over 250, a power of two. Other distances, areas, constants, voltages and speeds are
   made-up cases of the same rules.
   No link: the eye's weights other than at 555 nm (0.107 and the rest) give lumens too fine for the walk; the snow's correction
   (between two and three stops) and a setting's own stop number (8² × 250 ≈ 2¹⁴) are not exact. */
//@nl
const D_r12meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r12meas7=a=>{ if(!a||!(a.p>0)) return null; const s=Math.round(Math.sqrt(a.p)), t=Math.round(Math.sqrt(a.q)); return s*s===a.p&&t*t===a.q?Q(s,t):null; };
/* exposure-meter: lux × speed over 250 is two to the power of the stops; the film speed is the one of 25 to 400 that makes it so */
const P2_r12meas7=v=>{ if(!Number.isInteger(v)||v<2) return null; let e=0, m=v; while(m%2===0){ m/=2; e++; } return m===1&&e<=20?e:null; };
const SP_r12meas7=x=>{ const n=wh(x); if(!n||n<1) return null; for(const s of [100,200,400,50,25]) if(P2_r12meas7(n*s/250)!==null) return s; return null; };
nl('12·meas7.stops',{cite:'the exposure-meter technique',mk:()=>({}),
  say:(p,x,nm)=>'a meter held at the subject under its white dome reads '+nm+' lux, and the film’s speed is '+(SP_r12meas7(x)||100)+'; the falling-light meter’s number is the lux times the speed over 250, two to the power of the stops: give the stops',
  f:x=>{ const s=SP_r12meas7(x); return s?Q(P2_r12meas7(x.p*s/250)):null; },
  w:x=>{ const s=SP_r12meas7(x); if(!s) return []; const v=x.p*s/250, e=P2_r12meas7(v); return D_r12meas7(Q(e),[['one stop too many: the count of doublings is started at 1, not 0',Q(e+1)],['the agreed constant is taken as 500, not 250',Q(e-1)],['the stops are counted as the digits of the number',Q(String(v).length)],['the stops are taken as half the doublings',Q(e,2)]]); },
  ln:(x,p,r)=>{ const s=SP_r12meas7(x)||100; return qs(x)+' × '+s+' ÷ 250 = '+(x.p*s/250)+' = 2 to the power '+r; }});
/* matching: the true ratio from the two balances, the middle by multiplying */
nl('12·meas7.mean',{cite:'the matching technique',mk:()=>({r:pick([Q(4),Q(9),Q(9,4),Q(16,9),Q(25,16),Q(16)])}),
  say:(p,x,nm)=>'on a photometer bench one balance gives the ratio of two lamps’ candle strengths as '+nm+'; with the screen turned round it gives '+qs(p.r)+'; give the true ratio, the middle by multiplying of the two',
  f:(x,p)=>{ const r=RT_r12meas7(qm(x,p.r)); return r&&sm(r)&&!qe(x,p.r)?r:null; },
  w:(x,p)=>D_r12meas7(RT_r12meas7(qm(x,p.r)),[['the ordinary middle is taken, half the sum',qd(qa(x,p.r),Q(2))],['the root is left off',qm(x,p.r)],['only the first balance is trusted',x],['the second ratio is divided out, not multiplied in',RT_r12meas7(qd(x,p.r))]]),
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(p.r)+') = '+r});
/* lux-meter: the calibration factor, true lux over the lux the meter reads; the standard lamp's lux is the one of 25 to 400 near the reading */
const TL_r12meas7=x=>{ if(!qpos(x)) return null; for(const t of [25,100,200,400]){ const r=qd(Q(t),x); if(sm(r)&&!qe(r,Q(1))&&!qlt(r,Q(4,5))&&!qlt(Q(5,4),r)) return t; } return null; };
nl('12·meas7.factor',{cite:'the lux-meter technique',mk:()=>({}),
  say:(p,x,nm)=>'a lux meter’s head faces a standard lamp at a distance that gives '+(TL_r12meas7(x)||100)+' lux, and the meter reads '+nm+' lux; give the factor set into the meter, true over read',
  f:x=>{ const t=TL_r12meas7(x); return t?qd(Q(t),x):null; },
  w:x=>{ const t=TL_r12meas7(x)||100; return D_r12meas7(qd(Q(t),x),[['the factor is turned over, read over true',qd(x,Q(t))],['the difference is given, not the factor',qa(Q(t),qm(x,Q(-1)))],['the difference over the true value is given',qd(qa(Q(t),qm(x,Q(-1))),Q(t))],['the difference over the reading is given',qd(qa(Q(t),qm(x,Q(-1))),x)]]); },
  ln:(x,p,r)=>(TL_r12meas7(x)||100)+' ÷ '+qs(x)+' = '+r});
sd('12·meas7.counts','12·meas7','lux readings and ratios',()=>pick([4,9,16,25,320,360,90,110,20,30,2560,5120,40960]));
//@st
const OK_r12meas7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['candela']='candela'; SING['lumens']='lumen';
/* lux-meter: a lamp's candle strength to the lux it gives a surface facing it d metres away, I over d squared */
T('12·meas7.lux','12·meas7','candela','lux','the lux-meter technique',
  q=>{ const d=pk([[Q(1,2),'0.50'],[Q(1),'1.00'],[Q(2),'2.00'],[Q(5,2),'2.50'],[Q(4),'4.00']].filter(d=>OK_r12meas7(qd(q.v,qm(d[0],d[0])),'lux'))); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the candle strength of a standard lamp, and a lux meter’s head faces it '+p.t+' m away; the light on each square metre goes as the strength over the square of the distance: find the lux the head should read',
  (p,x)=>qd(x,qm(p.d,p.d)),
  (p,x)=>V_r12meas7(qd(x,qm(p.d,p.d)),'lux',[[qd(x,p.d),'the distance is not squared'],[qm(x,qm(p.d,p.d)),'the strength is multiplied by the square of the distance'],[qd(x,qm(p.d,Q(2))),'the distance is doubled, not squared'],[x,'the candela are read as lux']]));
/* matching: a standard lamp's candle strength to the test lamp's, balanced at d1 and d2, × (d2/d1)² */
T('12·meas7.bench','12·meas7','candela','candela','the matching technique',
  q=>{ const c=pk([['0.50','1.00',Q(2)],['1.00','1.50',Q(3,2)],['0.60','0.90',Q(3,2)],['1.00','2.00',Q(2)],['0.50','1.50',Q(3)],['1.20','0.60',Q(1,2)]].filter(c=>OK_r12meas7(qm(q.v,qm(c[2],c[2])),'candela'))); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the candle strength of a standard lamp on a photometer bench, and the grease spot vanishes with the screen '+p.a+' m from it and '+p.b+' m from the lamp under test; the strengths stand as the squares of the distances: find the test lamp’s candle strength',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r12meas7(qm(x,qm(p.k,p.k)),'candela',[[qm(x,p.k),'the distances are not squared'],[qd(x,qm(p.k,p.k)),'the ratio is turned over'],[qd(x,p.k),'the ratio is turned over and not squared']]));
/* eye-weight: watts of yellow-green light at 555 nm to lumens, 683 a watt */
T('12·meas7.eye','12·meas7','watts','lumens','the eye-weight technique',
  q=>OK_r12meas7(qm(q.v,Q(683)),'lumens')?{}:null,
  ()=>'that much power arrives as yellow-green light at 555 nm, the eye’s peak colour, where its daylight weight is 1.000 and one watt is 683 lumens: find the lumens',
  (p,x)=>qm(x,Q(683)),
  (p,x)=>V_r12meas7(qm(x,Q(683)),'lumens',[[x,'the watts are read as lumens'],[qd(x,Q(683)),'the watts are divided by 683'],[qm(x,Q(683,1000)),'the power is taken in milliwatts']]));
/* lux-meter: lumens falling on an area of A square metres to lux, a lux being a lumen on each square metre */
T('12·meas7.spread','12·meas7','lumens','lux','the lux-meter technique',
  q=>{ const A=pk([2,4,5,10,20].filter(A=>OK_r12meas7(qd(q.v,Q(A)),'lux'))); return A?{A}:null; },
  p=>'that light falls evenly on a bench '+p.A+' square metres in area, and a lux is one lumen on each square metre: find the lux on the bench',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r12meas7(qd(x,Q(p.A)),'lux',[[qm(x,Q(p.A)),'the lumens are multiplied by the area'],[x,'the lumens are read as lux'],[qd(x,Q(p.A*p.A)),'the area is squared, as distance is for a lamp']]));
/* sunshine: the meter's voltage to watts on each square metre, k microvolts for each watt a square metre */
T('12·meas7.sun','12·meas7','millivolts','watts a square metre','the sunshine technique',
  q=>{ const k=pk([[Q(17,2),'8.5'],[Q(8),'8'],[Q(10),'10'],[Q(12),'12'],[Q(5),'5']].filter(k=>OK_r12meas7(qd(qm(q.v,Q(1000)),k[0]),'watts a square metre'))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the voltage from the row of metal joins under a sunshine meter’s black plate, and the meter’s own constant is '+p.t+' microvolts for each watt on a square metre: find the sunshine, in watts a square metre',
  (p,x)=>qd(qm(x,Q(1000)),p.k),
  (p,x)=>V_r12meas7(qd(qm(x,Q(1000)),p.k),'watts a square metre',[[qd(x,p.k),'the millivolts are not turned into microvolts'],[qm(qm(x,Q(1000)),p.k),'the microvolts are multiplied by the constant'],[qd(qm(x,Q(100)),p.k),'a millivolt is taken as 100 microvolts']]));
/* sunshine: the cone's matched heater current to the sunlight, V × I over the hole's area */
T('12·meas7.cone','12·meas7','milliamps','watts a square metre','the sunshine technique',
  q=>{ const c=pk([[Q(9,5),'1.80',20],[Q(2),'2.00',20],[Q(3,2),'1.50',25],[Q(9,5),'1.80',25],[Q(2),'2.00',10]].filter(c=>OK_r12meas7(qd(qm(qm(q.v,c[0]),Q(1000)),Q(c[2])),'watts a square metre'))); return c?{V:c[0],t:c[1],A:c[2]}:null; },
  p=>'that is the current in the heater of a black cone that lets sunlight in through a hole of '+p.A+' mm², turned up until the shuttered cone is as warm as the sunlight made it, at '+p.t+' V; the heater’s power is current times voltage, and that over the hole’s area is the sunlight’s: find it in watts a square metre',
  (p,x)=>qd(qm(qm(x,p.V),Q(1000)),Q(p.A)),
  (p,x)=>V_r12meas7(qd(qm(qm(x,p.V),Q(1000)),Q(p.A)),'watts a square metre',[[qd(qm(x,p.V),Q(p.A)),'milliwatts over square millimetres are taken as watts a square metre'],[qd(qm(x,Q(1000)),qm(p.V,Q(p.A))),'the current is divided by the voltage'],[qd(qm(qm(x,p.V),Q(1000000)),Q(p.A)),'the milliamps are taken as amps']]));
//@src
S('12·meas7.s_bulb','12·meas7','lumens','a lamp’s box',()=>{ const n=pk([400,800,1600,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads the box of a workshop lamp at '+AT()+': it gives '+n.toLocaleString('en-US')+' lumens.'}; });
S('12·meas7.s_lamp','12·meas7','candela','a standard lamp',()=>{ const n=pk([20,40,80,100,160]), w=pk(WHO); return {v:Q(n),story:w+' takes a standard lamp from its case at '+AT()+': its certificate gives '+n+' candela.'}; });
S('12·meas7.s_sun','12·meas7','millivolts','a sunshine meter',()=>{ const c=pk([['6',Q(6)],['8',Q(8)],['8.5',Q(17,2)],['9',Q(9)],['10',Q(10)]]), w=pk(WHO); return {v:c[1],story:w+' reads a sunshine meter beside a field of solar panels at '+AT()+': '+c[0]+' millivolts.'}; });
S('12·meas7.s_cone','12·meas7','milliamps','a cone’s heater',()=>{ const n=pk([10,11,12,15]), w=pk(WHO); return {v:Q(n),story:w+' matches a black cone’s heater to the sunlight at '+AT()+': '+n+' milliamps.'}; });
