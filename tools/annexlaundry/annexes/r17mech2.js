/* 17·mech2 How Can a Model Tell You How Hard a Ship Pushes Through Water? (mechanical, rung 17). Techniques: Froude (same v/√(gL)),
   scaling (model speed over the root of the scale, wave push times the scale cubed), the clash (friction needs the same vL, so 25 times
   the speed), square-root layer (δ ≈ 5√(νx/U)), tank-to-ship (C_F = 0.075/(log₁₀Re − 2)², towing power R·V, engine = towing power over
   the share passed on). Numbers only from the page: a 100 m ship and a 4 m model, scale 25, 10 m/s ship and 2 m/s model, 25³ = 15,625;
   friction: model at 25 v; layer four times as far is twice as thick; C_F at Re = 10⁷ is 0.075/25; R = 1,000 kN at 10 m/s gives 10 MW;
   propeller and hull pass on about 0.65. Scales that are perfect squares keep the roots exact; other shares (2/3, 3/4, 4/5) are cases.
   No link: the hull speed v/√(gL) ≈ 0.40 comes from √(1/2π), never exact; the Froude split itself is a plan of steps, linked through
   its pieces (scale, friction speed, towing power). Already live, not repeated: 17·mech2.model (the model's towing speed) and the
   source 17·mech2.ship (its unit, metres a second of ship speed, feeds 17·mech2.rub). */
//@nl
const W3_r17mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* scaling: a ship s times its model's length pushes s³ times as hard on its waves */
nl('17·mech2.cube',{cite:'the Froude technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship is '+nm+' times as long as its model, and the model is towed at the same v/√(gL), so the speed squared grows as the length; the wave push goes as ρv²L²: give how many times the model’s wave push the ship’s is',
  f:x=>{ const s=wh(x); return s&&s>=2&&s<=9?Q(s*s*s):null; },
  w:x=>{ const s=wh(x); return W3_r17mech2(Q(s*s*s),[['the speed is taken as the same, so only L² is counted',s*s],['the push is scaled as the length',s],['the scale is tripled, not cubed',3*s]]); },
  ln:(x,p,r)=>'R ∝ L · L² = L³: '+qs(x)+'³ = '+r});
