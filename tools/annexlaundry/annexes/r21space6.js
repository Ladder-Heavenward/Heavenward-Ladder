/* 21·space6 How Does a Capsule Survive Coming Home? (spacecraft, rung 21). Techniques: mass-per-area, corridor, ablator, canopy, last-push,
   air-pass. Numbers only from the page: β = m/(CA), capsules of 2900 and 5560 kg; heating as a triangle to 1.5 MW a square metre over
   300 s, 40 MJ carried off a kilogram, an ablator of 500 kg a cubic metre; canopies with C 0.8 in air of 1.2 kg a cubic metre, pull
   ½CρAv², drogues to 50 m/s; landing motors: (7² − 1.5²)/(2 × 0.8), push (a + 9.8) × 2800; at Terry's orbit the half long axis shrinks
   150 km for each m/s lost, the far point twice that. Other drag areas, peaks, speeds and masses are made-up cases.
   New unit: kilograms a square metre of drag area (β; no unit of the web means it); its way out is the mass-per-area link walked back.
   No link: the corridor technique and the peak slowing hold e and sin γ at angles of a few degrees, never exact; the steady fall speed
   √(2mg/(CρA)) is a root that does not come out. */
//@nl
const W_r21space6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* canopy: the opening pull grows as the square of the speed */
nl('21·space6.speedsq',{cite:'the canopy technique',mk:()=>({}),
  say:(p,x,nm)=>'a canopy is opened at '+nm+' times the speed of another of the same size, in the same air; the pull is ½CρAv², so give how many times as hard it pulls',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const r=qm(x,x); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r21space6(qm(x,x),[['the pull is taken to grow as the speed',x],['the speed ratio is doubled, not squared',qm(x,Q(2))],['the ratio is cubed, as for the heating',qm(x,qm(x,x))],['the half of ½CρAv² is applied to the ratio',qd(qm(x,x),Q(2))]]),
  ln:(x,p,r)=>'pull goes as v²: '+qs(x)+'² = '+r});
sd('21·space6.ratios','21·space6','speed ratios',()=>pick([Q(2),Q(3),Q(4),Q(5),Q(1,2),Q(3,2),Q(10)]));
//@st
const B_r21space6=BigInt, PR_r21space6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21space6={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r21space6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21space6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21space6[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r21space6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21space6(Math.round(v.p)), d=B_r21space6(v.q); if(k>=0) n*=B_r21space6(10)**B_r21space6(k); else d*=B_r21space6(10)**B_r21space6(-k); if(n%d!==B_r21space6(0)) continue; const t=n/d; if(t>=B_r21space6(10)&&t<B_r21space6(10000)) return true; } return false; };
const V_r21space6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r21space6=v=>String(+(v.p/v.q).toFixed(4));
const qsub_r21space6=(a,b)=>qa(a,qm(Q(-1),b));
SING['kilograms a square metre of drag area']='kilogram a square metre of drag area';
/* mass-per-area: β = m/(CA) */
T('21·space6.beta','21·space6','kilograms','kilograms a square metre of drag area','the mass-per-area technique',
  q=>{ const a=pk([4,5,6,8,10,12,15,16,20].filter(a=>OK_r21space6(qd(q.v,Q(a)),'kilograms a square metre of drag area'))); return a?{a}:null; },
  p=>'that is the mass of a capsule meeting the air broad face first, whose drag number times face area, C × A, is '+p.a+' square metres; its mass per drag area β is its mass over C × A: find β in kilograms a square metre of drag area',
  (p,x)=>qd(x,Q(p.a)),
  (p,x)=>V_r21space6(qd(x,Q(p.a)),[[qm(x,Q(p.a)),'the mass is multiplied by the drag area'],[qd(Q(p.a),x),'the division is turned round'],[qd(x,Q(2*p.a)),'the half of ½CρAv² is put into β']],'kilograms a square metre of drag area'));
