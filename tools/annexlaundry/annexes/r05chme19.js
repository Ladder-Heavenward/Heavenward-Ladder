/* 5·chme19 How Much Hydrogen Does an Electrolyser Make per Kilowatt-Hour? (chemical engineering, rung 5: fractions allowed).
   Techniques: charge, voltage, cell-choice, turning, steel-choice. Numbers only from the page: H₂ takes two electrons; a mole of
   electrons is 26.8 ampere-hours; hydrogen 2 g a mole, water 18; a kilogram of hydrogen takes 1000 moles of electrons (26.8 kAh),
   9 kg of water and gives 8 kg of oxygen; a stack of cells in a row passes the same current through every cell (4 kA, 200 cells);
   cells at 1.9 V, break-even 1.48 V; a whole plant about 50 to 55 kWh a kilogram; a ceramic cell about 35 kWh a kilogram;
   turning the room-temperature mix gives off about 525 kJ a kilogram, boiling takes about 446; three molecules in four are high form.
   Stacks other than 200 cells and cell voltages other than 1.9 are made-up cases in the energy station.
   No link: steel-choice is a judgement about hardness and the pressure-temperature chart, with no amount to carry. */
//@nl
const W_r05chme19=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* charge: a current of k kA through a stack of n cells in a row for an hour moves k · n kilo-ampere-hours that make hydrogen */
nl('5·chme19.charge',{cite:'the charge technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a current of '+p.k+' kiloamperes passes for one hour through an electrolyser stack of '+nm+' cells in a row; give the kilo-ampere-hours of charge that make hydrogen, counted over every cell',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=2000?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05chme19(Q(n*p.k),[['the current is counted once, as if only one cell made hydrogen',Q(p.k)],['the cells are counted and the current left out',Q(n)],['the charge is shared out among the cells, not counted in each',Q(p.k,n)],['the two electrons a molecule takes are counted again',Q(2*n*p.k)]]); },
  ln:(x,p,r)=>p.k+' kAh through each of '+qs(x)+' cells: '+p.k+' · '+qs(x)+' = '+r});
/* voltage: across a stack of n cells in a row at 1.9 V each, the volts above the break-even 1.48 V all turn into heat, 0.42 a cell */
nl('5·chme19.heat',{cite:'the voltage technique',mk:()=>({}),
  say:(p,x,nm)=>'an electrolyser stack has '+nm+' cells in a row, each running at 1.9 volts, and a cell’s break-even voltage is 1.48 volts; give how many volts across the whole stack turn into heat',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5000?Q(21*n,50):null; },
  w:x=>{ const n=wh(x); return W_r05chme19(Q(21*n,50),[['the heat volts of one cell are given, not of the stack',Q(21,50)],['the 1.23 volt floor is taken off instead of the break-even voltage',Q(67*n,100)],['the break-even volts of the stack are given, as if they were the heat',Q(37*n,25)],['the whole stack’s voltage is taken as heat',Q(19*n,10)]]); },
  ln:(x,p,r)=>'(1.9 − 1.48) × '+qs(x)+' = 21/50 × '+qs(x)+' = '+r});
/* turning: of n molecules of room-temperature hydrogen, three in four are in the high form and turn in the cold */
nl('5·chme19.high',{cite:'the turning technique',mk:()=>({}),
  say:(p,x,nm)=>'a sample of room-temperature hydrogen holds '+nm+' molecules, three in every four of them in the high form, and in the cold nearly all would rather be in the low form; give how many must turn',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%4===0&&n<=99999?Q(3*n/4):null; },
  w:x=>{ const n=wh(x); return W_r05chme19(Q(3*n/4),[['the low-form molecules are counted, not the high',Q(n/4)],['every molecule is taken to turn',Q(n)],['three in four is read as three in every ten',n%10===0?Q(3*n/10):null],['the high-form share is taken as a half',Q(n/2)]]); },
  ln:(x,p,r)=>'three in four: '+qs(x)+' × 3/4 = '+r});
sd('5·chme19.counts','5·chme19','cells in a stack and molecules counted',()=>pick([pick([100,200,250,300,400]),pick([8,20,40,100,400,1000]),pick([50,150,250])]));
//@st
const V_r05chme19=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* charge: kilograms of hydrogen to moles of electrons, 500 moles of H₂ a kilogram and two electrons each */
T('5·chme19.electrons','5·chme19','kilograms','moles of electrons','the charge technique',
  q=>q.v.p>0&&qf(q.v)<=60&&nice(qm(q.v,Q(1000)))?{}:null,
  ()=>'that is the hydrogen an electrolyser makes; hydrogen is 2 grams a mole and each H₂ molecule takes two electrons from the current, whatever the cell: find the charge it takes, in moles of electrons',
  (p,x)=>qm(x,Q(1000)),
  (p,x)=>V_r05chme19(qm(x,Q(1000)),[[qm(x,Q(500)),'one electron is counted for each molecule, not two'],[qm(x,Q(2000)),'the grams are multiplied by the 2 grams a mole, not divided'],[qm(x,Q(4000)),'the two electrons are counted for each atom, not each molecule']]));
