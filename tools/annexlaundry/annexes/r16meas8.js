/* 16·meas8 How Does Heat Move Through a Material? (measuring instruments, rung 16). Techniques: guarded-plate, heat-reading,
   hot-wire, flash, push-rod, growth-curve. Numbers only from the page: k = QL/(2AΔT), a metering plate 200 mm a side, specimens 50 mm
   thick, 30 °C against 10 °C (1.12 W to 0.035 W per m per K); a heat-reading plate of 20.0 W/m² for each mV (0.85 mV to 17.0 W/m²),
   k = q L/ΔT over 40 mm and 20 degrees; the hot wire's rise at 0.1, 0.2, 0.4, 0.8 s growing 0.092 a doubling, k = 0.0552 q/d at 1 W a
   metre (other powers made-up cases); a thickness error counting twice through L²; silica's 0.55 millionths a degree over a 25 mm specimen; the alloy's growth
   figure (20 + 0.02 T) millionths, averaged from 20 °C as the integral over the range. Other plates, boards, wires, rods and alloys
   are made-up cases.
   New unit: milliwatts a metre a kelvin, how well a material conducts. No live unit means it; boards conduct a few hundredths of a
   watt a metre a kelvin, not simple fractions, so the milliwatt size is used. The walks back to watts and to watts a square metre
   lead out of it.
   No link: the flash technique's own reading (0.1388 and a measured density and specific heat give no simple fraction; its
   thickness-counts-twice rule is linked). */
//@nl
const W_r16meas8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hot-wire: the rise grows by the same doubling step each time the time doubles; 0.1 s to 0.8 s is three doublings */
nl('16·meas8.steps',{cite:'the hot-wire technique',mk:()=>({d:pick([92,80,50,60,75,40])}),
  say:(p,x,nm)=>'a hot wire in a liquid has risen '+nm+' thousandths of a degree at 0.1 s, and over the steady stretch its rise grows by '+p.d+' thousandths each time the time doubles; give its rise at 0.8 s, in thousandths of a degree',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n+3*p.d<=999?Q(n+3*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas8(Q(n+3*p.d),[['a step is added for every tenth of a second, seven of them',n+7*p.d],['the four readings are counted as four doublings',n+4*p.d],['the rise is taken to grow in step with the time',8*n],['only one doubling is added',n+p.d]]); },
  ln:(x,p,r)=>qs(x)+' + 3 × '+p.d+' = '+r});
