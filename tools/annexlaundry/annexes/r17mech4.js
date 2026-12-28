/* 17·mech4 How Fast Does Heat Cross a Gap? (mechanical, rung 17). Techniques: cooled-bar, cooling-disc, joint, storage, borehole,
   boiling, condensing, speed-warmth, blunt-nose. Numbers only from the page: k = heat over area times drop per length (a bar 0.00126 m²,
   thermometers 0.1 m apart, copper about 390); brass 380 J a kg a degree, a cooling slope of 0.030 K a second; a dry joint's touch figure
   about 2000 over 0.0016 m²; core mass = day's heat over (heat a kg a degree times swing), 20 kWh, swing 450 K, holding time mcR;
   heat per area as a power of the wall excess, 320/40 = 2ⁿ gives n = 3; film 10,000, wall 50,000, water side 5,000 W a m² a K in a row;
   stopped air T(1 + (γ − 1)/2 · M²), γ = 1.4; nose heat as 1/√(radius). Bar sizes, heat capacities, case resistances, other touch
   figures and Mach numbers are cases.
   No link: the borehole slope gives k through 4π, never exact; the core's output falls by e each holding time, never rational; the
   speed-warmth rise v²/(2c_p) with c_p ≈ 1005 is not exact (the Mach form is used instead); the skin's share r is a measured rounding. */
//@nl
const W3_r17mech4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17mech4=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* boiling: the power n in the bubbling band, from the heat ratio when the wall excess doubles, by logs */
nl('17·mech4.power',{cite:'the boiling technique',mk:()=>({}),
  say:(p,x,nm)=>'in the bubbling band the heat per square metre grows as a power of the wall excess, and doubling the excess multiplies the heat by '+nm+'; taking logs, the power is the log of that ratio over the log of 2: give the power',
  f:x=>{ const k=L2_r17mech4(x); return k&&k>=2&&k<=6?Q(k):null; },
  w:x=>{ const k=L2_r17mech4(x); return W3_r17mech4(Q(k),[['the ratio is halved, as if the power were the ratio over the doubling',qd(x,Q(2))],['the ratio itself is taken as the power',x],['one doubling too many is counted',k+1],['the log of 2 is forgotten, so the power is read as twice too large',2*k],['the first doubling is taken as free',k-1]]); },
  ln:(x,p,r)=>'2ⁿ = '+qs(x)+', n = ln '+qs(x)+' ÷ ln 2 = '+r});
