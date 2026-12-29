/* 21·mech7 How Do Engine Cycles Compare? (mechanical engineering, rung 21). Techniques: steady-burn, long-stroke, stored-heat,
   build-figure, valve-circle, float, circle-diagram, test-bed, breathing. Numbers only from the page: at fixed pressure T₃ = ρT₂;
   squeezed 10 times, expanded 13, air in at 300 K, so gas at the outside pressure at the stroke's end is at 300 · 13/10 = 390 K;
   hot end 900 K, cold end 300 K, cap 1 − T_c/T_h; build figure 0.15 times mean pressure, swept volume and turns a second (1 MPa,
   100 cm³, 25 a second: 375 W), second figure 0.25 with (T_h − T_c)/(T_h + T_c); an angle θ lasts θ/(6N) seconds at N turns a
   minute; intake opens 12° before top and shuts 48° after bottom, 240° open; a lift (h/2)(1 − cos 3u) pulls back 9h/2 times ω² over
   the nose, on the valve's mass plus a third of the spring's; throw 50 mm, lap 25, lead 5: sin δ = 3/5; a tenth of a stroke left
   at the end, released at 0.90, cut off at 0.70: 1.0/0.8; shaft pressure = power over swept volume times cycles a second, a cycle
   every two turns; air if every cylinder filled = swept volume × cycles a second × 1.2 kg a cubic metre; air over fuel, 259 over 9.6.
   Other speeds, masses and volumes are made-up cases.
   No link: the steady-burn and long-stroke shares carry the powers 0.4 and 1.4; the test bed's power from the brake carries 2π and
   its fuel share 3.6 over 43 times the fuel rate; the exhaust's nitrogen read back takes 21/79, exact only at 79 % nitrogen. */
//@nl
const W3_r21mech7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21mech7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* valve-circle: a valve opens a degrees before one dead centre and shuts b after the next, half a turn on: open a + 180 + b */
nl('21·mech7.spell',{cite:'the valve-circle technique',mk:()=>({b:pick([16,40,48,52,60]),k:pick(['intake','exhaust'])}),
  say:(p,x,nm)=>'on the circle of crank angles, an '+p.k+' valve opens '+nm+' degrees before one dead centre and shuts '+p.b+' degrees after the next, half a turn on; give its open spell in degrees',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=90?Q(a+180+p.b):null; },
  w:(x,p)=>W3_r21mech7(Q(x.p+180+p.b),[['the half turn between the dead centres is left out',x.p+p.b],['a whole turn is counted between the dead centres',x.p+360+p.b],['the opening before dead centre is taken off',180+p.b-x.p],['the two events are taken as one spell of 180',180]]),
  ln:(x,p,r)=>'open spell = '+qs(x)+' + 180 + '+p.b+' = '+r});
/* float: the float speed grows as the square root of the spring's force over the mass moved */
nl('21·mech7.floatk',{cite:'the float technique',mk:()=>pick([{k:Q(2),s:'a spring four times as strong on the same valve'},{k:Q(2),s:'the same spring on a mass a quarter as large'},{k:Q(3),s:'a spring nine times as strong on the same valve'},{k:Q(1,2),s:'the same spring on a mass four times as large'}]),
  say:(p,x,nm)=>'a valve leaves its cam at '+nm+' hundred turns a minute; give the float speed, in hundreds of turns a minute, with '+p.s,
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p.k); return ok_r21mech7(r)?r:null; },
  w:(x,p)=>W3_r21mech7(qm(x,p.k),[['the float speed is taken to grow as force over mass, not its square root',qm(x,qm(p.k,p.k))],['the change is turned the wrong way',qd(x,p.k)],['the float speed is taken to be set by the cam alone',x]]),
  ln:(x,p,r)=>'speed goes as √(force ÷ mass): '+qs(x)+' × '+qs(p.k)+' = '+r});
