/* 15·meas How Does a Pressure Difference Tell You the Flow? (measuring instruments, rung 15). Techniques: jet, push, narrowing, gauging,
   bench, siphon, relief, one-way. Numbers only from the page: v = √(2p/ρ), water 1000 kg a cubic metre; √(2gh), g = 9.8; push ρQv = 2pA
   (350 kPa on 4.9 cm² gives about 344 N); U-tube columns ρgh, mercury 13,600 in water (12,600 net); discharge coefficients 0.98 for a
   smooth narrowing, 0.6 for a sharp opening, 0.62 for a notch; strips of width times depth times mean speed (2 m × 0.4 m × 0.3 m/s);
   a still column 10.1 m, less the drop (9.3 m for 0.8 m); relief area Q ÷ (C v); one-way ratio 6 kPa ÷ 3 kPa = 2.
   Other pressures, depths, openings and ratios are made-up cases, picked so every root is exact.
   No link: the bench technique names readings (a float's height, a beat, a picture's distance) whose constants the page leaves to
   calibration; the push's reach needs √(2h/g), exact only for odd heights. */
//@st
const SI_r15meas=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15meas=v=>nice(v)&&SI_r15meas(v);
const V_r15meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15meas(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT_r15meas=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>1e12||v.q>1e12) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* jet: a pressure difference in kilopascals to the speed of a water jet, √(2p/ρ) */
T('15·meas.jet','15·meas','kilopascals','metres a second','the jet technique',
  (q,c)=>{ if(qf(q.v)>500000) return null; const v=RT_r15meas(qm(q.v,Q(2))); return v&&OK_r15meas(v)&&OK_r15meas(qm(q.v,Q(2)))?{}:null; },
  ()=>'that is the pressure difference driving water, 1000 kilograms a cubic metre, out through an opening; the work the pressure does on each cubic metre becomes its energy of motion, so the speed is the square root of twice the pressure over the density: find the jet’s speed in metres a second',
  (p,x)=>RT_r15meas(qm(x,Q(2))),
  (p,x)=>V_r15meas(RT_r15meas(qm(x,Q(2))),[[qm(x,Q(2)),'the square root is forgotten'],[RT_r15meas(x),'the 2 is left out'],[x,'the square root is taken as halving the doubled pressure'],[RT_r15meas(qd(x,Q(2))),'the pressure is halved, not doubled']]));
/* jet: a depth of water above an opening to the jet's speed, √(2gh) with g = 9.8 */
T('15·meas.depth','15·meas','metres','metres a second','the jet technique',
  (q,c)=>{ if(qf(q.v)>200) return null; const v=RT_r15meas(qm(q.v,Q(98,5))); return v&&OK_r15meas(v)&&qf(v)>=1?{}:null; },
  ()=>'that is the depth of water above an opening, so the pressure there is ρgh and the jet leaves at the square root of 2 × 9.8 × the depth: find its speed in metres a second',
  (p,x)=>RT_r15meas(qm(x,Q(98,5))),
  (p,x)=>V_r15meas(RT_r15meas(qm(x,Q(98,5))),[[qm(x,Q(98,5)),'the square root is forgotten'],[RT_r15meas(qm(x,Q(49,5))),'the 2 is left out'],[qm(x,Q(49,5)),'the depth is taken as giving the speed directly, g times h'],[qd(RT_r15meas(qm(x,Q(98,5))),Q(2)),'the speed is halved, as for an average over the fall']]));
/* jet: a jet's speed to its flow through an opening of A square centimetres, in litres a second */
T('15·meas.flow','15·meas','metres a second','litres a second','the jet technique',
  (q,c)=>{ if(qf(q.v)>1000) return null; const A=pk([2,5,4,10,1,8,Q(1,2)].map(a=>typeof a==='number'?Q(a):a).filter(A=>OK_r15meas(qd(qm(q.v,A),Q(10))))); return A?{A}:null; },
  p=>'that is the speed of a jet leaving an opening of '+qs(p.A)+' square centimetres, and the flow is the area times the speed: find the flow in litres a second',
  (p,x)=>qd(qm(x,p.A),Q(10)),
  (p,x)=>V_r15meas(qd(qm(x,p.A),Q(10)),[[qm(x,p.A),'square centimetres times metres a second is taken as litres'],[qd(qm(x,p.A),Q(100)),'the square centimetres are turned to square metres by 100 only once and litres forgotten'],[qd(x,qm(p.A,Q(10))),'the speed is divided by the area']]));