/* charge: kilograms of hydrogen to kilograms of water used or oxygen given, 9 and 8 to each kilogram */
T('5·chme19.water','5·chme19','kilograms','kilograms','the charge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>6000) return null; const m=pk([['pure water it uses',9],['oxygen it gives off',8]]); return nice(qm(q.v,Q(m[1])))?{s:m[0],k:m[1]}:null; },
  p=>'that is the hydrogen an electrolyser makes by 2 H₂O → 2 H₂ + O₂, with hydrogen 2 grams a mole, water 18 and oxygen 32: find the '+p.s+', in kilograms',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme19(qm(x,Q(p.k)),p.k===9?[[qm(x,Q(8)),'the oxygen is given, not the water'],[qm(x,Q(18)),'a mole of water is taken for each gram of hydrogen, not each 2 grams'],[qd(x,Q(9)),'the hydrogen is divided by 9, not multiplied']]
    :[[qm(x,Q(9)),'the water is given, not the oxygen'],[qm(x,Q(16)),'one mole of oxygen is taken for each mole of hydrogen, not a half'],[qd(x,Q(8)),'the hydrogen is divided by 8, not multiplied']]));
/* voltage: the volts across a stack of n cells in a row to the kilowatt-hours one kilogram of hydrogen takes, 26.8 kAh times a cell's volts */
T('5·chme19.energy','5·chme19','volts','kilowatt-hours','the voltage technique',
  q=>{ const x=q.v; if(!(x.p>0)) return null; const n=pk([5,6,7,8,9,10,11,12].map(k=>qd(x,Q(k,4))).filter(n=>n.q===1&&n.p>=2&&n.p<=1000).map(n=>n.p)); return n?{n}:null; },
  p=>'that is the voltage across an electrolyser stack of '+p.n+' cells in a row, shared equally among them; every kilogram of hydrogen takes the same 26.8 kilo-ampere-hours of charge, and the energy in kilowatt-hours is kilo-ampere-hours times a cell’s volts: find the electricity one kilogram takes, in kilowatt-hours',
  (p,x)=>qm(qd(x,Q(p.n)),Q(134,5)),
  (p,x)=>V_r05chme19(qm(qd(x,Q(p.n)),Q(134,5)),[[qm(x,Q(134,5)),'the whole stack’s voltage is used, not one cell’s'],[qm(qd(x,Q(p.n)),Q(67,5)),'the charge is halved for the two atoms of the molecule'],[qd(Q(134,5),qd(x,Q(p.n))),'the charge is divided by the voltage, not multiplied'],[qm(Q(37,25),Q(134,5)),'the break-even 1.48 volts is used, as if extra volts cost nothing']]));
/* cell-choice: kilograms of hydrogen to kilowatt-hours, by the electricity a kilogram takes in the plant chosen */
T('5·chme19.plant','5·chme19','kilograms','kilowatt-hours','the cell-choice technique',
  q=>{ if(!(q.v.p>0)) return null; const m=pk([['a whole plant of lye or membrane cells, counting its pumps, cooling, dryers and compressor, using about 50',50],['a whole plant using about 55',55],['a ceramic cell fed steam and spare heat, using about 35',35]].filter(m=>nice(qm(q.v,Q(m[1])))&&qf(q.v)*m[1]<=60000)); return m?{s:m[0],k:m[1]}:null; },
  p=>'that is the hydrogen made by '+p.s+' kilowatt-hours of electricity for each kilogram: find the electricity it takes, in kilowatt-hours',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme19(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the hydrogen is divided by the kilowatt-hours a kilogram, not multiplied'],[qm(x,Q(p.k===35?50:35)),p.k===35?'the electricity of a cell with no heat brought in is used':'the ceramic cell’s figure is used, though no heat is brought in'],[qm(x,p.k===35?Q(33):Q(197,5)),p.k===35?'the 1.23 volt floor’s 33 kWh is used':'only the heat the hydrogen gives back, about 39.4 kWh, is counted']]));
/* turning: kilograms of liquid made from unturned gas to the kilojoules of heat its turning gives off, about 525 a kilogram */
T('5·chme19.turn','5·chme19','kilograms','kilojoules of heat','the turning technique',
  q=>q.v.p>0&&qf(q.v)<=100&&nice(qm(q.v,Q(525)))?{}:null,
  ()=>'that is liquid hydrogen made straight from room-temperature gas with none of its molecules turned; turning the mix fully to the low form gives off about 525 kilojoules a kilogram, and boiling the liquid takes about 446: find the heat the turning gives off inside the tank, in kilojoules',
  (p,x)=>qm(x,Q(525)),
  (p,x)=>V_r05chme19(qm(x,Q(525)),[[qm(x,Q(446)),'the heat to boil the liquid is used, not the turning heat'],[qm(x,Q(79)),'the boiling heat is taken off the turning heat'],[qd(x,Q(525)),'the liquid is divided by the turning heat, not multiplied']]));
//@src
S('5·chme19.s_h2','5·chme19','kilograms','hydrogen from an electrolyser',()=>{ const n=pk([2,5,10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the hydrogen an electrolyser has made at '+AT()+': '+n+' kilograms.'}; });
S('5·chme19.s_stack','5·chme19','volts','a stack’s voltage',()=>{ const n=pk([300,400,500,350,450]), w=pk(WHO); return {v:Q(n),story:w+' reads the voltage across an electrolyser stack at '+AT()+': '+n+' volts.'}; });
