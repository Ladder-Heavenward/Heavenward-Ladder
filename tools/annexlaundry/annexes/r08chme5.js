/* 8·chme5 How Are Powders Lifted, Fed and Blown Along? (chemical engineering, rung 8). Techniques: belt-rate, belt-power, screw,
   bucket-lift, weighed-feeder, air-carry. Numbers only from the page: a heap of 0.1 m², stone 1.6 t a cubic metre, a belt at
   2.5 m/s; 10 J to raise a kilogram a metre, rolling as if lifted a fiftieth of the length, 800 m climbing 20 m; a screw sweeping
   0.07 m² with pitch 0.3 m, filled 45%, 30% or 15% by class; buckets of 4 L every 0.3 m filled three quarters, v² about 10 times
   the pulley's radius (2.24 m/s for 0.5 m); 8 pockets of 1.5 L filling 80%, 0.25 kg/s wanted against 0.2 read; 5 kg of flour to a kilogram of air,
   air 1.2 kg a cubic metre, 20 m/s in the pipe. Other heaps, belt lengths, bucket sizes and readings are made-up cases.
   Every technique linked. */
//@nl
const W_r08chme5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bucket-lift: the top pulley's radius for a belt speed, where the speed squared is 10 times the radius */
nl('8·chme5.throw',{cite:'the bucket-lift technique',mk:()=>({}),
  say:(p,x,nm)=>'a bucket lift’s belt runs at '+nm+' m/s, and grain leaves the buckets cleanly over the top pulley when the belt speed squared is about 10 times the pulley’s radius; give that radius in m',
  f:x=>{ if(!qpos(x)||x.q>3) return null; const r=qd(qm(x,x),Q(10)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r08chme5(qd(qm(x,x),Q(10)),[['the speed is not squared',qd(x,Q(10))],['the speed squared is multiplied by 10, not divided',qm(qm(x,x),Q(10))],['the speed is doubled, not squared',qd(qm(x,Q(2)),Q(10))],['the answer is taken as the width, twice the radius',qd(qm(x,x),Q(5))]]),
  ln:(x,p,r)=>'r = v² ÷ 10 = '+qs(x)+'² ÷ 10 = '+r});
sd('8·chme5.speeds','8·chme5','belt speeds in m/s',()=>pick([1,2,3,4,5,Q(3,2),Q(5,2)]));
//@st
const V_r08chme5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* belt-rate: metres a second of a belt to tonnes carried in an hour, section times bulk density times speed */
T('8·chme5.belt','8·chme5','metres a second','tonnes','the belt-rate technique',
  q=>{ const c=pk([[Q(1,10),'0.1',Q(8,5),'1.6'],[Q(1,5),'0.2',Q(8,5),'1.6'],[Q(1,10),'0.1',Q(6,5),'1.2']].filter(a=>{ const v=qm(qm(qm(q.v,a[0]),a[2]),Q(3600)); return qf(q.v)<=6&&nice(v)&&qf(v)<=60000; })); return c?{A:c[0],As:c[1],d:c[2],ds:c[3]}:null; },
  p=>'that is the speed of a troughed belt; the heap on it fills a cross-section of '+p.As+' m², and the stuff weighs '+p.ds+' tonnes a cubic metre as piled: find the tonnes it carries in an hour',
  (p,x)=>qm(qm(qm(x,p.A),p.d),Q(3600)),
  (p,x)=>V_r08chme5(qm(qm(qm(x,p.A),p.d),Q(3600)),[[qm(qm(x,p.A),p.d),'the rate is left in tonnes a second'],[qm(qm(qm(x,p.A),p.d),Q(60)),'an hour is taken as 60 seconds'],[qm(qm(x,p.A),Q(3600)),'the bulk density is left out']]));
/* belt-power: kilograms carried each second to kilowatts, mass times 10 times the climb plus the rolling share of the length */
T('8·chme5.power','8·chme5','kilograms','kilowatts','the belt-power technique',
  q=>{ const c=pk([[20,800],[0,1000],[10,500],[30,1000],[5,250]].filter(([H,L])=>{ const v=qd(qm(q.v,Q(10*H+L/5)),Q(1000)); return qf(q.v)<=2000&&nice(v)&&qf(v)>=1; })); return c?{H:c[0],L:c[1]}:null; },
  p=>'that is the load a belt carries each second, and the belt is '+p.L+' m long and '+(p.H?'climbs '+p.H+' m':'flat')+'; raising a kilogram a metre takes about 10 joules, and rolling costs as if the load were lifted a fiftieth of the belt’s length: find the power for the load, in kilowatts',
  (p,x)=>qd(qm(x,Q(10*p.H+p.L/5)),Q(1000)),
  (p,x)=>V_r08chme5(qd(qm(x,Q(10*p.H+p.L/5)),Q(1000)),[[qd(qm(x,Q(10*p.H)),Q(1000)),'the rolling is left out'],[qd(qm(x,Q(p.L/5)),Q(1000)),'the climb is left out'],[qd(qm(x,Q(10*p.H+2*p.L)),Q(1000)),'the rolling share is read as a fifth, not a fiftieth'],[qm(x,Q(10*p.H+p.L/5)),'the watts are not turned into kilowatts']]));
/* screw: turns a minute to litres a minute, section times pitch times turns times fill share */
T('8·chme5.screw','8·chme5','turns a minute','litres a minute','the screw technique',
  q=>{ const c=pk([[Q(3,10),'30%','most powders'],[Q(9,20),'45%','a light free-running powder'],[Q(3,20),'15%','a powder that wears steel']].filter(a=>{ const v=qm(qm(q.v,Q(21)),a[0]); return nice(v)&&qf(q.v)<=3000; })); return c?{f:c[0],fs:c[1],k:c[2]}:null; },
  p=>'that is how fast a screw conveyor turns; its spiral sweeps 0.07 m² with a pitch of 0.3 m, a cubic metre is 1,000 litres, and it is filled '+p.fs+', the share for '+p.k+': find the litres it moves each minute',
  (p,x)=>qm(qm(x,Q(21)),p.f),
  (p,x)=>V_r08chme5(qm(qm(x,Q(21)),p.f),[[qm(x,Q(21)),'the fill share is left out, as if the screw ran full'],[qm(qm(x,Q(70)),p.f),'the pitch is left out'],[qm(qm(x,Q(21,1000)),p.f),'the cubic metres are not turned into litres']]));
/* bucket-lift: metres a second of the belt to litres a second, buckets passing times each one's volume times its fill */
T('8·chme5.bucket','8·chme5','metres a second','litres a second','the bucket-lift technique',
  q=>{ const c=pk([[Q(3,10),'0.3',4],[Q(1,2),'0.5',5],[Q(2,5),'0.4',6]].filter(a=>{ const v=qm(qd(q.v,a[0]),Q(3*a[2],4)); return qf(q.v)<=5&&nice(v); })); return c?{s:c[0],ss:c[1],V:c[2]}:null; },
  p=>'that is the speed of a bucket lift’s belt, which carries a '+p.V+' L bucket every '+p.ss+' m, each filling to about three quarters: find the litres it lifts each second',
  (p,x)=>qm(qd(x,p.s),Q(3*p.V,4)),
  (p,x)=>V_r08chme5(qm(qd(x,p.s),Q(3*p.V,4)),[[qm(qd(x,p.s),Q(p.V)),'the buckets are taken to fill to the brim'],[qm(qm(x,p.s),Q(3*p.V,4)),'the speed is multiplied by the spacing'],[qm(x,Q(3*p.V,4)),'one bucket a metre is assumed']]));
/* weighed-feeder: turns a minute of the screw to the new turns, in proportion to the rate wanted over the rate read */
T('8·chme5.feed','8·chme5','turns a minute','turns a minute','the weighed-feeder technique',
  q=>{ const c=pk([[Q(1,5),'0.2',Q(1,4),'0.25'],[Q(3,10),'0.3',Q(1,4),'0.25'],[Q(1,5),'0.2',Q(3,10),'0.3'],[Q(1,4),'0.25',Q(1,5),'0.2']].filter(a=>nice(qm(q.v,qd(a[2],a[0])))&&qf(q.v)<=3000)); return c?{r:c[0],rs:c[1],w:c[2],ws:c[3]}:null; },
  p=>'that is how fast a weighed feeder’s screw turns while its hopper’s weight falls at '+p.rs+' kg/s, and '+p.ws+' kg/s is wanted; the speed is set in proportion: find the new turns a minute',
  (p,x)=>qm(x,qd(p.w,p.r)),
  (p,x)=>V_r08chme5(qm(x,qd(p.w,p.r)),[[qm(x,qd(p.r,p.w)),'the proportion is turned upside down'],[x,'the speed is held, as while the hopper refills'],[qm(x,p.w),'the speed is multiplied by the rate wanted alone']]));
/* weighed-feeder: turns a minute of a pocket valve to litres a minute, 8 pockets of 1.5 L filling 80% */
T('8·chme5.pocket','8·chme5','turns a minute','litres a minute','the weighed-feeder technique',
  q=>nice(qm(q.v,Q(48,5)))&&qf(q.v)<=600?{}:null,
  ()=>'that is how fast a pocket valve turns under a hopper; it has 8 pockets of 1.5 L, and at that speed each fills to about 80%: find the litres it feeds each minute',
  (p,x)=>qm(x,Q(48,5)),
  (p,x)=>V_r08chme5(qm(x,Q(48,5)),[[qm(x,Q(12)),'the pockets are taken to fill completely'],[qm(x,Q(8)),'the pocket’s size is left out'],[qm(x,Q(6,5)),'only one pocket is counted each turn']]));
/* air-carry: kilograms of powder a second to kilograms of air a second, over the carrying ratio */
T('8·chme5.air','8·chme5','kilograms','kilograms','the air-carry technique',
  q=>nice(qd(q.v,Q(5)))&&qf(q.v)<=500?{}:null,
  ()=>'that is the flour blown along a pipe each second, carried thin, with each kilogram of air carrying about 5 kg of flour: find the air needed each second, in kilograms',
  (p,x)=>qd(x,Q(5)),
  (p,x)=>V_r08chme5(qd(x,Q(5)),[[qm(x,Q(5)),'the flour is multiplied by the carrying ratio'],[qd(x,Q(6)),'the flour is counted in with the air'],[x,'a kilogram of air is taken to carry a kilogram of flour']]));
/* air-carry: kilograms of air a second to cubic metres a second, near the air's pressure 1.2 kg a cubic metre */
T('8·chme5.airvol','8·chme5','kilograms','cubic metres a second','the air-carry technique',
  q=>nice(qd(q.v,Q(6,5)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the air blown each second to carry a powder along a pipe, and near the air’s own pressure it weighs about 1.2 kg a cubic metre: find its volume a second, in cubic metres a second',
  (p,x)=>qd(x,Q(6,5)),
  (p,x)=>V_r08chme5(qd(x,Q(6,5)),[[qm(x,Q(6,5)),'the mass is multiplied by the density'],[x,'air is taken as a kilogram a cubic metre'],[qd(x,Q(12)),'the density is read as 12']]));
/* air-carry: cubic metres a second of air to the pipe's cross-section in square centimetres, at 20 m/s */
T('8·chme5.pipe','8·chme5','cubic metres a second','square centimetres','the air-carry technique',
  q=>nice(qm(q.v,Q(500)))&&qf(q.v)<=100?{}:null,
  ()=>'that is the air carrying a powder along a pipe, which must run at about 20 m/s so that none settles, and a square metre is 10,000 cm²: find the pipe’s cross-section in square centimetres',
  (p,x)=>qm(x,Q(500)),
  (p,x)=>V_r08chme5(qm(x,Q(500)),[[qm(x,Q(200000)),'the flow is multiplied by the speed'],[qm(x,Q(50)),'a square metre is taken as 1,000 cm²'],[qm(x,Q(1000)),'the speed is taken as 10 m/s']]));
//@src
S('8·chme5.s_valve','8·chme5','turns a minute','a pocket valve’s speed',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' counts the turns of a pocket valve under a powder hopper at '+AT()+': '+n+' turns a minute.'}; });
S('8·chme5.s_screw','8·chme5','turns a minute','a screw conveyor’s speed',()=>{ const n=pk([20,30,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' counts the turns of a cement screw at '+AT()+': '+n+' turns a minute.'}; });
S('8·chme5.s_belt','8·chme5','metres a second','a quarry belt’s speed',()=>{ const [n,t]=pk([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4']]), w=pk(WHO); return {v:n,story:w+' times a stone belt at '+AT()+': it runs at '+t+' metres a second.'}; });
S('8·chme5.s_flour','8·chme5','kilograms','flour blown each second',()=>{ const n=pk([2,3,5,6,12]), w=pk(WHO); return {v:Q(n),story:w+' sets a flour line from a road tanker at '+AT()+': '+n+' kilograms a second.'}; });