/* ablator: heating as a triangle rising to a peak and falling over the time: heat on a square metre = ½ × peak × time */
T('21·space6.heat','21·space6','seconds','megajoules','the ablator technique',
  q=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(1,2),'0.5']].filter(c=>OK_r21space6(qd(qm(q.v,c[0]),Q(2)),'megajoules'))); return c?{h:c[0],hs:c[1]}:null; },
  p=>'that is how long the heating of a capsule’s face lasts, rising steadily to '+p.hs+' megawatts a square metre and falling again, a triangle against time; the heat taken in is the area under it: find the heat into one square metre of the face, in megajoules',
  (p,x)=>qd(qm(x,p.h),Q(2)),
  (p,x)=>V_r21space6(qd(qm(x,p.h),Q(2)),[[qm(x,p.h),'the triangle is taken as a full rectangle'],[qd(qm(x,p.h),Q(4)),'the half is taken twice'],[qd(x,p.h),'the time is divided by the peak'],[qd(qm(x,p.h),Q(3)),'a third is taken, as under a curve like t²']],'megajoules'));
/* ablator: mass carried off = heat over the heat each kilogram carries off */
T('21·space6.char','21·space6','megajoules','kilograms','the ablator technique',
  q=>{ const h=pk([20,25,30,40,50].filter(h=>OK_r21space6(qd(q.v,Q(h)),'kilograms'))); return h?{h}:null; },
  p=>'that is the heat taken in by one square metre of a capsule’s face, and each kilogram of its ablator carries off '+p.h+' megajoules as it chars and is blown away: find the mass burned away from that square metre, in kilograms',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r21space6(qd(x,Q(p.h)),[[qm(x,Q(p.h)),'the heat is multiplied by the heat per kilogram'],[qd(Q(p.h),x),'the division is turned round'],[qd(x,Q(2*p.h)),'the heat is halved again, as if half went into the shell']],'kilograms'));
/* ablator: thickness burned = mass over density, for one square metre */
T('21·space6.thick','21·space6','kilograms','millimetres','the ablator technique',
  q=>{ const d=pk([250,400,500,800,1000].filter(d=>OK_r21space6(qd(qm(q.v,Q(1000)),Q(d)),'millimetres'))); return d?{d}:null; },
  p=>'that is the mass of ablator burned away from one square metre of a capsule’s face, the ablator weighing '+p.d+' kilograms a cubic metre; the layer’s thickness is its volume over the square metre: find how thick a layer goes, in millimetres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.d)),
  (p,x)=>V_r21space6(qd(qm(x,Q(1000)),Q(p.d)),[[qd(x,Q(p.d)),'the metres are written as millimetres'],[qd(qm(x,Q(100)),Q(p.d)),'the metres are turned into centimetres'],[qd(qm(Q(p.d),Q(1000)),x),'the density is divided by the mass']],'millimetres'));
/* canopy: opening pull ½CρAv² with C 0.8 and ρ 1.2, so 0.48 A v² newtons */
T('21·space6.pull','21·space6','square metres','kilonewtons','the canopy technique',
  q=>{ const v=pk([10,20,25,30,40,50,100].filter(v=>OK_r21space6(qd(qm(q.v,Q(12*v*v)),Q(25000)),'kilonewtons'))); return v?{v}:null; },
  p=>'that is the area of a round canopy, drag number 0.8, opened at '+p.v+' m/s in air of 1.2 kilograms a cubic metre; its pull is ½CρAv²: find the pull in kilonewtons',
  (p,x)=>qd(qm(x,Q(12*p.v*p.v)),Q(25000)),
  (p,x)=>V_r21space6(qd(qm(x,Q(12*p.v*p.v)),Q(25000)),[[qd(qm(x,Q(12*p.v)),Q(25000)),'the speed is not squared'],[qd(qm(x,Q(24*p.v*p.v)),Q(25000)),'the half is left out'],[qd(qm(x,Q(2*p.v*p.v)),Q(5000)),'the drag number is left out']],'kilonewtons'));
