/* 17·meas7 How Do You Take a Temperature From Across a Room? (measuring instruments, rung 17). Techniques: total-glow, red-match,
   shine, camera, colour, warmth-contrast. Numbers only from the page: the pile's voltage grows as the fourth power of the temperature
   (twice the voltage, 2^(1/4) times the temperature); a glow share ε makes the reading low by the fourth root of ε; distance to spot 12
   (1.2 m gives 10 cm); a camera pixel sees 1.4 mm for each metre, and a spot needs three pixels across. Glow shares that are fourth
   powers (0.0625, 0.1296, 0.4096, 0.6561), voltage ratios and other distance-to-spot figures are cases.
   No link: the red-match correction 1/T = 1/T_b + (λ/c₂) ln ε, the two-colour law T = 1599/(0.527 − ln R) and the shine and camera
   averages (fourth roots of sums of fourth powers of temperatures) never come out exact; the warmth contrast σ(T₁⁴ − T₂⁴) gives
   amounts with far more figures than a card can show. */
//@nl
const W3_r17meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r17meas7=(n,k)=>{ if(!(n>0)) return null; const r=Math.round(Math.pow(n,1/k)); return Math.pow(r,k)===n?r:null; };
const QR_r17meas7=(x,k)=>{ if(!x||!(x.p>0)) return null; const a=R_r17meas7(x.p,k), b=R_r17meas7(x.q,k); return a&&b?Q(a,b):null; };
/* total-glow: the pile's voltage over its voltage at a known temperature is the fourth power of the temperature ratio */
nl('17·meas7.fourth',{cite:'the total-glow technique',mk:()=>({}),
  say:(p,x,nm)=>'a total-glow pile aimed into a hole in a kiln gives '+nm+' times the voltage it gave at a known temperature; the voltage grows as the fourth power of the temperature, so give the temperature as a multiple of the known one',
  f:x=>{ const r=QR_r17meas7(x,4); return r&&!qe(r,Q(1))?r:null; },
  w:x=>W3_r17meas7(QR_r17meas7(x,4),[['the temperature is taken to grow in step with the voltage',x],['the square root is taken, not the fourth root',QR_r17meas7(x,2)],['the voltage ratio is divided by four',qm(x,Q(1,4))],['the fourth root is halved again into an eighth',QR_r17meas7(x,8)],['the ratio is halved, as if the voltage went as the square',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'the fourth root of '+qs(x)+' = '+r});
sd('17·meas7.ratios','17·meas7','voltage ratios',()=>pick([16,81,Q(81,16),Q(16,81),256,Q(1,16),Q(625,16)]));
//@st
const OK_r17meas7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* total-glow: a reading taken as for a perfect glower to the true temperature, over the fourth root of the glow share */
T('17·meas7.share','17·meas7','kelvin','kelvin','the total-glow technique',
  (q,c)=>{ const C=pk([['0.0625','1/2',Q(1,2)],['0.1296','3/5',Q(3,5)],['0.4096','4/5',Q(4,5)],['0.6561','9/10',Q(9,10)]].filter(([e,s,r])=>qf(q.v)>=200&&qf(q.v)<=3000&&qd(q.v,r).q===1&&OK_r17meas7(qd(q.v,r),'kelvin'))); return C?{e:C[0],s:C[1],r:C[2]}:null; },
  p=>'that is what a total-glow instrument set for a perfect glower reads on a surface whose glow share is '+p.e+', which is '+p.s+' to the fourth power; the pile sees that share of the full glow, so the reading is low by the fourth root of the share: find the surface’s true temperature, in kelvin',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r17meas7(qd(x,p.r),'kelvin',[[qd(x,qm(qm(p.r,p.r),qm(p.r,p.r))),'the reading is divided by the glow share itself'],[qm(x,p.r),'the reading is multiplied by the fourth root, not divided'],[qd(x,qm(p.r,p.r)),'the square root of the glow share is used'],[x,'the reading is taken as true']]));
/* shine: the distance to a surface to the width of the patch an infrared thermometer sees, distance over the distance to spot */
T('17·meas7.spot','17·meas7','metres','millimetres','the shine technique',
  (q,c)=>{ const R=pk([12,8,10,30,50].filter(R=>qf(q.v)<=20&&OK_r17meas7(qm(q.v,Q(1000,R)),'millimetres'))); return R?{R}:null; },
  p=>'that is the distance from a hand infrared thermometer to a pipe; its distance to spot is '+p.R+', the distance over the width of the patch it sees: find the width of the patch, in millimetres, which must fit inside the pipe',
  (p,x)=>qm(x,Q(1000,p.R)),
  (p,x)=>V_r17meas7(qm(x,Q(1000,p.R)),'millimetres',[[qm(x,Q(1000*p.R)),'the distance is multiplied by the distance to spot, not divided'],[qm(x,Q(500,p.R)),'half the width is taken, as if it were the patch’s radius'],[qm(x,Q(1000)),'the distance to spot is left out'],[qm(x,Q(100,p.R)),'the metres are turned into tenths of a metre, not millimetres']]));
/* camera: the distance to a scene to the narrowest spot a thermal camera can read, three pixels of 1.4 mm for each metre */
T('17·meas7.pixel','17·meas7','metres','millimetres','the camera technique',
  (q,c)=>qf(q.v)<=50&&OK_r17meas7(qm(q.v,Q(21,5)),'millimetres')?{}:null,
  ()=>'that is the distance from a thermal camera to a switchboard; each of its pixels sees a square 1.4 mm across for each metre of distance, and a temperature is read only from a spot at least three pixels across: find the narrowest spot it can read, in millimetres',
  (p,x)=>qm(x,Q(21,5)),
  (p,x)=>V_r17meas7(qm(x,Q(21,5)),'millimetres',[[qm(x,Q(7,5)),'one pixel is taken as enough'],[qm(x,Q(42)),'the 1.4 mm is read as 14 mm'],[qm(x,Q(7,15)),'the pixel is divided by three, not multiplied'],[qm(x,Q(14,5)),'two pixels are taken as enough']]));
//@src
S('17·meas7.s_glow','17·meas7','kelvin','a glow reading of a glazed pot',()=>{ const n=pk([900,1080,720,1000,800,960]), w=pk(WHO); return {v:Q(n),story:w+' aims a total-glow instrument, set for a perfect glower, at a pot in a kiln at '+AT()+': it reads '+n.toLocaleString('en-US')+' K.'}; });
S('17·meas7.s_dist','17·meas7','metres','a distance to a hot joint',()=>{ const C=pk([['1.2',Q(6,5)],['2',Q(2)],['3',Q(3)],['0.6',Q(3,5)],['1.5',Q(3,2)]]), w=pk(WHO); return {v:C[1],story:w+' checks a joint in a switchboard from '+C[0]+' metres away at '+AT()+'.'}; });
