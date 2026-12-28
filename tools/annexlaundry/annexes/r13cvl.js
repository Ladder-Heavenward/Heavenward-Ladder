/* 13·cvl How Big Must a Treatment Works Be? (civil engineering, rung 13). Techniques: sewer, pump-pit, plate-and-float, settling-index,
   filter-and-wash, grown-film, store-and-soak, lining. Numbers only from the page: 2,000 people at 150 litres a day, peak three times the
   mean; flow depth a quarter of the width, drag 1000 × 10 × R × S at least 1 N a square metre (0.2 m pipe, 1 in 500); pump 10 L/s,
   1,500 L, least cycle 600 s, volume the pump rate times the least cycle over four, cycle V/q + V/(Q − q); 2,000 m³ a day sinking 1 m an
   hour, plates 1 m by 1.5 m with a shadow of 0.75 m²; air a few hundredths of the solids; 300 mL and 3.0 g to 100 mL a gram; head loss
   0.3 m clean, climbing 0.15 m an hour, 2.4 m to spend, 14 h; upflow 30, 40, 50 m an hour lifting 10, 20, 30 per cent; roof 100 m²,
   storm 30 mm, test hole 60 mm an hour halved to 30, store 0.3 m deep, 10 h to empty; clay 0.6 m under 0.3 m of water, steepness 1.5.
   Other sizes, rates, depths and shares are cases.
   No link: grown-film's share removed is 1 over 1 plus 0.44 times a square root, never an exact fraction on the page's numbers; the
   lining's seepage carries k = 10⁻⁹ m a second and the day's 86,400 s, too many figures for an amount (its steepness is linked). */
//@nl
const DZn_r13cvl=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const W3_r13cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sewer: the least fall of a half-full round sewer, 1 in 10,000 × R with R a quarter of the width in metres */
nl('13·cvl.fall',{cite:'the sewer technique',mk:()=>({}),
  say:(p,x,nm)=>'a round sewer '+nm+' mm wide runs half full, so its flow depth is a quarter of its width; the scouring drag, 1000 × 10 × flow depth × slope, must be at least 1 newton a square metre: give the least fall as 1 in how many',
  f:x=>{ const w=wh(x); return w&&w>=40&&w<=399&&w%2===0?Q(w*5/2):null; },
  w:x=>{ const N=Q(wh(x)*5/2); return W3_r13cvl(N,[['half full is taken to make the flow depth half the width',qm(N,Q(2))],['the 10 newtons a kilogram are left out',qd(N,Q(10))],['the quarter is applied twice',qd(N,Q(4))],['the width is taken as the flow depth',qm(N,Q(4))]]); },
  ln:(x,p,r)=>'R = '+qs(x)+' ÷ 4 mm; 1 ÷ (1000 × 10 × R) = 1 in '+r});
