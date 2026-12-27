/* 5·chme24 How Is Wastewater Treated in Batches, Without Air or Through Membranes? (chemical engineering, rung 5: fractions as Q values).
   Techniques: fill-and-draw, blanket, skin-for-settler, crystal-harvest, heap. Numbers only from the page: two tanks of six-hour cycles,
   four a day, eight fills, a draw of 3/10 (600 m³ a day, 75 m³ a fill, 250 m³ a tank); oxygen demand 3 kg a cubic metre, 10 kg a cubic
   metre a day, 6 m tall, four fifths removed, 0.35 m³ of methane a kilogram removed; sludge kept three times as strong, 20 L an hour a
   square metre of fibre; the crystal 245 g a mole, one for each phosphorus (31 g a mole), magnesium 1.2 for each phosphorus; scraps 90 g
   carbon and 6 g nitrogen a kilogram, straw 400 g and 5 g, carbon 30 times nitrogen, 0.36 kg of straw a kilogram of scraps.
   Draws of 1/4 and 1/3, eight-hour cycles, other waste strengths, heights and a sludge twice as strong are stated cases.
   All techniques linked. */
//@nl
const W_r05chme24=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fill-and-draw: the cycle's length in hours to the fills a day of two tanks */
nl('5·chme24.fills',{cite:'the fill-and-draw technique',mk:()=>({}),
  say:(p,x,nm)=>'two fill-and-draw tanks take turns, each running a cycle of fill, react, settle and draw '+nm+' hours long; give the fills the pair makes in a day',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12&&24%n===0?Q(48/n):null; },
  w:x=>{ const n=wh(x); return W_r05chme24(Q(48/n),[['one tank is taken to do all the fills',Q(24/n)],['the hours are multiplied by the tanks',Q(2*n)],['only the fill stage, half the cycle, is counted',Q(96/n)],['the day is taken as 12 hours',Q(24/n)]]); },
  ln:(x,p,r)=>'2 tanks × (24 ÷ '+qs(x)+') cycles = '+r});
sd('5·chme24.cycles','5·chme24','cycle lengths in hours',()=>pick([2,3,4,6,8,12]));
//@st
const V_r05chme24=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fill-and-draw: cubic metres a day to the volume of each tank, the day's flow over the fills, over the share drawn */
T('5·chme24.fill','5·chme24','cubic metres a day','cubic metres','the fill-and-draw technique',
  q=>{ const c=pk([[6,Q(3,10)],[6,Q(1,4)],[8,Q(1,3)],[8,Q(1,4)]].filter(([h,s])=>{ const v=qd(qd(q.v,Q(48/h)),s); return nice(v)&&qf(v)<=20000; })); return c?{h:c[0],s:c[1]}:null; },
  p=>'that is the wastewater a works takes in a day, shared between two tanks that each run '+(p.h===8?'an ':'a ')+p.h+'-hour cycle of fill, react, settle and draw, so the pair makes '+(48/p.h)+' fills a day, and each fill may use '+qs(p.s)+' of a tank: find the volume of each tank in cubic metres',
  (p,x)=>qd(qd(x,Q(48/p.h)),p.s),
  (p,x)=>V_r05chme24(qd(qd(x,Q(48/p.h)),p.s),[[qd(x,Q(48/p.h)),'one fill is given, the share drawn left out'],[qm(qd(x,Q(48/p.h)),p.s),'the fill is multiplied by the share instead of divided'],[qd(qd(x,Q(24/p.h)),p.s),'one tank is taken to take every fill'],[qd(x,p.s),'the whole day’s flow is taken as one fill']]));
