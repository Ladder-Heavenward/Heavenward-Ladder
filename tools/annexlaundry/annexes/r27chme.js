/* 27·chme How Can a Plant Estimate What It Cannot Measure? (chemical engineering, rung 27). Techniques: tray-temperature,
   fitted-estimate, balance-estimate, plant-analyser, plant-pH, stack-monitor, reference-oxygen. Numbers only from the page: the
   corrected temperature T − 0.25(P − 100) (79.6 at 104 kPa gives 78.6); a share of 0.3 of each miss added to the correction, the miss
   taken against the estimate made when the sample was drawn; Q = ṁcΔT with water's 4.18 kJ a kg °C, 500 kJ for each kg converted;
   30 m of 4 mm bore holds about 0.38 L, at 0.5 or 5 L a minute; the delay is travel plus one cycle of about 5 minutes; strengths made
   dry by 1/(1 − w) and set to an oxygen by (21 − O_ref)/(21 − O_meas) (150 at 9% gives 225 at 3%); mass from the strength as
   measured times the dry flow. Other pressures, flows, heats, shares and volumes are made-up cases.
   No link: the plant-pH technique's step 59.16 × T/298 mV is not exact at the page's temperatures, and the middle of three probes
   needs three readings; the stack-monitor technique sets checks and a sampling train, with no amount to carry. */
//@nl
const W_r27chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27chme=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* fitted-estimate: the correction rises by a share of the miss against the estimate made when the sample was drawn */
nl('27·chme.correct',{cite:'the fitted-estimate technique',mk:()=>{ const e=pick([40,50,60,70]); return {e,n:e+pick([-10,-5,5,10]),s:pick([Q(3,10),Q(1,2),Q(1,4),Q(1,5)])}; },
  say:(p,x,nm)=>'a soft sensor estimated '+p.e+' hundredths of a percent of the heavy part when a sample was drawn, and shows '+p.n+' now; the laboratory result for that sample comes back as '+nm+' hundredths, and '+qs(p.s)+' of each miss is added to the running correction: give the rise in the correction, in hundredths of a percent',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.e),x)) return null; const v=qm(p.s,qsub(x,Q(p.e))); return OK_r27chme(v)?v:null; },
  w:(x,p)=>W_r27chme(qm(p.s,qsub(x,Q(p.e))),[['the result is checked against the estimate showing when it arrives',qpos(qsub(x,Q(p.n)))?qm(p.s,qsub(x,Q(p.n))):null],['the whole miss is added',qsub(x,Q(p.e))],['the share is taken of the result, not the miss',qm(p.s,x)],['the share left out of the correction is used',qm(qsub(Q(1),p.s),qsub(x,Q(p.e)))]]),
  ln:(x,p,r)=>qs(p.s)+' × ('+qs(x)+' − '+p.e+') = '+r});
/* tray-temperature: the corrected tray temperature T − 0.25(P − 100), with the pressure's rise above 100 kPa in hand */
nl('27·chme.tray',{cite:'the tray-temperature technique',mk:()=>({T0:pick([78,79,80,81,82,85])}),
  say:(p,x,nm)=>'a column’s sensitive tray reads '+p.T0+' °C while the column’s pressure stands '+nm+' kilopascals above 100, and on that tray the boiling temperature rises 0.25 °C for each kilopascal; give the corrected temperature, T − 0.25(P − 100), in °C',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(40),x)) return null; const v=qsub(Q(p.T0),qd(x,Q(4))); return OK_r27chme(v)?v:null; },
  w:(x,p)=>W_r27chme(qsub(Q(p.T0),qd(x,Q(4))),[['the pressure’s share is added, not taken off',qa(Q(p.T0),qd(x,Q(4)))],['the tray is read as purity, pressure aside',Q(p.T0)],['the slope of 0.25 is left out',qsub(Q(p.T0),x)],['the rise is divided by 0.25, not multiplied',qsub(Q(p.T0),qm(x,Q(4)))]]),
  ln:(x,p,r)=>p.T0+' − 0.25 × '+qs(x)+' = '+r});
