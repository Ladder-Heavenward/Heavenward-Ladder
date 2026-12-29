/* 21·eng4 How Do Clothes and Suits Keep a Body Warm? (engineering, rung 21). Techniques: layer-unit, comfort, wet-layer, suit-time.
   Numbers only from the page: garments' layer units add, still air outside adds about 0.7; at rest a body makes about 58 W a square
   metre, about a quarter leaving with breath and moisture; skin comfortable at 34 °C, inner 37 °C; walking two or three times the heat;
   in water 200 W made, skin 1.8 m², totals r = 0.12, 0.2, 0.3 m²·K/W; steady level Tw + Mr/A; the gap to it shrinks by the same factor
   in each equal time. Resistances of 0.1 to 0.5 and halving times are made-up cases.
   No link: the wet-layer technique's factor (water passes heat about 23 times as well, a soaked layer keeping 1/23) is near, not exact,
   and gives twenty-thirds that no card can show; the 0.155 per layer unit gives two-hundredths, so layer units are not turned into
   resistances (the comfort station takes the resistance as given); the log in the suit-time technique is exact only for whole halvings,
   which the halving station uses. */
//@nl
const W3_r21eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* layer-unit: garments add, and the film of still air outside adds about 0.7 layer units */
nl('21·eng4.air',{cite:'the layer-unit technique',mk:()=>({}),
  say:(p,x,nm)=>'garments worn one over another in air add to '+nm+' layer units, and the film of still air outside the last one adds about 0.7 more; give the layer units of the whole',
  f:x=>qpos(x)&&qlt(x,Q(40))&&qa(x,Q(7,10)).q<=12?qa(x,Q(7,10)):null,
  w:x=>W3_r21eng4(qa(x,Q(7,10)),[['the still air outside is left out',x],['the still air is counted on both faces of the outfit',qa(x,Q(7,5))],['the still air is multiplied in, not added',qm(x,Q(7,10))]]),
  ln:(x,p,r)=>'layers in a row add: '+qs(x)+' + 0.7 = '+r});
/* comfort: the comfort air temperature is the skin's 34 °C less the drop across the outfit */
nl('21·eng4.comfort',{cite:'the comfort technique',mk:()=>({}),
  say:(p,x,nm)=>'the heat a clothed body passes drops the temperature by '+nm+' degrees from its skin to the air, and its skin is comfortable at 34 °C; give the comfort air temperature in °C',
  f:x=>qpos(x)&&qlt(x,Q(34))?qsub(Q(34),x):null,
  w:x=>W3_r21eng4(qsub(Q(34),x),[['the drop is added to the skin temperature',qa(Q(34),x)],['the drop itself is given as the air temperature',x],['the inner temperature, 37 °C, is used for the skin',qsub(Q(37),x)]]),
  ln:(x,p,r)=>'34 − '+qs(x)+' = '+r});
sd('21·eng4.units','21·eng4','layer units and temperature drops',()=>pick([pick([1,2,3]),pick([Q(9,10),Q(1,2),Q(3,10),Q(5,2)]),pick([8,10,11,12,15,20])]));
//@st
const OK_r21eng4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* comfort: heat made a square metre, a quarter lost with breath, the rest through resistance R: the drop is 3/4 q R */
T('21·eng4.drop','21·eng4','watts a square metre','degrees','the comfort technique',
  q=>{ if(qf(q.v)>400) return null; const R=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(2,5),'0.4'],[Q(1,2),'0.5']].filter(([r])=>{ const v=qm(q.v,qm(Q(3,4),r)); return OK_r21eng4(v,'degrees')&&qf(v)<=30; })); return R?{r:R[0],s:R[1]}:null; },
  p=>'that is the heat a body makes for each square metre of skin; about a quarter of it leaves with breath and moisture, and the rest passes through an outfit holding '+p.s+' square metre kelvins per watt, the still air outside included: find the temperature drop from skin to air, in degrees',
  (p,x)=>qm(x,qm(Q(3,4),p.r)),
  (p,x)=>V_r21eng4(qm(x,qm(Q(3,4),p.r)),'degrees',[[qm(x,p.r),'the quarter lost with breath is not taken off'],[qm(x,qm(Q(1,4),p.r)),'the quarter lost with breath is taken as the part that passes the clothes'],[qd(qm(x,Q(3,4)),p.r),'the heat is divided by the resistance']]));
/* suit-time: the steady level sits M r / A above the water */
T('21·eng4.level','21·eng4','watts','degrees','the suit-time technique',
  q=>{ if(qf(q.v)<50||qf(q.v)>400) return null; const R=pk([[Q(3,25),'0.12'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(1,10),'0.1']].filter(([r])=>{ const v=qm(q.v,qm(r,Q(5,9))); return OK_r21eng4(v,'degrees')&&qf(v)<=40; })); return R?{r:R[0],s:R[1]}:null; },
  p=>'that is the heat a body makes in cold water, through 1.8 square metres of skin and a total resistance of '+p.s+' square metre kelvins per watt, its suit and its own outer layer together; it heads for a steady level where heat made equals heat lost, M r ÷ A above the water: find how far above, in degrees',
  (p,x)=>qm(x,qm(p.r,Q(5,9))),
  (p,x)=>V_r21eng4(qm(x,qm(p.r,Q(5,9))),'degrees',[[qm(x,p.r),'the skin’s area is left out'],[qm(x,qm(p.r,Q(9,5))),'the area multiplies instead of divides'],[qd(qm(x,Q(5,9)),p.r),'the resistance divides instead of multiplies']]));
/* suit-time: the gap to the steady level shrinks by the same factor in each equal time, so k halvings take k halving times */
T('21·eng4.halve','21·eng4','hours','hours','the suit-time technique',
  q=>{ const k=pk([2,3,4].filter(k=>OK_r21eng4(qm(q.v,Q(k)),'hours')&&qf(q.v)*k<=48)); return k?{k}:null; },
  p=>'that is the time in which the gap between a cooling body’s temperature and its steady level halves, the gap shrinking by the same factor in each equal time: find the time for the gap to fall to 1/'+Math.pow(2,p.k)+' of its start, in hours',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21eng4(qm(x,Q(p.k)),'hours',[[qm(x,Q(Math.pow(2,p.k))),'the shrink factor is taken as the number of halvings'],[qd(x,Q(p.k)),'the time is divided by the number of halvings'],[qm(x,Q(p.k+1)),'the start is counted as a halving too']]));
//@src
S('21·eng4.s_rest','21·eng4','watts a square metre','heat a body makes',()=>{ const n=pk([58,58,116,174]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a body '+(n===58?'at rest':'walking')+' makes about '+n+' watts for each square metre of skin.'}; });
S('21·eng4.s_cold','21·eng4','watts','a body in cold water',()=>{ const n=pk([150,180,200,250]), w=pk(WHO); return {v:Q(n),story:w+' takes the heat a body makes in cold water, working hard to stay warm, as '+n+' watts, at '+AT()+'.'}; });
