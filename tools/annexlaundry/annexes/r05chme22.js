/* 5·chme22 How Are Factory Effluents and Polluted Groundwater Cleaned? (chemical engineering, rung 5: fractions allowed).
   Techniques: staged-neutralising, drop-out, no-discharge, pump-and-treat, air-stripping, sparging. Numbers only from the page:
   0.005 mol of sulfuric acid a litre, two hydrogen ions each, so 10 moles of hydroxide a cubic metre; caustic soda 40 g a hydroxide,
   lime 74 g bringing two; copper 64 g a mole (64 mg a litre at 10 m³ an hour is 640 g an hour), charge two, copper hydroxide 98 g; cake a quarter solid; bleed 5 g of salt a litre,
   membrane reject 20 g a litre, concentrator brine 250 g a litre; membrane about 2 kWh, boiling about 25 kWh a cubic metre won;
   ground three tenths gap; solvent lagging four times (a factor of 2 is a case); pumping 10 m³ an hour (5 and 20 are cases); air share
   0.4; sparging wells on a 10 m grid, 0.2 m³ a minute each, twice as much pulled out. */
//@nl
const W_r05chme22=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sparging: wells on a grid 10 m apart over a patch L by 30 m */
nl('5·chme22.wells',{cite:'the sparging technique',mk:()=>({b:pick([20,30,40])}),
  say:(p,x,nm)=>'a patch of polluted groundwater is '+nm+' m long and '+p.b+' m wide, and sparging wells go on a grid 10 m apart, one for each 10 m square; give how many wells',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n%10===0&&n<=99990?Q(n/10*p.b/10):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05chme22(Q(n/10*p.b/10),[['the wells along the two sides are added, not multiplied',Q(n/10+p.b/10)],['a well is put at each corner of every square, one more each way',Q((n/10+1)*(p.b/10+1))],['the area is taken as the count of wells',Q(n*p.b)],['only one row of wells is counted',Q(n/10)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 10 × '+p.b+' ÷ 10 = '+r});
/* sparging: air pushed in by n wells at 0.2 m³ a minute, and the suction draws twice that */
nl('5·chme22.suction',{cite:'the sparging technique',mk:()=>({}),
  say:(p,x,nm)=>'a site has '+nm+' sparging wells that each push 0.2 cubic metres of air a minute into the ground below the water, and the suction wells above must draw twice what is pushed in; give the air they draw, in cubic metres a minute',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5000?Q(2*n,5):null; },
  w:x=>{ const n=wh(x); return W_r05chme22(Q(2*n,5),[['the air pushed in is given, not what is drawn out',Q(n,5)],['the suction is taken to draw the same as one well pushes, twice over',Q(2,5)],['the 0.2 is read as 2',Q(4*n)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' × 1/5 = '+r});
sd('5·chme22.counts','5·chme22','wells and patch lengths',()=>pick([pick([12,6,8,20]),pick([30,40,50,60,100])]));
//@st
const V_r05chme22=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* staged-neutralising: cubic metres of acid rinse to moles of hydroxide, 0.005 mol of sulfuric acid a litre, two H⁺ each */
T('5·chme22.neutral','5·chme22','cubic metres','moles','the staged-neutralising technique',
  q=>q.v.p>0&&qf(q.v)<=6000&&nice(qm(q.v,Q(10)))?{}:null,
  ()=>'that is acid rinse water holding 0.005 moles of sulfuric acid in each litre, each carrying two hydrogen ions, and a cubic metre is 1000 litres: find the hydroxide that neutralises it, in moles',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r05chme22(qm(x,Q(10)),[[qm(x,Q(5)),'one hydrogen ion is counted for each sulfuric acid'],[qd(x,Q(100)),'the cubic metres are taken as litres'],[qm(x,Q(20)),'two hydroxides are counted for each hydrogen ion']]));
/* staged-neutralising: moles of hydroxide to grams of base, caustic soda 40 a hydroxide, lime 74 for two */
T('5·chme22.base','5·chme22','moles','grams','the staged-neutralising technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>1500) return null; const m=pk([['caustic soda, one hydroxide in each 40 grams',40,'c'],['lime, two hydroxides in each 74 grams',37,'l']].filter(m=>nice(qm(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1],t:m[2]}:null; },
  p=>'that is the hydroxide an acid stream needs, dosed as '+p.s+': find the base to dose, in grams',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme22(qm(x,Q(p.k)),p.t==='c'?[[qm(x,Q(80)),'two hydroxides are taken from each unit of caustic soda'],[qm(x,Q(37)),'lime’s figure is used'],[qd(x,Q(40)),'the moles are divided by 40, not multiplied']]
    :[[qm(x,Q(74)),'one hydroxide is taken from each unit of lime, not two'],[qm(x,Q(40)),'caustic soda’s figure is used'],[qm(x,Q(148)),'two units of lime are taken for each hydroxide']]));
/* drop-out: milligrams of copper a litre to millimoles a litre, 64 a mole */
T('5·chme22.copper','5·chme22','grams','moles','the drop-out technique',
  q=>q.v.p>0&&qf(q.v)<=60000&&nice(qd(q.v,Q(64)))?{}:null,
  ()=>'that is copper dissolved in a plating rinse, as ions with a charge of two, and copper is 64 grams a mole: find the copper, in moles',
  (p,x)=>qd(x,Q(64)),
  (p,x)=>V_r05chme22(qd(x,Q(64)),[[qd(x,Q(32)),'the charge of two is put into the moles of metal'],[qm(x,Q(64)),'the milligrams are multiplied by 64, not divided'],[qd(x,Q(98)),'copper hydroxide’s 98 is used for the copper']]));
/* drop-out: millimoles of copper a litre to milligrams a litre of lime to add, or of copper hydroxide dropped out */
T('5·chme22.solid','5·chme22','moles','grams','the drop-out technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const m=pk([['the lime to add beyond neutralising, two hydroxides for each copper and lime bringing two in each 74 grams',74,'l'],['the copper hydroxide dropped out, 98 grams a mole',98,'h']].filter(m=>nice(qm(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1],t:m[2]}:null; },
  p=>'that is copper dissolved in a rinse, as ions with a charge of two, raised with lime so it pairs with hydroxide and drops out: find '+p.s+', in grams',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme22(qm(x,Q(p.k)),p.t==='l'?[[qm(x,Q(148)),'two units of lime are taken for each copper, though each brings two hydroxides'],[qm(x,Q(37)),'only one hydroxide is counted for each copper'],[qm(x,Q(98)),'the copper hydroxide is weighed, not the lime']]
    :[[qm(x,Q(64)),'only the copper is weighed, not its hydroxide'],[qm(x,Q(81)),'one hydroxide is counted with each copper'],[qm(x,Q(74)),'the lime is weighed, not the solid']]));
/* drop-out: kilograms of dry solid to kilograms of press cake, a quarter solid */
T('5·chme22.cake','5·chme22','kilograms','kilograms','the drop-out technique',
  q=>q.v.p>0&&qf(q.v)<=10000&&nice(qm(q.v,Q(4)))?{}:null,
  ()=>'that is the dry solid in a sludge squeezed by a filter press into a cake about a quarter solid: find the cake’s mass, in kilograms',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r05chme22(qm(x,Q(4)),[[qd(x,Q(4)),'the solid is multiplied by its share, not divided'],[qm(x,Q(3)),'only the water in the cake is counted'],[qa(x,Q(1,4)),'a quarter is added to the solid']]));
/* no-discharge: cubic metres of bleed at 5 g a litre to kilograms of salt */
T('5·chme22.salt','5·chme22','cubic metres','kilograms','the no-discharge technique',
  q=>q.v.p>0&&qf(q.v)<=10000&&nice(qm(q.v,Q(5)))?{}:null,
  ()=>'that is a cooling tower’s bleed, holding 5 grams of dissolved salts in each litre, and the salt that comes in must leave as dry salt: find the salt, in kilograms',
  (p,x)=>qm(x,Q(5)),
  (p,x)=>V_r05chme22(qm(x,Q(5)),[[qm(x,Q(5000)),'the grams are not turned to kilograms'],[qd(x,Q(5)),'the bleed is divided by the strength, not multiplied'],[qm(x,Q(20)),'the membrane reject’s strength is used']]));
/* no-discharge: kilograms of salt to the cubic metres leaving a stage, the salt over the stage's outlet strength */
T('5·chme22.outlet','5·chme22','kilograms','cubic metres','the no-discharge technique',
  q=>{ if(!(q.v.p>0)) return null; const m=pk([['membrane, whose reject holds 20 grams a litre',20],['brine concentrator, whose brine holds 250 grams a litre',250]].filter(m=>nice(qd(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1]}:null; },
  p=>'that is the salt carried through the '+p.s+', and salt in equals salt out: find the stream leaving it with the salt, in cubic metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05chme22(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the salt is multiplied by the strength, not divided'],[qd(x,Q(5)),'the bleed’s strength is used, not the outlet’s'],[qd(x,Q(p.k*1000)),'the kilograms are taken as grams']]));
/* no-discharge: cubic metres of water won to kilowatt-hours, about 2 by the membrane and about 25 by boiling */
T('5·chme22.win','5·chme22','cubic metres','kilowatt-hours','the no-discharge technique',
  q=>{ if(!(q.v.p>0)) return null; const m=pk([['pressing membrane, about 2',2,25],['boiling in an evaporator, about 25',25,2]].filter(m=>nice(qm(q.v,Q(m[1])))&&qf(q.v)*m[1]<=60000)); return m?{s:m[0],k:m[1],o:m[2]}:null; },
  p=>'that is water won back from a salty effluent by '+p.s+' kilowatt-hours for each cubic metre won: find the electricity it takes, in kilowatt-hours',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme22(qm(x,Q(p.k)),[[qm(x,Q(p.o)),'the other step’s figure is used'],[qd(x,Q(p.k)),'the water is divided by the kilowatt-hours, not multiplied'],[qm(x,Q(27)),'both steps’ figures are added for every cubic metre']]));
/* pump-and-treat: cubic metres of polluted ground to cubic metres of pore water, three tenths gap */
T('5·chme22.pore','5·chme22','cubic metres','cubic metres','the pump-and-treat technique',
  q=>q.v.p>0&&qf(q.v)<=99999&&nice(qm(q.v,Q(3,10)))?{}:null,
  ()=>'that is the bulk of a polluted patch of sand and gravel, three tenths of it gap filled with water: find its pore volume, in cubic metres',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>V_r05chme22(qm(x,Q(3,10)),[[qm(x,Q(7,10)),'the grains are counted, not the gaps'],[qd(x,Q(3,10)),'the bulk is divided by the gap share'],[qm(x,Q(3,100)),'three tenths is read as three hundredths']]));
/* pump-and-treat: cubic metres of pore volume to hours of pumping, k flushes at r cubic metres an hour */
T('5·chme22.flush','5·chme22','cubic metres','hours','the pump-and-treat technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[10,4],[10,4],[5,4],[20,4],[10,2]].filter(([r,k])=>{ const t=qm(q.v,Q(k,r)); return nice(t)&&qf(t)<=60000; })); return m?{r:m[0],k:m[1]}:null; },
  p=>'that is the pore volume of a polluted patch of groundwater pumped out at '+p.r+' cubic metres an hour; its solvent clings to the grains and creeps at 1/'+p.k+' of the water’s pace, so at least '+p.k+' pore volumes must be pumped: find the least pumping time, in hours',
  (p,x)=>qm(x,Q(p.k,p.r)),
  (p,x)=>V_r05chme22(qm(x,Q(p.k,p.r)),[[qd(x,Q(p.r)),'one pore volume is taken to clean it'],[qm(x,Q(p.k*p.r)),'the volume is multiplied by the pumping rate, not divided'],[qd(x,Q(p.k*p.r)),'the lag factor divides the time, not multiplies it']]));
/* air-stripping: cubic metres of water an hour to the least cubic metres of air an hour, the water over the air share 0.4 */
T('5·chme22.air','5·chme22','cubic metres','cubic metres','the air-stripping technique',
  q=>q.v.p>0&&qf(q.v)<=20000&&nice(qm(q.v,Q(5,2)))?{}:null,
  ()=>'that is the water fed in an hour to a packed tower to strip a solvent whose air share is 0.4; the air can carry it all only if the air share times the air flow over the water flow is above 1: find the least air in that hour, in cubic metres',
  (p,x)=>qm(x,Q(5,2)),
  (p,x)=>V_r05chme22(qm(x,Q(5,2)),[[qm(x,Q(2,5)),'the water is multiplied by the air share, not divided'],[x,'the air share is left out'],[qm(x,Q(30)),'the several times the least air a designer runs is taken as the least']]));
//@src
S('5·chme22.s_rinse','5·chme22','cubic metres','an hour of acid rinse',()=>{ const n=pk([5,10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the rinse water a metal works sent to treatment in one hour at '+AT()+': '+n+' cubic metres.'}; });
S('5·chme22.s_cu','5·chme22','grams','copper in an hour of plating rinse',()=>{ const n=pk([320,640,960,1280]), w=pk(WHO); return {v:Q(n),story:w+' works out the copper a plating line’s rinse carries in an hour at '+AT()+': '+n+' grams.'}; });
