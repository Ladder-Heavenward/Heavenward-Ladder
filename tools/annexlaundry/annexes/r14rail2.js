/* 14·rail2 How Do Electric and Diesel-Electric Locomotives Drive? (trains, rung 14). Techniques: electric-transmission, oil, overhead,
   third-rail, traction-motor, control. Numbers only from the page: four fifths of the engine's power reaches the rails; grip share 0.3
   of the weight on the driving wheels at 9.8 newtons a kilogram (120 t, 353 kN); pull = power over speed; wave speed √(T/μ), T = μc²
   (1.07 kg/m and 15 000 N; 1.34 and 27 000), trains kept to 0.7 of it; I = P/V (4 MW at 750 V and 25 000 V), heat as the current
   squared; series motor turning effect as the current squared; starting through resistors wastes a half side by side, a third
   in a row then side by side (VIT/2 lost to VIT of motion). Other weights, speeds, powers and pulls are made-up cases.
   No link: oil (the fill change and the comparison table are a reading, with no rule to compute an amount). */
//@nl
const W_r14rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* third-rail: the same power at k times the voltage takes 1/k of the current, so the heat lost in the same resistance falls k² times */
nl('14·rail2.heat',{cite:'the third-rail technique',mk:()=>({}),
  say:(p,x,nm)=>'one supply works at '+nm+' times the voltage of another and feeds the same power to a train: give how many times less heat it loses in the same resistance',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(31))?qm(x,x):null,
  w:x=>W_r14rail2(qm(x,x),[['the heat is taken to fall as the current itself',x],['the factor is doubled, not squared',qm(Q(2),x)],['the heat is taken to go as the current cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* traction-motor: a series motor's turning effect goes as the current squared */
nl('14·rail2.torque',{cite:'the traction-motor technique',mk:()=>({}),
  say:(p,x,nm)=>'a series motor, whose field carries its whole current, takes '+nm+' times the current it did: give how many times the turning effect it gives',
  f:x=>qpos(x)&&qlt(x,Q(31))&&!qe(x,Q(1))?qm(x,x):null,
  w:x=>W_r14rail2(qm(x,x),[['the field is taken as fixed, so the turning effect goes as the current',x],['the factor is doubled, not squared',qm(Q(2),x)],['the speed’s fall is taken for the turning effect',qd(Q(1),x)]]),
  ln:(x,p,r)=>'T = kI²: '+qs(x)+'² = '+r});
/* overhead: the pull a contact wire needs for a wave speed c, T = μc², in kN */
nl('14·rail2.tension',{cite:'the overhead technique',mk:()=>({m:pick([Q(1),Q(1),Q(6,5),Q(3,2),Q(5,4),Q(4,5)])}),
  say:(p,x,nm)=>'a contact wire of '+qs(p.m)+' kg a metre must carry its waves at '+nm+' m/s: give the pull it needs, μc², in kN',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(10))&&qlt(x,Q(300))?qd(qm(p.m,qm(x,x)),Q(1000)):null,
  w:(x,p)=>W_r14rail2(qd(qm(p.m,qm(x,x)),Q(1000)),[['the speed is not squared',qd(qm(p.m,qm(x,x)),qm(Q(1000),x))],['the mass a metre is left out',qd(qm(x,x),Q(1000))],['the mass a metre divides',qd(qm(x,x),qm(Q(1000),p.m))]]),
  ln:(x,p,r)=>qs(p.m)+' × '+qs(x)+'² ÷ 1000 = '+r});
sd('14·rail2.factors','14·rail2','voltage and current factors and wave speeds',()=>pick([pick([2,3,4,Q(3,2),10]),pick([100,120,140,150,200,60]),pick([100,200,50,20])]));
//@st
const F_r14rail2=a=>a.p/a.q;
const SI_r14rail2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14rail2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14rail2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* electric-transmission: tonnes on the driving wheels to the grip, share × weight × 9.8 */
T('14·rail2.grip','14·rail2','tonnes','kilonewtons','the electric-transmission technique',
  q=>{ if(F_r14rail2(q.v)>2000) return null; const s=pk([[Q(3,10),'0.3'],[Q(1,4),'0.25'],[Q(1,5),'0.2']].filter(s=>SI_r14rail2(qm(q.v,qm(s[0],Q(49,5)))))); return s?{s:s[0],d:s[1]}:null; },
  p=>'that is the weight on a locomotive’s driving wheels, every axle driven, and steel on steel grips with a share of '+p.d+' of the weight, at 9.8 newtons a kilogram: find the most pull at the rails, in kilonewtons',
  (p,x)=>qm(x,qm(p.s,Q(49,5))),
  (p,x)=>V_r14rail2(qm(x,qm(p.s,Q(49,5))),[[qm(x,p.s),'the 9.8 newtons a kilogram are left out'],[qm(x,Q(49,5)),'the grip share is left out: the whole weight is taken'],[qm(x,qm(p.s,Q(49,5000))),'the tonnes are taken as kilograms']]));
/* electric-transmission: kilowatts of engine power to the pull at a speed, four fifths of it over the speed */
T('14·rail2.pull','14·rail2','kilowatts','kilonewtons','the electric-transmission technique',
  (q,c)=>{ if(F_r14rail2(q.v)>20000||F_r14rail2(q.v)<100) return null; const v=pk([20,25,30,40,50].filter(v=>SI_r14rail2(qd(qm(q.v,Q(4,5)),Q(v))))); return v?{v}:null; },
  p=>'that is the power of a diesel-electric locomotive’s engine, of which about four fifths reaches the rails after the generator, cables and motors; it runs at '+p.v+' metres a second, above the speed where the grip caps its pull: find the pull at the rails, in kilonewtons',
  (p,x)=>qd(qm(x,Q(4,5)),Q(p.v)),
  (p,x)=>V_r14rail2(qd(qm(x,Q(4,5)),Q(p.v)),[[qd(x,Q(p.v)),'the whole engine power is taken to reach the rails'],[qm(qm(x,Q(4,5)),Q(p.v)),'the power is multiplied by the speed'],[qd(qm(x,Q(4,5)),Q(p.v*p.v)),'the power is divided by the speed squared']]));
/* overhead: metres a second of wave speed to the safe train speed, 0.7 of it, in km/h */
T('14·rail2.safe','14·rail2','metres a second','kilometres an hour','the overhead technique',
  q=>F_r14rail2(q.v)<=400&&SI_r14rail2(qm(q.v,Q(63,25)))?{}:null,
  ()=>'that is the speed at which a lift runs along a contact wire, and a pantograph keeps contact only while the train runs below it, kept to 0.7 of it as the usual margin: find the top train speed, in kilometres an hour',
  (p,x)=>qm(x,Q(63,25)),
  (p,x)=>V_r14rail2(qm(x,Q(63,25)),[[qm(x,Q(18,5)),'the margin is left out'],[qm(x,Q(7,10)),'the metres a second are not made kilometres an hour'],[qd(qm(x,Q(18,5)),Q(7,10)),'the speed is divided by 0.7, not multiplied']]));
/* third-rail: kilowatts drawn to the current at the supply's voltage, I = P/V */
T('14·rail2.amps','14·rail2','kilowatts','amps','the third-rail technique',
  q=>{ if(F_r14rail2(q.v)>20000) return null; const V=pk([750,1500,3000,25000].filter(V=>SI_r14rail2(qd(qm(q.v,Q(1000)),Q(V))))); return V?{V}:null; },
  p=>'that is the power a train draws from a supply at '+p.V.toLocaleString('en-US')+' volts'+(p.V<=750?', a rail beside the track':' through an overhead wire')+': find the current it carries, in amps',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.V)),
  (p,x)=>V_r14rail2(qd(qm(x,Q(1000)),Q(p.V)),[[qd(x,Q(p.V)),'the kilowatts are not made watts'],[qd(qm(x,Q(1000)),Q(p.V===25000?750:25000)),'the other supply’s voltage is used'],[qd(qm(x,Q(1000)),Q(p.V*p.V)),'the voltage is squared, as the heat goes']]));
/* control: kilojoules given to motion over a start to the heat in the resistors, in a row then side by side */
T('14·rail2.waste','14·rail2','kilojoules','kilojoules','the control technique',
  q=>F_r14rail2(q.v)<=1e7&&SI_r14rail2(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the energy two motors give to the train’s motion over a start through resistors, joined first in a row and then side by side, so the resistors waste a third of all that goes in: find the heat lost in the resistors, in kilojoules',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r14rail2(qd(x,Q(2)),[[x,'the motors are taken as side by side throughout, wasting a half'],[qd(x,Q(3)),'a third of the motion is taken, not a third of what goes in'],[qm(x,Q(3,2)),'all that goes in is given, not the part lost']]));
//@src
S('14·rail2.s_engine','14·rail2','kilowatts','a locomotive’s engine',()=>{ const n=pk([1600,2000,2500,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads a diesel locomotive’s plate at '+AT()+': its engine makes '+n.toLocaleString('en-US')+' kilowatts.'}; });
S('14·rail2.s_loco','14·rail2','tonnes','a locomotive’s weight',()=>{ const n=pk([80,90,100,120,125]), w=pk(WHO); return {v:Q(n),story:w+' weighs a locomotive with every axle driven at '+AT()+': '+n+' tonnes.'}; });
