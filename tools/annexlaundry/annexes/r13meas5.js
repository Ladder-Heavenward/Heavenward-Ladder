/* 13·meas5 How Do Electrical Thermometers Work? (measuring instruments, rung 13). Techniques: two-alloy, even-wire, platinum-coil,
   falling-bead, placement, lag. Numbers only from the page: the nickel pair's chord slope about 0.041 mV a degree (0.040 high);
   a swapped extension across 60 − 20 = 40 degrees gives 2 × 1.64 = 3.28 mV, 80 degrees low; class A 0.15 + 0.002|t|, class B
   0.3 + 0.005|t|; 1 mA through 100 Ω is 0.1 mW, a warming rate of 2 mW a degree in still air and ten times that in stirred water;
   tips ten sheath widths deep in a liquid, twenty in a gas; a ramp of 10 degrees a minute and a lag of 30 s trail by 5 degrees.
   Other slopes (a chord of 0.04 or 0.05 mV a degree), currents, lags and ramps are made-up cases of the same rules. No new units.
   No link: the falling-bead technique, whose share per degree (about 4.4 in a hundred) is itself rounded off a curve of rung 17. */
//@nl
const D_r13meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r13meas5=v=>v&&qpos(v)&&v.p<=999&&v.q<=12?v:null;
/* platinum-coil: the measuring current's power in a 100 Ω coil, I² R */
nl('13·meas5.power',{cite:'the platinum-coil technique',mk:()=>({}),
  say:(p,x,nm)=>'a meter passes '+nm+' milliamps through a platinum coil of 100 Ω to read it; the power is the current squared times the resistance: give the power that warms the coil, in milliwatts',
  f:x=>qpos(x)&&x.q<=2&&qlt(x,Q(31))?R_r13meas5(qm(qm(x,x),Q(1,10))):null,
  w:x=>D_r13meas5(qm(qm(x,x),Q(1,10)),[['the current is not squared',qm(x,Q(1,10))],['the milliamps are not turned into amps, a thousand times too big',qm(qm(x,x),Q(100))],['the resistance is divided, not multiplied',qm(qm(x,x),Q(1,100))]]),
  ln:(x,p,r)=>'('+qs(x)+' mA)² × 100 Ω = '+qs(qm(x,x))+' × 0.1 mW = '+r});
