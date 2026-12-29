/* 28·elec2 How Does a Hot Wire in a Bottle Amplify? (electrical engineering, rung 28). Techniques: hot-wire, hot-to-cold, grid-steer,
   slope-gain, three-number, heater-cost. The live web already holds 28·elec2.steer, .gain and .heaters, the source 28·elec2.s_tubes and
   the circuit ckt.tube. This file adds the three-number technique. Numbers from the page: s = 2 mA/V and r = 10 kΩ give μ = 20 and a
   gain of 15 into 30 kΩ; s = 1.6 mA/V and r = 62.5 kΩ give μ = 100. The other tubes and loads are made-up cases.
   No link: the hot-wire and hot-to-cold techniques say whether current flows, not how much. */
//@nl
const W_r28elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* three-number: μ = s · r, with s in milliamps a volt and r in kilohms */
nl('28·elec2.mu',{cite:'the three-number technique',mk:()=>{ const s=pick([[Q(2),'2'],[Q(4),'4'],[Q(5),'5'],[Q(8,5),'1.6']]); return {s:s[0],w:s[1]}; },
  say:(p,x,nm)=>'a tube’s plate current rises '+p.w+' milliamps for each volt on its grid, and its plate resistance is '+nm+' kilohms; give the most it can amplify, μ, the steering slope times the plate resistance',
  f:(x,p)=>x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r28elec2(qm(x,p.s),[['the plate resistance is divided by the slope',qd(x,p.s)],['the slope is added to the plate resistance',qa(x,p.s)],['the slope is used twice',qm(x,qm(p.s,p.s))],['the slope is divided by the plate resistance',qd(p.s,x)]]),
  ln:(x,p,r)=>'μ = s · r = '+p.w+' mA/V · '+qs(x)+' kΩ = '+r});
sd('28·elec2.plates','28·elec2','plate resistances in kilohms',()=>pick([5,10,20,25,50,Q(125,2)]));
//@st
const V_r28elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* three-number: a change at the grid to the change at the plate into a real load, μR/(R + r) with μ = s·r */
T('28·elec2.three','28·elec2','millivolts','millivolts','the three-number technique',
  q=>{ const c=pk([[2,10,30],[2,10,40],[4,25,75],[1,20,60],[5,10,40],[2,20,60]].filter(([s,r,R])=>{ const v=qm(q.v,Q(s*r*R,R+r)); return nice(v)&&qf(v)<=60000; })); return c?{s:c[0],r:c[1],R:c[2]}:null; },
  p=>'that is a change at the grid of a tube whose plate current rises '+p.s+(p.s===1?' milliamp':' milliamps')+' for each volt on the grid and whose plate resistance is '+p.r+' kilohms; its plate feeds a load of '+p.R+' kilohms, and the gain is μR/(R + r) with μ the slope times the plate resistance: find the size of the change at the plate, in millivolts',
  (p,x)=>qm(x,Q(p.s*p.r*p.R,p.R+p.r)),
  (p,x)=>V_r28elec2(qm(x,Q(p.s*p.r*p.R,p.R+p.r)),[[qm(x,Q(p.s*p.r)),'the full μ is used, as into a load of endless resistance'],[qm(x,Q(p.s*p.R)),'the plate’s own say is left out, as in the slope-gain technique'],[qm(x,Q(p.s*p.r*p.r,p.R+p.r)),'the divider is turned over, the plate resistance on top'],[qm(x,Q(p.s*p.R*p.r,p.R)),'the load and the plate resistance are taken to multiply, not divide']]));
