/* 21·meas10 How Cold Is Nearly Absolute Zero? (measuring instruments, rung 21). Techniques: gas-bulb, boiling-pressure, hiss,
   fixed-point, scale, melting. Numbers only from the page or textbook constants: the bare reading 273.16 K × p/p_tp (27.316 kPa at
   the water point, 2.00 kPa cold: 20.00 K); helium four boils at 4.222 K at the open air and serves from about 1.25 K to 5 K, the
   log line has slope B ≈ 13.5 K and ΔT/T = (T/B)(Δp/p); the hiss V² = 4kTR Δf, read as a ratio to a known resistor, and spread
   about 1/√(Δf τ) (0.1% over 10 kHz: 100 s); freedoms = parts − phases + 2; platinum falls about four tenths of a percent of its
   water-point resistance a kelvin, down to about 14 K. Other fillings, resistances and bands are made-up cases.
   The boiling-pressure error is a number link: millikelvin has no station out that takes these values, so a station ending there
   is never walked. No link: the warm-volume and filling corrections (they need the bulb's own tables, and the page's 19.66 K is rounded); the two-point
   log line itself (ln of 101.3/5.04, not exact); the melting technique (a tabled curve read on one side, no rule to compute). */
//@nl
const W3_r21meas10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fixed-point: freedoms = parts − phases + 2 */
nl('21·meas10.freedom',{cite:'the fixed-point technique',mk:()=>({P:pick([1,3])}),
  say:(p,x,nm)=>'a sealed cell holds pure substances whose count of parts is '+nm+', in '+(p.P===1?'one phase':'three phases standing together')+'; give how many freedoms are left, parts less phases plus two',
  f:(x,p)=>{ const c=wh(x); if(!c||c<1||c>20) return null; const r=c-p.P+2; return r>=1?Q(r):null; },
  w:(x,p)=>{ const c=wh(x); if(!c) return []; return W3_r21meas10(Q(c-p.P+2),[['the two is left out',c-p.P],['the phases are added, not taken away',c+p.P+2],['one is added, not two',c-p.P+1],['the phases are left out',c+2],['parts and phases are swapped',p.P-c+2]]); },
  ln:(x,p,r)=>'freedoms = '+qs(x)+' − '+p.P+' + 2 = '+r});
/* boiling-pressure: ΔT = T × (T/B) × Δp/p with B ≈ 13.5 K, in millikelvin: 1000 T² e/(13.5 × 100) = 20 T² e/27 */
nl('21·meas10.boil',{cite:'the boiling-pressure technique',mk:()=>({e:pick([Q(1),Q(2),Q(1,2)])}),
  say:(p,x,nm)=>'a bath of boiling helium four stands at '+nm+' kelvin, read from the pressure over it, whose log falls on a line in one over the temperature with a slope of 13.5 K; the pressure is read to '+qs(p.e)+' percent: give the error in the temperature in millikelvin',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(5,4))||qlt(Q(5),x)) return null; return qm(qm(x,x),qm(p.e,Q(20,27))); },
  w:(x,p)=>W3_r21meas10(qm(qm(x,x),qm(p.e,Q(20,27))),[['the share is not multiplied back by the temperature',qm(x,qm(p.e,Q(20,27)))],['the factor T over 13.5 K is left out',qm(x,qm(p.e,Q(10)))],['the factor is turned over, 13.5 K over T',qm(p.e,Q(135))]]),
  ln:(x,p,r)=>'ΔT = T · (T ÷ 13.5) · Δp/p = '+qs(x)+' · ('+qs(x)+' ÷ 13.5) · '+qs(p.e)+'/100 K, × 1000 for millikelvin = '+r});
sd('21·meas10.parts','21·meas10','counts of parts in a cell and bath temperatures in kelvin',()=>pick([1,2,3,4,5,Q(3,2),Q(9,4),3,Q(9,2)]));
//@st
const OK_r21meas10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gas-bulb: the bare temperature is 273.16 K times the ratio of the pressures */
T('21·meas10.bulb','21·meas10','kilopascals','kelvin','the gas-bulb technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const k=pk([['27.316',10],['13.658',20],['54.632',5]].filter(([s,k])=>qf(q.v)*k<=300&&OK_r21meas10(qm(q.v,Q(k)),'kelvin'))); return k?{s:k[0],k:k[1]}:null; },
  p=>'that is the pressure a helium bulb thermometer reads with its bulb in a cold stage; the same fixed amount of gas in the same bulb read '+p.s+' kPa with the bulb at the triple point of water, 273.16 K, and the bare temperature is 273.16 K times the ratio of the cold pressure to that one: find the bare temperature in kelvin',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21meas10(qm(x,Q(p.k)),'kelvin',[[qd(x,Q(p.k)),'the ratio of the pressures is turned over'],[x,'the pressure in kilopascals is read as the temperature'],[qm(x,Q(10*p.k)),'the water point’s pressure is read a place off, ten times too small']]));