/* push: the pressure at a nozzle to the push of the jet on it, twice the pressure times the opening's area */
T('15·meas.push','15·meas','kilopascals','newtons','the push technique',
  (q,c)=>{ if(qf(q.v)>5000) return null; const A=pk([Q(49,10),Q(5),Q(2),Q(10),Q(4),Q(1)].filter(A=>OK_r15meas(qd(qm(q.v,A),Q(5))))); return A?{A}:null; },
  p=>'that is the pressure at a smooth nozzle with an opening of '+String(p.A.p/p.A.q)+' square centimetres; the momentum leaving each second, ρQv, comes back on the nozzle and is twice the pressure times the area: find the push in newtons',
  (p,x)=>qd(qm(x,p.A),Q(5)),
  (p,x)=>V_r15meas(qd(qm(x,p.A),Q(5)),[[qd(qm(x,p.A),Q(10)),'the push is taken as the pressure times the area, once'],[qd(qm(x,p.A),Q(20)),'the push is halved, as if half the momentum came back'],[qm(qm(x,p.A),Q(2)),'kilopascals times square centimetres is taken as newtons']]));
/* narrowing: the height a U-tube column stands to the pressure difference, the column's weight ρgh */
T('15·meas.column','15·meas','millimetres','kilopascals','the narrowing technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const k=pk([[1000,'water, with air above both arms'],[12600,'mercury, with water above both arms']].filter(k=>OK_r15meas(qd(qm(q.v,Q(k[0]*98)),Q(10000000))))); return k?{r:k[0],m:k[1]}:null; },
  p=>'that is how much higher a U-tube’s column stands in one arm, the tube holding '+p.m+' and the columns weighing '+p.r.toLocaleString('en-US')+' kilograms a cubic metre net, with g = 9.8; the pressure difference is ρgh: find it in kilopascals',
  (p,x)=>qd(qm(x,Q(p.r*98)),Q(10000000)),
  (p,x)=>V_r15meas(qd(qm(x,Q(p.r*98)),Q(10000000)),[[qd(qm(x,Q(p.r*98)),Q(10000)),'the millimetres are left as metres'],[qd(qm(x,Q(p.r===1000?13600*98:1000*98)),Q(10000000)),p.r===1000?'mercury’s density is used':'the water’s weight on the other side is not taken off'],[qd(qm(x,Q(p.r)),Q(1000000)),'g is left out']]));
/* narrowing: an ideal flow to the true flow, times the meter's discharge coefficient */
T('15·meas.coef','15·meas','litres a second','litres a second','the narrowing technique',
  (q,c)=>{ if(qf(q.v)>10000) return null; const k=pk([[Q(49,50),'a smooth narrowing'],[Q(3,5),'a thin plate with a hole'],[Q(31,50),'a notch in a board']].filter(k=>OK_r15meas(qm(q.v,k[0])))); return k?{C:k[0],m:k[1]}:null; },
  p=>'that is the ideal flow the energy balance gives through '+p.m+', whose discharge coefficient is '+String(p.C.p/p.C.q)+': find the true flow in litres a second',
  (p,x)=>qm(x,p.C),
  (p,x)=>V_r15meas(qm(x,p.C),[[qd(x,p.C),'the ideal is divided by the coefficient'],[qm(x,qa(Q(1),qn(p.C))),'only the part lost is given'],[qm(x,qe(p.C,Q(49,50))?Q(3,5):Q(49,50)),'another meter’s coefficient is used']]));
/* gauging: one strip across a river, its mean speed to its flow, speed times depth times width */
T('15·meas.strip','15·meas','metres a second','cubic metres a second','the gauging technique',
  (q,c)=>{ if(qf(q.v)>10) return null; const k=pk([[2,Q(2,5)],[2,Q(4,5)],[2,Q(1)],[2,Q(1,2)],[3,Q(3,5)],[1,Q(6,5)]].filter(([w,d])=>OK_r15meas(qm(qm(q.v,Q(w)),d)))); return k?{w:k[0],d:k[1]}:null; },
  p=>'that is the mean speed of a stream across one strip '+p.w+' m wide and '+String(p.d.p/p.d.q)+' m deep, read while wading across in steps: find the strip’s flow in cubic metres a second',
  (p,x)=>qm(qm(x,Q(p.w)),p.d),
  (p,x)=>V_r15meas(qm(qm(x,Q(p.w)),p.d),[[qm(x,p.d),'the strip’s width is left out'],[qm(x,Q(p.w)),'the depth is left out'],[qa(qa(x,Q(p.w)),p.d),'speed, width and depth are added']]));