sd('27·chme.counts','27·chme','laboratory results and column pressures',()=>pick([pick([45,50,55,60,65,70,75,80]),pick([1,2,3,4,5,6,8])]));
//@st
const SI_r27chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27chme=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27chme(v)&&qf(v)<=99999;
const V_r27chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27chme(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r27chme=(a,b)=>qa(a,qn(b));
/* balance-estimate: the heat the cooling water carries, in kilowatts, to the kilograms a second converted */
T('27·chme.heat','27·chme','kilowatts','kilograms a second','the balance-estimate technique',
  q=>{ const h=pk([250,400,500,1000].filter(h=>OKS_r27chme(qd(q.v,Q(h))))); return h?{h}:null; },
  p=>'that is the heat a reactor’s cooling water carries away, all of it from the reaction once the fixed terms are taken off, and each kilogram converted gives off '+p.h+' kilojoules: find the kilograms converted each second',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r27chme(qd(x,Q(p.h)),[[qm(x,Q(p.h)),'the heat is multiplied by the heat a kilogram'],[qd(x,Q(p.h*4)),'the water’s 4.18 is divided in again, rounded to 4'],[qd(qm(x,Q(1000)),Q(p.h)),'the kilowatts are turned into watts but the kilojoules are kept']]));
/* balance-estimate: kilograms a second of cooling water to the kilowatts it carries, ṁcΔT */
T('27·chme.water','27·chme','kilograms a second','kilowatts','the balance-estimate technique',
  q=>{ const d=pk([5,10,20,25,50].filter(d=>OKS_r27chme(qm(q.v,Q(209*d,50))))); return d?{d}:null; },
  p=>'that is the flow of cooling water through a reactor’s jacket, which warms by '+p.d+' °C on the way, and water takes 4.18 kilojoules a kilogram for each degree: find the heat it carries in kilowatts',
  (p,x)=>qm(x,Q(209*p.d,50)),
  (p,x)=>V_r27chme(qm(x,Q(209*p.d,50)),[[qm(x,Q(209,50)),'the rise in temperature is left out'],[qm(x,Q(p.d)),'the heat a kilogram a degree is left out'],[qd(qm(x,Q(p.d)),Q(209,50)),'the 4.18 is divided, not multiplied']]));
/* plant-analyser: litres in a sample line to the minutes the sample takes to travel at a flow in litres a minute */
T('27·chme.travel','27·chme','litres','minutes','the plant-analyser technique',
  q=>{ const f=pk([Q(1,2),Q(1),Q(2),Q(5)].filter(f=>qf(q.v)<=50&&OKS_r27chme(qd(q.v,f)))); return f?{f}:null; },
  p=>'that is the volume of the tube from a process tap to an analyser shelter, and gas is drawn through it at '+(qe(p.f,Q(1))?'1 litre':qs(p.f)+' litres')+' a minute: find the minutes a sample takes to travel, part of the delay a loop on the result sees',
  (p,x)=>qd(x,p.f),
  (p,x)=>V_r27chme(qd(x,p.f),[[qm(x,p.f),'the volume is multiplied by the flow'],[qd(x,qm(p.f,Q(10))),'the flow of a fast loop ten times larger is used'],[qa(qd(x,p.f),Q(5)),'a five-minute cycle is added, which is the whole delay, not the travel']]));
/* plant-analyser: travel time to the whole delay, travel plus one cycle */
T('27·chme.delay','27·chme','minutes','minutes','the plant-analyser technique',
  q=>{ const c=pk([3,4,5,6,10].filter(c=>qf(q.v)<=60&&OKS_r27chme(qa(q.v,Q(c))))); return c?{c}:null; },
  p=>'that is how long a sample takes to travel from the tap to a plant analyser, which runs one analysis every '+p.c+' minutes and holds each result until the next: find the delay a loop closed on the result sees, about the travel plus one cycle, in minutes',
  (p,x)=>qa(x,Q(p.c)),
  (p,x)=>V_r27chme(qa(x,Q(p.c)),[[x,'the analyser’s figure is taken as the present once the sample arrives'],[Q(p.c),'the travel is left out'],[qa(x,Q(2*p.c)),'two cycles are counted']]),{par:1});
SING['milligrams a cubic metre']='milligram a cubic metre';
/* reference-oxygen: a dry stack strength at the measured oxygen to the strength at the set oxygen */
T('27·chme.oxy','27·chme','milligrams a cubic metre','milligrams a cubic metre','the reference-oxygen technique',
  q=>{ const o=[]; [[3,9],[3,6],[3,12],[6,11],[3,15],[6,16],[15,18]].forEach(([r,m])=>{ if(OKS_r27chme(qm(q.v,Q(21-r,21-m)))) o.push({r,m}); }); return o.length?pk(o):null; },
  p=>'that is the strength of nitrogen oxides in a boiler’s stack gas, on dry gas at '+p.m+' percent oxygen, and its limit is written at '+p.r+' percent; scaled as if the extra air were taken out, the strength is multiplied by (21 − '+p.r+')/(21 − '+p.m+'): find it in milligrams a cubic metre',
  (p,x)=>qm(x,Q(21-p.r,21-p.m)),
  (p,x)=>V_r27chme(qm(x,Q(21-p.r,21-p.m)),[[qm(x,Q(21-p.m,21-p.r)),'the scale is turned upside down'],[qm(x,Q(p.m,p.r)),'the oxygen shares are used, not 21 less them'],[x,'the strength is compared with the limit at another oxygen']]));
/* reference-oxygen: a wet strength to the dry strength, divided by 1 − w */
T('27·chme.dry','27·chme','milligrams a cubic metre','milligrams a cubic metre','the reference-oxygen technique',
  q=>{ const w=pk([Q(1,10),Q(1,8),Q(1,5),Q(1,4),Q(1,6)].filter(w=>OKS_r27chme(qd(q.v,qa(Q(1),qn(w)))))); return w?{w}:null; },
  p=>'that is a strength in a boiler’s stack read on the hot wet gas, of which '+qs(p.w)+' is water: find the strength on dry gas, in milligrams a cubic metre',
  (p,x)=>qd(x,qa(Q(1),qn(p.w))),
  (p,x)=>V_r27chme(qd(x,qa(Q(1),qn(p.w))),[[qm(x,qa(Q(1),qn(p.w))),'the water share is taken off, as if drying lowered the strength'],[qm(x,qa(Q(1),p.w)),'the water share is added on'],[qd(x,p.w),'the strength is divided by the water share']]));
/* reference-oxygen: a dry strength as measured to the kilograms an hour leaving, times the dry flow, with no oxygen correction */
T('27·chme.mass','27·chme','milligrams a cubic metre','kilograms an hour','the reference-oxygen technique',
  q=>{ const F=pk([10,20,25,40,50,100].filter(F=>OKS_r27chme(qm(q.v,Q(36*F,10000))))); return F?{F}:null; },
  p=>'that is the strength of a pollutant on dry stack gas as measured, and '+p.F+' cubic metres of dry gas leave each second, both at the same normal conditions: find the kilograms leaving an hour, with no oxygen correction',
  (p,x)=>qm(x,Q(36*p.F,10000)),
  (p,x)=>V_r27chme(qm(x,Q(36*p.F,10000)),[[qm(x,Q(p.F,1000)),'the seconds are not turned into hours'],[qm(x,Q(36*p.F,10)),'the milligrams are taken as grams'],[qm(x,Q(54*p.F,10000)),'the strength scaled to the set oxygen is used for the mass']]));
//@src
S('27·chme.s_stack','27·chme','milligrams a cubic metre','a stack reading',()=>{ const n=pk([100,120,150,180,240]), w=pk(WHO); return {v:Q(n),story:w+' reads a boiler’s stack monitor at '+AT()+': '+n+' milligrams of nitrogen oxides in each cubic metre of dry gas.'}; });
S('27·chme.s_jacket','27·chme','kilograms a second','cooling water',()=>{ const n=pk([2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the cooling water through a reactor’s jacket at '+AT()+': '+n+' kilograms a second.'}; });
