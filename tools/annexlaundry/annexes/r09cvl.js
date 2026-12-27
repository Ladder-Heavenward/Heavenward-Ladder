/* 9·cvl How Much Water Does a Catchment Give? (civil engineering, rung 9). Techniques: catchment, dryness-curve, patch,
   running-total check, pan, runoff-number, routing, crop, tank, sand-store, ice-store.
   Numbers only from the page: a catchment of 50 km², 12.5 million m³ (12,500 thousand), 800 mm of rain, 250 mm runoff, 30 mm stored;
   dryness 0.5, 1, 2, 3 giving shares dried 0.44, 0.69, 0.89, 0.96; patches 20, 18, 12 km² for gauges of 900, 700, 600 mm; steps 0.9
   and 1.1; lake factor 0.7, a cover over nine tenths stopping eight tenths; runoff (P − 0.2S)² ÷ (P + 0.8S); routing weights 0.05,
   0.43, 0.52 every six hours; crop factors 0.4, 0.8, 1.15, 0.7; soil holding 50 mm in reach; a roof keeps eight tenths, a millimetre on a
   square metre is a litre; pore share 0.35, giving share 0.25; ice melts about 2 cm a day, a cone of 2,000 m³.
   Other catchment sizes, gauge readings, steps, flows, roofs, holds and stores are made-up cases.
   No new units. Routing also has a number link beside its station (as 9·strc2's fill-time does). No link: the tank tally runs month by month through a table (a list, not one amount in and one out). */
//@nl
const W_r09cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* routing, on plain numbers (the station 9·cvl.route walks the same step in cubic metres a second) */
nl('9·cvl.wave',{cite:'the routing technique',mk:()=>{ const a=pick([10,20,40,60,100]); return {a,b:a}; },
  say:(p,x,nm)=>'a river stretch’s routing weights are 0.05 on the new inflow, 0.43 on the last inflow and 0.52 on the last outflow; six hours ago '+p.a+' flowed in and '+p.b+' flowed out, and now '+nm+' flows in: give the new outflow, in the same units',
  f:(x,p)=>qpos(x)&&qlt(x,Q(2000))?qa(qm(x,Q(1,20)),Q(43*p.a+52*p.b,100)):null,
  w:(x,p)=>W_r09cvl(qa(qm(x,Q(1,20)),Q(43*p.a+52*p.b,100)),[['the weights on the new and last inflows are swapped',qa(qm(x,Q(43,100)),Q(5*p.a+52*p.b,100))],['the wave is taken to pass the stretch unchanged',x],['the three flows are given equal weight',qd(qa(x,Q(p.a+p.b)),Q(3))],['the outflow is taken to stay as it was',Q(p.b)],['the new inflow and the last outflow are averaged',qd(qa(x,Q(p.b)),Q(2))]]),
  ln:(x,p,r)=>'0.05 × '+qs(x)+' + 0.43 × '+p.a+' + 0.52 × '+p.b+' = '+r});