/* circle-diagram: at dead centre the valve is lap plus lead from its middle, so sin δ = (lap + lead) ÷ throw */
nl('21·mech7.advance',{cite:'the circle-diagram technique',mk:()=>pick([{a:25,b:5},{a:35,b:5},{a:20,b:4},{a:15,b:3},{a:30,b:6},{a:20,b:10}]),
  say:(p,x,nm)=>'a slide valve is worked by an eccentric of throw '+nm+' mm, with a lap of '+p.a+' mm and a lead of '+p.b+' mm; at dead centre the valve stands lap plus lead from its middle: give the sine of the angle of advance δ',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=(p.a+p.b)*x.q) return null; const r=qd(Q(p.a+p.b),x); return ok_r21mech7(r)?r:null; },
  w:(x,p)=>W3_r21mech7(qd(Q(p.a+p.b),x),[['the lead is left out',qd(Q(p.a),x)],['the lead is taken off the lap',qd(Q(p.a-p.b),x)],['the throw is set over lap plus lead',qd(x,Q(p.a+p.b))]]),
  ln:(x,p,r)=>'sin δ = ('+p.a+' + '+p.b+') ÷ '+qs(x)+' = '+r});
/* circle-diagram: expansion ratio = (clearance + release share) ÷ (clearance + cut-off share), clearance a tenth of a stroke */
nl('21·mech7.expand',{cite:'the circle-diagram technique',mk:()=>pick([{R:Q(9,10),rs:'9/10'},{R:Q(4,5),rs:'4/5'}]),
  say:(p,x,nm)=>'a steam engine cuts off its steam at '+nm+' of the stroke and releases it at '+p.rs+' of the stroke, with a tenth of a stroke’s volume left at the end; give the expansion ratio',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||!(x.p*p.R.q<p.R.p*x.q)) return null; const r=qd(qa(Q(1,10),p.R),qa(Q(1,10),x)); return ok_r21mech7(r)?r:null; },
  w:(x,p)=>W3_r21mech7(qd(qa(Q(1,10),p.R),qa(Q(1,10),x)),[['the tenth left at the end is forgotten',qd(p.R,x)],['the ratio is turned over',qd(qa(Q(1,10),x),qa(Q(1,10),p.R))],['the tenth is added to the release only',qd(qa(Q(1,10),p.R),x)]]),
  ln:(x,p,r)=>'(1/10 + '+qs(p.R)+') ÷ (1/10 + '+qs(x)+') = '+r});
/* breathing: kilograms of air an hour over kilograms of fuel an hour, the air for each kilogram of fuel */
nl('21·mech7.airfuel',{cite:'the breathing technique',mk:()=>({f:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'on a test bed an air meter reads '+nm+' kilograms of air an hour and the fuel scale '+p.f+' kilograms of fuel an hour; give the kilograms of air for each kilogram of fuel',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=p.f*x.q) return null; const r=qd(x,Q(p.f)); return ok_r21mech7(r)?r:null; },
  w:(x,p)=>W3_r21mech7(qd(x,Q(p.f)),[['the fuel is set over the air',qd(Q(p.f),x)],['the fuel is taken off the air',qa(x,Q(-p.f))],['the air and the fuel are multiplied',qm(x,Q(p.f))]]),
  ln:(x,p,r)=>'air for each kilogram of fuel = '+qs(x)+' ÷ '+p.f+' = '+r});
