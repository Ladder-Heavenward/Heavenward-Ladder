/* 8·bio3 How Do You Balance a Diet With Numbers? (biology, rung 8). Techniques: load-and-balance, scarcest-block, combining, food-sheet,
   drink, sugar-reading, oxygen-yield, sealed-room, cellar. Numbers only from the page: load = quickness × grams ÷ 100; protein is one part
   nitrogen in 6.25; bread’s ratios lysine 27 ÷ 45, threonine 1.2, sulfur 1.6, tryptophan 2.0; drink sodium = glucose, chloride 65,
   potassium 20, citrate 10, blood 290; chain about 100 ÷ reading; 30 units with air, 2 without; carbon dioxide to oxygen 32 ÷ 44;
   a square metre of crop takes up 50 g a day (the page’s “say”); 17 g a litre of sugar for each part in 100 of alcohol; 4 g a litre a bar.
   No link: the combining technique needs four ratios at once and gives a share, not a step on one amount; the food sheet divides
   by people and by 365 days, which leaves no small fractions; the drink’s litre a kilogram returns the amount unchanged. */
//@nl
const W3_r08bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* load-and-balance: a serving’s sugar load, quickness times grams over 100 */
nl('8·bio3.load',{cite:'the load-and-balance technique',mk:()=>({k:pick([50,60,70,80,100])}),
  say:(p,x,nm)=>'a serving holds '+nm+' grams of sugar and starch, and its food’s quickness is '+p.k+' parts in 100 of glucose; give its sugar load',
  f:(x,p)=>x.p>0&&qlt(x,Q(201))?qd(qm(x,Q(p.k)),Q(100)):null,
  w:(x,p)=>W3_r08bio3(qd(qm(x,Q(p.k)),Q(100)),[['the quickness is left out',x],['the product is not divided by 100',qm(x,Q(p.k))],['the grams are left out',Q(p.k)],['the grams are divided by the quickness',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>p.k+' × '+qs(x)+' ÷ 100 = '+r});
/* scarcest-block: bread’s score is the smallest ratio of amount to need; lysine against 45, the others 1.2, 1.6 and 2.0 */
nl('8·bio3.score',{cite:'the scarcest-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a bread brings '+nm+' mg of lysine for each gram of protein against a need of 45, and its other building blocks give ratios of 1.2, 1.6 and 2.0; give its protein score',
  f:x=>x.p>0&&x.q===1&&qlt(x,Q(91))?(qlt(qd(x,Q(45)),Q(6,5))?qd(x,Q(45)):Q(6,5)):null,
  w:x=>{ const l=qd(x,Q(45)), r=qlt(l,Q(6,5))?l:Q(6,5); return W3_r08bio3(r,[['the largest ratio is taken',qlt(l,Q(2))?Q(2):l],['the ratios are averaged',qd(qa(l,Q(24,5)),Q(4))],['the need is set over the amount',qd(Q(45),x)],[qlt(l,Q(6,5))?'threonine’s ratio is taken though lysine is scarcer':'lysine’s ratio is taken though threonine is scarcer',qlt(l,Q(6,5))?Q(6,5):l]]); },
  ln:(x,p,r)=>'lysine '+qs(x)+' ÷ 45 = '+qs(qd(x,Q(45)))+'; smallest of that, 1.2, 1.6, 2.0 = '+r});
/* sugar-reading: a syrup’s average chain length is about 100 over its sugar reading */
nl('8·bio3.chain',{cite:'the sugar-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a starch syrup reads '+nm+' in parts in 100 of glucose on a sugar test, each piece having one reactive end; give its average chain length in glucose units',
  f:x=>x.p>0&&qlt(Q(1),x)&&qlt(x,Q(100))?qd(Q(100),x):null,
  w:x=>W3_r08bio3(qd(Q(100),x),[['the reading is divided by 100',qd(x,Q(100))],['the reading is taken as the length',x],['the reading is taken off 100',qsub(Q(100),x)]]),
  ln:(x,p,r)=>'100 ÷ '+qs(x)+' = '+r});
sd('8·bio3.counts','8·bio3','grams, amounts and readings',()=>pick([pick([6,30,45,60]),pick([27,36,45,54,72]),pick([5,10,20,25,50])]));
//@st
const V3_r08bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* load-and-balance: grams of protein eaten to grams of nitrogen, one part in 6.25 */
T('8·bio3.nitrogen','8·bio3','grams','grams','the load-and-balance technique',
  q=>qf(q.v)>0&&qf(q.v)<=2000&&nice(qm(q.v,Q(4,25)))?{}:null,
  ()=>'that is the protein eaten in a day, and protein is about one part nitrogen in 6.25: find the grams of nitrogen taken in',
  (p,x)=>qm(x,Q(4,25)),
  (p,x)=>V3_r08bio3(qm(x,Q(4,25)),[[qm(x,Q(25,4)),'the protein is multiplied by 6.25'],[x,'the protein is taken as all nitrogen'],[qd(x,Q(4)),'the 6.25 is cut to 4']]));
/* drink: millimoles a litre of sodium to the drink’s total count, sodium matched by glucose plus chloride, potassium and citrate */
T('8·bio3.drink','8·bio3','millimoles a litre','millimoles a litre','the drink technique',
  (q,c)=>q.v.q<=4&&qf(q.v)>=10&&qf(q.v)<=97?{}:null,
  ()=>'that is the sodium in a drink to restore lost water, matched one to one by glucose, with 65 of chloride, 20 of potassium and 10 of citrate as well, all counted in millimoles a litre, and the total must stay at or below the blood’s 290: find the total count',
  (p,x)=>qa(qm(x,Q(2)),Q(95)),
  (p,x)=>V3_r08bio3(qa(qm(x,Q(2)),Q(95)),[[qa(x,Q(95)),'the glucose is forgotten'],[qm(x,Q(2)),'only the sodium and glucose are counted'],[qa(qm(x,Q(2)),Q(65)),'only the chloride is added'],[qa(qm(x,Q(2)),Q(85)),'the citrate is left out']]),{par:1});
/* drink: millimoles a litre of sodium to the millimoles given, about one litre for each kilogram of weight lost */
T('8·bio3.dose','8·bio3','millimoles a litre','millimoles','the drink technique',
  (q,c)=>qf(q.v)>0&&qf(q.v)<=200?{k:pk([2,3,4])}:null,
  p=>'that is the sodium in a drink to restore lost water, given at about one litre for each kilogram of weight lost, a litre of water weighing a kilogram, to someone down '+p.k+' kg since yesterday: find the sodium given, in millimoles',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r08bio3(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the count is divided by the litres'],[qm(x,Q(2*p.k)),'the glucose is counted as sodium too'],[qa(x,Q(p.k)),'the litres are added to the count']]));
/* oxygen-yield: grams of sugar used with air to grams used without, for the same energy */
T('8·bio3.yeast','8·bio3','grams','grams','the oxygen-yield technique',
  q=>qf(q.v)>0&&qf(q.v)<=4000&&nice(qm(q.v,Q(15)))?{}:null,
  ()=>'that is the sugar a yeast uses with air, burning it all the way for about 30 units of energy a sugar; without air it splits each sugar partway for 2: find the grams of sugar it needs without air for the same energy',
  (p,x)=>qm(x,Q(15)),
  (p,x)=>[[qd(x,Q(15)),'the sugar is divided by 15'],[qm(x,Q(28)),'the gap of 28 units is used, not the ratio'],[qm(x,Q(30)),'the 30 units are taken as the ratio']]);
/* sealed-room: kilograms of carbon dioxide taken up to kilograms of oxygen given back, one molecule for one, 32 over 44 */
T('8·bio3.room','8·bio3','kilograms','kilograms','the sealed-room technique',
  q=>qf(q.v)>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(8,11)))?{}:null,
  ()=>'that is the carbon dioxide that plants in a sealed room take up, giving back one molecule of oxygen for each, a mole of carbon dioxide 44 g and of oxygen 32 g: find the oxygen given back in kilograms',
  (p,x)=>qm(x,Q(8,11)),
  (p,x)=>V3_r08bio3(qm(x,Q(8,11)),[[qm(x,Q(11,8)),'the molar masses are set the wrong way up'],[x,'one for one is taken by mass, not by count'],[qm(x,Q(21,25)),'a person’s use, 0.84 kg of oxygen for 1.0 of carbon dioxide, is used']]));
/* sealed-room: grams of carbon dioxide a day to square metres of crop, 50 g a square metre a day */
T('8·bio3.crop','8·bio3','grams','square metres','the sealed-room technique',
  q=>qf(q.v)>0&&qf(q.v)<=60000&&nice(qd(q.v,Q(50)))?{}:null,
  ()=>'that is the carbon dioxide breathed out in a sealed room each day, and a square metre of crop under lamps takes up, say, 50 g a day: find the crop area that balances it, in square metres',
  (p,x)=>qd(x,Q(50)),
  (p,x)=>V3_r08bio3(qd(x,Q(50)),[[qd(x,Q(50000)),'the grams are turned into kilograms first'],[qd(qm(x,Q(8,11)),Q(50)),'the oxygen given back is set over the uptake'],[qd(x,Q(100)),'each square metre is counted twice, for gas in and gas out']]));
/* cellar: grams of sugar a litre to the alcohol it makes, parts in 100, 17 g for each */
T('8·bio3.wine','8·bio3','percent','grams','the cellar technique',
  q=>qf(q.v)>0&&qf(q.v)<=25&&nice(qm(q.v,Q(17)))?{}:null,
  ()=>'that is the strength, in parts in 100 of alcohol, a wine is to reach, and about 17 g of sugar in each litre of juice makes one part in 100: find the sugar a litre of the juice needs, in grams',
  (p,x)=>qm(x,Q(17)),
  (p,x)=>V3_r08bio3(qm(x,Q(17)),[[qd(x,Q(17)),'the strength is divided by 17'],[qm(x,Q(4)),'the 4 g a litre for a bar of bottle push is used'],[qm(x,Q(34,5)),'the acid’s 6.8 is used in place of 17']]));
/* cellar: grams of sugar added to each litre in the bottle to kilopascals of gas push, 4 g a litre a bar */
T('8·bio3.fizz','8·bio3','grams','kilopascals','the cellar technique',
  q=>qf(q.v)>0&&qf(q.v)<=40&&nice(qm(q.v,Q(25)))?{}:null,
  ()=>'that is the sugar added to each litre of wine in the bottle, and about 4 g a litre makes one bar of gas push, 100 kilopascals: find the push in kilopascals',
  (p,x)=>qm(x,Q(25)),
  (p,x)=>V3_r08bio3(qm(x,Q(25)),[[qd(x,Q(4)),'the push is left in bar'],[qm(x,Q(400)),'the sugar is multiplied by 4, not divided'],[qm(x,Q(100)),'each gram is taken as a bar']]));
//@src
S('8·bio3.s_salt','8·bio3','millimoles a litre','sodium in a drink',()=>{ const n=pk([45,60,75,90]), w=pk(WHO); return {v:Q(n),story:w+' reads the sodium on a sachet of drink powder at '+AT()+': '+n+' millimoles a litre once mixed.'}; });
S('8·bio3.s_protein','8·bio3','grams','a day’s protein',()=>{ const n=pk([50,75,100,125,150]), w=pk(WHO); return {v:Q(n),story:w+' adds up the protein eaten in a day at '+AT()+': '+n+' grams.'}; });
S('8·bio3.s_wine','8·bio3','percent','a wine’s strength',()=>{ const n=pk([10,11,12,13,14]), w=pk(WHO); return {v:Q(n),story:w+' plans a wine at '+AT()+' that is to reach '+n+' percent alcohol.'}; });