/* scale: platinum falls about four tenths of a percent of its water-point resistance a kelvin, down to about 14 K */
T('21·meas10.coil','21·meas10','ohms','kelvin','the scale technique',
  q=>{ if(!(q.v.p>0)) return null; const R=pk([25,100].filter(R=>{ const r=qm(q.v,Q(250,R)); return qf(r)<=255&&OK_r21meas10(r,'kelvin'); })); return R?{R}:null; },
  p=>'that is how far a platinum coil’s resistance has fallen below its value at the triple point of water, '+p.R+' ohms; above about 14 K it falls by about four tenths of a percent of that value for each kelvin: find how many kelvin below the water point the coil stands',
  (p,x)=>qm(x,Q(250,p.R)),
  (p,x)=>V_r21meas10(qm(x,Q(250,p.R)),'kelvin',[[qm(x,Q(p.R,250)),'the fall is multiplied by the share a kelvin, not divided'],[qm(x,Q(250)),'the water-point resistance is left out'],[qm(x,Q(100,p.R)),'four tenths of a percent is read as one percent']]));
/* hiss: the noise per ohm goes as the temperature, read as a ratio to a resistor at a known temperature */
T('21·meas10.hiss','21·meas10','kelvin','kelvin','the hiss technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const k=pk([[Q(1,2),Q(2)],[Q(1,4),Q(1,2)],[Q(1,10),Q(1)],[Q(3,2),Q(1,2)],[Q(2),Q(4)],[Q(1,5),Q(2)]].filter(([m,R])=>OK_r21meas10(qd(qm(q.v,m),R),'kelvin'))); return k?{m:k[0],R:k[1]}:null; },
  p=>'that is the temperature of a reference resistor; a second resistor '+(qe(p.R,Q(1))?'of the same resistance':'of '+qs(p.R)+' times its resistance')+' gives, over the same band and through the same amplifiers, a mean square noise voltage '+qs(p.m)+' times the reference’s, and the mean square noise over the resistance goes as the temperature: find the second resistor’s temperature in kelvin',
  (p,x)=>qd(qm(x,p.m),p.R),
  (p,x)=>V_r21meas10(qd(qm(x,p.m),p.R),'kelvin',[[qm(x,p.m),'the resistances are left out'],[qm(qm(x,p.m),p.R),'the ratio of the resistances is turned over'],[qd(qm(x,p.R),p.m),'the ratio of the noises is turned over']]));
/* hiss: the spread is about 1/√(Δf τ), so τ = 1/(Δf × spread²) */
T('21·meas10.time','21·meas10','hertz','seconds','the hiss technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const k=pk([[100,'1 percent'],[1000,'0.1 percent'],[200,'half a percent']].filter(([n])=>OK_r21meas10(qd(Q(n*n),q.v),'seconds'))); return k?{n:k[0],s:k[1]}:null; },
  p=>'that is the width of the band over which a hiss thermometer reads its resistor’s noise; the band times the averaging time counts the separate looks, the spread of the reading is about one over the root of that count, and the spread wanted is '+p.s+': find the averaging time in seconds',
  (p,x)=>qd(Q(p.n*p.n),x),
  (p,x)=>V_r21meas10(qd(Q(p.n*p.n),x),'seconds',[[qd(Q(p.n),x),'the spread is not squared'],[qd(x,Q(p.n*p.n)),'the band is put on top, not below'],[qd(Q(2*p.n*p.n),x),'the looks are counted twice, as for two amplifiers']]));
//@src
S('21·meas10.s_bulb','21·meas10','kilopascals','a helium bulb thermometer',()=>{ const n=pk([2,3,4,5,6,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge of a helium bulb thermometer in a cryostat at '+AT()+': '+n+' kilopascals.'}; });
S('21·meas10.s_coil','21·meas10','ohms','a platinum thermometer',()=>{ const n=pk([2,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' cools a platinum thermometer at '+AT()+': its resistance has fallen '+n+' ohms below its value at the triple point of water.'}; });
S('21·meas10.s_ref','21·meas10','kelvin','a reference resistor',()=>{ const n=pk([20,40,80,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' sets a reference resistor in a bath at '+AT()+': it is held at '+n+' kelvin.'}; });
