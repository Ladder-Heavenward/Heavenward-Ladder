/* 15·chme5 How Much Liquid Does a Scrubbing or Stripping Tower Need? (chemical engineering, rung 15). Techniques: working-line, height,
   stripping-factor, deaerator. Numbers only from the page: 100 kmol an hour of air at 2% solvent cleaned to 0.1%, settling y = 2x, least
   water 1.9 times the gas, 190 kmol an hour, real towers 1.5 times it (the link works in moles over
   any stretch of time, since only the ratio of the flows counts); a cleaning unit of about half a metre, 6.4 units, 3.2 m of packing;
   the stripper's air share 0.4, S = air share × air flow over water flow; feedwater warmed from 60 °C to the boil at 105 °C, 4.19 kJ a
   kilogram a degree. Other shares, settling slopes, unit heights and starting warmths are made-up cases.
   No station for the steam a deaerator needs (heat ÷ 2,260 kJ a kilogram lands on whole tenths only for rare amounts); its heat is linked. */
//@nl
const W_r15chme5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* height: packing height = cleaning units × the height of one unit */
nl('15·chme5.height',{cite:'the height technique',mk:()=>pick([{h:Q(1,2),s:'0.5'},{h:Q(3,5),s:'0.6'},{h:Q(2,5),s:'0.4'},{h:Q(3,4),s:'0.75'}]),
  say:(p,x,nm)=>'a packed tower needs '+nm+' cleaning units, the area under one over the gap to settling, and the packing maker’s tests give '+p.s+' m for the height of one unit; give the packing’s height, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qm(x,p.h):null,
  w:(x,p)=>W_r15chme5(qm(x,p.h),[['the units are divided by the height of one',qd(x,p.h)],['the height of a unit is added to the units',qa(x,p.h)],['the units are taken as metres',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+' = '+r});
/* stripping-factor: S = the air share × air flow over water flow */
nl('15·chme5.factor',{cite:'the stripping-factor technique',mk:()=>pick([{H:Q(2,5),s:'0.4'},{H:Q(1,5),s:'0.2'},{H:Q(1,4),s:'0.25'},{H:Q(1,2),s:'0.5'}]),
  say:(p,x,nm)=>'an air stripper blows '+nm+' times as much air as the water it cleans, by volume, and the solvent’s air share is '+p.s+'; give the stripping factor S',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,p.H):null,
  w:(x,p)=>W_r15chme5(qm(x,p.H),[['the air over water is divided by the air share',qd(x,p.H)],['the air over water is turned upside down',qd(p.H,x)],['the air share is added',qa(x,p.H)],['the water’s share, one less the air share, is used',qm(x,qa(Q(1),qn(p.H)))]]),
  ln:(x,p,r)=>'S = '+p.s+' × '+qs(x)+' = '+r});
sd('15·chme5.counts','15·chme5','cleaning units and air over water',()=>pick([Q(32,5),Q(49,5),Q(49,10),4,5,10,20,25,50]));
//@st
const SIB_r15chme5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15chme5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15chme5[b]) continue; const [lo,hi]=SIB_r15chme5[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15chme5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15chme5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15chme5=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15chme5(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* working-line: the gas flow to the least liquid, where the working line touches settling at the rich foot */
const F_r15chme5_least=(p,x)=>qd(qm(x,qa(p.yi,qn(p.yo))),qd(p.yi,p.m)),
  W_r15chme5_least=(p,x)=>V_r15chme5(F_r15chme5_least(p,x),'moles',[[qd(qm(x,qa(p.yi,qn(p.yo))),p.yi),'the settling slope is left out, as if the water could take up as much as the gas'],[qm(x,p.m),'the least liquid is taken as the settling slope times the gas, whatever the cleaning'],[qd(qm(x,p.yi),qm(qa(p.yi,qn(p.yo)),p.m)),'the ratio is turned upside down'],[qm(qd(qm(x,qa(p.yi,qn(p.yo))),qd(p.yi,p.m)),Q(3,2)),'the real flow, one and a half times the least, is given']]);
T('15·chme5.least','15·chme5','moles','moles','the working-line technique',
  q=>C_r15chme5([[2,'2',Q(1,1000),'0.1',2],[3,'3',Q(3,1000),'0.3',2],[1,'1',Q(1,1000),'0.1',3],[2,'2',Q(2,1000),'0.2',Q(3,2)]].map(([a,as,yo,os,m])=>({yi:Q(a,100),as,yo,os,m:typeof m==='number'?Q(m):m})),F_r15chme5_least,W_r15chme5_least,'moles',q),
  p=>'that is the gas, in moles, entering the foot of a packed tower over some stretch of time, at '+p.as+'% solvent by moles, to leave the top at '+p.os+'%, with clean water fed at the top; water settled with the gas has its gas share at '+qs(p.m)+' times its own, so the leaving water can hold at most the entering share over '+qs(p.m)+': find the least clean water over the same stretch, in moles',
  F_r15chme5_least,W_r15chme5_least);
/* deaerator: feedwater to the heat to bring it to the boil at 105 °C, 4.19 kJ a kilogram a degree */
const F_r15chme5_heat=(p,x)=>qm(x,Q(4190*(105-p.t))),
  W_r15chme5_heat=(p,x)=>V_r15chme5(F_r15chme5_heat(p,x),'kilojoules of heat',[[qm(x,Q(1000*(105-p.t))),'the 4.19 kJ a kilogram a degree is left out'],[qm(x,Q(419*(105-p.t),100)),'the tonnes are taken as kilograms'],[qm(x,Q(4190*(100-p.t))),'the water is brought only to 100 °C, the boil in the open air, not 105 °C'],[qm(x,Q(4190)),'the rise in warmth is left out'],[qm(x,Q(4190*105)),'the water is warmed from nothing, not from '+p.t+' °C'],[qm(x,Q(4190*p.t)),'the starting warmth is used, not the rise to the boil']]);
T('15·chme5.heat','15·chme5','tonnes','kilojoules of heat','the deaerator technique',
  q=>C_r15chme5([60,45,65,80,85,55,75,95,90,100].map(t=>({t})),F_r15chme5_heat,W_r15chme5_heat,'kilojoules of heat',q),
  p=>'that is the feedwater, at '+p.t+' °C, that a deaerator must bring to the boil at 105 °C, a little above the open air’s pressure, so that oxygen’s own pressure above it falls toward nothing; water takes 4.19 kJ a kilogram for each degree, and a tonne is 1,000 kg: find the heat to warm it, in kilojoules',
  F_r15chme5_heat,W_r15chme5_heat);
//@src
S('15·chme5.s_vent','15·chme5','moles','a vent gas to scrub',()=>{ const n=pk([100,200,500,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+'’s coating line at '+AT()+' vents '+n.toLocaleString('en-US')+' moles of air a minute, carrying a solvent vapour.'}; });
S('15·chme5.s_feed','15·chme5','tonnes','feedwater to warm',()=>{ const n=pk([2,4,8]), w=pk(WHO); return {v:Q(n),story:w+'’s boiler house at '+AT()+' sends '+n+' tonne'+(n===1?'':'s')+' of feedwater to a deaerator.'}; });
