/* 9·bio6 How Does a Plant Run Its Budget? (biology). Techniques: pore, push-flow, growth, two-part, nitrogen, cold-count, night,
   texture, turnover, farm-size. Numbers only from the page: pore resistance 5 (conductance 0.2) and still air 1; threshold 0.3 MPa,
   stretchiness 10 (20 with the hormone) percent an hour per MPa; building a quarter gram per gram grown, upkeep 0.025 per gram a day
   (25 grams a kilogram); a green leaf 2% nitrogen, fallen 1% (20 mg to 8 mg, 60%); quota 800 cold hours, weeks of 30, 70, 80, 90
   hours, tallies 120, 400, 720; layers 4, 3 and 1 cm; algae 5 g making 500 a year, grazers 20 making 100, a forest 30,000 making
   1,500; 10,000 kJ a person a day, 240 kJ a square metre a day, lamps 400 W a square metre (other food and lamp figures are cases).
   No link: push-flow multiplies RT, about 2,480, by the sugar difference in moles a cubic metre and then uses a tube rule whose proof
   waits for rung 24, so its pushes and speeds are numbers past what a rung-9 card shows cleanly; the night technique interrupts a
   cycle and reads yes or no, with nothing to compute. */
//@nl
const W_r09bio6=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* pore: pore and still air in a row, resistances add, and the leaf's conductance is one over the sum */
nl('9·bio6.leafg',{cite:'the pore technique',mk:()=>({k:pick([Q(1),Q(1),Q(1,2),Q(2)])}),
  say:(p,x,nm)=>'a leaf’s pores resist water at '+nm+' and the still air clinging to it at '+qs(p.k)+', the water passing one and then the other: give the leaf’s conductance',
  f:(x,p)=>qpos(x)?qi(qa(x,p.k)):null,
  w:(x,p)=>W_r09bio6(qi(qa(x,p.k)),[['the conductances are added, though the two stand in a row',qa(qi(x),qi(p.k))],['the total resistance is given, not its reciprocal',qa(x,p.k)],['the still air is left out',qi(x)],['the two resistances are multiplied',qi(qm(x,p.k))]]),
  ln:(x,p,r)=>'g = 1 ÷ ('+qs(x)+' + '+qs(p.k)+') = '+r});
/* growth: growth is the stretchiness times the pressure above the threshold of 0.3 MPa */
nl('9·bio6.growth',{cite:'the growth technique',mk:()=>({m:pick([10,10,20])}),
  say:(p,x,nm)=>'a young stem cell’s wall is pressed from inside at '+nm+' MPa; it does not yield up to 0.3 MPa and above that grows '+p.m+' percent an hour for each MPa'+(p.m===20?' (a growth hormone has loosened it)':'')+': give its growth in percent an hour',
  f:(x,p)=>qpos(x)&&qlt(Q(3,10),x)?qm(Q(p.m),qsub(x,Q(3,10))):null,
  w:(x,p)=>W_r09bio6(qm(Q(p.m),qsub(x,Q(3,10))),[['growth is taken in proportion to the whole pressure',qm(Q(p.m),x)],['the stretchiness is left out',qsub(x,Q(3,10))],['the threshold is added, not taken off',qm(Q(p.m),qa(x,Q(3,10)))]]),
  ln:(x,p,r)=>'growth = '+p.m+' × ('+qs(x)+' − 3/10) = '+r});
/* two-part: grams burned a kilogram a day = a quarter of the growth plus 25 grams upkeep */
nl('9·bio6.burn',{cite:'the two-part technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant grows '+nm+' grams a day for each kilogram of plant; building costs a quarter gram burned for each gram grown, and upkeep 25 grams a kilogram a day: give the grams burned a kilogram a day',
  f:x=>qpos(x)&&x.p<=3000?qa(qm(x,Q(1,4)),Q(25)):null,
  w:x=>W_r09bio6(qa(qm(x,Q(1,4)),Q(25)),[['the upkeep is left out',qm(x,Q(1,4))],['only the upkeep is counted',Q(25)],['building is taken to cost a gram for each gram grown',qa(x,Q(25))],['the quarter is taken of the upkeep too',qm(qa(x,Q(25)),Q(1,4))]]),
  ln:(x,p,r)=>'burned = '+qs(x)+' ÷ 4 + 25 = '+r});