/* settling-index: the settled volume of a litre over its grams of solids */
nl('13·cvl.index',{cite:'the settling-index technique',mk:()=>({g:pick([2,3,4,5,6,Q(5,2),Q(3,2)])}),
  say:(p,x,nm)=>'a litre of sludge mixture settles for half an hour to '+nm+' millilitres, and it holds '+qs(Q(p.g))+' grams of solids a litre; give its settling index, in millilitres a gram',
  f:(x,p)=>{ const v=wh(x); return v&&v>=20&&v<=1000?qd(x,Q(p.g)):null; },
  w:(x,p)=>{ const g=Q(p.g); return W3_r13cvl(qd(x,g),[['the volume is multiplied by the grams',qm(x,g)],['the whole litre is divided by the grams, not the settled volume',qd(Q(1000),g)],['the grams are taken per half litre',qd(qm(x,Q(2)),g)],['the settled volume is taken as the index',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.g))+' = '+r});
/* lining: the steepness of the head's fall across a clay lining, (water + clay) ÷ clay */
nl('13·cvl.steep',{cite:'the lining technique',mk:()=>({t:pick([Q(1,2),Q(3,5),Q(1),Q(3,4),Q(2,5)])}),
  say:(p,x,nm)=>'a pit’s lining of packed clay '+DZn_r13cvl(p.t)+' m thick has '+nm+' metres of water standing on it, and the head falls across the clay to nothing below it; give the steepness, the head drop over the thickness',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qd(qa(x,p.t),p.t):null,
  w:(x,p)=>W3_r13cvl(qd(qa(x,p.t),p.t),[['the clay’s own thickness is left out of the head drop',qd(x,p.t)],['the head drop is not divided by the thickness',qa(x,p.t)],['the steepness is turned over',qd(p.t,qa(x,p.t))],['the water is divided by the clay and added to nothing',qd(p.t,x)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+DZn_r13cvl(p.t)+') ÷ '+DZn_r13cvl(p.t)+' = '+r});
/* filter-and-wash: the test column lifts 10, 20, 30 per cent at 30, 40, 50 m an hour, so a lift of L per cent wants L + 20 */
nl('13·cvl.wash',{cite:'the filter-and-wash technique',mk:()=>({}),
  say:(p,x,nm)=>'in a test column, upflows of 30, 40 and 50 metres an hour lift a sand bed by 10, 20 and 30 per cent, in a straight line; give the upflow, in metres an hour, that lifts it by '+nm+' per cent',
  f:x=>qpos(x)&&x.q<=4&&!qlt(Q(40),x)?qa(x,Q(20)):null,
  w:x=>W3_r13cvl(qa(x,Q(20)),[['the first row’s ratio, 30 for 10, is used for every lift',qm(x,Q(3))],['the lift itself is given as the upflow',x],['the 20 is taken off, not added',qsub(x,Q(20))],['30 is added, the first row’s upflow',qa(x,Q(30))]]),
  ln:(x,p,r)=>'upflow = lift + 20 = '+qs(x)+' + 20 = '+r});
/* store-and-soak: hours to empty, the store's depth over the design soak rate, half the test hole's */
nl('13·cvl.empty',{cite:'the store-and-soak technique',mk:()=>({d:pick([200,250,300,400,500])}),
  say:(p,x,nm)=>'a rain garden’s store is '+p.d+' mm deep, and its test hole fell '+nm+' mm in an hour, a rate halved for the clogging of years; give the hours the full store takes to empty',
  f:(x,p)=>{ const s=wh(x); return s&&s>=10&&s<=300?Q(2*p.d,s):null; },
  w:(x,p)=>W3_r13cvl(Q(2*p.d,wh(x)),[['the test hole’s rate is used without halving',Q(p.d,wh(x))],['the rate is doubled, not halved',Q(p.d,2*wh(x))],['the depth and rate are turned over',Q(wh(x),2*p.d)],['the store’s depth is taken in centimetres',Q(2*p.d,10*wh(x))]]),
  ln:(x,p,r)=>p.d+' ÷ ('+qs(x)+' ÷ 2) = '+r});
/* plate-and-float: a stack's shadow area, the plates times each plate's shadow, half its face when tilted so */
nl('13·cvl.plates',{cite:'the plate-and-float technique',mk:()=>({a:pick([Q(3,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a settling tank holds a stack of '+nm+' thin plates, each '+DZn_r13cvl(p.a)+' square metres of face, tilted so that seen from straight above each covers half its face; give the stack’s shadow area in square metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?qm(x,qd(p.a,Q(2))):null; },
  w:(x,p)=>W3_r13cvl(qm(x,qd(p.a,Q(2))),[['the whole face is counted, not its shadow',qm(x,p.a)],['one plate’s shadow is given',qd(p.a,Q(2))],['only the tank’s floor under the stack is counted, a plate’s face',p.a],['the shadow is halved twice',qm(x,qd(p.a,Q(4)))]]),
  ln:(x,p,r)=>qs(x)+' × '+DZn_r13cvl(p.a)+' ÷ 2 = '+r});
sd('13·cvl.sizes','13·cvl','pipe widths, settled volumes, rates and counts',()=>pick([pick([100,150,200,250,300]),pick([150,240,300,450,600]),pick([20,30,40,60,80,112]),pick([10,15,25,Q(1,2),Q(3,10)])]));
//@st
const DZ_r13cvl=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const SI_r13cvl=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13cvl=(v,u)=>u?SI_r13cvl(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13cvl=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13cvl(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13cvl=[0,-9,0], KG_r13cvl=[3,-6,3], sub_r13cvl=(a,b)=>qa(a,qn(b));
SING['cubic metres a day']='cubic metre a day';
/* sewer: the people a sewer serves to the mean flow, each sending L litres a day */
T('13·cvl.mean','13·cvl','people','cubic metres a day','the sewer technique',
  q=>{ if(q.v.q!==1) return null; const L=pk([100,120,150,200].filter(L=>OK_r13cvl(qm(q.v,Q(L,1000))))); return L?{L}:null; },
  p=>'that is the people a town’s sewers serve, each sending about '+p.L+' litres of used water down the drains a day, and a cubic metre is 1,000 litres: find the mean flow, in cubic metres a day',
  (p,x)=>qm(x,Q(p.L,1000)),
  (p,x)=>V3_r13cvl(qm(x,Q(p.L,1000)),[[qm(x,Q(p.L)),'the litres are written as cubic metres'],[qm(x,Q(3*p.L,1000)),'the peak factor is put on the mean'],[qm(x,Q(p.L,100)),'a cubic metre is taken as 100 litres']]));
/* sewer: the mean flow to the peak a sewer must carry, times the peak factor */
T('13·cvl.peak','13·cvl','cubic metres a day','cubic metres a day','the sewer technique',
  q=>{ const k=pk([Q(3),Q(5,2),Q(2)].filter(k=>OK_r13cvl(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the mean flow of used water from a town, and in the morning it peaks at about '+DZ_r13cvl(p.k)+' times the mean; the sewer must carry the peak: find the peak flow, in cubic metres a day',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r13cvl(qm(x,p.k),[[x,'the sewer is sized for the mean'],[qd(x,p.k),'the mean is divided by the peak factor'],[qa(x,p.k),'the peak factor is added']]));
/* plate-and-float: a day's flow to the least floor, the flow over the sinking speed, the day taken as 24 hours */
T('13·cvl.floor','13·cvl','cubic metres a day','square metres','the plate-and-float technique',
  q=>{ const v=pk([Q(1),Q(2),Q(1,2),Q(3,2)].filter(v=>OK_r13cvl(qd(q.v,qm(Q(24),v))))); return v?{v}:null; },
  p=>'that is the flow a settling tank must take, and its flakes sink '+DZ_r13cvl(p.v)+' m an hour; the catching area must be at least the flow over the sinking speed: find the least catching area, in square metres',
  (p,x)=>qd(x,qm(Q(24),p.v)),
  (p,x)=>V3_r13cvl(qd(x,qm(Q(24),p.v)),[[qd(x,p.v),'the day’s flow is taken as an hour’s'],[qd(qm(x,p.v),Q(24)),'the flow is multiplied by the speed'],[qd(x,Q(24)),'the sinking speed is left out']]));
/* pump-pit: a pump's rate to the pit's working volume, the pump rate times the least cycle over four */
T('13·cvl.pit','13·cvl','litres a second','cubic metres','the pump-pit technique',
  q=>{ const t=pk([600,900,1200,720].filter(t=>qf(q.v)<=200&&OK_r13cvl(qm(q.v,Q(t,4000))))); return t?{t}:null; },
  p=>'that is the rate of a pump that empties a pit of used water, and the pump must not start more often than once in '+p.t+' seconds; the cycle is shortest when the inflow is half the pump rate, so the working volume is the pump rate times the least cycle over four: find the working volume, in cubic metres',
  (p,x)=>qm(x,Q(p.t,4000)),
  (p,x)=>V3_r13cvl(qm(x,Q(p.t,4000)),[[qm(x,Q(p.t,1000)),'the four is left out'],[qm(x,Q(p.t,2000)),'the cycle is split in two, not four'],[qm(x,Q(p.t,4)),'the litres are written as cubic metres']]));
/* pump-pit: an inflow to one cycle's time, V/q to fill and V/(Q − q) to empty */
const F_r13cvl_cyc=(p,x)=>qa(qd(Q(p.V),x),qd(Q(p.V),sub_r13cvl(Q(p.Q),x)));
T('13·cvl.cycle','13·cvl','litres a second','seconds','the pump-pit technique',
  (q,c)=>{ const cs=[]; [[10,1500],[10,1000],[12,1800],[15,1500],[20,3000],[8,1200],[30,3000],[40,6000],[50,6000],[60,9000]].forEach(([Qp,V])=>{ const p={Q:Qp,V}; if(qf(q.v)<Qp-0.5&&qf(q.v)>=1&&OK_r13cvl(F_r13cvl_cyc(p,q.v),S_r13cvl)) cs.push(p); }); return cs.length?pk(cs):null; },
  p=>'that is the inflow to a pump pit that holds '+p.V.toLocaleString('en-US')+' litres between the pump’s start and stop, emptied by a pump of '+p.Q+' litres a second; one cycle is the volume over the inflow to fill, plus the volume over the pump rate less the inflow to empty: find the cycle’s time, in seconds',
  F_r13cvl_cyc,
  (p,x)=>V3_r13cvl(F_r13cvl_cyc(p,x),[[qa(qd(Q(p.V),x),Q(p.V,p.Q)),'the emptying is taken at the pump’s full rate, as if nothing flowed in meanwhile'],[qd(Q(p.V),x),'only the filling is counted'],[qd(Q(2*p.V),x),'the emptying is taken as long as the filling'],[qd(Q(p.V),Q(p.Q)),'only the emptying at the pump’s rate is counted']],S_r13cvl));
/* filter-and-wash: the head a filter can spend to the hours of its run, (head − clean loss) over the loss's climb an hour */
const F_r13cvl_run=(p,x)=>qd(sub_r13cvl(x,p.c),p.r);
T('13·cvl.run','13·cvl','metres','hours','the filter-and-wash technique',
  (q,c)=>{ if(qf(q.v)>6) return null; const cs=[]; [Q(3,10),Q(1,5),Q(1,2)].forEach(cc=>[Q(3,20),Q(1,10),Q(1,5),Q(1,4)].forEach(r=>{ const p={c:cc,r}; if(qf(q.v)>qf(cc)+0.05&&OK_r13cvl(F_r13cvl_run(p,q.v))) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the head a sand filter has to spend; clean, its bed loses '+DZ_r13cvl(p.c)+' m of it, and the loss climbs about '+DZ_r13cvl(p.r)+' m an hour as dirt fills the pores: following that slope, find the length of the run, in hours',
  F_r13cvl_run,
  (p,x)=>V3_r13cvl(F_r13cvl_run(p,x),[[qd(x,p.r),'the clean bed’s loss is not taken off'],[qd(qa(x,p.c),p.r),'the clean bed’s loss is added'],[qm(sub_r13cvl(x,p.c),p.r),'the head is multiplied by the climb, not divided']]));
/* store-and-soak: a roof's area to the storm's water off it, the area times the storm's depth */
T('13·cvl.storm','13·cvl','square metres','cubic metres','the store-and-soak technique',
  q=>{ const d=pk([20,25,30,40,50].filter(d=>qf(q.v)<=5000&&OK_r13cvl(qm(q.v,Q(d,1000))))); return d?{d}:null; },
  p=>'that is the area of a roof that drains to a rain garden, and the storm to plan for drops '+p.d+' mm in an hour: find the storm’s water off the roof, in cubic metres',
  (p,x)=>qm(x,Q(p.d,1000)),
  (p,x)=>V3_r13cvl(qm(x,Q(p.d,1000)),[[qm(x,Q(p.d)),'the millimetres are taken as metres'],[qm(x,Q(p.d,100)),'the millimetres are taken as centimetres'],[qm(x,Q(p.d,10000)),'a metre is taken as 10,000 mm']]));
/* store-and-soak: the storm's water to the store's floor, held plus soaked in the hour: V ÷ (depth + design soak) */
const F_r13cvl_store=(p,x)=>qd(x,qa(p.d,p.s));
T('13·cvl.store','13·cvl','cubic metres','square metres','the store-and-soak technique',
  q=>{ const cs=[]; [Q(3,10),Q(1,5),Q(1,2),Q(2,5)].forEach(d=>[Q(3,100),Q(1,50),Q(1,20),Q(1,10)].forEach(s=>{ const p={d,s}; if(qf(q.v)<=500&&OK_r13cvl(F_r13cvl_store(p,q.v))) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the storm’s water off a roof into a rain garden whose store is '+DZ_r13cvl(p.d)+' m deep; its test hole fell '+Math.round(2000*qf(p.s))+' mm in an hour, halved to '+Math.round(1000*qf(p.s))+' mm for clogging, and in the storm’s hour each square metre of floor holds the depth and soaks that much away: find the least floor area, in square metres',
  F_r13cvl_store,
  (p,x)=>V3_r13cvl(F_r13cvl_store(p,x),[[qd(x,p.d),'what soaks away in the hour is left out'],[qd(x,qa(p.d,qm(p.s,Q(2)))),'the test hole’s rate is used without halving'],[qd(x,p.s),'only the soaking is counted, not the store']]));
/* plate-and-float: a separator's solids to the air a floating tank must free, a set share of the solids' mass */
T('13·cvl.air','13·cvl','kilograms','kilograms','the plate-and-float technique',
  q=>{ const r=pk([Q(1,50),Q(3,100),Q(1,25),Q(1,20)].filter(r=>qf(q.v)<=20000&&OK_r13cvl(qm(q.v,r),KG_r13cvl))); return r?{r}:null; },
  p=>'that is the mass of light solids a floating tank must lift in an hour, and jar tests set the air freed at '+Math.round(100*qf(p.r))+' hundredths of the solids’ mass: find the air it must free in that hour, in kilograms',
  (p,x)=>qm(x,p.r),
  (p,x)=>V3_r13cvl(qm(x,p.r),[[qd(x,p.r),'the solids are divided by the share'],[qm(x,qm(p.r,Q(10))),'the hundredths are read as tenths'],[qm(x,qm(p.r,Q(1,10))),'the hundredths are read as thousandths']],KG_r13cvl));
//@src
S('13·cvl.s_town','13·cvl','people','a town’s sewers',()=>{ const n=pk([500,1000,2000,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' plans the sewers of a small town at '+AT()+': they serve '+n.toLocaleString('en-US')+' people.'}; });
S('13·cvl.s_pump','13·cvl','litres a second','a pump for a pit',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' fits a pump to a pit of used water at '+AT()+': it moves '+n+' litres a second.'}; });
S('13·cvl.s_inflow','13·cvl','litres a second','used water into a pit',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' gauges the used water running into a pump pit at '+AT()+': '+n+' litres a second.'}; });
S('13·cvl.s_roof','13·cvl','square metres','a roof to drain',()=>{ const n=pk([50,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' sends a roof’s rain to a rain garden at '+AT()+': the roof is '+n+' square metres.'}; });