sd('9·cvl.flows','9·cvl','flows into a river stretch',()=>pick([20,30,40,50,60,70,80,100,120,150,200]));
//@st
const qsub_r09cvl=(a,b)=>qa(a,qn(b)), F_r09cvl=a=>a.p/a.q;
const V_r09cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09cvl(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* catchment: thousand cubic metres of runoff over A km² to a depth in mm (1,000x m³ ÷ A million m² = x ÷ A mm) */
T('9·cvl.depth','9·cvl','thousand cubic metres','millimetres','the catchment technique',
  q=>{ const A=pk([20,25,40,50,80,100].filter(A=>{ const v=qd(q.v,Q(A)); return nice(v)&&F_r09cvl(v)>=1&&F_r09cvl(v)<=3000; })); return A?{A}:null; },
  p=>'that is the water a river carries past its gauge in a year, drained from a catchment of '+p.A+' square kilometres; a square kilometre is a million square metres, and a depth over the catchment is the volume over its area: find the runoff as a depth in millimetres',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r09cvl(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the volume is multiplied by the area, not divided'],[qd(x,Q(1000*p.A)),'the depth is left in metres'],[qm(x,Q(1000,p.A)),'a square kilometre is taken as a thousand square metres'],[qd(x,Q(10*p.A)),'the depth is given in centimetres'],[qm(x,Q(100,p.A)),'a square kilometre is taken as a hectare']]));
/* catchment: the water a river carries past its gauge in some hours to its mean flow (1,000 m³ a thousand, 3,600 seconds an hour) */
T('9·cvl.volume','9·cvl','thousand cubic metres','cubic metres a second','the catchment technique',
  q=>{ const hs=[1,2,5,6,10,12,24].filter(h=>{ const v=qm(q.v,Q(5,18*h)); return nice(v)&&F_r09cvl(v)>=1&&F_r09cvl(v)<=5000; }), hw=hs.filter(h=>qm(q.v,Q(5,18*h)).q===1), h=pk(hw.length?hw:hs); return h?{h}:null; },
  p=>'that is the water a river carries past its gauge in '+p.h+' hour'+(p.h===1?'':'s')+'; each thousand cubic metres is 1,000 cubic metres, and an hour is 3,600 seconds: find its mean flow, in cubic metres a second',
  (p,x)=>qm(x,Q(5,18*p.h)),
  (p,x)=>V_r09cvl(qm(x,Q(5,18*p.h)),[[qm(x,Q(1,3600*p.h)),'the thousands are not turned to cubic metres'],[qm(x,Q(50,3*p.h)),'an hour is taken as 60 seconds'],[qm(x,Q(5,18)),'only one hour is counted'],[qm(x,Q(1000,p.h)),'the seconds in an hour are left out'],[qm(x,Q(18*p.h,5)),'the time is multiplied, not divided']]));
/* catchment: rain less runoff less the store's gain is what dried away */
T('9·cvl.budget','9·cvl','millimetres','millimetres','the catchment technique',
  (q,c)=>{ if(q.v.q>4||F_r09cvl(q.v)>5000) return null; const RS=[]; for(const R of [20,50,100,150,200,250,300]) for(const S of [5,10,20,30,40]) if(F_r09cvl(q.v)-R-S>=F_r09cvl(q.v)/5) RS.push([R,S]); const c0=pk(RS); return c0?{R:c0[0],S:c0[1]}:null; },
  p=>'that is a year’s rain over a catchment, as a depth; the river carried '+p.R+' mm of it away and the ground held '+p.S+' mm more at the year’s end than at its start: find the depth that dried into the air, in millimetres',
  (p,x)=>qsub_r09cvl(x,Q(p.R+p.S)),
  (p,x)=>V_r09cvl(qsub_r09cvl(x,Q(p.R+p.S)),[[qsub_r09cvl(x,Q(p.R)),'the store’s gain is left out'],[qa(qsub_r09cvl(x,Q(p.R)),Q(p.S)),'the store’s gain is added, not taken off'],[qsub_r09cvl(x,Q(p.S)),'the runoff is left out'],[Q(p.R+p.S),'the runoff and store are given, not what is left']]),{par:1});
/* dryness-curve: rain to long-run runoff, rain × (1 − share dried at that dryness) */
const DRY_r09cvl=[[Q(1,2),'0.5',Q(11,25),'0.44'],[Q(1),'1',Q(69,100),'0.69'],[Q(2),'2',Q(89,100),'0.89'],[Q(3),'3',Q(24,25),'0.96']];
T('9·cvl.dry','9·cvl','millimetres','millimetres','the dryness-curve technique',
  (q,c)=>{ const i=pk([0,1,2,3].filter(i=>{ const v=qm(q.v,qsub_r09cvl(Q(1),DRY_r09cvl[i][2])), D=qm(q.v,DRY_r09cvl[i][0]); return nice(v)&&D.q===1&&F_r09cvl(D)<=9000&&F_r09cvl(q.v)<=4000; })); return i==null?null:{i}; },
  p=>{ const r=DRY_r09cvl[p.i]; return 'that is a year’s rain over a catchment with no river gauge, and its dryness, drying power over rain, is '+r[1]+'; the dryness curve gives '+r[3]+' of the rain dried away at that dryness: find the long-run runoff, in millimetres'; },
  (p,x)=>qm(x,qsub_r09cvl(Q(1),DRY_r09cvl[p.i][2])),
  (p,x)=>{ const r=DRY_r09cvl[p.i], o=DRY_r09cvl[p.i===0?1:p.i-1]; return V_r09cvl(qm(x,qsub_r09cvl(Q(1),r[2])),[[qm(x,r[2]),'the share dried is given, not the runoff'],[qm(x,qsub_r09cvl(Q(1),o[2])),'the curve is read one row off'],[qm(qm(x,r[0]),qsub_r09cvl(Q(1),r[2])),'the drying power is used in place of the rain'],[qd(x,r[0]),'the rain is divided by the dryness']]); });
/* patch: one gauge's catch with the other two, each weighted by its patch, over the whole area */
T('9·cvl.patch','9·cvl','millimetres','millimetres','the patch technique',
  (q,c)=>{ if(F_r09cvl(q.v)>3000) return null; const a=pk([[20,18,12],[30,10,10],[25,15,10],[24,16,10],[20,20,10]]), b=pk([500,600,700,800]), d=pk([500,600,700,800]);
    const v=qd(qa(qm(q.v,Q(a[0])),Q(b*a[1]+d*a[2])),Q(a[0]+a[1]+a[2])); return nice(v)?{a,b,d}:null; },
  p=>'that is a year’s catch at one of three rain gauges in a catchment, and its patch, the ground nearer to it than to any other gauge, is '+p.a[0]+' square kilometres; the other two caught '+p.b+' and '+p.d+' mm and stand for '+p.a[1]+' and '+p.a[2]+' square kilometres: find the rain over the whole catchment, in millimetres',
  (p,x)=>qd(qa(qm(x,Q(p.a[0])),Q(p.b*p.a[1]+p.d*p.a[2])),Q(p.a[0]+p.a[1]+p.a[2])),
  (p,x)=>{ const A=p.a[0]+p.a[1]+p.a[2]; return V_r09cvl(qd(qa(qm(x,Q(p.a[0])),Q(p.b*p.a[1]+p.d*p.a[2])),Q(A)),[[qd(qa(x,Q(p.b+p.d)),Q(3)),'the plain mean of the gauges is taken'],[qd(qa(qm(x,Q(p.a[2])),Q(p.b*p.a[1]+p.d*p.a[0])),Q(A)),'the first and last patches are swapped'],[qd(qa(qm(x,Q(p.a[0])),Q(p.b*p.a[1]+p.d*p.a[2])),Q(3)),'the weighted sum is divided by the three gauges, not the area']]); },{par:1});
/* running-total check: a moved gauge's later reading set back on the old footing, times old step over new */
const STEP_r09cvl=[[Q(9,10),'0.9',Q(11,10),'1.1'],[Q(9,10),'0.9',Q(6,5),'1.2'],[Q(4,5),'0.8',Q(1),'1'],[Q(6,5),'1.2',Q(1),'1'],[Q(1),'1',Q(6,5),'1.2']];
T('9·cvl.check','9·cvl','millimetres','millimetres','the running-total check technique',
  q=>{ const i=pk([0,1,2,3,4].filter(i=>nice(qd(qm(q.v,STEP_r09cvl[i][0]),STEP_r09cvl[i][2]))&&F_r09cvl(q.v)<=4000)); return i==null?null:{i}; },
  p=>{ const s=STEP_r09cvl[p.i]; return 'that is a year’s reading at a rain gauge after it was moved; against its neighbours’ mean, its running total climbed '+s[1]+' for every 1 before the move and '+s[3]+' after it: find the reading set back on the old footing, in millimetres'; },
  (p,x)=>{ const s=STEP_r09cvl[p.i]; return qd(qm(x,s[0]),s[2]); },
  (p,x)=>{ const s=STEP_r09cvl[p.i]; return V_r09cvl(qd(qm(x,s[0]),s[2]),[[qd(qm(x,s[2]),s[0]),'the new step is put over the old'],[qm(x,s[0]),'only the old step is used'],[qd(x,s[0]),'the reading is divided by the old step'],[x,'the reading is left as it was'],[qm(x,s[2]),'the reading is multiplied by the new step']]); });
/* pan: a pan's yearly loss to the lake's, times the lake factor 0.7 */
T('9·cvl.pan','9·cvl','millimetres','millimetres','the pan technique',
  q=>nice(qm(q.v,Q(7,10)))&&F_r09cvl(q.v)<=5000?{}:null,
  ()=>'that is a year’s loss from an open metal pan of water beside a reservoir, the daily drops in its level added; for this kind of pan the lake factor, the share of the pan’s loss a lake nearby loses, is 0.7: find the reservoir’s loss as a depth in millimetres',
  (p,x)=>qm(x,Q(7,10)),
  (p,x)=>V_r09cvl(qm(x,Q(7,10)),[[x,'the pan’s loss is taken as the lake’s'],[qd(x,Q(7,10)),'the loss is divided by the lake factor'],[qm(x,Q(3,10)),'the share the lake does not lose is given']]));
/* pan: a reservoir's yearly loss to the water a cover saves, share covered × share stopped */
const COV_r09cvl=[[Q(9,10),'nine tenths',Q(4,5),'eight tenths'],[Q(1,2),'half',Q(4,5),'eight tenths'],[Q(3,4),'three quarters',Q(4,5),'eight tenths'],[Q(9,10),'nine tenths',Q(1,2),'half']];
T('9·cvl.cover','9·cvl','thousand cubic metres','thousand cubic metres','the pan technique',
  q=>{ const i=pk([0,1,2,3].filter(i=>nice(qm(q.v,qm(COV_r09cvl[i][0],COV_r09cvl[i][2])))&&F_r09cvl(q.v)<=50000)); return i==null?null:{i}; },
  p=>{ const c=COV_r09cvl[p.i]; return 'that is the water a reservoir loses to the air in a year; a cover of floating black balls over '+c[1]+' of its surface stops '+c[3]+' of the loss where it lies: find the water the cover saves, in thousand cubic metres'; },
  (p,x)=>{ const c=COV_r09cvl[p.i]; return qm(x,qm(c[0],c[2])); },
  (p,x)=>{ const c=COV_r09cvl[p.i]; return V_r09cvl(qm(x,qm(c[0],c[2])),[[qm(x,c[0]),'only the share covered is used'],[qm(x,c[2]),'only the share stopped is used'],[qm(x,qsub_r09cvl(Q(1),qm(c[0],c[2]))),'the loss left is given, not the saving']]); });
/* runoff-number: a storm's depth to its runoff, (P − 0.2S)² ÷ (P + 0.8S), the ground holding S mm */
T('9·cvl.runoff','9·cvl','millimetres','millimetres','the runoff-number technique',
  (q,c)=>{ if(F_r09cvl(q.v)>500) return null; const S=pk([5,10,15,20,25,30,40,50,60,75,80,100,120,125,150,200,250,300].filter(S=>{ const a=qsub_r09cvl(q.v,Q(S,5)); return a.p>0&&nice(qd(qm(a,a),qa(q.v,Q(4*S,5)))); })); return S?{S}:null; },
  p=>'that is a storm’s rain on ground whose runoff number fixes that it can hold '+p.S+' mm; the first fifth of that, '+qs(Q(p.S,5))+' mm, is held before anything runs off, and the runoff is (P − 0.2S)² over (P + 0.8S): find the runoff in millimetres',
  (p,x)=>{ const a=qsub_r09cvl(x,Q(p.S,5)); return qd(qm(a,a),qa(x,Q(4*p.S,5))); },
  (p,x)=>{ const a=qsub_r09cvl(x,Q(p.S,5)); return V_r09cvl(qd(qm(a,a),qa(x,Q(4*p.S,5))),[[a,'all of the storm past the first fifth runs off'],[qd(qm(x,x),qa(x,Q(4*p.S,5))),'the first fifth is not held back'],[qd(qm(a,a),qa(x,Q(p.S))),'the whole of S is put below the line'],[qd(qm(a,a),x),'the 0.8S below the line is left out'],[qd(a,qa(x,Q(4*p.S,5))),'the top is not squared']]); });
/* routing: a new inflow to a stretch of river to its new outflow, 0.05 new in + 0.43 last in + 0.52 last out */
T('9·cvl.route','9·cvl','cubic metres a second','cubic metres a second','the routing technique',
  (q,c)=>{ if(F_r09cvl(q.v)>5000) return null; const ab=pk([[10,10],[20,20],[30,30],[40,40],[50,50],[60,60],[80,80],[100,100],[40,30],[70,60]].filter(([a,b])=>nice(qa(qm(q.v,Q(1,20)),Q(43*a+52*b,100))))); return ab?{a:ab[0],b:ab[1]}:null; },
  p=>'that is the flow into a stretch of river now; six hours before, '+p.a+' cubic metres a second flowed in and '+p.b+' flowed out at its far end, and the stretch’s weights are 0.05 on the new inflow, 0.43 on the last inflow and 0.52 on the last outflow: find the new outflow, in cubic metres a second',
  (p,x)=>qa(qm(x,Q(1,20)),Q(43*p.a+52*p.b,100)),
  (p,x)=>V_r09cvl(qa(qm(x,Q(1,20)),Q(43*p.a+52*p.b,100)),[[qa(qm(x,Q(43,100)),Q(5*p.a+52*p.b,100)),'the weights on the new and last inflows are swapped'],[x,'the wave is taken to pass the stretch unchanged'],[qd(qa(x,Q(p.a+p.b)),Q(3)),'the three flows are given equal weight'],[Q(p.b),'the outflow is taken to stay as it was'],[qd(qa(x,Q(p.b)),Q(2)),'the new inflow and the last outflow are averaged'],[qa(qm(x,Q(1,20)),Q(p.b)),'only the new inflow is weighted']]),{par:1});
/* crop: a month's standard drying to the crop's need, times the stage's crop factor */
const CROP_r09cvl=[['first month, when it is young',Q(2,5),'0.4'],['second month',Q(4,5),'0.8'],['third month, at full leaf',Q(23,20),'1.15'],['fourth month, as it ripens',Q(7,10),'0.7']];
T('9·cvl.crop','9·cvl','millimetres','millimetres','the crop technique',
  q=>{ const i=pk([0,1,2,3].filter(i=>nice(qm(q.v,CROP_r09cvl[i][1]))&&F_r09cvl(q.v)<=2000)); return i==null?null:{i}; },
  p=>{ const c=CROP_r09cvl[p.i]; return 'that is a month’s standard drying, what short, well-watered grass would lose; maize in its '+c[0]+', has a crop factor of '+c[2]+': find the crop’s need that month, in millimetres'; },
  (p,x)=>qm(x,CROP_r09cvl[p.i][1]),
  (p,x)=>{ const c=CROP_r09cvl[p.i], o=CROP_r09cvl[(p.i+1)%4]; return V_r09cvl(qm(x,c[1]),[[x,'the grass’s loss is taken as the crop’s'],[qd(x,c[1]),'the drying is divided by the crop factor'],[qm(x,o[1]),'the factor of the next stage is used'],[qm(x,CROP_r09cvl[(p.i+3)%4][1]),'the factor of the stage before is used']]); });
/* crop: a month's depth to water to the gap between waterings, what the soil holds in reach over the daily need */
T('9·cvl.gap','9·cvl','millimetres','days','the crop technique',
  (q,c)=>{ const H=pk([20,25,30,40,50,60,75,80,100].filter(H=>{ const v=qd(Q(30*H),q.v); return nice(v)&&F_r09cvl(v)>=1&&F_r09cvl(v)<=30; })); return H?{H}:null; },
  p=>'that is the depth a crop must be watered in a month of 30 days, beyond the rain that soaks in; the soil holds '+p.H+' mm within reach of its roots: find the gap between waterings, in days',
  (p,x)=>qd(Q(30*p.H),x),
  (p,x)=>V_r09cvl(qd(Q(30*p.H),x),[[qd(Q(p.H),x),'the month’s need is taken as a day’s'],[qd(x,Q(p.H)),'the need is put over what the soil holds'],[qd(Q(31*p.H),x),'the month is taken as 31 days'],[qd(Q(30*p.H),qa(x,Q(p.H))),'what the soil holds is added to the need']]));
/* tank: a month's rain on a roof to the litres it gives the tank, area × rain × eight tenths */
T('9·cvl.roof','9·cvl','millimetres','litres','the tank technique',
  q=>{ const A=pk([50,80,100,120,150,200].filter(A=>nice(qm(q.v,Q(4*A,5)))&&F_r09cvl(q.v)*A<=60000)); return A?{A}:null; },
  p=>'that is a month’s rain on a roof of '+p.A+' square metres; a millimetre of rain on a square metre is one litre, and eight tenths of it reaches the tank: find the litres the tank gets that month',
  (p,x)=>qm(x,Q(4*p.A,5)),
  (p,x)=>V_r09cvl(qm(x,Q(4*p.A,5)),[[qm(x,Q(p.A)),'the rain that splashes off or wets the roof is forgotten'],[qm(x,Q(p.A,5)),'the share lost is kept, not the share that reaches the tank'],[qm(x,Q(4,5)),'the roof’s area is left out']]));
/* sand-store: cubic metres of sand to the water held (pore share 0.35) or the water a well can draw (giving share 0.25) */
const SAND_r09cvl=[['held in its pores, its pore share being 0.35',Q(7,20),Q(1,4)],['a well can draw, its giving share being 0.25',Q(1,4),Q(7,20)]];
T('9·cvl.sand','9·cvl','cubic metres','cubic metres','the sand-store technique',
  q=>{ const i=pk([0,1].filter(i=>nice(qm(q.v,SAND_r09cvl[i][1]))&&F_r09cvl(q.v)<=90000)); return i==null?null:{i}; },
  p=>'that is the volume of coarse sand behind a low wall across a sandy river bed: find the water '+SAND_r09cvl[p.i][0]+', in cubic metres',
  (p,x)=>qm(x,SAND_r09cvl[p.i][1]),
  (p,x)=>{ const s=SAND_r09cvl[p.i]; return V_r09cvl(qm(x,s[1]),[[qm(x,s[2]),'the other share is used'],[x,'the sand’s volume is taken as water'],[qm(x,qsub_r09cvl(Q(1),s[1])),'the sand left is given, not the water']]); });
/* ice-store: the surface the sun reaches to the ice lost a day, 2 cm off each square metre */
T('9·cvl.melt','9·cvl','square metres','cubic metres a day','the ice-store technique',
  q=>nice(qm(q.v,Q(1,50)))&&F_r09cvl(q.v)<=90000?{}:null,
  ()=>'that is the surface the spring sun reaches on a store of ice, and it takes about 2 centimetres a day from each square metre it reaches: find the ice lost each day, in cubic metres',
  (p,x)=>qm(x,Q(1,50)),
  (p,x)=>V_r09cvl(qm(x,Q(1,50)),[[qm(x,Q(2)),'the centimetres are taken as metres'],[qm(x,Q(1,500)),'a centimetre is taken as a thousandth of a metre'],[qm(x,Q(1,100)),'the 2 is left out'],[qm(x,Q(1,5)),'the 2 centimetres are read as 2 decimetres'],[qm(x,Q(1,10)),'a centimetre is taken as a tenth of a metre']]));
/* ice-store: the ice lost a day to how long a store lasts, its volume over the day's melt */
T('9·cvl.last','9·cvl','cubic metres a day','days','the ice-store technique',
  (q,c)=>{ const V=pk([200,300,500,800,1000,1200,1500,2000,2400,3000,4000,5000].filter(V=>{ const v=qd(Q(V),q.v); return nice(v)&&F_r09cvl(v)>=2&&F_r09cvl(v)<=400; })); return V?{V}:null; },
  p=>'that is the ice the sun melts each day from a store of '+p.V.toLocaleString('en-US')+' cubic metres of ice, its surface staying about the same: find how many days the store lasts',
  (p,x)=>qd(Q(p.V),x),
  (p,x)=>V_r09cvl(qd(Q(p.V),x),[[qm(Q(p.V),x),'the store is multiplied by the day’s melt'],[qd(x,Q(p.V)),'the day’s melt is put over the store'],[qd(Q(p.V),qm(x,Q(7))),'the answer is given in weeks, not days'],[qd(Q(p.V,2),x),'only half the store is taken to melt']]));
//@src
S('9·cvl.s_rain','9·cvl','millimetres','a year’s rain at a gauge',()=>{ const n=pk([500,600,700,800,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads a rain gauge’s total for the year at '+AT()+': '+n+' millimetres.'}; });
S('9·cvl.s_flood','9·cvl','cubic metres a second','a flood passing a gauge',()=>{ const n=pk([20,30,40,50,70,90]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow of a flood passing a river gauge near '+AT()+': '+n+' cubic metres a second.'}; });
S('9·cvl.s_river','9·cvl','thousand cubic metres','a river’s year past a gauge',()=>{ const n=pk([5000,8000,10000,12500,20000,25000]), w=pk(WHO); return {v:Q(n),story:w+' adds up a river’s flow past a gauging station near '+AT()+' for a year: '+n.toLocaleString('en-US')+' thousand cubic metres.'}; });
