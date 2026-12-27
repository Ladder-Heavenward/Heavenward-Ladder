/* 9·auto6 How High Can a Vacuum Truck Lift a Tank Empty? (road vehicles, rung 9). Techniques: air-pump, ceiling, squeeze, offload.
   Numbers only from the page: tank 10 m³, the pump takes air that would fill 1 m³ more each pass, so ten elevenths is left; open air
   101 kPa; waste about 1050 kg a cubic metre, water 1000, mercury 13.6 times water; ceiling = pressure over density × 10; the hose
   loses about 2 m flowing; vacuum × area on an end of about 2.54 m² (said as about 5/2) and a hatch 0.5 m across (about 1/5 m²);
   10 N a kg; offload: depth pressure plus the air's gauge pressure, relief at 50 kPa. Other tank sizes and areas are made-up cases.
   All techniques linked. */
//@st
const V3_r09auto6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r09auto6=(a,b)=>qa(a,qm(b,Q(-1)));
/* air-pump: one pass of the pump leaves V/(V+1) of the air, so of the full pressure */
T('9·auto6.pass','9·auto6','kilopascals','kilopascals','the air-pump technique',
  q=>{ if(qf(q.v)>200) return null; const V=pk([10,5,4,3,9].filter(V=>nice(qm(q.v,Q(V,V+1))))); return V?{V}:null; },
  p=>'that is the full pressure of the air in a sealed tank of '+p.V+' cubic metres, and one pass of the vane pump takes away the air that would fill 1 cubic metre more, at the same volume and temperature: find the full pressure after that pass, in kilopascals',
  (p,x)=>qm(x,Q(p.V,p.V+1)),
  (p,x)=>V3_r09auto6(qm(x,Q(p.V,p.V+1)),[[qm(x,Q(p.V-1,p.V)),'the pump’s cubic metre is taken as a share of the tank alone'],[qm(x,Q(1,p.V+1)),'the share taken out is given, not the share left'],[qm(x,Q(p.V+1,p.V)),'the share is turned upside down, so the pressure rises']]));
/* ceiling: the vacuum on the gauge to the most height a suction lift holds up, pressure over density × 10 */
T('9·auto6.ceil','9·auto6','kilopascals','metres','the ceiling technique',
  q=>{ if(qf(q.v)>100) return null; const c=pk([['water',1000],['septic waste',1050],['mercury',13600]].filter(c=>nice(qm(q.v,Q(100,c[1]))))); return c?{s:c[0],d:c[1]}:null; },
  p=>'that is the vacuum on a suction truck’s gauge, how far its tank sits below the open air’s 101 kPa; the open air holds up a column of the load no taller than that pressure over the load’s density times 10, and the load is '+p.s+' at '+p.d.toLocaleString('en-US')+' kg a cubic metre: find the most height it can be lifted, in metres',
  (p,x)=>qm(x,Q(100,p.d)),
  (p,x)=>V3_r09auto6(qm(x,Q(100,p.d)),[[qd(x,Q(10)),'the vacuum is divided by 10 000 as if every load were water'],[qm(SUB_r09auto6(Q(101),x),Q(100,p.d)),'the pressure left in the tank is used, not the vacuum'],[Q(10100,p.d),'the ceiling with no air left is given, though some is left'],[qm(x,Q(p.d,100000)),'the density is put on top']]));
/* ceiling: a still column's height to the lift counted on while flowing, less the hose's loss */
T('9·auto6.hose','9·auto6','metres','metres','the ceiling technique',
  (q,c)=>{ const h=pk([1,2,3].filter(h=>qf(q.v)>h&&qf(q.v)<=12)); return h?{h}:null; },
  p=>'that is the most height a suction truck could hold its load up, standing still; flowing, rubbing along the hose takes a share of the push worth '+p.h+' m of height: find the lift it can count on while flowing, in metres',
  (p,x)=>SUB_r09auto6(x,Q(p.h)),
  (p,x)=>V3_r09auto6(SUB_r09auto6(x,Q(p.h)),[[qa(x,Q(p.h)),'the hose’s loss is added'],[x,'the hose’s loss is left out, as if the load stood still'],[SUB_r09auto6(x,Q(2*p.h)),'the loss is counted twice, once each way']]),{par:1});