/* hot-wire: k is 0.0552 times the power per metre over the doubling step; at 1 W a metre and a step in thousandths, 55,200 ÷ d mW */
nl('16·meas8.wire',{cite:'the hot-wire technique',mk:()=>({q:pick([Q(1),Q(2),Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'a platinum wire 100 mm long, heated at '+(p.q.q===1?p.q.p:p.q.p/p.q.q)+' watt'+(qe(p.q,Q(1))?'':'s')+' for each metre, rises by '+nm+' thousandths of a degree each time the time doubles; k is 0.0552 times the power per metre over that step: give k, in thousandths of a watt a metre a kelvin',
  f:(x,p)=>{ const n=wh(x); if(!n||n<20||n>900) return null; const r=qd(qm(Q(55200),p.q),Q(n)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x), k=qm(Q(55200),p.q); return W_r16meas8(qd(k,Q(n)),[['the power of the 100 mm wire is used, not the power per metre',qd(k,Q(10*n))],['the step is taken over two doublings',qd(k,Q(2*n))],['the step is taken over half a doubling',qd(qm(k,Q(2)),Q(n))],['the rise over three doublings, 0.1 s to 0.8 s, is used as the step',qd(k,Q(3*n))]]); },
  ln:(x,p,r)=>'k = 0.0552 × '+(p.q.q===1?p.q.p:p.q.p/p.q.q)+' ÷ '+qs(x)+' thousandths = '+r});
/* flash: the heat-spread figure goes as the thickness squared, so a share of error in the thickness counts twice */
nl('16·meas8.flash',{cite:'the flash technique',mk:()=>({}),
  say:(p,x,nm)=>'a flash cell’s disc is measured '+nm+' percent too thick, and the heat-spread figure is 0.1388 times the thickness squared over the half-rise time; give how many percent too high the figure comes out',
  f:x=>qpos(x)&&qlt(x,Q(11))?qm(x,Q(2)):null,
  w:x=>W_r16meas8(qm(x,Q(2)),[['the error is taken to pass on unchanged',x],['the error is halved, as through a square root',qd(x,Q(2))],['the error itself is squared',qm(x,x)],['the error is counted three times, as for a cube',qm(x,Q(3))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* growth-curve: the average growth figure from 20 °C up to T is the integral of a + bT over the range, over the range */
nl('16·meas8.avg',{cite:'the growth-curve technique',mk:()=>pick([{a:20,b:Q(1,50)},{a:10,b:Q(1,25)},{a:16,b:Q(1,100)},{a:12,b:Q(1,20)}]),
  say:(p,x,nm)=>'an alloy’s growth figure at T °C is ('+p.a+' + '+(p.b.p===1?'T/'+p.b.q:qs(p.b)+'T')+') millionths a degree; give its average growth figure from 20 °C up to '+nm+' °C, the integral over the range divided by its length, in millionths a degree',
  f:(x,p)=>{ const n=wh(x); if(!n||n<40||n>600) return null; const r=qa(Q(p.a),qd(qm(p.b,Q(20+n)),Q(2))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas8(qa(Q(p.a),qd(qm(p.b,Q(20+n)),Q(2))),[['the figure at the top of the range is given, the slope there',qa(Q(p.a),qm(p.b,Q(n)))],['the figure at the start of the range is given',qa(Q(p.a),qm(p.b,Q(20)))],['the middle of the range is taken from 0 °C, not from 20',qa(Q(p.a),qd(qm(p.b,Q(n)),Q(2)))],['the range’s middle is measured from 20 but the 20 is left out',qa(Q(p.a),qd(qm(p.b,Q(n-20)),Q(2)))]]); },
  ln:(x,p,r)=>p.a+' + '+qs(p.b)+' × (20 + '+qs(x)+') ÷ 2 = '+r});
sd('16·meas8.reads','16·meas8','rises, doubling steps, errors and top temperatures',()=>pick([pick([505,400,300,250]),pick([92,80,115,120,100,60]),pick([1,2,3,Q(1,2),5]),pick([220,120,70,320,180])]));
//@st
const OK_r16meas8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas8(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas8=a=>a.p/a.q;
const K_r16meas8='milliwatts a metre a kelvin';
SING[K_r16meas8]='milliwatt a metre a kelvin';
/* guarded-plate: watts into the metering plate to k, QL/(2AΔT), in milliwatts a metre a kelvin */
T('16·meas8.guard','16·meas8','watts',K_r16meas8,'the guarded-plate technique',
  q=>{ if(F_r16meas8(q.v)>10||F_r16meas8(q.v)<0.1) return null; const k=pk([[50,20],[25,20],[40,20],[50,25],[30,15]].filter(([L,t])=>OK_r16meas8(qd(qm(q.v,Q(1000*L)),Q(80*t)),K_r16meas8))); return k?{L:k[0],t:k[1]}:null; },
  p=>'that is the steady heat into the metering plate of a guarded hot plate, 200 mm a side, its guard held at its own temperature, between two like boards '+p.L+' mm thick backed by cold plates '+p.t+' degrees cooler: find how well the board conducts, k = QL ÷ (2AΔT), in milliwatts a metre a kelvin',
  (p,x)=>qd(qm(x,Q(1000*p.L)),Q(80*p.t)),
  (p,x)=>V_r16meas8(qd(qm(x,Q(1000*p.L)),Q(80*p.t)),K_r16meas8,[[qd(qm(x,Q(1000*p.L)),Q(40*p.t)),'the heat is taken to cross one board, not two'],[qd(qm(x,Q(1000*p.L)),Q(400*p.t)),'the area is taken as the side, 0.2, not 0.2 squared'],[qd(qm(x,Q(1000*p.L)),Q(80*p.t*p.t)),'the temperature drop is counted twice'],[qd(qm(x,Q(p.L)),Q(80*p.t)),'k is given in watts but read as milliwatts']]));
/* heat-reading: millivolts from a heat-reading plate to watts a square metre, by its factor found from a reference board */
T('16·meas8.flow','16·meas8','millivolts','watts a square metre','the heat-reading technique',
  q=>{ if(F_r16meas8(q.v)>10||F_r16meas8(q.v)<0.1) return null; const f=pk([20,25,16,40,30].filter(f=>OK_r16meas8(qm(q.v,Q(f)),'watts a square metre'))); return f?{f}:null; },
  p=>'that is the voltage of a heat-reading plate pressed against a board between a hot plate and a cold one, whose factor, found from a reference board of known k, is '+p.f+' watts a square metre for each millivolt: find the heat passing each square metre',
  (p,x)=>qm(x,Q(p.f)),
  (p,x)=>V_r16meas8(qm(x,Q(p.f)),'watts a square metre',[[qd(x,Q(p.f)),'the voltage is divided by the factor'],[x,'each millivolt is taken as a watt a square metre'],[qm(x,Q(1000*p.f)),'the millivolts are turned into microvolts first'],[qa(x,Q(p.f)),'the factor is added']]));
/* heat-reading: watts a square metre through a board to k, q L/ΔT */
T('16·meas8.board','16·meas8','watts a square metre',K_r16meas8,'the heat-reading technique',
  q=>{ if(F_r16meas8(q.v)>200||F_r16meas8(q.v)<1) return null; const k=pk([[40,20],[25,20],[50,25],[30,20],[20,10]].filter(([L,t])=>OK_r16meas8(qd(qm(q.v,Q(L)),Q(t)),K_r16meas8))); return k?{L:k[0],t:k[1]}:null; },
  p=>'that is the heat passing each square metre of a board '+p.L+' mm thick with '+p.t+' degrees across it, read by a heat-reading plate: find how well the board conducts, k = q L ÷ ΔT, in milliwatts a metre a kelvin',
  (p,x)=>qd(qm(x,Q(p.L)),Q(p.t)),
  (p,x)=>V_r16meas8(qd(qm(x,Q(p.L)),Q(p.t)),K_r16meas8,[[qd(qm(x,Q(1000)),Q(p.t)),'the thickness is left out'],[qd(qm(x,Q(p.L)),Q(2*p.t)),'the drop is shared between two boards, as on the guarded plate'],[qd(qm(Q(p.t),Q(1000)),qm(x,Q(p.L))),'the drop is divided by the heat times the thickness'],[qm(qm(x,Q(p.L)),Q(p.t)),'the heat is multiplied by the drop']]));
/* push-rod: the sensor's reading in micrometres plus the silica's own growth over the specimen's length, 0.55 millionths a degree */
T('16·meas8.rod','16·meas8','micrometres','micrometres','the push-rod technique',
  q=>{ if(F_r16meas8(q.v)>500||F_r16meas8(q.v)<1) return null; const k=pk([[25,80],[50,200],[20,100],[40,100],[25,200]].filter(([L,t])=>OK_r16meas8(qa(q.v,Q(55*L*t,100000)),'micrometres'))); return k?{L:k[0],t:k[1]}:null; },
  p=>'that is what the sensor of a push-rod growth meter reads for a specimen '+p.L+' mm long heated '+p.t+' degrees, which is the specimen’s growth less that of the same length of fused silica, growing 0.55 millionths of its length a degree: find the specimen’s own growth, in micrometres',
  (p,x)=>qa(x,Q(55*p.L*p.t,100000)),
  (p,x)=>V_r16meas8(qa(x,Q(55*p.L*p.t,100000)),'micrometres',[[qa(x,qn(Q(55*p.L*p.t,100000))),'the silica’s growth is taken off, not added back'],[x,'the reading is taken as the specimen’s growth'],[qa(x,Q(55*p.L*p.t,50000)),'the holder and the push rod are each counted'],[qa(x,Q(55*p.L*p.t,100)),'the silica’s growth is worked in millimetres and read as micrometres']]),{par:1});
//@src
S('16·meas8.s_plate','16·meas8','watts','a guarded hot plate',()=>{ const n=pk([[6,5],[4,5],[8,5],[2,1],[3,2]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads the steady heat into a guarded hot plate’s metering plate at '+AT()+': '+(n[0]/n[1])+' watts.'}; });
S('16·meas8.s_mv','16·meas8','millivolts','a heat-reading plate',()=>{ const n=pk([[4,5],[6,5],[3,2],[2,1],[9,10],[1,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' tests a production board at '+AT()+' and the heat-reading plate gives '+(n[0]/n[1])+' millivolts.'}; });
S('16·meas8.s_rod','16·meas8','micrometres','a push-rod reading',()=>{ const n=pk([[564,5],[90,1],[120,1],[45,1],[200,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' heats an alloy rod in a push-rod growth meter at '+AT()+': the sensor reads '+(n[0]/n[1])+' micrometres.'}; });
