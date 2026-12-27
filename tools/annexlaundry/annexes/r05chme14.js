/* 5·chme14 How Is Alumina Refined and Titanium Won? (chemical engineering, rung 5: whole numbers only).
   Techniques: pressure-pot, dissolve-and-settle, seed, ageing, metal-swap. Numbers only from the page: bauxite about half alumina, 90%
   of it dissolved; about 45 parts in 100 of the dissolved alumina grow onto seed, 55 go back round; 2 Al(OH)₃ → Al₂O₃ + 3 H₂O,
   alumina 102 grams a mole; TiCl₄ + 2 Mg → Ti + 2 MgCl₂, magnesium chloride 95 grams a mole.
   Both counted from moles, so the answers stay whole.
   No link: the pressure-pot technique reads a boiling point off a table (1 bar 100 °C, 40 bar about 250 °C), with no rule that
   carries one number to another; the magnesium used (24.3 a mole) never comes out whole. */
//@st
const V_r05chme14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* dissolve-and-settle: tonnes of alumina in the bauxite to tonnes dissolved, 90% */
T('5·chme14.dissolve','5·chme14','tonnes','tonnes','the dissolve-and-settle technique',
  (q,c)=>q.v.q===1&&q.v.p>=10&&q.v.p<=60000&&q.v.p%10===0?{}:null,
  ()=>'that is the alumina in the bauxite fed to a refinery’s digesters, and hot caustic dissolves 90 parts in every 100 of it, the iron oxide and the rest left solid: find the alumina dissolved, in tonnes',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V_r05chme14(qm(x,Q(9,10)),[[x,'all the alumina in the rock is taken to dissolve'],[qm(x,Q(1,10)),'the alumina left in the mud is given'],[qm(x,Q(9,20)),'the alumina is halved again, as if it were the bauxite'],[qa(x,Q(-90)),'90 tonnes are taken off, not 90 in every 100']]));
/* dissolve-and-settle: tonnes of bauxite to tonnes of dry red mud, what is not dissolved */
T('5·chme14.mud','5·chme14','tonnes','tonnes','the dissolve-and-settle technique',
  (q,c)=>q.v.q===1&&q.v.p>=20&&q.v.p<=50000&&q.v.p%20===0?{}:null,
  ()=>'that is the bauxite fed to a refinery’s digesters; the bauxite is about half alumina, hot caustic dissolves 90 parts in every 100 of that alumina, and everything not dissolved settles out as red mud: find the dry red mud, in tonnes',
  (p,x)=>qm(x,Q(11,20)),
  (p,x)=>V_r05chme14(qm(x,Q(11,20)),[[qm(x,Q(1,2)),'the alumina left undissolved is forgotten in the mud'],[qm(x,Q(9,20)),'the alumina dissolved is given, not the mud'],[qm(x,Q(1,20)),'only the alumina left behind is counted as mud'],[qm(x,Q(1,10)),'the 10 parts in 100 left behind are taken of the whole rock']]));
/* seed: tonnes of alumina dissolved in the liquor to tonnes grown onto seed in one pass, about 45 in every 100 */
T('5·chme14.seed','5·chme14','tonnes','tonnes','the seed technique',
  (q,c)=>q.v.q===1&&q.v.p>=20&&q.v.p<=50000&&q.v.p%20===0?{}:null,
  ()=>'that is the alumina dissolved in the clear liquor reaching the precipitators, and about 45 parts in every 100 of it grow onto the seed as the liquor cools, the rest going back round with the caustic: find the alumina grown out in one pass, in tonnes',
  (p,x)=>qm(x,Q(45,100)),
  (p,x)=>V_r05chme14(qm(x,Q(45,100)),[[qm(x,Q(55,100)),'the part that goes back round is given'],[x,'all the dissolved alumina is taken out in one pass'],[qa(x,Q(-45)),'45 tonnes are taken off, not 45 in every 100'],[qm(x,Q(1,2)),'half is taken to grow out']]));
/* ageing: moles of crystals bound with water to grams of alumina after firing, 2 Al(OH)₃ → Al₂O₃ + 3 H₂O, alumina 102 grams a mole */
T('5·chme14.fire','5·chme14','moles','grams','the ageing technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=1000&&q.v.p%2===0?{}:null,
  ()=>'that is the amount of Al(OH)₃ crystals, counted in moles, that goes to the calciner, and firing drives off the bound water by 2 Al(OH)₃ → Al₂O₃ + 3 H₂O, alumina weighing 102 grams a mole: find the alumina left, in grams',
  (p,x)=>qm(x,Q(51)),
  (p,x)=>V_r05chme14(qm(x,Q(51)),[[qm(x,Q(102)),'one mole of alumina is taken for each mole of crystals, not for two'],[qm(x,Q(78)),'the crystals’ own 78 grams a mole is used'],[qm(x,Q(27)),'the water driven off is given'],[qd(x,Q(2)),'the moles of alumina are given, not the grams']]));
/* metal-swap: moles of titanium to grams of magnesium chloride made, two moles of 95 grams for each */
T('5·chme14.salt','5·chme14','moles','grams','the metal-swap technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=500?{}:null,
  ()=>'that is the titanium a steel pot makes, counted in moles, by TiCl₄ + 2 Mg → Ti + 2 MgCl₂, and magnesium chloride weighs 95 grams a mole: find the magnesium chloride made, in grams',
  (p,x)=>qm(x,Q(190)),
  (p,x)=>V_r05chme14(qm(x,Q(190)),[[qm(x,Q(95)),'one mole of salt is taken for each mole of titanium, not two'],[qm(x,Q(48)),'titanium’s own 48 grams a mole is used'],[qm(x,Q(2)),'the moles of salt are given, not the grams'],[qm(x,Q(380)),'the two moles of salt are counted twice']]));
//@src
S('5·chme14.s_baux','5·chme14','tonnes','bauxite for a refinery',()=>{ const n=pk([20,40,100,200,400,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads a weighbridge at '+AT()+': '+n.toLocaleString('en-US')+' tonnes of bauxite have come in for the digesters.'}; });
S('5·chme14.s_ti','5·chme14','moles','a batch of titanium',()=>{ const n=pk([10,20,24,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' meters titanium chloride into a steel pot at '+AT()+', enough to make '+n+' moles of titanium.'}; });
S('5·chme14.s_liquor','5·chme14','tonnes','alumina in a refinery’s liquor',()=>{ const n=pk([20,40,60,100,200,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the alumina dissolved in the clear liquor sent to the precipitators at '+AT()+' in a shift: '+n+' tonnes.'}; });
S('5·chme14.s_cake','5·chme14','moles','washed crystals for the calciner',()=>{ const n=pk([2,4,10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' counts the washed Al(OH)₃ crystals sent to the calciner at '+AT()+': '+n+' moles.'}; });
