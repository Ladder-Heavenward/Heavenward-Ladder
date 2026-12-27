/* 8·chme22 How Is Membrane Area Packed Into a Pressure Tube? (chemical engineering, rung 8). Techniques: area, rolled-module,
   module-choice, wandering, vapour-skin. Numbers only from the page: pass rates 15 L an hour a square metre (salty water pressed
   through rolls) and 60 (river water through hollow fibres); 37 m² a roll, six rolls a tube; 70 m² a fibre module; three quarters
   of the feed recovered; the dialysis rate in proportion to area and gap; 2,300 kJ to boil a kilogram of water, about 2.5 kJ per
   kg and °C for the liquid, 1,000 kg of it an hour; 1.5 kg of water through a square metre of vapour skin an hour. Other liquid
   flows are made-up cases. No link: the banks' 33 and 17 tubes are an "about" split with no rule given. */
//@nl
const W_r08chme22=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* area: square metres of membrane to rolls of 37 m², rounded up */
nl('8·chme22.rolls',{cite:'the area technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant needs '+nm+' square metres of membrane in rolled modules, each roll holding 37 m²; give the rolls it needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=74&&n<=36963?Q(Math.ceil(n/37)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/37); return W_r08chme22(Q(r),[['the rolls are rounded down, leaving the area short',Q(Math.floor(n/37))],['each roll is taken to hold 70 m², as a fibre module does',Q(Math.ceil(n/70))],['the tubes are counted, six rolls to a tube',Q(Math.ceil(n/222))],['one roll too many is added for the end of the tube',Q(r+1)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 37, rounded up = '+r});
/* rolled-module: rolls to pressure tubes, six rolls end to end in each, rounded up */
nl('8·chme22.tubes',{cite:'the rolled-module technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant has '+nm+' rolled modules, and six sit end to end in each pressure tube; give the tubes it needs',
  f:x=>{ const n=wh(x); return n!==null&&n>=7&&n<=5994?Q(Math.ceil(n/6)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/6); return W_r08chme22(Q(r),[['the rolls are multiplied by six',Q(6*n)],['the tubes are rounded down, leaving rolls without a tube',Q(Math.floor(n/6))],['each roll is taken as a tube',Q(n)],['the tubes are split into two banks and only the first is counted',Q(Math.ceil(r*2/3))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 6, rounded up = '+r});
/* module-choice: square metres to hollow-fibre modules of 70 m², rounded up */
nl('8·chme22.fibres',{cite:'the module-choice technique',mk:()=>({}),
  say:(p,x,nm)=>'a filter for muddy river water needs '+nm+' square metres of hollow fibres, each module holding 70 m²; give the modules, before spares',
  f:x=>{ const n=wh(x); return n!==null&&n>=140&&n<=69930?Q(Math.ceil(n/70)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/70); return W_r08chme22(Q(r),[['rolled modules of 37 m² are counted, though mud would clog them',Q(Math.ceil(n/37))],['the modules are rounded down, leaving the area short',Q(Math.floor(n/70))],['the area is divided by 7, not 70',Q(Math.ceil(n/7))],['one module too few is fitted',Q(r-1)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 70, rounded up = '+r});
sd('8·chme22.counts','8·chme22','membrane areas and roll counts',()=>pick([pick([740,1110,2220,3700,5550,11100]),pick([30,48,66,120,300])]));
//@st
const V_r08chme22=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* area: litres of clean water an hour to square metres of membrane, over the pass rate */
T('8·chme22.area','8·chme22','litres','square metres','the area technique',
  q=>{ const c=pk([[15,'salty water pressed through a membrane that holds the salt back',60],[60,'river water filtered through hollow fibres',15]].filter(a=>{ const v=qd(q.v,Q(a[0])); return nice(v)&&qf(v)>=1&&qf(v)<=20000; })); return c?{r:c[0],s:c[1],o:c[2]}:null; },
  p=>'that is the clean water a plant must make each hour from '+p.s+', and each square metre passes about '+p.r+' litres an hour at the safe pass rate: find the membrane area in square metres',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r08chme22(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the flow is multiplied by the pass rate'],[qd(x,Q(p.o)),'the pass rate for the other feed is used'],[qd(x,Q(p.r*24)),'the hour’s flow is taken as a day’s']]));
/* rolled-module: litres of water made to litres of feed, three quarters recovered */
T('8·chme22.feed','8·chme22','litres','litres','the rolled-module technique',
  q=>nice(qm(q.v,Q(4,3)))&&qf(q.v)<=60000?{}:null,
  ()=>'that is the clean water a rolled-module plant makes, with its tubes in two banks so that it recovers three quarters of the water fed: find the water fed, in litres',
  (p,x)=>qm(x,Q(4,3)),
  (p,x)=>V_r08chme22(qm(x,Q(4,3)),[[qm(x,Q(3,4)),'three quarters is taken of the clean water, not divided into it'],[qm(x,Q(5,4)),'a quarter of the clean water is added'],[qm(x,Q(2)),'each tube’s half is taken for the whole plant']]));
/* wandering: grams of salt crossing an hour to grams for a module with more area or a wider gap */
T('8·chme22.wander','8·chme22','grams','grams','the wandering technique',
  q=>{ const c=pk([[2,1],[3,1],[1,2],[2,2],[1,3],[3,2]].filter(([a,g])=>nice(qm(q.v,Q(a*g)))&&qf(q.v)*a*g<=60000)); return c?{a:c[0],g:c[1]}:null; },
  p=>'that is the salt that crosses a dialysis module’s membrane each hour; another has '+(p.a===1?'the same area':p.a===2?'twice the area':'three times the area')+' and '+(p.g===1?'the same gap in strength':p.g===2?'twice the gap in strength':'three times the gap in strength')+', and the rate is in proportion to both: find the salt crossing it each hour, in grams',
  (p,x)=>qm(x,Q(p.a*p.g)),
  (p,x)=>V_r08chme22(qm(x,Q(p.a*p.g)),[[qm(x,Q(p.a+p.g)),'the two factors are added, not multiplied'],[qm(x,Q(p.a===1?p.g+1:p.a)),'only the area is counted'],[qd(x,Q(p.a*p.g)),'the rate is divided by the factors']]));
/* vapour-skin: kilograms of water leaving as vapour to kilojoules of heat to boil it, 2,300 kJ a kilogram */
T('8·chme22.boil','8·chme22','kilograms','kilojoules of heat','the vapour-skin technique',
  q=>qf(q.v)<=43&&nice(qm(q.v,Q(2300)))?{}:null,
  ()=>'that is the water leaving as vapour through a skin that favours water, with vacuum beyond, and each kilogram takes about 2,300 kJ of heat to boil from the liquid fed: find the heat taken, in kilojoules',
  (p,x)=>qm(x,Q(2300)),
  (p,x)=>V_r08chme22(qm(x,Q(2300)),[[qm(x,Q(5,2)),'the warming figure, 2.5 kJ per kg and °C, is used'],[qm(x,Q(230)),'a nought is dropped from the 2,300'],[qm(x,Q(2300,1000)),'the heat is turned into thousands of kilojoules']]));
/* vapour-skin: kilojoules taken from the liquid to its fall in temperature, over its mass times 2.5 */
T('8·chme22.cool','8·chme22','kilojoules of heat','degrees','the vapour-skin technique',
  q=>{ const m=pk([1000,500,2000,400,200,100].filter(m=>{ const v=qd(q.v,Q(m*5,2)); return nice(v)&&qf(v)>=1/2&&qf(v)<=100; })); return m?{m}:null; },
  p=>'that is the heat a liquid loses in an hour as water leaves it as vapour through a skin; '+p.m.toLocaleString('en-US')+' kg of the liquid pass in that hour, and it takes about 2.5 kJ to warm a kilogram of it by one degree: find its fall in temperature, in degrees',
  (p,x)=>qd(x,Q(p.m*5,2)),
  (p,x)=>V_r08chme22(qd(x,Q(p.m*5,2)),[[qd(x,Q(p.m)),'the 2.5 kJ per kg and degree is left out'],[qm(qd(x,Q(p.m)),Q(5,2)),'the 2.5 is multiplied, not divided'],[qd(x,Q(p.m*25)),'the 2.5 is read as 25']]));
/* vapour-skin: kilograms of water to take out an hour to square metres of skin, 1.5 kg a square metre an hour */
T('8·chme22.skin','8·chme22','kilograms','square metres','the vapour-skin technique',
  q=>nice(qd(q.v,Q(3,2)))&&qf(q.v)<=3000?{}:null,
  ()=>'that is the water to be taken out of a liquid each hour by a vapour skin, and each square metre passes about 1.5 kg of water an hour: find the skin’s area in square metres',
  (p,x)=>qd(x,Q(3,2)),
  (p,x)=>V_r08chme22(qd(x,Q(3,2)),[[qm(x,Q(3,2)),'the water is multiplied by the pass rate'],[qd(x,Q(15)),'the pass rate is read as 15'],[x,'a square metre is taken to pass a kilogram an hour']]));
//@src
S('8·chme22.s_town','8·chme22','litres','clean water for a town in an hour',()=>{ const n=pk([6000,12000,15000,30000,45000,60000]), w=pk(WHO); return {v:Q(n),story:w+' reads the clean water a small works must make at '+AT()+': '+n.toLocaleString('en-US')+' litres an hour.'}; });
S('8·chme22.s_dry','8·chme22','kilograms','water to take out of an alcohol',()=>{ const n=pk([15,30,36,45,60]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how much water must come out of a still’s alcohol each hour: '+n+' kilograms.'}; });