/* blanket: cubic metres a day of strong waste to the kilograms of oxygen demand a day, the load */
T('5·chme24.load','5·chme24','cubic metres a day','kilograms a day','the blanket technique',
  q=>{ const s=pk([3,3,2,4,5].filter(s=>{ const v=qm(q.v,Q(s)); return nice(v)&&qf(v)<=50000; })); return s?{s}:null; },
  p=>'that is the flow of strong waste fed to a blanket tank, and its oxygen demand is '+p.s+' kg in each cubic metre: find the load, the kilograms of oxygen demand a day',
  (p,x)=>qm(x,Q(p.s)),
  (p,x)=>V_r05chme24(qm(x,Q(p.s)),[[qd(x,Q(p.s)),'the flow is divided by the strength'],[qa(x,Q(p.s)),'the strength is added to the flow'],[qm(x,Q(10)),'the load a cubic metre of tank can take is used for the waste’s strength'],[qd(qm(x,Q(p.s)),Q(24)),'the flow is taken an hour, not a day']]));
/* blanket: kilograms a day of oxygen demand to the tank's volume, at 10 kg a cubic metre a day */
T('5·chme24.tank','5·chme24','kilograms a day','cubic metres','the blanket technique',
  q=>{ const v=qd(q.v,Q(10)); return nice(v)&&qf(v)>=1&&qf(v)<=5000?{}:null; },
  ()=>'that is the load of oxygen demand fed to a blanket tank each day, and each cubic metre of the tank can take about 10 kg of it a day: find the tank’s volume in cubic metres',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V_r05chme24(qd(x,Q(10)),[[qm(x,Q(10)),'the load is multiplied by the 10 instead of divided'],[x,'each cubic metre is taken to take one kilogram a day'],[qd(x,Q(3)),'the waste’s strength of 3 kg a cubic metre is used in place of the load a cubic metre can take']]));
/* blanket: the tank's volume to the floor it stands on, at a chosen height */
T('5·chme24.floor','5·chme24','cubic metres','square metres','the blanket technique',
  q=>{ const h=pk([6,6,4,5,8].filter(h=>nice(qd(q.v,Q(h)))&&qf(q.v)<=20000)); return h?{h}:null; },
  p=>'that is the volume of a blanket tank built '+p.h+' m tall, its height chosen so the water rises slowly enough to leave the grains behind: find the floor it stands on, in square metres',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r05chme24(qd(x,Q(p.h)),[[qm(x,Q(p.h)),'the volume is multiplied by the height'],[x,'the volume is read as the floor'],[qd(x,Q(p.h*p.h)),'the height is taken twice, as if the tank were a cube']]));