/* nitrogen: the share pulled back from a leaf, on amounts before and after */
nl('9·bio6.pulled',{cite:'the nitrogen technique',mk:()=>({k:pick([2,4,5,6,8,10])}),
  say:(p,x,nm)=>'a green leaf holds '+nm+' milligrams of nitrogen and, fallen, holds '+p.k+': give the percent of its nitrogen pulled back',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?qd(qm(Q(100),qsub(x,Q(p.k))),x):null,
  w:(x,p)=>W_r09bio6(qd(qm(Q(100),qsub(x,Q(p.k))),x),[['the milligrams pulled back are given, not the percent',qsub(x,Q(p.k))],['the share left in the fallen leaf is given',qd(Q(100*p.k),x)],['the amount pulled back is taken as a percent of what is left',qd(qm(Q(100),qsub(x,Q(p.k))),Q(p.k))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' × 100 = '+r});
/* cold-count: weeks until a running tally reaches its quota of 800 hours */
nl('9·bio6.weeks',{cite:'the cold-count technique',mk:()=>({h:pick([30,70,80,90])}),
  say:(p,x,nm)=>'a bud’s running tally of cold hours stands at '+nm+' toward a quota of 800, and each week adds '+p.h+' hours in the band: give the weeks until the tally first reaches the quota',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<800?Q(Math.ceil((800-n)/p.h)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09bio6(Q(Math.ceil((800-n)/p.h)),[['the last part week is dropped',Math.floor((800-n)/p.h)],['the tally so far is forgotten',Math.ceil(800/p.h)],['the hours still needed are given, not the weeks',800-n],['the tally so far is counted in weeks',Math.ceil(n/p.h)]]); },
  ln:(x,p,r)=>'(800 − '+qs(x)+') ÷ '+p.h+', rounded up: '+r+' weeks'});
/* texture: settled layers to shares of 100 */
nl('9·bio6.sand',{cite:'the texture technique',mk:()=>pick([{a:3,b:1},{a:2,b:2},{a:4,b:1},{a:3,b:2},{a:2,b:1}]),
  say:(p,x,nm)=>'a jar of soil settles into '+nm+' centimetres of sand, '+p.a+' of silt and '+p.b+' of clay: give the sand’s share, as a percent',
  f:(x,p)=>qpos(x)?qd(qm(Q(100),x),qa(x,Q(p.a+p.b))):null,
  w:(x,p)=>W_r09bio6(qd(qm(Q(100),x),qa(x,Q(p.a+p.b))),[['the sand is left out of the total',qd(qm(Q(100),x),Q(p.a+p.b))],['the depth is read as the percent',x],['the share of silt and clay is given',qd(Q(100*(p.a+p.b)),qa(x,Q(p.a+p.b)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.a+' + '+p.b+') × 100 = '+r});
/* turnover: production a year over the stock present */
nl('9·bio6.turn',{cite:'the turnover technique',mk:()=>({P:pick([100,500,1500,300])}),
  say:(p,x,nm)=>'a stock of '+nm+' grams on a square metre makes '+p.P.toLocaleString('en-US')+' grams of new growth a year: give its turnovers a year',
  f:(x,p)=>qpos(x)?qd(Q(p.P),x):null,
  w:(x,p)=>W_r09bio6(qd(Q(p.P),x),[['stock over production is given, the years a gram stays',qd(x,Q(p.P))],['the stock is taken off the production',qsub(Q(p.P),x)],['the stock is taken as the yearly growth',x]]),
  ln:(x,p,r)=>p.P+' ÷ '+qs(x)+' = '+r});
sd('9·bio6.amounts','9·bio6','resistances, pressures, tallies and stocks',()=>pick([pick([5,4,3,2]),pick([Q(1,2),Q(7,10),Q(3,5),Q(4,5)]),pick([120,400,720,510]),pick([5,20,10,25]),pick([20,30,50])]));
//@st
SING['people']=SING['people']||'person';
const V_r09bio6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* farm-size: people to square metres of farm, each person's food a day over the edible food a square metre gives a day */
T('9·bio6.floor','9·bio6','people','square metres','the farm-size technique',
  q=>{ if(q.v.q!==1||q.v.p<1) return null; const c=pk([[10000,240],[10000,250],[10000,200],[12000,240],[9600,240]].filter(([e,y])=>{ const v=qm(q.v,Q(e,y)); return nice(v)&&qf(v)<=60000; })); return c?{e:c[0],y:c[1]}:null; },
  p=>'that is a crew fed wholly from a farm under lamps, each person needing '+p.e.toLocaleString('en-US')+' kJ of food a day, and the crops giving '+p.y+' kJ of edible food from each square metre each day: find the farm’s floor in square metres',
  (p,x)=>qm(x,Q(p.e,p.y)),
  (p,x)=>V_r09bio6(qm(x,Q(p.e,p.y)),[[Q(p.e,p.y),'the floor for one person is given'],[qm(x,Q(p.y,p.e)),'the food a square metre gives is put over the need'],[qm(x,Q(p.e,16*p.y)),'the 16 lamp hours are divided in, as if the yield were by the hour']]));
/* farm-size: square metres of farm to kilowatts of lamps while lit */
T('9·bio6.lamps','9·bio6','square metres','kilowatts','the farm-size technique',
  q=>{ const w=pk([300,400,500].filter(w=>{ const v=qm(q.v,Q(w,1000)); return nice(v)&&qf(v)<=20000; })); return w?{w}:null; },
  p=>'that is the floor of a farm under lamps that draw '+p.w+' watts on each square metre while lit: find the lamps’ power while lit, in kilowatts',
  (p,x)=>qm(x,Q(p.w,1000)),
  (p,x)=>V_r09bio6(qm(x,Q(p.w,1000)),[[qm(x,Q(p.w)),'the watts are written as kilowatts'],[qm(x,Q(16*p.w,1000)),'the 16 hours lit are multiplied in, which gives energy, not power'],[qm(x,Q(p.w,100)),'a hundred watts are taken as a kilowatt']]));
/* nitrogen: grams of leaf to milligrams of nitrogen, mass times percent */
T('9·bio6.leafn','9·bio6','grams','milligrams','the nitrogen technique',
  q=>{ const s=pk([1,2,3].filter(s=>{ const v=qm(q.v,Q(10*s)); return nice(v)&&qf(v)<=50000; })); return s?{s}:null; },
  p=>'that is the mass of a leaf that is '+p.s+'% nitrogen by mass: find its nitrogen in milligrams',
  (p,x)=>qm(x,Q(10*p.s)),
  (p,x)=>V_r09bio6(qm(x,Q(10*p.s)),[[qm(x,Q(p.s)),'the percent is read as milligrams for each gram'],[qm(x,Q(p.s,100)),'the grams are not turned into milligrams'],[qm(x,Q(1000,p.s)),'the mass is divided by the percent']]));
//@src
S('9·bio6.s_crew','9·bio6','people','a crew to feed',()=>{ const n=pk([4,6,8,12,20,30,150]), w=pk(WHO); return {v:Q(n),story:w+' plans the farm deck of a station at '+AT()+' for a crew of '+n+' people.'}; });
S('9·bio6.s_leaf','9·bio6','grams','a green leaf',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' picks a green oak leaf at '+AT()+' and weighs it: '+n+' gram'+(n===1?'':'s')+'.'}; });