/* siphon: the drop from surface to outlet to the highest the bend may stand, a still column of 10.1 m less the drop */
T('15·meas.bend','15·meas','metres','metres','the siphon technique',
  (q,c)=>{ if(qf(q.v)>=10) return null; const v=qa(Q(101,10),qn(q.v)); return qf(v)>=1&&OK_r15meas(v)?{}:null; },
  ()=>'that is the drop from a water butt’s surface down to a siphon’s outlet; the air holds up a still column of water 10.1 m high after the vapour push is taken off, and the running water’s speed takes away exactly the drop: find the highest the bend may stand above the surface, in metres',
  (p,x)=>qa(Q(101,10),qn(x)),
  (p,x)=>V_r15meas(qa(Q(101,10),qn(x)),[[Q(101,10),'the running siphon is taken to lift as a still column'],[qa(Q(101,10),x),'the drop is added'],[qa(Q(101,10),qn(qm(x,Q(2)))),'the drop is taken off twice']]));
/* relief: the worst flow in litres a second to the relief opening in square centimetres, Q ÷ (C v) */
T('15·meas.relief','15·meas','litres a second','square centimetres','the relief technique',
  (q,c)=>{ if(qf(q.v)>1000) return null; const k=pk([[800,40],[450,30],[200,20],[1250,50],[1800,60],[50,10]].filter(([P,v])=>OK_r15meas(qd(qm(q.v,Q(10)),qm(Q(3,5),Q(v)))))); return k?{P:k[0],v:k[1]}:null; },
  p=>'that is the most a pump can force into a vessel with its outlet shut; at the highest pressure the vessel may reach, '+p.P.toLocaleString('en-US')+' kilopascals above the open air, water leaves a sharp opening at '+p.v+' m a second with a discharge coefficient of 0.6: find the least opening in square centimetres',
  (p,x)=>qd(qm(x,Q(10)),qm(Q(3,5),Q(p.v))),
  (p,x)=>V_r15meas(qd(qm(x,Q(10)),qm(Q(3,5),Q(p.v))),[[qd(qm(x,Q(10)),Q(p.v)),'the discharge coefficient is left out'],[qd(qm(qm(x,Q(10)),Q(3,5)),Q(p.v)),'the coefficient multiplies instead of dividing'],[qd(qm(x,Q(10)),qm(Q(3,5),Q(2*p.v))),'the speed is taken at the set pressure’s double']]));
/* one-way: the forward pressure drop to the backward drop at the same flow, times the channel's one-way ratio */
T('15·meas.oneway','15·meas','kilopascals','kilopascals','the one-way technique',
  (q,c)=>{ if(qf(q.v)>5000) return null; const k=pk([2,Q(3,2),3,Q(5,2),4].map(k=>typeof k==='number'?Q(k):k).filter(k=>OK_r15meas(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the pressure drop forward through a channel with side loops, and its one-way ratio, the drop backward over the drop forward at the same flow, is '+qs(p.k)+': find the backward drop in kilopascals',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r15meas(qm(x,p.k),[[qd(x,p.k),'the ratio is turned upside down'],[qa(x,p.k),'the ratio is added as kilopascals'],[qm(x,qm(p.k,p.k)),'the ratio is squared, as the loss goes as v²']]));
//@src
S('15·meas.s_pump','15·meas','kilopascals','a pump’s pressure',()=>{ const n=pk([8,18,32,50,200,450,800,128,72]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a water pump at '+AT()+': '+n+' kilopascals above the air.'}; });
S('15·meas.s_worst','15·meas','litres a second','a pump’s worst flow',()=>{ const n=pk([18,24,30,36,12,6,9]), w=pk(WHO); return {v:Q(n),story:w+' reads a pump’s sheet at '+AT()+': with its outlet shut it can force in '+n+' litres a second.'}; });
S('15·meas.s_head','15·meas','metres','water above an outlet',()=>{ const n=pk([Q(1,10),Q(2,5),Q(9,10),Q(8,5),Q(5,2),Q(18,5)]), w=pk(WHO); return {v:n,story:w+' measures a tank at '+AT()+': the water stands '+String(n.p/n.q)+' metres above its outlet.'}; });
