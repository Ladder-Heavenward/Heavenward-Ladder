/* 5·chme2 What Does It Cost to Make a Tonne? (chemical engineering, rung 5: fractions allowed). Techniques: cost-per-tonne,
   service, levels. Numbers only from the page (its prices carry no currency name; dollars here): variable cost 436 a tonne of flake
   (solution 2 t at 180, steam 1.2 t at 25, gas 3 GJ at 8, power 100 kWh at 0.1, 40 bags at 0.3); fixed costs two million a year;
   price 600; steam 1.2 t a tonne of flake plus 0.5 t an hour for heating, a fifth more for margin; condensing vapour gives up
   2,300 kJ a kilogram, cooling water 4.2 kJ a kilogram a degree and may warm by 10 degrees; air about a cubic metre an hour for each
   valve, 30 for tools and purges, a tenth more for leaks; benzene 30, toluene 18, hydrogen 3 a kmol with 1.5 kmol fed, fuel 1;
   level 3 costs 3, level 4 costs 3.5. Hydrogen prices other than 3 and 7 are cases. All techniques linked. */
//@nl
const W_r05chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* service: n valves and instruments at about a cubic metre an hour each, 30 for tools and purges, and a tenth more for leaks */
nl('5·chme2.air',{cite:'the service technique',mk:()=>({}),
  say:(p,x,nm)=>'a site has '+nm+' valves and instruments drawing about a cubic metre of dry air an hour each, tools and purges draw 30 more, and leaks add a tenth; give the air the compressor must make, in cubic metres an hour',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5000?qm(Q(11,10),Q(n+30)):null; },
  w:x=>{ const n=wh(x); return W_r05chme2(qm(Q(11,10),Q(n+30)),[['the leaks are left out',Q(n+30)],['the tenth for leaks is added to the valves only',qa(qm(Q(11,10),Q(n)),Q(30))],['the tools and purges are left out',qm(Q(11,10),Q(n))]]); },
  ln:(x,p,r)=>'(users + 30) × 1.1 = ('+qs(x)+' + 30) × 11/10 = '+r});
/* levels: the margin at level 2 per kilomole of benzene, with hydrogen at h a kilomole and 1.5 kmol fed */
nl('5·chme2.margin',{cite:'the levels technique',mk:()=>({}),
  say:(p,x,nm)=>'a benzene plant’s flowsheet is costed per kilomole of benzene: benzene sells at 30, toluene costs 18, the fuel left over is worth 1, and 1.5 kmol of hydrogen are fed at '+nm+' a kilomole; give the margin so far at level 2, what goes in and out',
  f:x=>qpos(x)&&qlt(qm(x,Q(3,2)),Q(13))?qsub(Q(13),qm(x,Q(3,2))):null,
  w:x=>W_r05chme2(qsub(Q(13),qm(x,Q(3,2))),[['one kilomole of hydrogen is counted, not 1.5',qlt(x,Q(13))?qsub(Q(13),x):null],['the fuel is taken off as a cost, not added as a value',qlt(qm(x,Q(3,2)),Q(11))?qsub(Q(11),qm(x,Q(3,2))):null],['the fuel is left out',qlt(qm(x,Q(3,2)),Q(12))?qsub(Q(12),qm(x,Q(3,2))):null],['the hydrogen is left out',Q(13)]]),
  ln:(x,p,r)=>'30 − 18 − 1.5 · '+qs(x)+' + 1 = '+r});
/* levels: the margin so far after level 3 (3) and level 4 (3.5) */
nl('5·chme2.after',{cite:'the levels technique',mk:()=>({}),
  say:(p,x,nm)=>'a flowsheet’s margin so far at level 2 is '+nm+' per kilomole of product; level 3 adds a reactor, furnace and recycle compressor at 3, and level 4 three columns with their steam and cooling water at 3.5; give the margin so far after level 4, or stop if it falls below zero',
  f:x=>qpos(x)&&qlt(Q(13,2),x)&&qlt(x,Q(1000))?qsub(x,Q(13,2)):null,
  w:x=>W_r05chme2(qsub(x,Q(13,2)),[['only level 3’s cost is taken off',qsub(x,Q(3))],['the two levels’ costs are added to the margin',qa(x,Q(13,2))],['only level 4’s cost is taken off',qsub(x,Q(7,2))]]),
  ln:(x,p,r)=>qs(x)+' − 3 − 3.5 = '+r});
sd('5·chme2.counts','5·chme2','valves, prices and margins',()=>pick([pick([20,40,60,70,90,110]),pick([1,2,3,4,5,6,7]),pick([Q(8),Q(17,2),Q(9),Q(10),Q(12)])]));
//@st
const V_r05chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cost-per-tonne: tonnes of flake to dollars of variable cost, 436 a tonne */
T('5·chme2.variable','5·chme2','tonnes','dollars','the cost-per-tonne technique',
  q=>q.v.p>0&&qf(q.v)<=130&&nice(qm(q.v,Q(436)))?{}:null,
  ()=>'that is caustic soda flake a plant makes; each tonne takes 2 tonnes of half-strength solution at 180 dollars a tonne, 1.2 tonnes of steam at 25, 3 gigajoules of gas at 8, 100 kilowatt-hours at 0.1 and 40 bags at 0.3: find the variable cost, in dollars',
  (p,x)=>qm(x,Q(436)),
  (p,x)=>V_r05chme2(qm(x,Q(436)),[[qm(x,Q(360)),'the cost is taken from the raw material only'],[qm(x,Q(600)),'the selling price is used, not the cost'],[qm(x,Q(536)),'the fixed share at full output is counted in the variable cost']]));