/* squeeze: the vacuum to the open air's push on a part of the tank, vacuum × area */
T('9·auto6.squeeze','9·auto6','kilopascals','kilonewtons','the squeeze technique',
  q=>{ if(qf(q.v)>101) return null; const c=pk([['a round end of the tank, about 5/2 square metres',Q(5,2)],['a round end of a smaller tank, about 2 square metres',Q(2)],['a round hatch 0.5 m across, about 1/5 of a square metre',Q(1,5)],['a flat side panel of 3 square metres',Q(3)]].filter(c=>nice(qm(q.v,c[1])))); return c?{s:c[0],A:c[1]}:null; },
  p=>'that is how far an emptied tank sits below the open air’s pressure, and the open air pushes on '+p.s+', with that pressure times the area, a kilopascal on a square metre being a kilonewton: find the push in kilonewtons',
  (p,x)=>qm(x,p.A),
  (p,x)=>V3_r09auto6(qm(x,p.A),[[qd(x,p.A),'the pressure is divided by the area'],[qm(x,qm(Q(2),p.A)),'both ends are counted on the one part'],[qm(Q(101),p.A),'the open air’s whole pressure is used, not the difference across the wall']]));
/* squeeze: a push in kilonewtons to the mass that would weigh as much, 10 N a kg */
T('9·auto6.mass','9·auto6','kilonewtons','kilograms','the squeeze technique',
  q=>qf(q.v)>0&&qf(q.v)<=99&&nice(qm(q.v,Q(100)))?{}:null,
  ()=>'that is the open air’s push on an emptied tank’s end, and a kilogram weighs about 10 newtons: find the mass that would press as hard, in kilograms',
  (p,x)=>qm(x,Q(100)),
  (p,x)=>V3_r09auto6(qm(x,Q(100)),[[qm(x,Q(1000)),'the kilonewtons are turned into newtons and not divided by 10'],[qm(x,Q(10)),'the kilonewtons are multiplied by 10, not turned into newtons first'],[qd(x,Q(10)),'the push is divided by 10 as it stands']]));
/* offload: depth of load in the tank to the pressure it pushes out with, density × 10 × depth */
T('9·auto6.depth','9·auto6','metres','kilopascals','the offload technique',
  q=>{ if(qf(q.v)>4) return null; const c=pk([['septic waste',1050],['water',1000]].filter(c=>nice(qm(q.v,Q(c[1],100))))); return c?{s:c[0],d:c[1]}:null; },
  p=>'that is how deep '+p.s+', at '+p.d.toLocaleString('en-US')+' kg a cubic metre, stands over the open valve at the back of a truck’s tank, and its depth’s pressure is density times 10 times depth: find that pressure in kilopascals',
  (p,x)=>qm(x,Q(p.d,100)),
  (p,x)=>V3_r09auto6(qm(x,Q(p.d,100)),[[qm(x,Q(10)),'the load is taken as water'],[qm(x,Q(p.d,1000)),'the 10 newtons a kilogram is left out'],[qm(x,Q(100,p.d)),'the ceiling’s height rule is used backwards'],[qd(x,Q(10)),'the depth is divided by 10']]));
/* offload: the air blown in, at the gauge, plus the load's own depth pressure */
T('9·auto6.boost','9·auto6','kilopascals','kilopascals','the offload technique',
  (q,c)=>{ if(qf(q.v)>150) return null; return {d:pk([10,15,20])}; },
  p=>'that is the gauge pressure of air a vacuum truck’s pump, turned round by its four way valve, blows into the tank, and the load’s own depth gives '+p.d+' kPa more at the open back valve: find the push across the valve, in kilopascals',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V3_r09auto6(qa(x,Q(p.d)),[[Q(p.d),'the air’s pressure is forgotten'],[qa(x,Q(p.d+101)),'the open air is counted in, though it presses on the outlet too'],[qa(qm(x,Q(2)),Q(p.d)),'the air’s pressure is counted twice']]),{par:1});
//@src
S('9·auto6.s_gauge','9·auto6','kilopascals','a vacuum gauge',()=>{ const n=pk([50,55,60,70,80,84,90]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a septic truck’s tank at '+AT()+': a vacuum of '+n+' kPa.'}; });
S('9·auto6.s_depth','9·auto6','metres','a tank’s load',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' dips a truck’s tank at '+AT()+': the waste stands '+n+' m deep.'}; });
