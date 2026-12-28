/* 17·phys9 How Does Air Change With Height? (earth and weather, rung 17). Techniques: dry-rate, cloud-base, cloudy-rate, far-side,
   ice-pull, echo-to-rain, float-height. Numbers only from the page: dry rate g/c_p about 9.8 K a kilometre (Mars about 4.6);
   the dew point falls about 1.7 K a kilometre, so the gap closes at about 8 K a kilometre, 125 m for each degree of gap;
   cloudy rate 4.3 K a kilometre at 20 °C, 6.5 at 0 °C, 8.6 at −20 °C (about 6 as a middle figure); far-side gain about 2.5 K
   for each gram a kilogram rained out (3.6 g/kg gives 9 K); the echo adds the sixth power of each drop's width, the water the third.
   No link: ice-pull (the curves over water and ice are exponentials, never exact), the echo's power law in rain rate (R to the 1.47),
   and float-height (a log of a density ratio and the 0.862 lift share, never exact). */
//@nl
const W3_r17phys9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* far-side: grams of water a kilogram rained out to the warming back at the start height, L Δw / c_p, about 2.5 K a g/kg */
nl('17·phys9.foehn',{cite:'the far-side technique',mk:()=>({}),
  say:(p,x,nm)=>'air carried over a ridge rains out '+nm+' grams of water from each kilogram on the near side and comes down the far side at the dry rate; back at its starting height it is warmer by L times the water lost over c_p, about 2.5 K for each gram a kilogram: give the gain in kelvin',
  f:x=>qpos(x)&&qlt(x,Q(20))?qm(x,Q(5,2)):null,
  w:x=>W3_r17phys9(qm(x,Q(5,2)),[['each gram a kilogram is taken as one kelvin',x],['the water is divided by 2.5 instead of multiplied',qd(x,Q(5,2))],['the heat is counted twice, once going up and once coming down',qm(x,Q(5))],['the 2.5 is taken as a quarter',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'gain = L Δw / c_p ≈ 2.5 × '+qs(x)+' = '+r});
/* echo-to-rain: a drop k times as wide echoes k⁶ times as strongly, but holds only k³ times the water */
nl('17·phys9.echo',{cite:'the echo-to-rain technique',mk:()=>({}),
  say:(p,x,nm)=>'a radar echo adds the sixth power of each drop’s width; one raindrop is '+nm+' times as wide as another: give how many times as strong its echo is',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=3?Q(Math.pow(k,6)):null; },
  w:x=>{ const k=wh(x); return W3_r17phys9(Q(Math.pow(k,6)),[['the third power is used, which counts the water, not the echo',Math.pow(k,3)],['the width is multiplied by six instead of raised to the sixth power',6*k],['the echo is taken to go as the drop’s face, the square of its width',k*k]]); },
  ln:(x,p,r)=>'echo goes as width⁶: '+qs(x)+'⁶ = '+r});
/* echo-to-rain: the same drop holds k³ times the water, so the echo outruns the water */
nl('17·phys9.drops',{cite:'the echo-to-rain technique',mk:()=>({}),
  say:(p,x,nm)=>'one raindrop is '+nm+' times as wide as another; its echo grows as the sixth power of the width and its water as the third: give how many of the smaller drops hold as much water as the large one',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(k*k*k):null; },
  w:x=>{ const k=wh(x); return W3_r17phys9(Q(k*k*k),[['the sixth power is used, which counts the echo, not the water',Math.pow(k,6)],['the width is taken as the water',k],['the drop’s face, the square, is used',k*k],['the width is multiplied by three instead of cubed',3*k]]); },
  ln:(x,p,r)=>'water goes as width³: '+qs(x)+'³ = '+r});
sd('17·phys9.loads','17·phys9','water rained out and drop widths',()=>pick([2,3,2,3,4,5,6,Q(18,5),Q(5,2),Q(12,5)]));
//@st
const OK_r17phys9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17phys9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17phys9=(r,u,c)=>OK_r17phys9(r,u)&&V_r17phys9(r,u,c).length===3;
/* dry-rate: kilometres climbed in clear air to kelvin of cooling, g/c_p (Earth 9.8, Mars 4.6 K a kilometre) */
T('17·phys9.dry','17·phys9','kilometres','kelvin','the dry-rate technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([[Q(49,5),''],[Q(49,5),''],[Q(23,5),'mars']].filter(([k,m])=>C_r17phys9(qm(q.v,k),'kelvin',[[qm(q.v,Q(6)),''],[qm(q.v,Q(81,10)),''],[qd(q.v,k),''],[qm(q.v,Q(49,5)),'']]))); return c?{k:c[0],m:c[1]}:null; },
  p=>'that is how far a parcel of clear air rises'+(p.m?' on Mars, where g is 3.7 and c_p about 800, so the dry rate g/c_p is about 4.6 K a kilometre':', cooling at the dry rate g/c_p, about 9.8 K a kilometre')+', with no cloud forming: find how much it cools, in kelvin',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17phys9(qm(x,p.k),'kelvin',[[qm(x,Q(6)),'the cloudy rate of about 6 K a kilometre is used, though the air is clear'],[qd(x,p.k),'the climb is divided by the rate instead of multiplied'],[qm(x,Q(81,10)),'the dew point’s fall is taken off, as if the gap were wanted'],[qm(x,Q(49,5)),'Earth’s dry rate is used on Mars']]));
/* cloudy-rate: kilometres climbed in cloud to kelvin of cooling, rate read from the page's table by the air's temperature */
T('17·phys9.wet','17·phys9','kilometres','kelvin','the cloudy-rate technique',
  q=>{ if(qf(q.v)>3) return null; const c=pk([[Q(43,10),20],[Q(13,2),0],[Q(43,5),-20]].filter(([k,t])=>C_r17phys9(qm(q.v,k),'kelvin',[[qm(q.v,Q(49,5)),''],[qm(q.v,Q(6)),''],[qm(q.v,t===-20?Q(43,10):Q(43,5)),''],[qd(q.v,k),'']]))); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is how far full air rises inside a cloud from a level at 1000 hPa and '+(p.t<0?'−'+(-p.t):p.t)+' °C; the cloudy rate there, worked from the vapour curve, is '+String(qf(p.k))+' K a kilometre, taken as fixed over the climb: find how much it cools, in kelvin',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17phys9(qm(x,p.k),'kelvin',[[qm(x,Q(49,5)),'the dry rate is used, as if no vapour turned to droplets'],[qm(x,Q(6)),'the middle figure of 6 K a kilometre is used for every temperature'],[qm(x,p.t===-20?Q(43,10):Q(43,5)),'the row for '+(p.t===-20?'20 °C':'−20 °C')+' is read from the table'],[qd(x,p.k),'the climb is divided by the rate instead of multiplied']]));
/* cloud-base: kelvin of gap between the air and its dew point at the ground to metres up to cloud base, 125 m a degree */
T('17·phys9.base','17·phys9','kelvin','metres','the cloud-base technique',
  q=>qf(q.v)>=1&&qf(q.v)<=30&&C_r17phys9(qm(q.v,Q(125)),'metres',[[qm(q.v,Q(100)),''],[qm(q.v,Q(8000)),''],[qm(q.v,Q(625,4)),''],[qd(q.v,Q(8)),'']])?{}:null,
  ()=>'that is the gap between the air’s temperature and its dew point at the ground; rising, the air cools at about 9.8 K a kilometre while its dew point falls about 1.7, so the gap closes at about 8 K a kilometre, 125 m for each degree: find the height of the cloud base, in metres',
  (p,x)=>qm(x,Q(125)),
  (p,x)=>V_r17phys9(qm(x,Q(125)),'metres',[[qm(x,Q(100)),'the dew point is taken to stay put, so the gap closes at a rounded 10 K a kilometre'],[qm(x,Q(8000)),'the gap is multiplied by the 8 K a kilometre instead of divided'],[qm(x,Q(625,4)),'the dew point’s fall is counted twice, so the gap closes at only 6.4 K a kilometre'],[qd(x,Q(8)),'the gap over 8 is read in metres, not kilometres']]));
//@src
S('17·phys9.s_climb','17·phys9','kilometres','a glider’s climb',()=>{ const n=pk([Q(1),Q(2),Q(3),Q(1,2),Q(3,2),Q(5,2)]), w=pk(WHO); return {v:n,story:w+' climbs a glider in clear air at '+AT()+': '+qs(n)+' km.'}; });
S('17·phys9.s_gap','17·phys9','kelvin','two thermometers on a summer morning',()=>{ const n=pk([4,6,8,10,12,16]), w=pk(WHO); return {v:Q(n),story:w+' reads a dry and a wet thermometer at '+AT()+' and works out that the air is '+n+' K above its dew point.'}; });