/* blanket: kilograms of oxygen demand fed to cubic metres of methane, four fifths removed, 0.35 m³ a kilogram removed */
T('5·chme24.gas','5·chme24','kilograms','cubic metres','the blanket technique',
  q=>{ const v=qm(q.v,Q(7,25)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is the oxygen demand fed to a blanket tank, which removes four fifths of it, and each kilogram removed gives about 0.35 m³ of methane, measured at 0 °C: find the methane in cubic metres',
  (p,x)=>qm(x,Q(7,25)),
  (p,x)=>V_r05chme24(qm(x,Q(7,25)),[[qm(x,Q(7,20)),'all the oxygen demand fed is taken as removed'],[qm(x,Q(4,5)),'the kilograms removed are given, not the gas'],[qm(x,Q(7,16)),'the gas is divided by the four fifths instead of multiplied']]));
/* skin-for-settler: the old tank's volume to the new, the sludge k times as strong, inverse proportion */
T('5·chme24.skin','5·chme24','cubic metres','cubic metres','the skin-for-settler technique',
  q=>{ const k=pk([3,3,2].filter(k=>nice(qd(q.v,Q(k)))&&qf(q.v)<=50000)); return k?{k}:null; },
  p=>'that is the volume of an air tank whose sludge must settle; a skin of fibres holds the sludge back instead, so it can be kept '+(p.k===3?'three':'two')+' times as strong, and the same mass of living matter fits in less tank: find the new tank’s volume in cubic metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05chme24(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'a stronger sludge is taken to need a bigger tank'],[x,'the tank is left as it was'],[qd(x,Q(p.k*p.k)),'the strength is squared']]));
/* skin-for-settler: cubic metres a day to the square metres of fibre, at 20 L an hour a square metre */
T('5·chme24.area','5·chme24','cubic metres a day','square metres','the skin-for-settler technique',
  q=>{ const v=qm(q.v,Q(25,12)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the flow drawn through a skin of hollow fibres in a day; a cubic metre is 1000 litres, a day 24 hours, and each square metre of fibre passes about 20 litres an hour: find the area of fibre in square metres',
  (p,x)=>qm(x,Q(25,12)),
  (p,x)=>V_r05chme24(qm(x,Q(25,12)),[[qm(x,Q(50)),'the day is not split into hours'],[qd(x,Q(480)),'the cubic metres are not turned into litres'],[qm(x,Q(12,25)),'the flow a square metre passes is divided by the flow']]));
/* crystal-harvest: moles of phosphorus caught to grams of crystal, one to one, 245 g a mole */
T('5·chme24.crystal','5·chme24','moles','grams','the crystal-harvest technique',
  q=>{ const v=qm(q.v,Q(245)); return nice(v)&&qf(v)<=60000?{}:null; },
  ()=>'that is the phosphorus caught from a digester’s liquor, and each mole of it grows one mole of crystal, one magnesium, one ammonium and one phosphate with six waters, weighing 245 g a mole: find the crystal in grams',
  (p,x)=>qm(x,Q(245)),
  (p,x)=>V_r05chme24(qm(x,Q(245)),[[qm(x,Q(31)),'the phosphorus’s own 31 g a mole is used'],[qm(x,Q(137)),'the six waters, 108 g a mole, are left out'],[qd(x,Q(245)),'the moles are divided by the molar mass']]));
/* crystal-harvest: moles of phosphorus to moles of magnesium, dosed 1.2 for each */
T('5·chme24.mag','5·chme24','moles','moles','the crystal-harvest technique',
  q=>{ const v=qm(q.v,Q(6,5)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the phosphorus in a liquor fed to an upflow cone, and magnesium is dosed a little above one for each phosphorus, 1.2 for each, to catch more of it: find the magnesium in moles',
  (p,x)=>qm(x,Q(6,5)),
  (p,x)=>V_r05chme24(qm(x,Q(6,5)),[[x,'magnesium is dosed at exactly one for each phosphorus'],[qm(x,Q(5,6)),'the phosphorus is divided by 1.2'],[qm(x,Q(1,5)),'only the extra fifth is counted']]));
/* heap: kilograms of kitchen scraps to kilograms of straw, carbon 30 times nitrogen: (90 + 400s) = 30(6 + 5s), s = 0.36 */
T('5·chme24.straw','5·chme24','kilograms','kilograms','the heap technique',
  q=>{ const v=qm(q.v,Q(9,25)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is the kitchen scraps for a compost heap, each kilogram holding 90 g of carbon and 6 g of nitrogen; straw holds 400 g of carbon and 5 g of nitrogen a kilogram, and the blend must carry 30 times as much carbon as nitrogen, which takes 9/25 kg of straw for each kilogram of scraps: find the straw in kilograms',
  (p,x)=>qm(x,Q(9,25)),
  (p,x)=>V_r05chme24(qm(x,Q(9,25)),[[qm(x,Q(9,40)),'the straw’s own nitrogen is left out of the ratio'],[qm(x,Q(18,25)),'the scraps’ own carbon is left out of the ratio'],[qm(x,Q(25,9)),'the scraps are divided by the share instead of multiplied']]));
//@src
S('5·chme24.s_flow','5·chme24','cubic metres a day','a works’ daily flow',()=>{ const n=pk([300,480,600,960,1000,1200,2400]), w=pk(WHO); return {v:Q(n),story:w+' reads the inflow meter of a small works at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres of wastewater a day.'}; });
S('5·chme24.s_scraps','5·chme24','kilograms','kitchen scraps for compost',()=>{ const n=pk([25,50,100,250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the kitchen scraps collected for compost at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
