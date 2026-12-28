/* 17·space2 How Much Fuel Does a Rocket Need? (spacecraft, rung 17). Techniques: dry-share, measure, gravity-toll, stage-split,
   side-booster. Numbers only from the page: π = (1/R − ε)/(1 − ε); u = F/ṁ (870 kN over 300 kg/s is 2,900 m/s); the air at sea
   level, 101.3 kPa, pushes on the exit, so vacuum less sea-level thrust is 101.3 kPa times the exit's area; the gravity toll is
   (u/n)(1 − 1/R); a loaded stage is the mass above it over its payload share. Other flows, areas, thrust-to-weights, mass ratios,
   payload shares and dry shares are cases (the page's own shares, 0.144 and 0.217, are not exact).
   No link: side-booster (each phase gains u ln R, never exact), the ceiling u ln(1/ε), and the burn time (it needs g = 9.81). */
//@nl
const W3_r17space2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dry-share: a mass ratio R and a dry share ε leave a payload share (1/R − ε)/(1 − ε) */
nl('17·space2.share',{cite:'the dry-share technique',mk:()=>({e:pick([Q(1,10),Q(1,10),Q(1,5),Q(1,20)])}),
  say:(p,x,nm)=>'a stage must burn down to a mass ratio of '+nm+' and its dry share is '+qs(p.e)+'; its payload share is one over the mass ratio, less the dry share, over one less the dry share: give the payload share',
  f:(x,p)=>{ const R=x; if(!qpos(R)||!qlt(Q(1),R)) return null; const a=qsub(qd(Q(1),R),p.e); return qpos(a)?qd(a,qsub(Q(1),p.e)):null; },
  w:(x,p)=>{ const r=qd(qsub(qd(Q(1),x),p.e),qsub(Q(1),p.e)); return W3_r17space2(r,[['the dry share is taken off but not divided out',qsub(qd(Q(1),x),p.e)],['the dry share is left out, the payload share taken as one over the mass ratio',qd(Q(1),x)],['the dry share is divided out but not taken off',qd(qd(Q(1),x),qsub(Q(1),p.e))],['the dry share is added, not taken off',qd(qa(qd(Q(1),x),p.e),qsub(Q(1),p.e))]]); },
  ln:(x,p,r)=>'π = (1/'+qs(x)+' − '+qs(p.e)+') ÷ (1 − '+qs(p.e)+') = '+r});
sd('17·space2.ratios','17·space2','mass ratios',()=>pick([2,3,4,5,Q(5,2),Q(10,3),Q(5,4)]));
//@st
const OK_r17space2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17space2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17space2=(r,u,c)=>OK_r17space2(r,u)&&V_r17space2(r,u,c).length===3;
/* measure: kilonewtons on the test stand to the working speed, thrust over flow */
T('17·space2.measure','17·space2','kilonewtons','metres a second','the measure technique',
  q=>{ const m=pk([300,250,200,400,500,600].filter(m=>qf(q.v)*1000/m>=1000&&qf(q.v)*1000/m<=4500&&C_r17space2(qd(qm(q.v,Q(1000)),Q(m)),'metres a second',[[qd(q.v,Q(m)),''],[qd(qm(q.v,Q(2000)),Q(m)),''],[qd(qm(q.v,Q(1000)),Q(m+9)),''],[qd(qm(q.v,Q(500)),Q(m)),'']]))); return m?{m}:null; },
  p=>'that is an engine’s thrust read by the load cell on a test stand, while the meters in its feed lines read '+p.m+' kg of propellant a second; its working speed is the thrust over the flow: find it in metres a second',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.m)),
  (p,x)=>V_r17space2(qd(qm(x,Q(1000)),Q(p.m)),'metres a second',[[qd(x,Q(p.m)),'kilonewtons are taken as newtons'],[qd(qm(x,Q(2000)),Q(p.m)),'the thrust is taken as half the flow times the speed, as in a moving body’s energy'],[qd(qm(x,Q(500)),Q(p.m)),'the flow is counted twice, once for each propellant']]));
/* measure: square metres of nozzle exit to the thrust the open air takes off at sea level, 101.3 kPa times the area */
T('17·space2.exit','17·space2','square metres','kilonewtons','the measure technique',
  q=>qf(q.v)<=20&&C_r17space2(qm(q.v,Q(1013,10)),'kilonewtons',[[qm(q.v,Q(1013)),''],[qd(q.v,Q(1013,10)),''],[qm(q.v,Q(168,5)),''],[qm(q.v,Q(169)),''],[qm(q.v,Q(1013,5)),'']])?{}:null,
  ()=>'that is the area of an engine’s nozzle exit; at sea level the open air, at 101.3 kPa, presses on the exit and pushes back, so the engine’s sea-level thrust is less than its vacuum thrust at the same flow: find the difference, in kilonewtons',
  (p,x)=>qm(x,Q(1013,10)),
  (p,x)=>V_r17space2(qm(x,Q(1013,10)),'kilonewtons',[[qm(x,Q(1013)),'the air’s pressure is read as 1013, its figure in hectopascals'],[qd(x,Q(1013,10)),'the area is divided by the pressure'],[qm(x,Q(168,5)),'the exit’s own pressure, 67.7 kPa, is taken off the air’s'],[qm(x,Q(169)),'the exit’s own pressure, 67.7 kPa, is added to the air’s'],[qm(x,Q(1013,5)),'the air’s push is counted twice, taken off at sea level and added again in vacuum']]));