/* last-push: the motors' push is the mass times the net slowing plus g */
T('21·space6.motor','21·space6','kilograms','kilonewtons','the last-push technique',
  q=>{ const a=pk([[Q(20),'20'],[Q(24),'24'],[Q(146,5),'29.2'],[Q(30),'30'],[Q(25),'25']].filter(a=>OK_r21space6(qd(qm(q.v,qa(a[0],Q(49,5))),Q(1000)),'kilonewtons'))); return a?{a:a[0],as:a[1]}:null; },
  p=>'that is the mass of a capsule whose landing motors must slow it at '+p.as+' m/s² net, against gravity’s 9.8 m/s²: find the motors’ push in kilonewtons',
  (p,x)=>qd(qm(x,qa(p.a,Q(49,5))),Q(1000)),
  (p,x)=>V_r21space6(qd(qm(x,qa(p.a,Q(49,5))),Q(1000)),[[qd(qm(x,p.a),Q(1000)),'the weight is left out'],[qd(qm(x,qa(p.a,Q(-49,5))),Q(1000)),'the weight is taken off instead of added'],[qd(qm(x,Q(49,5)),Q(1000)),'only the weight is held up']],'kilonewtons'));
/* last-push: firing height (v₀² − v²)/(2a) */
T('21·space6.fire','21·space6','metres a second','metres','the last-push technique',
  (q,c)=>{ if(!(qf(q.v)>2&&qf(q.v)<=12)) return null; const m=pk([[Q(1),20],[Q(1),24],[Q(3,2),25],[Q(2),30],[Q(1),25],[Q(3,2),20]].filter(([v,a])=>OK_r21space6(qd(qsub_r21space6(qm(q.v,q.v),qm(v,v)),Q(2*a)),'metres'))); return m?{v:m[0],a:m[1]}:null; },
  p=>'that is the speed of a capsule under its canopy, and its landing motors, a short fixed push, slow it at '+p.a+' m/s² net, to reach the ground at '+DC_r21space6(p.v)+' m/s: find the firing height, in metres',
  (p,x)=>qd(qsub_r21space6(qm(x,x),qm(p.v,p.v)),Q(2*p.a)),
  (p,x)=>V_r21space6(qd(qsub_r21space6(qm(x,x),qm(p.v,p.v)),Q(2*p.a)),[[qd(qm(x,x),Q(2*p.a)),'the landing speed is left out'],[qd(qm(qsub_r21space6(x,p.v),qsub_r21space6(x,p.v)),Q(2*p.a)),'the speeds are taken away before squaring'],[qd(qsub_r21space6(qm(x,x),qm(p.v,p.v)),Q(p.a)),'the 2 is left out']],'metres'));
/* air-pass: at Terry's orbit each m/s lost lowers the far point by twice 150 km */
T('21·space6.pass','21·space6','metres a second','kilometres','the air-pass technique',
  q=>OK_r21space6(qm(q.v,Q(300)),'kilometres')&&qf(q.v)<=3?{}:null,
  ()=>'that is the speed an orbiter loses on its passes through the thin air at its lowest point, on an orbit 3490 km from the centre at its lowest and 48 390 km at its highest, where each m/s lost shrinks the half long axis by 150 km: find how far the far point drops, in kilometres',
  (p,x)=>qm(x,Q(300)),
  (p,x)=>V_r21space6(qm(x,Q(300)),[[qm(x,Q(150)),'the half long axis’s change is taken as the far point’s'],[qm(x,Q(600)),'the doubling is done twice'],[qd(Q(300),x),'the drop is divided by the speed lost']],'kilometres'));
//@src
S('21·space6.s_cap','21·space6','kilograms','a capsule’s mass',()=>{ const n=pk([2900,3000,4000,5000,5560,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads a capsule’s mass for its trip home from a mission sheet at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('21·space6.s_heat','21·space6','seconds','the heating of an entry',()=>{ const n=pk([200,240,300,360,400]), w=pk(WHO); return {v:Q(n),story:w+' plots the heating of a planned entry at '+AT()+': it lasts '+n+' seconds.'}; });