/* cost-per-tonne: tonnes made in a year to the cost of a tonne, 436 + two million ÷ tonnes */
T('5·chme2.fixed','5·chme2','tonnes','dollars','the cost-per-tonne technique',
  (q,c)=>{ const x=q.v; if(!(x.p>0)||qf(x)<50||qf(x)>99999) return null; const r=qa(Q(436),qd(Q(2000000),x)); return nice(r)?{}:null; },
  ()=>'that is the flake a plant makes in a year; each tonne’s variable cost is 436 dollars and the year’s fixed costs, wages, upkeep, insurance and the yearly share of building it, are two million dollars, whatever is made: find the cost of a tonne, in dollars',
  (p,x)=>qa(Q(436),qd(Q(2000000),x)),
  (p,x)=>V_r05chme2(qa(Q(436),qd(Q(2000000),x)),[[Q(436),'the fixed costs are left out'],[qd(Q(2000000),x),'the variable cost is left out'],[Q(536),'the fixed cost a tonne is kept at its full-output 100 whatever is made'],[qa(Q(600),qd(Q(2000000),x)),'the selling price is used for the variable part']]));
/* service: tonnes of flake made in an hour to tonnes of steam every user takes in that hour, 1.2 a tonne and 0.5 for heating */
T('5·chme2.steam','5·chme2','tonnes','tonnes','the service technique',
  (q,c)=>{ const x=q.v; if(!(x.p>0)||qf(x)>5000) return null; const r=qa(qm(x,Q(6,5)),Q(1,2)); return nice(r)?{}:null; },
  ()=>'that is the flake a plant makes in an hour at full output; its evaporators take 1.2 tonnes of steam for each tonne of flake, and heating of tanks and lines takes 0.5 tonnes an hour: find the steam every user takes in that hour, in tonnes',
  (p,x)=>qa(qm(x,Q(6,5)),Q(1,2)),
  (p,x)=>V_r05chme2(qa(qm(x,Q(6,5)),Q(1,2)),[[qm(x,Q(6,5)),'the heating of tanks and lines is forgotten'],[qm(qa(x,Q(1,2)),Q(6,5)),'the heating is counted as if it were flake'],[qa(x,Q(1,2)),'the 1.2 tonnes for each tonne of flake are left out'],[qa(qd(x,Q(6,5)),Q(1,2)),'the flake is divided by 1.2, not multiplied']]));
/* service: tonnes of steam every user takes at full output to the boiler's size, a fifth more for margin */
T('5·chme2.margin_steam','5·chme2','tonnes','tonnes','the service technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=50000&&nice(qm(q.v,Q(6,5)))?{}:null,
  ()=>'that is the steam every user of a site takes in an hour at full output, and the boiler is sized a fifth bigger for margin: find the boiler’s size, in tonnes of steam an hour',
  (p,x)=>qm(x,Q(6,5)),
  (p,x)=>V_r05chme2(qm(x,Q(6,5)),[[x,'the margin is left out, sizing the boiler to the users alone'],[qm(x,Q(4,5)),'a fifth is taken off, not added'],[qa(x,Q(1,5)),'a fifth of a tonne is added, not a fifth of the steam'],[qm(x,Q(5)),'the steam is multiplied by five, not by six fifths']]));
/* service: kilograms of vapour condensed to kilojoules of heat the cooling water must take, 2,300 a kilogram */
T('5·chme2.condense','5·chme2','kilograms','kilojoules of heat','the service technique',
  q=>q.v.p>0&&qf(q.v)<=26&&nice(qm(q.v,Q(2300)))?{}:null,
  ()=>'that is vapour turned back to water in a condenser, each kilogram giving up 2,300 kilojoules as it condenses: find the heat the cooling water must take away, in kilojoules',
  (p,x)=>qm(x,Q(2300)),
  (p,x)=>V_r05chme2(qm(x,Q(2300)),[[qm(x,Q(42)),'the heat a kilogram of cooling water takes is used for the vapour'],[qd(Q(2300),x),'the heat a kilogram is divided by the vapour'],[qm(x,Q(230)),'the 2,300 is read as 230']]));
/* service: kilojoules of heat to kilograms of cooling water, 4.2 kJ a kilogram a degree and a 10 degree rise */
T('5·chme2.cooling','5·chme2','kilojoules of heat','kilograms','the service technique',
  q=>q.v.p>0&&nice(qd(q.v,Q(42)))?{}:null,
  ()=>'that is the heat a condenser must shed into cooling water from a cooling tower; warming a kilogram of water by one degree takes 4.2 kilojoules, and the water may warm by 10 degrees: find the cooling water needed, in kilograms',
  (p,x)=>qd(x,Q(42)),
  (p,x)=>V_r05chme2(qd(x,Q(42)),[[qd(x,Q(21,5)),'the 10 degrees of warming are left out'],[qd(x,Q(10)),'the 4.2 kilojoules a degree are left out'],[qm(x,Q(42)),'the heat is multiplied by the 42 kilojoules, not divided']]));
//@src
S('5·chme2.s_year','5·chme2','tonnes','a year of flake',()=>{ const n=pk([4000,5000,8000,10000,16000,20000,25000]), w=pk(WHO); return {v:Q(n),story:w+' reads the year’s output of a caustic flaking plant at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('5·chme2.s_hour','5·chme2','tonnes','an hour of flake',()=>{ const n=pk([Q(1),Q(2),Q(5,2),Q(3),Q(4),Q(5)]), w=pk(WHO); return {v:n,story:w+' times the flaker at '+AT()+' for one hour at full output: '+qs(n)+' tonne'+(qe(n,Q(1))?'':'s')+' of flake.'}; });
