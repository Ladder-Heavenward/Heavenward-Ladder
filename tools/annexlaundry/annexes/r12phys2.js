/* 12·phys2 How Do You Weigh a Liquid, or Weigh Truly? (physics, rung 12). Techniques: trial-movement, sharing-bar, false-arm,
   air-lift, equal-volume, depth-float, shaking-pan, bent-light, side-light, shrinking-gas, moving-bubble. Numbers only from the page:
   a bar splits its pull in the reverse ratio of its arms (a third and two thirds); 2.25 and 2.56 kg give √(2.25 × 2.56) = 2.4 kg;
   air 1.2 g a litre, brass 8 g/mL, water 1 g/mL; milk's water ratio 1.03; a float of 20 g in liquids of 1.00 to 1.30; T² = 0.04 + 0.1 m
   for the pan on its spring; a 20-unit standard reading 0.40, a sample 0.05; oxygen 21 in every 100; a bore of 1 mm², a mL 1,000 mm³.
   Other arms, densities, water ratios, bores and standards are made-up cases, said as such.
   No link: trial-movement (it shows a pan balance reads the same wherever the load sits: W = P, an identity, not a change of amount);
   bent-light (the edge is read off a scale marked by its maker; nothing is computed). */
//@nl
const W3_r12phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* side-light: a slightly cloudy sample's reading, in hundredths, scaled against one standard suspension */
nl('12·phys2.cloud',{cite:'the side-light technique',mk:()=>({s:pick([10,20,40]),r:pick([40,50,80])}),
  say:(p,x,nm)=>'a slightly cloudy water sample reads '+nm+' hundredths on a side-light sensor, and a standard of '+p.s+' cloudiness units reads '+p.r+' hundredths; give the sample’s cloudiness in units',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.r))) return null; const v=qd(qm(x,Q(p.s)),Q(p.r)); return v.p<=999&&v.q<=12?v:null; },
  w:(x,p)=>W3_r12phys2(qd(qm(x,Q(p.s)),Q(p.r)),[['the ratio of the readings is turned over',qd(qm(Q(p.r),Q(p.s)),x)],['the sample’s reading is taken as its units',x],['the standard’s units are given for the sample',Q(p.s)]]),
  ln:(x,p,r)=>p.s+' × '+qs(x)+' ÷ '+p.r+' = '+r});
