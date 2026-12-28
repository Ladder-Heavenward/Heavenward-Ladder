/* 17·mech6 How Much Water Can the Air Hold? (mechanical, rung 17). Techniques: full-push, drying-gap, dew-point, wet-bulb, air-chart,
   coil, wall-vapour. Numbers only from the page: full push 0.61 kPa at 0 °C, 1.71 at 15, 2.34 at 20, 2.64 at 22, 3.17 at 25, 4.24 at 30,
   doubling every 11 °C or so; humidity is the push held over the full push; drying gap = full push × (1 − humidity); wet bulb:
   e = e_s(T_w) − 0.00066·p·(T − T_w), p about 100 kPa; a coil's load is the air flow times the drop in total heat (41.6 kJ a kg) and its
   water the flow times the drop in water load (18 to 9.3 g a kg); a wall's temperature falls layer by layer in step with the
   resistances. Other humidities, drops and layer shares are cases.
   No link: the dew point runs the fit backwards through ln and is never exact; the water load 0.622e/(p − e) is not exact with the
   page's pushes; the chart is read as a picture of these same sums. */
//@nl
const W3_r17mech6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* full-push: near room temperature the full push doubles every 11 °C, so k steps of 11 degrees multiply it by 2ᵏ */
nl('17·mech6.dbl',{cite:'the full-push technique',mk:()=>({}),
  say:(p,x,nm)=>'near room temperature the most vapour push air can hold doubles every 11 °C, and the air is warmed by '+nm+' steps of 11 °C each: give how many times the full push is multiplied',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W3_r17mech6(Q(Math.pow(2,k)),[['the doublings are counted, not multiplied',k],['the push is taken to grow in step with the warming, twice for each step',2*k],['one doubling too many is counted',Math.pow(2,k+1)],['the doublings are added to 1',k+1]]); },
  ln:(x,p,r)=>qs(x)+' doublings: 2^'+qs(x)+' = '+r});
sd('17·mech6.rises','17·mech6','steps of warming',()=>pick([1,2,3,4,5,6]));
//@st
const OK_r17mech6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech6=a=>a.p/a.q;
const G3_r17mech6=(f,w,u)=>q=>{ const r=f(q.v); return OK_r17mech6(r,u)&&V_r17mech6(r,u,w(q.v)).length>=3; };
const HU_r17mech6=[Q(1,2),Q(3,5),Q(4,5),Q(3,4),Q(7,10),Q(2,5),Q(1,4)];
const PC_r17mech6=h=>(h.p*100/h.q)+' per cent';
/* full-push: kilopascals of full push to the push the air holds at a given humidity */
T('17·mech6.held','17·mech6','kilopascals','kilopascals','the full-push technique',
  q=>{ const h=pk(HU_r17mech6.filter(h=>F_r17mech6(q.v)<=101&&G3_r17mech6(x=>qm(x,h),x=>[[qm(x,qa(Q(1),qn(h))),''],[qd(x,h),''],[x,''],[qm(x,Q(h.p*100,h.q)),'']],'kilopascals')(q))); return h?{h}:null; },
  p=>'that is the full push of water vapour at the air’s temperature, the most it could hold, and the air’s humidity is '+PC_r17mech6(p.h)+'; the humidity is the push held over the full push: find the push the air holds, in kilopascals',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r17mech6(qm(x,p.h),'kilopascals',[[qm(x,qa(Q(1),qn(p.h))),'the gap to full is given, not the push held'],[qd(x,p.h),'the full push is divided by the humidity'],[x,'the air is taken as full'],[qm(x,Q(p.h.p*100,p.h.q)),'the per cent is used as a whole number']]));
/* drying-gap: kilopascals of full push to the drying gap, full push × (1 − humidity) */
T('17·mech6.gap','17·mech6','kilopascals','kilopascals','the drying-gap technique',
  q=>{ const h=pk(HU_r17mech6.filter(h=>F_r17mech6(q.v)<=101&&G3_r17mech6(x=>qm(x,qa(Q(1),qn(h))),x=>[[qm(x,h),''],[x,''],[qa(x,qn(h)),''],[qd(x,qa(Q(1),qn(h))),'']],'kilopascals')(q))); return h?{h}:null; },
  p=>'that is the full push of water vapour at the air’s temperature, and the air’s humidity is '+PC_r17mech6(p.h)+'; its drying power is the gap between the full push and the push it holds: find the drying gap, in kilopascals',
  (p,x)=>qm(x,qa(Q(1),qn(p.h))),
  (p,x)=>V_r17mech6(qm(x,qa(Q(1),qn(p.h))),'kilopascals',[[qm(x,p.h),'the push held is given, not the gap'],[x,'the full push is taken as the drying power'],[qa(x,qn(p.h)),'the humidity is taken off as if it were kilopascals'],[qd(x,qa(Q(1),qn(p.h))),'the full push is divided by the share left, not multiplied']]));