/* condensing: resistances in a row add, so the overall figure is one over the sum of the ones over each, in thousands */
nl('17·mech4.row',{cite:'the condensing technique',mk:()=>pick([{a:50,b:5},{a:50,b:10},{a:20,b:5},{a:30,b:6},{a:10,b:10}]),
  say:(p,x,nm)=>'a condenser tube’s steam side carries '+nm+' thousand W a m² a K, its wall '+p.a+' thousand and its cooling-water side '+p.b+' thousand, three layers in a row: give the overall figure, in thousands of W a m² a K',
  f:(x,p)=>{ if(!qpos(x)||x.p>200) return null; const r=qi(qa(qi(x),Q(p.a+p.b,p.a*p.b))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17mech4(qi(qa(qi(x),Q(p.a+p.b,p.a*p.b))),[['the figures are added, not their ones over',qa(x,Q(p.a+p.b))],['the water side is left out of the row',qi(qa(qi(x),Q(1,p.a)))],['the steam side alone is taken as the whole',x],['the figures are averaged',qd(qa(x,Q(p.a+p.b)),Q(3))]]),
  ln:(x,p,r)=>'1 ÷ (1/'+qs(x)+' + 1/'+p.a+' + 1/'+p.b+') = '+r});
/* blunt-nose: the nose radius multiplied by x, the heat per square metre multiplied by 1/√x */
nl('17·mech4.nose',{cite:'the blunt-nose technique',mk:()=>({}),
  say:(p,x,nm)=>'the heat flowing into the nose of a very fast body goes as the root of the air’s density over the nose’s radius, times the speed cubed; at the same speed and height the radius is multiplied by '+nm+': give how many times the heat per square metre is multiplied',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q&&a<=12&&b<=40?Q(b,a):null; },
  w:x=>{ const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return W3_r17mech4(Q(b,a),[['the heat is taken to fall as the radius, not its root',qi(x)],['the heat is taken to grow as the root of the radius',Q(a,b)],['the root is taken as half the radius',qd(Q(2),x)],['the heat is taken to stay the same, as the speed does',1]]); },
  ln:(x,p,r)=>'q ∝ 1/√R: 1/√('+qs(x)+') = '+r});
sd('17·mech4.ratios','17·mech4','heat ratios, figures and radius factors',()=>pick([4,8,16,32,10,50,20,4,9,16,25,Q(1,4),Q(1,9)]));
//@st
const OK_r17mech4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech4=a=>a.p/a.q;
const G3_r17mech4=(f,w,u)=>q=>{ const r=f(q.v); return OK_r17mech4(r,u)&&V_r17mech4(r,u,w(q.v)).length>=3; };
/* cooled-bar: kelvin of drop between two thermometers on a steady bar to the watts it carries, k·A·drop/length */
T('17·mech4.bar','17·mech4','kelvin','watts','the cooled-bar technique',
  q=>{ const C=pk([[400,10,100],[200,20,50],[390,12.5,100],[50,10,100],[100,25,50]].filter(([k,a,l])=>F_r17mech4(q.v)<=200&&G3_r17mech4(x=>qm(x,Q(k*a,10*l)),x=>[[qm(x,Q(k*a*l,10000000)),''],[qm(x,Q(k*1000,l)),''],[qm(x,Q(k*a,10000)),'']],'watts')(q))); return C?{k:C[0],a:C[1],l:C[2]}:null; },
  p=>'that is the steady drop between two thermometers '+p.l+' mm apart on a lagged bar '+p.a+' cm² across, of a metal whose heat figure is '+p.k+' W a metre a kelvin; the heat flow is the figure times the area times the drop per metre: find the heat it carries, in watts',
  (p,x)=>qm(x,Q(p.k*p.a,10*p.l)),
  (p,x)=>V_r17mech4(qm(x,Q(p.k*p.a,10*p.l)),'watts',[[qm(x,Q(p.k*p.a*p.l,10000000)),'the drop is multiplied by the length, not divided'],[qm(x,Q(p.k*1000,p.l)),'the area is left out'],[qm(x,Q(p.k*p.a,10000)),'the length between the thermometers is left out']]));
/* cooling-disc: kilograms of brass disc to the watts it loses at the steady temperature, mass × 380 × slope */
T('17·mech4.disc','17·mech4','kilograms','watts','the cooling-disc technique',
  q=>{ const s=pk([Q(3,100),Q(1,50),Q(1,20),Q(1,25),Q(1,10)].filter(s=>F_r17mech4(q.v)<=20&&G3_r17mech4(x=>qm(x,qm(s,Q(380))),x=>[[qm(x,Q(380)),''],[qm(x,s),''],[qd(qm(x,Q(380)),s),'']],'watts')(q))); return s?{s}:null; },
  p=>'that is the mass of a brass disc, 380 J a kilogram a degree, which cools alone at '+qs(p.s)+' K a second at the steady temperature; the heat it loses there is its mass times its heat a kilogram a degree times that slope: find that heat flow, in watts',
  (p,x)=>qm(x,qm(p.s,Q(380))),
  (p,x)=>V_r17mech4(qm(x,qm(p.s,Q(380))),'watts',[[qm(x,Q(380)),'the cooling slope is left out'],[qm(x,p.s),'the heat a kilogram a degree is left out'],[qd(qm(x,Q(380)),p.s),'the slope is divided, not multiplied']]));
/* joint: watts through a bolted joint to the kelvin jump across it, heat over (touch figure × area) */
T('17·mech4.joint','17·mech4','watts','kelvin','the joint technique',
  q=>{ const C=pk([[2000,16],[5000,20],[2500,16],[4000,25],[2000,25]].filter(([h,a])=>F_r17mech4(q.v)<=1000&&G3_r17mech4(x=>qm(x,Q(10000,h*a)),x=>[[qm(x,Q(h*a,10000)),''],[qm(x,Q(20000,h*a)),''],[qm(x,Q(1,h)),''],[qm(x,Q(10000,a*1000)),'']],'kelvin')(q))); return C?{h:C[0],a:C[1]}:null; },
  p=>'that is the heat a chip passes through a dry bolted joint of '+p.a+' cm² whose touch figure is '+p.h.toLocaleString('en-US')+' W a square metre a kelvin; the joint’s resistance is one over the touch figure times the area: find the jump in temperature across it, in kelvin',
  (p,x)=>qm(x,Q(10000,p.h*p.a)),
  (p,x)=>V_r17mech4(qm(x,Q(10000,p.h*p.a)),'kelvin',[[qm(x,Q(p.h*p.a,10000)),'the heat is multiplied by the touch figure times the area'],[qm(x,Q(20000,p.h*p.a)),'both faces of the joint are counted as a jump'],[qm(x,Q(1,p.h)),'the area is left out'],[qm(x,Q(10000,p.a*1000)),'the touch figure is read as 1,000']]));
/* storage: kilowatt-hours of heat a day to the kilograms of core, heat over (heat a kg a degree × swing) */
T('17·mech4.core','17·mech4','kilowatt-hours','kilograms','the storage technique',
  q=>{ const C=pk([[800,450],[800,500],[900,400],[1000,450],[750,480]].filter(([c,s])=>F_r17mech4(q.v)<=100&&G3_r17mech4(x=>qm(x,Q(3600000,c*s)),x=>[[qm(x,Q(3600,c*s)),''],[qm(x,Q(3600000,c)),''],[qm(x,Q(c*s,3600000)),''],[qm(x,Q(3600000,c*(s+150))),''],[qm(x,Q(1000,c*s)),'']],'kilograms')(q))); return C?{c:C[0],s:C[1]}:null; },
  p=>'that is the heat a storage heater must give in a day; its bricks hold '+p.c+' J a kilogram a degree and swing through '+p.s+' K between charged and spent, and a kilowatt-hour is 3.6 million joules: find the mass of the core, in kilograms',
  (p,x)=>qm(x,Q(3600000,p.c*p.s)),
  (p,x)=>V_r17mech4(qm(x,Q(3600000,p.c*p.s)),'kilograms',[[qm(x,Q(3600,p.c*p.s)),'a kilowatt-hour is taken as 3,600 joules'],[qm(x,Q(3600000,p.c)),'the swing is left out'],[qm(x,Q(p.c*p.s,3600000)),'the sum is turned upside down'],[qm(x,Q(3600000,p.c*(p.s+150))),'the top temperature is used as the swing, not the swing down to 150 °C'],[qm(x,Q(1000,p.c*p.s)),'a kilowatt-hour is taken as 1,000 joules']]));
/* storage: kilograms of core to its holding time in hours, mass × heat a kg a degree × the case's resistance */
T('17·mech4.hold','17·mech4','kilograms','hours','the storage technique',
  q=>{ const C=pk([[800,Q(9,40)],[900,Q(1,5)],[800,Q(9,20)],[1000,Q(9,50)],[750,Q(6,25)]].filter(([c,R])=>F_r17mech4(q.v)<=1000&&G3_r17mech4(x=>qm(x,qm(R,Q(c,3600))),x=>[[qm(x,qm(R,Q(c))),''],[qm(x,qd(R,Q(3600))),''],[qm(x,qd(Q(c,3600),R)),''],[qm(x,qm(R,Q(c,60))),''],[qm(x,Q(c,3600)),'']],'hours')(q))); return C?{c:C[0],R:C[1]}:null; },
  p=>'that is the mass of a storage heater’s core, '+p.c+' J a kilogram a degree, in a case of resistance '+qs(p.R)+' K a watt; its holding time, in which the output falls by the factor e, is mass times heat a kilogram a degree times that resistance, in seconds: find it in hours',
  (p,x)=>qm(x,qm(p.R,Q(p.c,3600))),
  (p,x)=>V_r17mech4(qm(x,qm(p.R,Q(p.c,3600))),'hours',[[qm(x,qm(p.R,Q(p.c))),'the seconds are not turned into hours'],[qm(x,qd(p.R,Q(3600))),'the heat a kilogram a degree is left out'],[qm(x,qd(Q(p.c,3600),p.R)),'the resistance is divided, not multiplied'],[qm(x,qm(p.R,Q(p.c,60))),'the seconds are turned into minutes, not hours'],[qm(x,Q(p.c,3600)),'the case’s resistance is left out']]));
/* boiling: kelvin of wall excess to the watts a heater of a cm² carries in the bubbling band, 40 kW a m² at 10 K growing as the cube */
T('17·mech4.boil','17·mech4','kelvin','watts','the boiling technique',
  (q,c)=>{ const a=pk([10,20,50,100,250].filter(a=>F_r17mech4(q.v)>=2&&F_r17mech4(q.v)<=40&&G3_r17mech4(x=>qm(qm(x,qm(x,x)),Q(a,250)),x=>[[qm(qm(x,x),Q(a,25)),''],[qm(x,Q(2*a,5)),''],[qm(qm(x,x),Q(3*a,250)),''],[qm(qm(x,qm(x,x)),Q(40)),'']],'watts')(q))); return a?{a}:null; },
  p=>'that is the wall excess of a heater with '+p.a+' cm² of surface in water at its boiling point, in the bubbling band, where 10 K carries 40 kW a square metre and the heat a square metre grows as the excess cubed: find the heat the heater carries, in watts',
  (p,x)=>qm(qm(x,qm(x,x)),Q(p.a,250)),
  (p,x)=>V_r17mech4(qm(qm(x,qm(x,x)),Q(p.a,250)),'watts',[[qm(qm(x,x),Q(p.a,25)),'the heat is taken to grow as the square'],[qm(x,Q(2*p.a,5)),'the heat is taken to grow in step with the excess'],[qm(qm(x,x),Q(3*p.a,250)),'the slope of the cube is used, 3 times the square'],[qm(qm(x,qm(x,x)),Q(40)),'the heat a square metre is given, the area left out']]));
/* speed-warmth: kelvin of the moving air to the stopped air's, T(1 + 0.2M²) with γ = 1.4 */
T('17·mech4.stop','17·mech4','kelvin','kelvin','the speed-warmth technique',
  q=>{ const C=pk([[Q(1),'1'],[Q(2),'2'],[Q(1,2),'0.5'],[Q(3,2),'1.5'],[Q(3),'3']].filter(([M])=>F_r17mech4(q.v)>=150&&F_r17mech4(q.v)<=400&&G3_r17mech4(x=>qm(x,qa(Q(1),qm(Q(1,5),qm(M,M)))),x=>[[qm(x,qa(Q(1),qm(Q(1,5),M))),''],[qm(x,qa(Q(1),qm(Q(2,5),qm(M,M)))),''],[qm(x,qm(Q(1,5),qm(M,M))),'']],'kelvin')(q))); return C?{M:C[0],s:C[1]}:null; },
  p=>'that is the temperature of air streaming past a nose at '+p.s+' times the speed of sound; where it is brought to rest it is warmer by (γ − 1)/2 times the sound-speed ratio squared times that temperature, γ being 1.4: find the stopped air’s temperature, in kelvin',
  (p,x)=>qm(x,qa(Q(1),qm(Q(1,5),qm(p.M,p.M)))),
  (p,x)=>V_r17mech4(qm(x,qa(Q(1),qm(Q(1,5),qm(p.M,p.M)))),'kelvin',[[qm(x,qa(Q(1),qm(Q(1,5),p.M))),'the sound-speed ratio is not squared'],[qm(x,qa(Q(1),qm(Q(2,5),qm(p.M,p.M)))),'γ − 1 is not halved'],[qm(x,qm(Q(1,5),qm(p.M,p.M))),'only the rise is given, not the air’s own temperature plus it']]));
//@src
S('17·mech4.s_bar','17·mech4','kelvin','a steady bar',()=>{ const n=pk([10,12,16,18,20,24]), w=pk(WHO); return {v:Q(n),story:w+' reads two thermometers on a lagged bar held steady at '+AT()+': they differ by '+n+' K.'}; });
S('17·mech4.s_day','17·mech4','kilowatt-hours','a day of heating',()=>{ const n=pk([10,12,15,18,20,24]), w=pk(WHO); return {v:Q(n),story:w+' finds that a flat at '+AT()+' needs '+n+' kilowatt-hours of heat a day.'}; });
