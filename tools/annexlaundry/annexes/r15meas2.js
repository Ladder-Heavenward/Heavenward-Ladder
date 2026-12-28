/* 15·meas2 How Do You Measure an Engine, a Rider and a Brake? (measuring instruments, rung 15). Techniques: card, loop, stretch,
   crank-power, brake-roller, wheel-power. Numbers only from the page: the spring's scale 20 kPa a mm (100 kPa for 5 mm); the lever
   0.5 m of stroke to 80 mm of paper; a card 80 mm long in eight 10 mm strips, loop area 1200 mm², mean height 15 mm, 300 kPa; steam on
   both sides, 2 turns a second, 4 strokes; the meter's zero 512 counts, 0.025 N m a count; the left leg 48 parts in 100, so the meter
   reads 96; brake rollers with a 0.5 m arm and 0.1 m rollers (620 N to 3.1 kN), pass mark 50%, side difference over the larger force;
   the power roller 0.25 m, arm 0.4 m, 1125 N to 1800 N, force times road speed. Other springs, levers, pistons, zeros, arms, weights
   and speeds are made-up cases.
   No link: the crank power itself, mean turning effect times 2π times the turns a second, would need π, which no exact answer can hold;
   the crank-power link here is the single-side reading. */
//@nl
const W_r15meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* crank-power: a meter in one crank reads that leg and doubles it */
nl('15·meas2.side',{cite:'the crank-power technique',mk:()=>({s:pick([48,45,52,40,55,60])}),
  say:(p,x,nm)=>'a rider’s true power is '+nm+' watts, and a meter in the left crank reads that leg alone and doubles it; the left leg gives '+p.s+' parts in 100 of the power: give the watts the meter shows',
  f:(x,p)=>qpos(x)&&qlt(x,Q(2000))?qm(x,Q(2*p.s,100)):null,
  w:(x,p)=>W_r15meas2(qm(x,Q(2*p.s,100)),[['the left leg is read but not doubled',qm(x,Q(p.s,100))],['the meter is taken to read the whole power',x],['the right leg’s share is doubled instead',qm(x,Q(2*(100-p.s),100))],['the share is added to the power',qa(x,Q(p.s))]]),
  ln:(x,p,r)=>qs(x)+' × 2 × '+p.s+'/100 = '+r});