/* lag: the reading's slope is the gap over the lag time */
nl('13·meas5.rate',{cite:'the lag technique',mk:()=>({t:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a probe with a lag time of '+p.t+' s is plunged into a bath '+nm+' degrees hotter than its reading; its reading’s slope is the gap over the lag time: give how fast it climbs at first, in degrees a second',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=900?R_r13meas5(Q(n,p.t)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13meas5(Q(n,p.t),[['the gap is multiplied by the lag time',Q(n*p.t)],['the gap is taken to close in one second',x],['63 parts in a hundred of the gap are taken as the first second’s rise',null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('13·meas5.counts','13·meas5','milliamps and degrees',()=>pick([pick([1,2,3,4,5,10]),pick([12,20,24,40,60,80,100])]));
//@st
const F_r13meas5=a=>a.p/a.q, SB_r13meas5=(a,b)=>qa(a,qn(b)), DS_r13meas5=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13meas5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13meas5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13meas5=(r,u,c)=>OK_r13meas5(r,u)&&V_r13meas5(r,u,c).length>=2;
const W_r13meas5=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·meas5',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13meas5(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas5(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13meas5(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas5(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13meas5(R(p,x),outU,W(p,x)),extra);
/* two-alloy: a probe's voltage, far ends in ice, to the tip's temperature by the chord slope */
W_r13meas5('13·meas5.volt','millivolts','degrees','the two-alloy technique',
  [{k:Q(41,1000)},{k:Q(1,25)},{k:Q(1,20)}],v=>v>=0.04&&v<=60,
  p=>'that is the voltage across the far ends of a two-alloy probe whose far ends sit in melting ice, at 0 °C; over this stretch of the pair’s table the chord slope is '+DS_r13meas5(p.k)+' mV a degree: find the tip’s temperature, in degrees',
  (p,x)=>qd(x,p.k),
  (p,x)=>[[qm(x,p.k),'the voltage is multiplied by the slope'],[qd(x,qm(p.k,Q(2))),'the voltage is taken as made at both ends, so halved'],[qd(qa(x,Q(1)),p.k),'a millivolt is added for the far ends, though they sit at 0 °C']],1);
/* even-wire: a swapped extension's fall in temperature to the error it makes, twice the fall × 0.041 mV */
W_r13meas5('13·meas5.swap','degrees','millivolts','the even-wire technique',
  [{}],v=>v>=1&&v<=300,
  ()=>'that is the fall in temperature along a nickel-pair extension wire, from the probe’s head to the instrument, and its two alloys are swapped; at about 0.041 mV a degree it adds its voltage the wrong way round: find the error in the voltage read, in millivolts',
  (p,x)=>qm(x,Q(82,1000)),
  (p,x)=>[[qm(x,Q(41,1000)),'the extension’s voltage is taken once, not twice'],[qm(x,Q(164,1000)),'the error is doubled twice'],[qd(x,Q(41,1000)),'the fall is divided by the slope']]);
/* platinum-coil: a temperature to the class's allowed error, a constant plus a share of |t| */
W_r13meas5('13·meas5.cls','degrees','degrees','the platinum-coil technique',
  [{c:'A',a:Q(3,20),b:Q(1,500)},{c:'B',a:Q(3,10),b:Q(1,200)},{c:'B',a:Q(3,10),b:Q(1,200)}],v=>v>=1&&v<=600,
  p=>'that is the temperature a platinum coil of class '+p.c+' reads, its allowed error being '+DS_r13meas5(p.a)+' degrees plus '+DS_r13meas5(p.b)+' of the temperature: find the most it may be out, in degrees',
  (p,x)=>qa(p.a,qm(p.b,x)),
  (p,x)=>[[qm(p.b,x),'the constant is left out'],[p.a,'the share of the temperature is left out'],[qa(p.a,qm(p.b,qm(x,Q(2)))),'the share is doubled, as if either way']],1,{par:1});
/* platinum-coil: the measuring current's power to how far it warms the coil, power ÷ warming rate */
W_r13meas5('13·meas5.heat','milliwatts','degrees','the platinum-coil technique',
  [{k:2,s:'in still air'},{k:20,s:'in stirred water'},{k:2,s:'in still air'},{k:5,s:'in moving air'}],v=>v>0&&v<=500,
  p=>'that is the power a meter’s measuring current puts into a platinum probe, whose warming rate '+p.s+' is '+p.k+' mW a degree: find how far it reads high, in degrees',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>[[qm(x,Q(p.k)),'the power is multiplied by the warming rate'],[qd(x,Q(p.k===20?2:20)),'the other warming rate is used'],[qd(Q(p.k),x),'the warming rate is put over the power']]);
/* placement: a sheath's width to the depth its tip must go beyond the sensing part, ten widths in a liquid, twenty in a gas */
W_r13meas5('13·meas5.deep','millimetres','millimetres','the placement technique',
  [{n:10,s:'water'},{n:20,s:'steam'},{n:10,s:'oil'},{n:20,s:'air'}],v=>v>=0.5&&v<=50,
  p=>'that is the width of a probe’s sheath set in a pocket in '+p.s+'; heat runs along the sheath, so the rule puts the tip ten sheath widths beyond the sensing part in a liquid and twenty in a gas: find how far beyond, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>[[qm(x,Q(30-p.n)),'the rule for '+(p.n===10?'a gas':'a liquid')+' is used'],[qa(x,Q(p.n)),p.n+' millimetres are added, not '+p.n+' widths'],[qm(x,Q(p.n/2)),'the width is taken as the radius, half as many']]);
/* lag: a steady ramp to how far the reading trails, rate × lag time */
W_r13meas5('13·meas5.lag','degrees a minute','degrees','the lag technique',
  [{t:30},{t:6},{t:12},{t:60},{t:90},{t:120},{t:20}],v=>v>=0.5&&v<=100,
  p=>'that is how fast an oven warms on a steady ramp, read by a probe with a lag time of '+p.t+' s; its reading climbs at the same rate, so its slope, the gap over the lag time, equals the ramp: find how far the reading trails, in degrees',
  (p,x)=>qm(x,Q(p.t,60)),
  (p,x)=>[[qm(x,Q(p.t)),'the seconds are not turned into minutes'],[qd(x,Q(p.t,60)),'the rate is divided by the lag time'],[qm(x,Q(p.t,120)),'the gap is halved, as if the reading caught up halfway']]);
//@src
S('13·meas5.s_mw','13·meas5','milliwatts','a probe’s measuring current',()=>{ const n=pk([1,2,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' sets the measuring current of a platinum probe’s meter at '+AT()+' so that it puts '+n+' milliwatts into the coil.'}; });
S('13·meas5.s_ext','13·meas5','degrees','an extension wire’s run',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that a probe’s extension wire runs from a head '+n+' degrees hotter than its instrument.'}; });
S('13·meas5.s_ramp','13·meas5','degrees a minute','an oven on a ramp',()=>{ const n=pk([2,4,5,6,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' sets an oven at '+AT()+' to warm steadily: '+n+' degrees a minute.'}; });
S('13·meas5.s_sheath','13·meas5','millimetres','a probe’s sheath',()=>{ const n=pk([3,4,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures a probe’s sheath at '+AT()+': '+n+' mm across.'}; });