sd('12·phys2.readings','12·phys2','sensor readings in hundredths',()=>pick([2,4,5,6,8,10,12,15,16,20,24,30]));
//@st
const OK_r12phys2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12phys2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12phys2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r12phys2=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* sharing-bar: the pull at a bar's pivot to the pull at its nearer end, in the reverse ratio of the arms */
T('12·phys2.bar','12·phys2','newtons','newtons','the sharing-bar technique',
  q=>{ const c=pk([[1,2],[1,3],[2,3],[1,4],[3,5]].filter(([a,b])=>OK_r12phys2(qm(q.v,Q(b,a+b)),'newtons'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the pull on a sharing bar at its pivot; one end sits '+p.a+' m from the pivot and the other '+p.b+' m (a made-up case), and the bar splits its pull in the reverse ratio of those distances: find the pull at the nearer end, in newtons',
  (p,x)=>qm(x,Q(p.b,p.a+p.b)),
  (p,x)=>V_r12phys2(qm(x,Q(p.b,p.a+p.b)),'newtons',[[qm(x,Q(p.a,p.a+p.b)),'the pull is split in the ratio of the distances, not the reverse'],[qm(x,Q(1,2)),'the two ends are taken to share it equally'],[qm(x,Q(p.b,p.a)),'the far arm is set over the near arm, not over both']]));
/* false-arm: a load read in one pan to its true mass, the middle by multiplying of the two readings (q,c: a root) */
T('12·phys2.arms','12·phys2','kilograms','kilograms','the false-arm technique',
  (q,c)=>{ const r=pk([Q(16,15),Q(10,9),Q(9,8),Q(6,5),Q(5,4),Q(21,20)].filter(r=>OK_r12phys2(qm(q.v,r),'kilograms')&&OK_r12phys2(qm(q.v,qm(r,r)),'kilograms')&&String(DS_r12phys2(qm(q.v,qm(r,r)))).replace(/[^0-9]/g,'').replace(/^0+/,'').length<=5)); return r&&qf(q.v)<=500?{r,y:qm(q.v,qm(r,r))}:null; },
  p=>'that is what a load balances in the right pan of a balance whose arms may be unequal; moved to the other pan it needs '+DS_r12phys2(p.y)+' kg, and the true mass is the middle by multiplying of the two: find it in kilograms',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r12phys2(qm(x,p.r),'kilograms',[[qd(qa(x,p.y),Q(2)),'the plain average of the two readings is taken'],[x,'the first reading is trusted'],[p.y,'the second reading is trusted']]));
/* air-lift: a load's balance reading to the air's correction, 1.2 g a litre times (its volume less the brass weights' volume) */
T('12·phys2.air','12·phys2','grams','grams','the air-lift technique',
  q=>{ const c=pk([[Q(1),'water'],[Q(4,5),'an oil of 0.8 g/mL'],[Q(2),'a stone of 2 g/mL'],[Q(4),'a metal of 4 g/mL']].filter(([d])=>OK_r12phys2(qm(q.v,qm(Q(3,2500),qa(qi(d),Q(-1,8)))),'grams'))); return c?{d:c[0],w:c[1]}:null; },
  p=>'that is what '+p.w+' reads against brass weights of 8 g/mL; the air, 1.2 g a litre, lifts each side by its own volume, so the true mass is the reading plus the air’s density times the body’s volume less the weights’ volume: find that correction in grams',
  (p,x)=>qm(x,qm(Q(3,2500),qa(qi(p.d),Q(-1,8)))),
  (p,x)=>V_r12phys2(qm(x,qm(Q(3,2500),qa(qi(p.d),Q(-1,8)))),'grams',[[qm(x,qm(Q(3,2500),qi(p.d))),'the air’s lift on the weights is left out'],[qm(x,Q(3,20000)),'only the weights’ lift is counted'],[qm(x,qm(Q(6,5),qa(qi(p.d),Q(-1,8)))),'1.2 g a litre is taken as 1.2 g a millilitre']]));
/* equal-volume: a bottle's volume to the mass of a liquid filling it, × the liquid's water ratio */
T('12·phys2.bottle','12·phys2','millilitres','grams','the equal-volume technique',
  q=>{ const c=pk([[Q(103,100),'milk','1.03'],[Q(13,10),'a syrup','1.3'],[Q(9,10),'an oil','0.9'],[Q(6,5),'a brine','1.2']].filter(([r])=>OK_r12phys2(qm(q.v,r),'grams'))); return c&&qf(q.v)<=5000?{r:c[0],w:c[1],s:c[2]}:null; },
  p=>'that is the volume of a bottle whose pierced stopper makes it hold the same each time; it is filled with '+p.w+' whose water ratio is '+p.s+(p.w==='milk'?'':' (a made-up case)')+', and a millilitre of water is a gram: find the mass of '+p.w+' it holds, in grams',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r12phys2(qm(x,p.r),'grams',[[x,'the liquid is weighed as if it were water'],[qd(x,p.r),'the volume is divided by the water ratio'],[qm(x,qa(p.r,Q(-1))),'only the difference from water is counted']]));
/* depth-float: a float's mass to the volume below its line, ÷ the liquid's density */
T('12·phys2.float','12·phys2','grams','millilitres','the depth-float technique',
  q=>{ const d=pk([Q(1),Q(6,5),Q(5,4),Q(13,10),Q(11,10),Q(4,5)].filter(d=>qf(q.v)<=1000&&OK_r12phys2(qd(q.v,d),'millilitres'))); return d?{d}:null; },
  p=>'that is the mass of a depth float in a liquid of '+DS_r12phys2(p.d)+' g/mL; it sinks until it pushes aside its own mass of liquid: find the volume below the line, in millilitres',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r12phys2(qd(x,p.d),'millilitres',[[qm(x,p.d),'the mass is multiplied by the density'],[x,'the liquid is taken as water'],[qm(x,qa(Q(2),qn(p.d))),'the density’s gap from water is taken off the volume as a share']]));
/* shaking-pan: the time of one swing to the mass on the pan, run back along T² = 0.04 + 0.1 m (q,c: a square) */
T('12·phys2.swing','12·phys2','seconds','kilograms','the shaking-pan technique',
  (q,c)=>{ const m=qa(qm(qm(q.v,q.v),Q(10)),Q(-2,5)); return qf(q.v)>0.2&&qf(q.v)<=3&&OK_r12phys2(m,'kilograms')?{}:null; },
  ()=>'that is the time of one swing of a pan clamped on a flat steel spring; two known masses fixed its line, the square of the time being 0.04 plus 0.1 times the mass in kilograms: find the mass on the pan, in kilograms',
  (p,x)=>qa(qm(qm(x,x),Q(10)),Q(-2,5)),
  (p,x)=>V_r12phys2(qa(qm(qm(x,x),Q(10)),Q(-2,5)),'kilograms',[[qm(qm(x,x),Q(10)),'the empty pan’s 0.04 is not taken off'],[qa(qm(x,Q(10)),Q(-2,5)),'the time is not squared'],[qm(qa(qm(x,x),Q(-1,25)),Q(1,10)),'the 0.1 is multiplied in, not divided out']]));
/* shrinking-gas: the air trapped in a tube to the oxygen that rusting takes out, 21 in every 100 */
T('12·phys2.oxygen','12·phys2','millilitres','millilitres','the shrinking-gas technique',
  q=>qf(q.v)<=5000&&OK_r12phys2(qm(q.v,Q(21,100)),'millilitres')?{}:null,
  ()=>'that is the air trapped at the top of a tube over damp iron wool, levelled to the room’s pressure; air is 21 parts oxygen in every 100, and the rust takes it all: find the volume the water climbs, levelled again, in millilitres',
  (p,x)=>qm(x,Q(21,100)),
  (p,x)=>V_r12phys2(qm(x,Q(21,100)),'millilitres',[[qm(x,Q(79,100)),'the gas left is given, not the gas taken'],[qm(x,Q(21,79)),'the oxygen is set over what is left, not over the whole'],[qm(x,Q(21,10)),'21 in every 100 is read as 21 in every 10']]));
/* moving-bubble: a bubble's travel along a fine tube to the water drawn, travel × bore (a millilitre is 1,000 mm³) */
T('12·phys2.bubble','12·phys2','millimetres','millilitres','the moving-bubble technique',
  q=>{ const b=pk([1,2,4,5].filter(b=>OK_r12phys2(qm(q.v,Q(b,1000)),'millilitres'))); return b?{b}:null; },
  p=>'that is how far a bubble creeps along a fine tube of '+p.b+' mm² bore as a leafy shoot draws water; a millilitre is 1,000 mm³: find the water drawn, in millilitres',
  (p,x)=>qm(x,Q(p.b,1000)),
  (p,x)=>V_r12phys2(qm(x,Q(p.b,1000)),'millilitres',[[qm(x,Q(p.b)),'the cubic millimetres are taken as millilitres'],[qm(x,Q(1,1000)),'the bore is left out'],[qm(x,Q(p.b,100)),'a millilitre is taken as 100 mm³']]));
//@src
S('12·phys2.s_flask','12·phys2','grams','water weighed in a flask',()=>{ const n=pk([500,1000,2000,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the water filling a flask against brass weights at '+AT()+': the balance says '+n.toLocaleString('en-US')+' g.'}; });
S('12·phys2.s_bottle','12·phys2','millilitres','a density bottle',()=>{ const n=pk([25,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' fills a small glass bottle with water at '+AT()+' and finds it holds '+n+' mL.'}; });
