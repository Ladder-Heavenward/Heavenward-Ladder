/* 17·mech Why Does Riding Faster Take So Much More Push? (mechanical, rung 17). Techniques: units (matching the powers of kg, m, s),
   drag-cost (F = ½CρAv², drag times distance, top speed of a fall). Numbers only from the page: drag grows as the speed squared and the
   power as the cube (20 to 30 km/h, 1.5³); n quantities in k units leave n − k unit-free numbers (five in three leave two); a tenth-size
   model in the same air needs ten times the speed; air 1.2 kg/m³; C = 0.3, A = 2.2 m² for a car (C·A = 0.66), C·A = 0.5 m² for a body
   belly down; drag times 1,000 m is the energy a kilometre. Other speeds, scales and distances are cases.
   No link: the top speed of a fall, √(2mg/(CρA)), is a root that is not exact with the page's numbers; Re = ρvL/μ comes out in the
   hundreds of thousands for air (too big to show) and its μ values are not whole; the slow-flow law F = CμvL leaves C unknown.
   Already live, not repeated: 17·mech.drag (speed to drag by the square law), 17·mech.faster and 17·mech.front (fuel a km), sources
   17·mech.rider and 17·mech.van. */
//@nl
const W3_r17mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* units: drag goes as the speed squared, F = CρL²v² */
nl('17·mech.sq',{cite:'the units technique',mk:()=>({}),
  say:(p,x,nm)=>'matching units gives drag as C times the air’s density times the size squared times the speed squared; a body’s speed through still air is multiplied by '+nm+': give how many times the drag is multiplied',
  f:x=>qpos(x)&&x.q<=3&&x.p<=30?qm(x,x):null,
  w:x=>W3_r17mech(qm(x,x),[['the drag is taken to grow as the speed',x],['the power’s cube is used for the drag',qm(x,qm(x,x))],['the factor is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'F ∝ v²: '+qs(x)+'² = '+r});
/* units: power is force times speed, so it goes as the speed cubed */
nl('17·mech.cube',{cite:'the units technique',mk:()=>({}),
  say:(p,x,nm)=>'drag grows as the speed squared and the power to hold the speed is drag times speed; a body’s speed through still air is multiplied by '+nm+': give how many times the power is multiplied',
  f:x=>qpos(x)&&x.q<=2&&x.p<=9?qm(x,qm(x,x)):null,
  w:x=>W3_r17mech(qm(x,qm(x,x)),[['the power is taken to grow as the speed, “double the speed, double the power”',x],['the power is taken to grow as the drag, the speed squared',qm(x,x)],['the factor is tripled, not cubed',qm(x,Q(3))]]),
  ln:(x,p,r)=>'P = Fv ∝ v³: '+qs(x)+'³ = '+r});
/* units: n quantities sharing kilograms, metres and seconds leave n − 3 numbers with no unit */
nl('17·mech.free',{cite:'the units technique',mk:()=>({}),
  say:(p,x,nm)=>'a law ties together '+nm+' quantities whose units are all made of kilograms, metres and seconds, three units in all; give how many numbers with no unit the law can be written in',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=40?Q(n-3):null; },
  w:x=>W3_r17mech(Q(wh(x)-3),[['each quantity is taken as its own number with no unit',wh(x)],['the units are added to the quantities, not taken away',wh(x)+3],['the count of units is given',3],['one unit is forgotten',wh(x)-2]]),
  ln:(x,p,r)=>'n − k = '+qs(x)+' − 3 = '+r});
sd('17·mech.counts','17·mech','speed factors and counts of quantities',()=>pick([2,3,Q(3,2),Q(1,2),4,5,6,7,8]));
//@st
const OK_r17mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech=a=>a.p/a.q;
/* units: newtons of drag at one speed to newtons at k times the speed, F ∝ v² */
T('17·mech.push','17·mech','newtons','newtons','the units technique',
  q=>{ const k=pk([Q(2),Q(3),Q(3,2),Q(1,2)].filter(k=>F_r17mech(q.v)<=20000&&OK_r17mech(qm(q.v,qm(k,k)),'newtons')&&V_r17mech(qm(q.v,qm(k,k)),'newtons',[[qm(q.v,k),''],[qm(q.v,qm(k,qm(k,k))),''],[qm(q.v,qm(k,Q(2))),''],[qd(q.v,qm(k,k)),'']]).length>=3)); return k?{k}:null; },
  p=>'that is the push of still air on a body at one speed; matching units gives drag as C times the air’s density times the size squared times the speed squared, and the speed is multiplied by '+qs(p.k)+': find the drag then, in newtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r17mech(qm(x,qm(p.k,p.k)),'newtons',[[qm(x,p.k),'the drag is taken to grow as the speed'],[qm(x,qm(p.k,qm(p.k,p.k))),'the cube, which belongs to the power, is used'],[qm(x,qm(p.k,Q(2))),'the factor is doubled, not squared'],[qd(x,qm(p.k,p.k)),'the square is divided, not multiplied']]));
/* drag-cost: newtons of drag at a steady speed to the watts that hold it, P = Fv */
T('17·mech.power','17·mech','newtons','watts','the drag-cost technique',
  q=>{ const v=pk([5,6,8,10,12,15].filter(v=>F_r17mech(q.v)<=5000&&OK_r17mech(qm(q.v,Q(v)),'watts')&&V_r17mech(qm(q.v,Q(v)),'watts',[[qm(q.v,Q(v*v)),''],[qd(q.v,Q(v)),''],[qm(q.v,Q(v*18,5)),'']]).length>=3)); return v?{v}:null; },
  p=>'that is the drag on a body held at a steady '+p.v+' metres a second ('+(p.v*18/5)+' km/h), and the power that holds it is force times speed: find that power, in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r17mech(qm(x,Q(p.v)),'watts',[[qm(x,Q(p.v*p.v)),'the speed is squared again, as if the drag law were used twice'],[qd(x,Q(p.v)),'the force is divided by the speed'],[qm(x,Q(p.v*18,5)),'the speed in kilometres an hour is used']]));
/* drag-cost: metres a second to newtons, F = ½CρAv² with air at 1.2 kg/m³ */
T('17·mech.half','17·mech','metres a second','newtons','the drag-cost technique',
  (q,c)=>{ const C=pk([[Q(33,50),'a car whose C is 0.3 and whose front is 2.2 m²'],[Q(1,2),'a falling body belly down, whose C times front area is 0.5 m²'],[Q(3,10),'a crouched cyclist whose C times front area is 0.3 m²']].filter(([a])=>F_r17mech(q.v)<=60&&OK_r17mech(qm(qm(q.v,q.v),qm(a,Q(3,5))),'newtons')&&V_r17mech(qm(qm(q.v,q.v),qm(a,Q(3,5))),'newtons',[[qm(qm(q.v,q.v),qm(a,Q(6,5))),''],[qm(q.v,qm(a,Q(3,5))),''],[qm(qm(q.v,q.v),qm(a,Q(1,2))),'']]).length>=3)); return C?{a:C[0],s:C[1]}:null; },
  p=>'that is the speed through air of 1.2 kg/m³ of '+p.s+'; drag is half of C times the density times the front area times the speed squared: find the drag, in newtons',
  (p,x)=>qm(qm(x,x),qm(p.a,Q(3,5))),
  (p,x)=>V_r17mech(qm(qm(x,x),qm(p.a,Q(3,5))),'newtons',[[qm(qm(x,x),qm(p.a,Q(6,5))),'the half is left out'],[qm(x,qm(p.a,Q(3,5))),'the speed is not squared'],[qm(qm(x,x),qm(p.a,Q(1,2))),'the air’s density is left out']]));
/* drag-cost: newtons of drag to the kilojoules it takes over d kilometres */
T('17·mech.dist','17·mech','newtons','kilojoules','the drag-cost technique',
  q=>{ const d=pk([2,5,10,20,50,100].filter(d=>F_r17mech(q.v)<=2000&&OK_r17mech(qm(q.v,Q(d)),'kilojoules')&&qf(qm(q.v,Q(d)))<=99999&&V_r17mech(qm(q.v,Q(d)),'kilojoules',[[qd(q.v,Q(d)),''],[qm(q.v,Q(d,1000)),''],[qm(q.v,Q(d*d)),'']]).length>=3)); return d?{d}:null; },
  p=>'that is the drag on a car at a steady highway speed; drag times distance is the energy the drag takes, a newton over a metre being a joule, and the car goes '+p.d+' km: find that energy, in kilojoules',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r17mech(qm(x,Q(p.d)),'kilojoules',[[qd(x,Q(p.d)),'the drag is divided by the distance'],[qm(x,Q(p.d,1000)),'the kilometres are turned to metres the wrong way'],[qm(x,Q(p.d*p.d)),'the distance is squared, as the speed is in the drag']]));
/* units: metres a second of a full-size body to the speed of a model 1/k its size in the same air, same Re */
T('17·mech.model','17·mech','metres a second','metres a second','the units technique',
  q=>{ const k=pk([2,4,5,10].filter(k=>F_r17mech(q.v)<=40&&OK_r17mech(qm(q.v,Q(k)),'metres a second'))); return k?{k}:null; },
  p=>'that is the speed of a full-size body; a model a '+(p.k===2?'half':p.k===4?'quarter':p.k===5?'fifth':'tenth')+' of its size, tested in the same air, tells the truth about it only when its Re, density times speed times size over thickness, is the same: find the model’s speed, in metres a second',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17mech(qm(x,Q(p.k)),'metres a second',[[qd(x,Q(p.k)),'the model is run slower, as if a small thing should go slowly'],[qm(x,Q(p.k*p.k)),'the scale is squared'],[qa(x,Q(p.k)),'the scale is added to the speed']]));
//@src
S('17·mech.s_tunnel','17·mech','newtons','a model on a wind-tunnel balance',()=>{ const n=pk([12,20,24,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the drag on a model car from a wind-tunnel balance at '+AT()+': '+n+' newtons.'}; });