/* gravity-toll: metres a second of working speed to the speed gravity takes straight up, (u/n)(1 − 1/R) */
T('17·space2.toll','17·space2','metres a second','metres a second','the gravity-toll technique',
  (q,c)=>{ if(!(qf(q.v)>=600&&qf(q.v)<=9000)) return null; const L=[]; [Q(6,5),Q(5,4),Q(7,5),Q(3,2),Q(2),Q(3),Q(4,3),Q(5,2)].forEach(n=>[Q(1,4),Q(1,3),Q(1,5),Q(1,2),Q(2,5),Q(1,6),Q(3,10)].forEach(i=>L.push([n,i]))); const C=pk(L.filter(([n,i])=>{ const r=qm(qd(q.v,n),qa(Q(1),qn(i))); return C_r17space2(r,'metres a second',[[qd(q.v,n),''],[qm(qm(q.v,n),qa(Q(1),qn(i))),''],[qm(q.v,qa(Q(1),qn(i))),''],[qm(qd(q.v,n),i),''],[qd(q.v,qm(n,qa(Q(1),qn(i)))),''],[qd(qm(qd(q.v,n),qa(Q(1),qn(i))),Q(2)),'']]); }));
    return C?{n:C[0],i:C[1]}:null; },
  p=>'that is the working speed of a stage climbing straight up at steady thrust; its liftoff thrust is '+(Math.round(qf(p.n)*100)/100)+' times its weight, and it burns down to '+qs(p.i)+' of its loaded mass; gravity takes g times the burn time, (u/n)(1 − 1/R): find that toll, in metres a second',
  (p,x)=>qm(qd(x,p.n),qa(Q(1),qn(p.i))),
  (p,x)=>V_r17space2(qm(qd(x,p.n),qa(Q(1),qn(p.i))),'metres a second',[[qd(x,p.n),'the share burned, 1 − 1/R, is left out'],[qm(qm(x,p.n),qa(Q(1),qn(p.i))),'the speed is multiplied by the thrust-to-weight, not divided'],[qm(x,qa(Q(1),qn(p.i))),'the thrust-to-weight is left out'],[qm(qd(x,p.n),p.i),'the share left, 1/R, is used for the share burned'],[qd(x,qm(p.n,qa(Q(1),qn(p.i)))),'the share burned is divided by, not multiplied'],[qd(qm(qd(x,p.n),qa(Q(1),qn(p.i))),Q(2)),'the toll is halved, as if gravity worked only half the burn']]));
/* stage-split: tonnes above a stage to the loaded stage, the mass above over its payload share */
T('17·space2.split','17·space2','tonnes','tonnes','the stage-split technique',
  q=>{ const s=pk([Q(1,4),Q(1,5),Q(1,6),Q(1,8),Q(2,9)].filter(s=>qf(q.v)<=500&&C_r17space2(qd(q.v,s),'tonnes',[[qm(q.v,s),''],[qa(qd(q.v,s),q.v),''],[qd(q.v,qa(Q(1),qn(s))),''],[qd(q.v,qm(s,Q(2))),'']]))); return s?{s}:null; },
  p=>'that is everything a lower stage carries, the loaded stage above it and its payload; this stage’s payload share, the mass it carries over its own loaded mass, is '+qs(p.s)+', and stages are sized from the top down: find this stage’s loaded mass, carried mass included, in tonnes',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r17space2(qd(x,p.s),'tonnes',[[qm(x,p.s),'the mass above is multiplied by the payload share, not divided'],[qa(qd(x,p.s),x),'the mass above is counted again on top'],[qd(x,qa(Q(1),qn(p.s))),'one less the payload share is used'],[qd(x,qm(p.s,Q(2))),'the payload share is doubled, as if shared by two stages']]));
//@src
S('17·space2.s_stand','17·space2','kilonewtons','an engine on a test stand',()=>{ const n=pk([600,750,870,900,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' fires a kerosene engine on a test stand at '+AT()+': its load cell reads '+n.toLocaleString('en-US')+' kN.'}; });
S('17·space2.s_exit','17·space2','square metres','a nozzle’s exit',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' measures the exit of a first-stage engine’s nozzle at '+AT()+': its area is '+n+' square '+(n===1?'metre':'metres')+'.'}; });
S('17·space2.s_payload','17·space2','tonnes','a payload for a launcher',()=>{ const n=pk([5,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' plans a launcher at '+AT()+' for a satellite and its upper stage of '+n+' tonnes.'}; });