/* brake-roller: an axle's side difference, the gap over the larger force, as a percentage */
nl('15·meas2.diff',{cite:'the brake-roller technique',mk:()=>({d:pick([Q(1,2),Q(1),Q(3,10),Q(1,5),Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'on a brake roller one wheel of an axle reads '+nm+' kN of braking force and the other wheel '+qs(p.d)+' kN less; give the axle’s side difference, the gap over the larger force, in percent',
  f:(x,p)=>qpos(x)&&qlt(p.d,x)&&qlt(x,Q(50))?qm(qd(p.d,x),Q(100)):null,
  w:(x,p)=>W_r15meas2(qm(qd(p.d,x),Q(100)),[['the gap is put over the smaller force',qm(qd(p.d,qsub(x,p.d)),Q(100))],['the gap is not made a percentage',qd(p.d,x)],['the gap itself is given as the percentage',qm(p.d,Q(100))],['the gap is put over the two forces added',qm(qd(p.d,qsub(qm(x,Q(2)),p.d)),Q(100))]]),
  ln:(x,p,r)=>qs(p.d)+' ÷ '+qs(x)+' × 100 = '+r});
sd('15·meas2.counts','15·meas2','powers in watts and wheel forces in kN',()=>pick([pick([250,300,200,150,400,350]),pick([Q(31,10),3,4,Q(5,2),Q(7,2),5])]));
//@st
const F_r15meas2=a=>a.p/a.q;
const SI_r15meas2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15meas2=v=>nice(v)&&SI_r15meas2(v);
const V_r15meas2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15meas2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15meas2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['counts']='count';
/* card: kilopascals in the cylinder to millimetres of the pen's height, by the spring's scale */
T('15·meas2.pen','15·meas2','kilopascals','millimetres','the card technique',
  q=>{ if(F_r15meas2(q.v)>3000) return null; const k=pk([20,10,25,40,50].filter(k=>OK_r15meas2(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is a pressure in an engine’s cylinder, drawn on a card by an instrument whose spring was calibrated with known weights to '+p.k+' kilopascals for each millimetre of the pen’s height: find the pen’s height in millimetres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r15meas2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the spring’s scale is multiplied, not divided'],[qd(Q(p.k),x),'the scale is divided by the pressure'],[qd(x,Q(10*p.k)),'the scale is read for each centimetre of height, not each millimetre'],[qd(x,Q(100)),'the pressure is turned into bar instead']]));
/* card: metres of the piston's stroke to millimetres of paper, by the lever's ratio */
T('15·meas2.drum','15·meas2','metres','millimetres','the card technique',
  q=>{ if(F_r15meas2(q.v)>3) return null; const c=pk([[Q(1,2),80],[Q(3,5),80],[Q(2,5),80],[Q(1,2),100],[Q(3,4),100],[Q(1,2),120]].filter(([S,L])=>OK_r15meas2(qm(q.v,qd(Q(L),S))))); return c?{S:c[0],L:c[1]}:null; },
  p=>'that is the stroke of an engine’s piston, which turns a card’s paper drum through a lever that scales '+D_r15meas2(p.S)+' m of stroke down to '+p.L+' mm of paper: find the length of card that stroke draws, in millimetres',
  (p,x)=>qm(x,qd(Q(p.L),p.S)),
  (p,x)=>V_r15meas2(qm(x,qd(Q(p.L),p.S)),[[qm(qm(x,Q(1000)),qd(qm(p.S,Q(1000)),Q(p.L))),'the lever’s ratio is turned over, millimetres of stroke for each millimetre of paper'],[qm(x,Q(1000)),'the stroke is drawn full size'],[qm(x,qd(Q(p.L,1000),p.S)),'the stroke is left in metres']]));
/* loop: square millimetres of loop to its mean height, the area over the card's length */
T('15·meas2.mean','15·meas2','square millimetres','millimetres','the loop technique',
  q=>{ if(F_r15meas2(q.v)>20000) return null; const L=pk([80,100,60,120].filter(L=>OK_r15meas2(qd(q.v,Q(L))))); return L?{L}:null; },
  p=>'that is the area of the loop an engine draws on its pressure card, added up in strips, and the card is '+p.L+' mm long: find the loop’s mean height in millimetres',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r15meas2(qd(x,Q(p.L)),[[qd(x,Q(p.L/10)),'the area is divided by the number of 10 mm strips, not by the card’s length'],[qm(x,Q(p.L)),'the area is multiplied by the length'],[qd(x,Q(2*p.L)),'the loop is taken as a triangle and halved'],[x,'the loop’s area is taken as its height']]));
/* loop: kilopascals of mean pressure to the joules of one working stroke, pressure times area times stroke */
T('15·meas2.work','15·meas2','kilopascals','joules','the loop technique',
  q=>{ if(F_r15meas2(q.v)>3000) return null; const c=pk([].concat(...[Q(1,20),Q(1,50),Q(1,10),Q(1,25),Q(3,100)].map(A=>[Q(1,2),Q(2,5),Q(3,10),Q(3,5)].map(L=>[A,L]))).filter(([A,L])=>OK_r15meas2(qm(qm(q.v,Q(1000)),qm(A,L))))); return c?{A:c[0],L:c[1]}:null; },
  p=>'that is the mean pressure read from an engine’s card; its piston has an area of '+D_r15meas2(p.A)+' square metres and a stroke of '+D_r15meas2(p.L)+' m, and a kilopascal is 1,000 newtons a square metre: find the work of one working stroke in joules',
  (p,x)=>qm(qm(x,Q(1000)),qm(p.A,p.L)),
  (p,x)=>V_r15meas2(qm(qm(x,Q(1000)),qm(p.A,p.L)),[[qm(x,qm(p.A,p.L)),'the kilopascals are not turned into newtons a square metre'],[qm(qm(x,Q(1000)),p.A),'the stroke is left out'],[qm(qm(x,Q(2000)),qm(p.A,p.L)),'both sides of the piston are counted in one stroke'],[qm(x,Q(1000)),'the piston’s area and stroke are left out']]));
/* loop: joules of one working stroke to watts in the cylinder, by the working strokes a second */
T('15·meas2.power','15·meas2','joules','watts','the loop technique',
  q=>{ if(F_r15meas2(q.v)>100000) return null; const c=pk([].concat(...[1,2,3,Q(3,2),Q(5,2)].map(n=>[1,2].map(k=>[n,k]))).filter(([n,k])=>OK_r15meas2(qm(q.v,qm(Q(n),Q(k)))))); return c?{n:Q(c[0]),k:c[1]}:null; },
  p=>'that is the work of one working stroke in an engine’s cylinder; the engine turns '+(qe(p.n,Q(1))?'once':D_r15meas2(p.n)+' times')+' a second, with steam on '+(p.k===2?'both sides of the piston, so two working strokes a turn':'one side of the piston only, so one working stroke a turn')+': find the power in the cylinder in watts',
  (p,x)=>qm(x,qm(p.n,Q(p.k))),
  (p,x)=>V_r15meas2(qm(x,qm(p.n,Q(p.k))),[[qm(x,p.n),'the turns are counted, not the working strokes'],[qm(x,qm(p.n,Q(2*p.k))),'each working stroke is counted twice, once for each side'],[qd(x,qm(p.n,Q(p.k))),'the work is divided by the strokes a second'],[qm(x,qm(p.n,Q(60*p.k))),'the turns a second are taken as turns a minute the wrong way']]));
/* stretch: counts of a crank meter's bridge to newton metres of turning push, zero taken off, times the scale */
T('15·meas2.gauge','15·meas2','counts','newton metres of turning push','the stretch technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>20000) return null; const k=pk([].concat(...[512,500,480,520].map(z=>[Q(1,40),Q(1,50),Q(1,20),Q(1,25)].map(s=>[z,s]))).filter(([z,s])=>q.v.p>z+40&&OK_r15meas2(qm(Q(q.v.p-z),s)))); return k?{z:k[0],s:k[1]}:null; },
  p=>'that is the reading of the stretch-gauge bridge in a bicycle’s crank; with the crank unloaded it reads '+p.z+', and calibration with known weights gave '+D_r15meas2(p.s)+' newton metres for each count: find the turning push on the crank',
  (p,x)=>qm(qa(x,Q(-p.z)),p.s),
  (p,x)=>V_r15meas2(qm(qa(x,Q(-p.z)),p.s),[[qm(x,p.s),'the zero is not taken off'],[qm(qa(x,Q(p.z)),p.s),'the zero is added, not taken off'],[qd(qa(x,Q(-p.z)),p.s),'the counts are divided by the scale'],[qa(x,Q(-p.z)),'the counts are left as the turning push']]));
/* brake-roller: newtons on the housing's sensor to kilonewtons of braking force, times the arm over the roller's radius */
T('15·meas2.brake','15·meas2','newtons','kilonewtons','the brake-roller technique',
  q=>{ if(F_r15meas2(q.v)>20000) return null; const c=pk([[Q(1,2),Q(1,10)],[Q(2,5),Q(1,10)],[Q(3,5),Q(1,10)],[Q(9,20),Q(3,20)],[Q(1,2),Q(1,8)]].filter(([a,r])=>OK_r15meas2(qd(qm(q.v,qd(a,r)),Q(1000))))); return c?{a:c[0],r:c[1]}:null; },
  p=>'that is the push on the force sensor under a brake roller’s motor housing, held by an arm '+D_r15meas2(p.a)+' m long, while the braked wheel drags on rollers '+D_r15meas2(p.r)+' m in radius: find the braking force at the wheel in kilonewtons',
  (p,x)=>qd(qm(x,qd(p.a,p.r)),Q(1000)),
  (p,x)=>V_r15meas2(qd(qm(x,qd(p.a,p.r)),Q(1000)),[[qd(x,Q(1000)),'the sensor’s force is taken as the braking force'],[qd(qm(x,qd(p.r,p.a)),Q(1000)),'the arm and the radius are swapped'],[qm(x,qd(p.a,p.r)),'the newtons are not turned into kilonewtons']]));
/* brake-roller: kilonewtons of total braking force to the brake efficiency, over the car's weight, as a percentage */
T('15·meas2.eff','15·meas2','kilonewtons','percent','the brake-roller technique',
  q=>{ if(F_r15meas2(q.v)>40) return null; const W=pk([10,12,14,15,16,20,25].filter(W=>F_r15meas2(q.v)<W&&OK_r15meas2(qd(qm(q.v,Q(100)),Q(W))))); return W?{W}:null; },
  p=>'that is the braking force of all a car’s wheels added together on brake rollers, and the car weighs '+p.W+' kN: find its brake efficiency, the force over the weight, as a percentage, to set against a pass mark of 50',
  (p,x)=>qd(qm(x,Q(100)),Q(p.W)),
  (p,x)=>V_r15meas2(qd(qm(x,Q(100)),Q(p.W)),[[qd(Q(100*p.W),x),'the weight is put over the force'],[qd(x,Q(p.W)),'the share is not made a percentage'],[qd(qm(x,Q(1000)),Q(p.W)),'the share is multiplied by 1,000, not 100']]));
/* wheel-power: newtons on the absorber's sensor to newtons at the roller's surface, times the arm over the radius */
T('15·meas2.tyre','15·meas2','newtons','newtons','the wheel-power technique',
  q=>{ if(F_r15meas2(q.v)>20000) return null; const c=pk([[Q(2,5),Q(1,4)],[Q(1,2),Q(1,4)],[Q(3,10),Q(1,5)],[Q(1,2),Q(1,5)],[Q(3,5),Q(2,5)]].filter(([a,r])=>OK_r15meas2(qm(q.v,qd(a,r))))); return c?{a:c[0],r:c[1]}:null; },
  p=>'that is the push on the force sensor under an absorber’s free housing, held by an arm '+D_r15meas2(p.a)+' m long, on a roller '+D_r15meas2(p.r)+' m in radius turned by a car’s driving wheels at a steady speed: find the force of the tyres at the roller’s surface in newtons',
  (p,x)=>qm(x,qd(p.a,p.r)),
  (p,x)=>V_r15meas2(qm(x,qd(p.a,p.r)),[[qm(x,qd(p.r,p.a)),'the arm and the radius are swapped'],[qm(x,qm(p.a,p.r)),'the arm and the radius are both multiplied'],[qm(x,p.a),'the radius is left out']]));
/* wheel-power: newtons at the roller's surface to watts at the wheels, times the surface speed */
T('15·meas2.wheel','15·meas2','newtons','watts','the wheel-power technique',
  q=>{ if(F_r15meas2(q.v)>20000) return null; const v=pk([20,25,30,15,10].filter(v=>OK_r15meas2(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the force of a car’s tyres on a test roller whose surface moves at the car’s road speed, '+p.v+' metres a second: find the power at the wheels in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r15meas2(qm(x,Q(p.v)),[[qm(x,Q(p.v*18,5)),'the speed is taken in kilometres an hour'],[qd(x,Q(p.v)),'the force is divided by the speed'],[qm(x,Q(p.v,4)),'the force is multiplied by the roller’s radius as well']]));
//@src
S('15·meas2.s_card','15·meas2','kilopascals','a pressure card’s mean pressure',()=>{ const n=pk([300,250,400,200,350,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the mean pressure off a steam engine’s pressure card at '+AT()+': '+n+' kilopascals.'}; });
S('15·meas2.s_loop','15·meas2','square millimetres','the loop on a pressure card',()=>{ const n=pk([1200,960,1500,1600,800,2400]), w=pk(WHO); return {v:Q(n),story:w+' adds up the strips of the loop an engine drew on its card at '+AT()+': '+n.toLocaleString('en-US')+' square millimetres.'}; });
S('15·meas2.s_crank','15·meas2','counts','a crank power meter',()=>{ const n=pk([1864,1512,2512,1112,912,1712]), w=pk(WHO); return {v:Q(n),story:w+' stands on the pedal of a bicycle with a crank power meter at '+AT()+', and its bridge reads '+n.toLocaleString('en-US')+' counts.'}; });
S('15·meas2.s_sensor','15·meas2','newtons','a force sensor on a roller test',()=>{ const n=pk([620,520,200,1125,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the force sensor of a roller test at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