/* wet-bulb: kelvin between the dry and wet readings to the kilopascals the push held falls short of the full push at the wet reading */
T('17·mech6.wet','17·mech6','kelvin','kilopascals','the wet-bulb technique',
  q=>{ const P=pk([100,80,90,50,60].filter(P=>F_r17mech6(q.v)<=30&&G3_r17mech6(x=>qm(x,Q(66*P,100000)),x=>[[qm(x,Q(66,100000)),''],[qm(x,Q(66*P,10000)),''],[qd(Q(66*P,100000),x),''],[qm(x,Q(66*P,1000000)),''],[Q(66*P,100000),'']],'kilopascals')(q))); return P?{P}:null; },
  p=>'that is the gap between a dry thermometer and a wet one swung beside it in air at '+p.P+' kPa; the push the air holds is the full push at the wet reading less 66 millionths of the pressure for each degree of that gap: find how far short of that full push it falls, in kilopascals',
  (p,x)=>qm(x,Q(66*p.P,100000)),
  (p,x)=>V_r17mech6(qm(x,Q(66*p.P,100000)),'kilopascals',[[qm(x,Q(66,100000)),'the pressure is left out'],[qm(x,Q(66*p.P,10000)),'66 millionths is read as 66 hundred-thousandths'],[qd(Q(66*p.P,100000),x),'the figure is divided by the gap'],[qm(x,Q(66*p.P,1000000)),'66 millionths is read as 66 ten-millionths'],[Q(66*p.P,100000),'the gap is left out, as if one degree']]));
/* coil: kilograms of dry air through a cooling coil to the grams of water it drains, the drop in water load */
T('17·mech6.drain','17·mech6','kilograms','grams','the coil technique',
  q=>{ const C=pk([[18,9],[14,8],[12,9],[20,10],[16,10]].filter(([a,b])=>F_r17mech6(q.v)<=2000&&G3_r17mech6(x=>qm(x,Q(a-b)),x=>[[qm(x,Q(a)),''],[qm(x,Q(a+b)),''],[qm(x,Q(a-b,1000)),'']],'grams')(q))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the dry air a cooling coil takes in at a water load of '+p.a+' g a kilogram, and it leaves full at '+p.b+' g a kilogram; the water drained is the air times the drop in water load: find the water, in grams',
  (p,x)=>qm(x,Q(p.a-p.b)),
  (p,x)=>V_r17mech6(qm(x,Q(p.a-p.b)),'grams',[[qm(x,Q(p.a)),'all the water coming in is taken as drained'],[qm(x,Q(p.a+p.b)),'the two loads are added'],[qm(x,Q(p.a-p.b,1000)),'the grams are turned into kilograms twice']]));
/* coil: kilograms of dry air to the kilojoules the coil takes out, the drop in total heat a kilogram */
T('17·mech6.coil','17·mech6','kilograms','kilojoules','the coil technique',
  q=>{ const C=pk([[Q(208,5),19],[Q(40),15],[Q(30),12],[Q(45),20]].filter(([h,t])=>F_r17mech6(q.v)<=1000&&qf(qm(q.v,h))<=99999&&G3_r17mech6(x=>qm(x,h),x=>[[qm(x,Q(t)),''],[qd(x,h),''],[qm(x,qa(h,Q(t))),'']],'kilojoules')(q))); return C?{h:C[0],t:C[1]}:null; },
  p=>'that is the dry air through a cooling coil that cools it '+p.t+' K and drops water out of it, so that its total heat, warmth plus the vapour’s heat, falls by '+qs(p.h)+' kJ a kilogram: find the heat the coil takes out, in kilojoules',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r17mech6(qm(x,p.h),'kilojoules',[[qm(x,Q(p.t)),'only the cooling is counted, about a kilojoule a kilogram a degree, and the water’s heat forgotten'],[qd(x,p.h),'the air is divided by the heat drop'],[qm(x,qa(p.h,Q(p.t))),'the cooling is counted twice, on top of the total heat']]));
/* wall-vapour: kelvin across a wall to the drop up to a layer's face, in step with the resistance inside it */
T('17·mech6.wall','17·mech6','kelvin','kelvin','the wall-vapour technique',
  q=>{ const C=pk([[Q(27,10),Q(3)],[Q(9,4),Q(5,2)],[Q(3,2),Q(2)],[Q(5,2),Q(10,3)],[Q(1),Q(4,3)]].filter(([a,b])=>F_r17mech6(q.v)<=60&&G3_r17mech6(x=>qm(x,qd(a,b)),x=>[[qm(x,qd(qa(b,qn(a)),b)),''],[qd(x,Q(2)),''],[qm(x,qd(b,a)),'']],'kelvin')(q))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the whole temperature drop from a room to the outside through a wall whose surfaces and layers add to a heat resistance of '+qs(p.b)+' K·m²/W, of which '+qs(p.a)+' lies inside a layer’s outer face; the drop shares out in step with the resistances: find the drop from the room to that face, in kelvin',
  (p,x)=>qm(x,qd(p.a,p.b)),
  (p,x)=>V_r17mech6(qm(x,qd(p.a,p.b)),'kelvin',[[qm(x,qd(qa(p.b,qn(p.a)),p.b)),'the drop outside the face is given'],[qd(x,Q(2)),'the drop is shared evenly between the two sides'],[qm(x,qd(p.b,p.a)),'the share is turned over']]));
//@src
S('17·mech6.s_table','17·mech6','kilopascals','a table of the full push',()=>{ const c=pk([[0,'0.61'],[15,'1.71'],[20,'2.34'],[22,'2.64'],[25,'3.17'],[30,'4.24']]), w=pk(WHO); return {v:Q(Math.round(parseFloat(c[1])*100),100),story:w+' reads from a table at '+AT()+' that air at '+c[0]+' °C can hold water vapour pushing at most '+c[1]+' kilopascals.'}; });
S('17·mech6.s_sling','17·mech6','kelvin','a swung pair of thermometers',()=>{ const n=pk([3,4,5,6,7,8,10]), w=pk(WHO); return {v:Q(n),story:w+' swings a dry and a wet thermometer at '+AT()+' until they settle: the wet one reads '+n+' K below the dry.'}; });