/* tank-to-ship: the engine gives the towing power over the share the propeller and hull pass on */
nl('17·mech2.engine',{cite:'the tank-to-ship technique',mk:()=>({e:pick([Q(13,20),Q(2,3),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'towing a ship at its service speed takes '+nm+' megawatts, and the propeller and hull pass on '+qs(p.e)+' of the engine’s power to the tow: give the engine power the ship needs, in megawatts',
  f:(x,p)=>{ if(!qpos(x)||x.p>400) return null; const r=qd(x,p.e); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17mech2(qd(x,p.e),[['the towing power is multiplied by the share, not divided',qm(x,p.e)],['the towing power is taken as the engine’s',x],['the share lost is added to the towing power once',qa(x,qm(x,qa(Q(1),qn(p.e))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.e)+' = '+r});
/* tank-to-ship: the standard friction line, C_F = 0.075/(log₁₀Re − 2)², in thousandths, for Re a power of ten */
nl('17·mech2.line',{cite:'the tank-to-ship technique',mk:()=>({}),
  say:(p,x,nm)=>'a hull’s Re is 10 to the power '+nm+', and the line the tanks agree on gives its rub figure as 0.075 over the square of (log₁₀ Re − 2): give that figure in thousandths',
  f:x=>{ const n=wh(x); if(!n||n<3||n>12) return null; const r=Q(75,(n-2)*(n-2)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>{ const n=wh(x); return W3_r17mech2(Q(75,(n-2)*(n-2)),[['the square is forgotten',Q(75,n-2)],['the 2 is not taken off the log',Q(75,n*n)],['Re’s log is taken as the power plus 1',Q(75,(n-1)*(n-1))],['the square is spread over each part, n² − 4',Q(75,n*n-4)]]); },
  ln:(x,p,r)=>'log₁₀ Re = '+qs(x)+': 75 ÷ ('+qs(x)+' − 2)² = '+r});
sd('17·mech2.sizes','17·mech2','scales, powers of ten and towing powers',()=>pick([2,3,4,5,7,8,12,10,6,9]));
//@st
const OK_r17mech2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech2=a=>a.p/a.q;
/* the Froude model speed itself is the live web's 17·mech2.model */
const NM_r17mech2={4:'a quarter',9:'a ninth',16:'a sixteenth',25:'a twenty-fifth',36:'a thirty-sixth',100:'a hundredth'};
/* Froude: newtons of wave push on a model to the ship's, times the scale cubed */
T('17·mech2.scale','17·mech2','newtons','newtons','the Froude technique',
  q=>{ const s=pk([4,5,10,20,25].filter(s=>OK_r17mech2(qm(q.v,Q(s*s*s)),'newtons')&&V_r17mech2(qm(q.v,Q(s*s*s)),'newtons',[[qm(q.v,Q(s*s)),''],[qm(q.v,Q(s)),''],[qm(q.v,Q(3*s)),'']]).length>=3)); return s&&F_r17mech2(q.v)<=500?{s}:null; },
  p=>'that is the wave push on a model towed at the matching v/√(gL), and the ship is '+p.s+' times the model’s length, so its speed squared is '+p.s+' times the model’s too: find the ship’s wave push, in newtons',
  (p,x)=>qm(x,Q(p.s*p.s*p.s)),
  (p,x)=>V_r17mech2(qm(x,Q(p.s*p.s*p.s)),'newtons',[[qm(x,Q(p.s*p.s)),'the push is scaled by the square of the size, forgetting that v² grows with L'],[qm(x,Q(p.s)),'the push is scaled as the length'],[qm(x,Q(3*p.s)),'the scale is tripled, not cubed']]));
/* tank-to-ship: newtons of resistance to the watts it takes to tow at V, power is force times speed */
T('17·mech2.tow','17·mech2','newtons','watts','the tank-to-ship technique',
  q=>{ const v=pk([2,4,5,8,10,12].filter(v=>OK_r17mech2(qm(q.v,Q(v)),'watts')&&V_r17mech2(qm(q.v,Q(v)),'watts',[[qm(q.v,Q(v*v)),''],[qd(q.v,Q(v)),''],[qa(q.v,Q(v)),'']]).length>=3)); return v?{v}:null; },
  p=>'that is the whole resistance of a hull, rub and waves together, towed at a steady '+p.v+' metres a second; the power to tow it is force times speed: find that power, in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r17mech2(qm(x,Q(p.v)),'watts',[[qm(x,Q(p.v*p.v)),'the speed is squared, as in the push'],[qd(x,Q(p.v)),'the force is divided by the speed'],[qa(x,Q(p.v)),'the speed is added to the force']]));
/* the clash: metres a second of a ship to the speed a model 1/s its length needs for the same rub, same vL in the same water */
T('17·mech2.rub','17·mech2','metres a second of ship speed','metres a second','the Froude technique',
  q=>{ const s=pk([4,9,16,25].filter(s=>F_r17mech2(q.v)<=20&&OK_r17mech2(qm(q.v,Q(s)),'metres a second')&&V_r17mech2(qm(q.v,Q(s)),'metres a second',[[qd(q.v,Q(Math.sqrt(s))),''],[qd(q.v,Q(s)),''],[q.v,'']]).length>=3)); return s?{s,r:Math.sqrt(s)}:null; },
  p=>'that is the speed of a ship, and a model '+NM_r17mech2[p.s]+' of its length in the same water copies the rub along its hull only at the same speed times length over stickiness: find the speed it would need, in metres a second',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r17mech2(qm(x,Q(p.s)),'metres a second',[[qd(x,Q(p.r)),'the wave rule, v over the root of the scale, is used for the rub'],[qd(x,Q(p.s)),'the model is run slower by the scale'],[x,'the model is run at the ship’s own speed']]));
/* square-root layer: millimetres of slowed layer to its thickness farther along or at a higher speed, δ ∝ √(x/U) */
T('17·mech2.layer','17·mech2','millimetres','millimetres','the square-root layer technique',
  q=>{ const C=pk([['four times as far from the bow, at the same speed',Q(2)],['nine times as far from the bow, at the same speed',Q(3)],['at the same place on a hull going four times as fast',Q(1,2)],['at the same place on a hull going nine times as fast',Q(1,3)]].filter(([s,k])=>F_r17mech2(q.v)<=200&&OK_r17mech2(qm(q.v,k),'millimetres')&&V_r17mech2(qm(q.v,k),'millimetres',[[qm(q.v,qm(k,k)),''],[qd(q.v,k),''],[qm(q.v,qm(k,Q(2))),'']]).length>=3)); return C?{s:C[0],k:C[1]}:null; },
  p=>'that is the thickness of the slowed layer of water at one place along a smooth hull, which goes as the root of stickiness times distance from the bow over speed; find its thickness '+p.s+', in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17mech2(qm(x,p.k),'millimetres',[[qm(x,qm(p.k,p.k)),'the layer is taken to grow in step with the distance over the speed, not its root'],[qd(x,p.k),'the distance and the speed are swapped in the root'],[qm(x,qm(p.k,Q(2))),'the root is taken as half']]));
//@src
S('17·mech2.s_model','17·mech2','newtons','a model in a towing tank',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' tows a wooden hull model down a long tank at '+AT()+' and reads its wave push: '+n+' newtons.'}; });