sd('21·mech7.counts','21·mech7','valve-event angles, throws, cut-off shares and air an hour',()=>pick([pick([12,16,48,52]),pick([40,50,60,80]),pick([Q(1,2),Q(3,5),Q(7,10),Q(3,10)]),pick([96,144,240,288])]));
//@st
const OK_r21mech7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech7=a=>a.p/a.q;
/* steady-burn: the temperature at the end of the squeeze to the temperature when the steady-pressure burning ends, T₃ = ρT₂ */
T('21·mech7.burn','21·mech7','kelvin','kelvin','the steady-burn technique',
  q=>{ const r=pk([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']].filter(([k])=>F_r21mech7(q.v)>=400&&F_r21mech7(q.v)<=1200&&OK_r21mech7(qm(q.v,k),'kelvin'))); return r?{k:r[0],ks:r[1]}:null; },
  p=>'that is the temperature of the air at the end of a diesel’s squeeze; fuel then burns at steady pressure while the volume grows '+p.ks+' times, and at fixed pressure the temperature grows as the volume: find the temperature when the burning ends, in kelvin',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21mech7(qm(x,p.k),'kelvin',[[qm(qm(x,p.k),Q(7,5)),'the 1.4 of heat at fixed pressure is put on the temperature too'],[qd(x,p.k),'the temperature is taken to fall as the gas expands'],[qm(x,qm(p.k,p.k)),'the burning stretch is squared'],[qa(x,p.k),'the stretch is added, not multiplied']]));
/* long-stroke: the intake temperature to the temperature of gas at the outside pressure at the end of the longer stroke, T × e ÷ r */
T('21·mech7.outside','21·mech7','kelvin','kelvin','the long-stroke technique',
  q=>{ const c=pk([[10,13],[10,12],[8,10],[10,15],[9,12],[12,15]].filter(([r,e])=>F_r21mech7(q.v)>=250&&F_r21mech7(q.v)<=400&&OK_r21mech7(qm(q.v,Q(e,r)),'kelvin'))); return c?{r:c[0],e:c[1]}:null; },
  p=>'that is the temperature of the air taken into an engine that squeezes it '+p.r+' times but lets the burnt gas expand '+p.e+' times; gas back at the outside pressure at the end of that longer stroke is at the intake temperature times the expansion over the squeeze (the gas law): find that temperature in kelvin',
  (p,x)=>qm(x,Q(p.e,p.r)),
  (p,x)=>V_r21mech7(qm(x,Q(p.e,p.r)),'kelvin',[[qm(x,Q(p.r,p.e)),'the squeeze is set over the expansion'],[qm(x,Q(p.e)),'the squeeze is left out'],[x,'the gas is taken to end at the intake temperature'],[qm(x,Q(p.e-p.r)),'only the extra stroke is counted']]));
/* stored-heat: the hot end's temperature to the cap on the share of heat turned into work, 1 − T_c/T_h, as a percentage */
T('21·mech7.cap','21·mech7','kelvin','percent','the stored-heat technique',
  (q,c)=>{ const t=pk([300,250].filter(t=>F_r21mech7(q.v)>=400&&F_r21mech7(q.v)<=1500&&OK_r21mech7(qm(Q(100),qa(Q(1),qm(qd(Q(t),q.v),Q(-1)))),'percent'))); return t?{t}:null; },
  p=>'that is the hot end of an engine that shuttles a sealed charge of air to a cold end at '+p.t+' K through a mesh that stores the heat of every warming and cooling leg and gives it back; such an engine reaches the cap 1 − T_c/T_h: find that share of the heat in percent',
  (p,x)=>qm(Q(100),qa(Q(1),qm(qd(Q(p.t),x),Q(-1)))),
  (p,x)=>V_r21mech7(qm(Q(100),qa(Q(1),qm(qd(Q(p.t),x),Q(-1)))),'percent',[[qm(Q(100),qd(Q(p.t),x)),'the cold over the hot is taken as the share itself'],[qm(Q(100),qd(qa(x,Q(-p.t)),qa(x,Q(p.t)))),'the build figure’s factor (T_h − T_c)/(T_h + T_c) is used'],[qm(Q(100),qd(qa(x,Q(-p.t)),Q(p.t))),'the difference is divided by the cold temperature'],[qm(Q(100),qd(Q(p.t),qa(x,Q(-p.t)))),'the cold temperature is set over the difference'],[qm(Q(50),qd(qa(x,Q(-p.t)),x)),'the cap is halved, as if the flame still paid the warming legs']]));
/* build-figure: mean pressure to power, 0.15 times mean pressure, swept volume and turns a second (a megapascal times a cm³ is a joule) */
T('21·mech7.beale','21·mech7','megapascals','watts','the build-figure technique',
  q=>{ const c=pk([[50,20],[100,25],[100,20],[200,10],[150,20],[100,30],[50,50]].filter(([v,f])=>F_r21mech7(q.v)<=20&&OK_r21mech7(qm(q.v,Q(3*v*f,20)),'watts'))); return c?{v:c[0],f:c[1]}:null; },
  p=>'that is the mean pressure in a small engine that shuttles a sealed charge between a hot end and a cold one, its working piston sweeping '+p.v+' cubic centimetres at '+p.f+' turns a second; engines of its kind give about 0.15 times mean pressure times swept volume times turns a second, and a megapascal times a cubic centimetre is a joule: find its power in watts',
  (p,x)=>qm(x,Q(3*p.v*p.f,20)),
  (p,x)=>V_r21mech7(qm(x,Q(3*p.v*p.f,20)),'watts',[[qm(x,Q(p.v*p.f)),'the build figure is left out'],[qm(x,Q(p.v*p.f,4)),'the second figure, 0.25, is used without its temperature factor'],[qm(x,Q(3*p.v*p.f,40)),'the turns are halved, as if a cycle took two turns'],[qm(x,Q(3*p.v,20)),'the turns a second are left out']]));
/* valve-circle: a crank angle to the time it lasts, θ ÷ (6N) seconds at N turns a minute */
T('21·mech7.vtime','21·mech7','degrees of angle','milliseconds','the valve-circle technique',
  q=>{ const n=pk([1500,2000,2500,3000,4000,5000,6000].filter(n=>F_r21mech7(q.v)>=10&&F_r21mech7(q.v)<=720&&OK_r21mech7(qd(qm(q.v,Q(1000)),Q(6*n)),'milliseconds'))); return n?{n}:null; },
  p=>'that is a valve’s open spell, read off the circle of crank angles of an engine turning at '+p.n.toLocaleString('en-US')+' turns a minute; at N turns a minute an angle θ lasts θ/(6N) seconds: find how long the valve is open, in milliseconds',
  (p,x)=>qd(qm(x,Q(1000)),Q(6*p.n)),
  (p,x)=>V_r21mech7(qd(qm(x,Q(1000)),Q(6*p.n)),'milliseconds',[[qd(qm(x,Q(1000)),Q(p.n)),'the 6 is left out'],[qd(qm(x,Q(6000)),Q(p.n)),'the angle is multiplied by 6, not divided'],[qd(qm(x,Q(1000)),Q(12*p.n)),'the two turns of a cycle are taken to halve the time'],[qd(qm(x,Q(1000)),Q(3*p.n)),'the cam’s turns are used, half the crank’s']]));
/* float: the mass moved to the spring force that keeps the valve on the cam, mass × ω² × 9h/2 */
T('21·mech7.float','21·mech7','kilograms','newtons','the float technique',
  q=>{ const c=pk([[100,10],[200,10],[250,8],[300,10],[200,12],[150,8]].filter(([w,h])=>F_r21mech7(q.v)<=1/2&&OK_r21mech7(qm(q.v,Q(9*h*w*w,2000)),'newtons'))); return c?{w:c[0],h:c[1]}:null; },
  p=>'that is the mass a cam moves, the valve’s with a third of its spring’s; the cam lifts it by (h/2)(1 − cos 3u) with a top lift h of '+p.h+' mm, so over the nose it pulls back 9h/2 times ω², and the cam turns at ω = '+p.w+' a second: find the spring force that just keeps the valve on the cam, in newtons',
  (p,x)=>qm(x,Q(9*p.h*p.w*p.w,2000)),
  (p,x)=>V_r21mech7(qm(x,Q(9*p.h*p.w*p.w,2000)),'newtons',[[qm(x,Q(p.h*p.w*p.w,1000)),'the top lift is used in place of 9h/2'],[qm(x,Q(9*p.h*p.w,2000)),'ω is not squared'],[qm(x,Q(9*p.h*4*p.w*p.w,2000)),'the crank’s turn rate, twice the cam’s, is used'],[qm(x,Q(9*p.h*p.w*p.w,4000)),'the half in h/2 is taken twice']]));
/* test-bed: brake power to shaft pressure, power over swept volume times cycles a second, a cycle every two turns: 120P/(VN) kPa */
T('21·mech7.bmep','21·mech7','watts','kilopascals','the test-bed technique',
  (q,c)=>{ const m=pk([[1,3000],[Q(3,2),4000],[2,3000],[2,6000],[3,2000],[4,2000],[4,1500],[2,2400],[Q(1,2),6000],[Q(1,4),8000],[Q(1,2),4000],[1,6000]].filter(([v,n])=>{ const r=qd(qm(q.v,Q(120)),qm(Q(v),Q(n))); return F_r21mech7(q.v)>=1000&&F_r21mech7(q.v)<=400000&&F_r21mech7(r)>=100&&F_r21mech7(r)<=3000&&OK_r21mech7(r,'kilopascals'); })); return m?{v:Q(m[0]),n:m[1]}:null; },
  p=>'that is the power a brake reads on the shaft of a '+qs(p.v)+' litre four-stroke engine at '+p.n.toLocaleString('en-US')+' turns a minute, a cycle every two turns; the shaft pressure is the power over swept volume times cycles a second: find it in kilopascals',
  (p,x)=>qd(qm(x,Q(120)),qm(p.v,Q(p.n))),
  (p,x)=>{ const r=qd(qm(x,Q(120)),qm(p.v,Q(p.n))); return V_r21mech7(r,'kilopascals',[[qd(r,Q(2)),'every turn is taken as a cycle, as in a two-stroke'],[qd(r,Q(60)),'the turns a minute are not turned into turns a second'],[qd(r,Q(1000)),'the litres are taken as cubic metres'],[qm(r,Q(2)),'the cycles are counted as twice the turns']]); });
/* breathing: swept volume to the air an hour if every cylinder filled, V × cycles a second × 1.2 kg a cubic metre × 3600 */
T('21·mech7.airfill','21·mech7','litres','kilograms','the breathing technique',
  q=>{ const n=pk([1500,2000,2500,3000].filter(n=>F_r21mech7(q.v)>=1/10&&F_r21mech7(q.v)<=20&&OK_r21mech7(qm(q.v,Q(9*n,250)),'kilograms'))); return n?{n}:null; },
  p=>'that is the swept volume of a four-stroke engine run at '+p.n.toLocaleString('en-US')+' turns a minute, a cycle every two turns; filled completely every time with outside air of 1.2 kilograms a cubic metre, it would take swept volume times cycles a second times that density: find the air it would take in an hour, in kilograms',
  (p,x)=>qm(x,Q(9*p.n,250)),
  (p,x)=>V_r21mech7(qm(x,Q(9*p.n,250)),'kilograms',[[qm(x,Q(9*p.n,125)),'every turn is taken as a cycle'],[qm(x,Q(p.n,40)),'the density is divided, not multiplied'],[qm(x,Q(p.n,100000)),'the air is found for one second, not an hour'],[qm(x,Q(36*p.n)),'the litres are taken as cubic metres']]));
//@src
S('21·mech7.s_mean','21·mech7','megapascals','a hot-air engine’s mean pressure',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' reads the mean pressure of a sealed hot-air engine off a gauge at '+AT()+': '+n+' MPa.'}; });
S('21·mech7.s_hot','21·mech7','kelvin','a hot end’s temperature',()=>{ const n=pk([600,700,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the hot end of a hot-air engine with a thermocouple at '+AT()+': '+n+' K.'}; });
S('21·mech7.s_brake','21·mech7','watts','a brake reading on a test bed',()=>{ const n=pk([18000,36000,45000,56500,72000]), w=pk(WHO); return {v:Q(n),story:w+' reads the power off the brake of an engine on a test bed at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('21·mech7.s_valve','21·mech7','kilograms','a valve and its spring',()=>{ const n=pk([[1,10,'0.1'],[1,5,'0.2'],[3,20,'0.15'],[1,4,'0.25']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' weighs a valve with a third of its spring at '+AT()+': '+n[2]+' kg.'}; });
