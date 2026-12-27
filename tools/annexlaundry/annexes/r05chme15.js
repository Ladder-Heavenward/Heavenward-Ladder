/* 5·chme15 How Is Iron Turned Into Steel Today? (chemical engineering, rung 5: whole numbers only).
   Techniques: coke-oven, sinter, oxygen-blowing, arc-furnace, gas-shaft, hydrogen-shaft. Numbers only from the page: 100 t of coal give
   75 t coke, 17 t gas, 5 t tar and light oil, 3 t the rest; two fifths of the oven gas fires the ovens; return fines 25% of the broken
   cake; molten iron 4.5% carbon, 240 t with 60 t scrap is 20% scrap (25% and 10% are stated cases); about 1500 MJ of electrical work a tonne of arc steel; copper
   0.3% in scrap against a limit of 0.15% (written as 30 and 15 parts in 10,000); Fe₂O₃ 160 grams a mole with two irons; 3 H₂ for 2 Fe, hydrogen 2 grams a mole (counted from moles, so the answers stay whole).
   Other scrap loads and copper parts are stated cases.
   All techniques linked. */
//@st
const V_r05chme15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* coke-oven: tonnes of dry coal to tonnes of coke, 75 in every 100 */
T('5·chme15.coke','5·chme15','tonnes','tonnes','the coke-oven technique',
  (q,c)=>q.v.q===1&&q.v.p>=4&&q.v.p<=50000&&q.v.p%4===0?{}:null,
  ()=>'that is the dry coal charged to a battery of coke ovens, and every 100 tonnes baked without air give about 75 tonnes of coke, 17 of gas, 5 of tar and light oil and 3 of water, ammonia and the rest: find the coke, in tonnes',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r05chme15(qm(x,Q(3,4)),[[x,'the coal is taken to come out all as coke'],[qm(x,Q(1,4)),'the gas, tar and the rest are given, not the coke'],[qa(x,Q(-75)),'75 tonnes are taken as the coke, whatever the charge'],[qm(x,Q(3,2)),'the 75 is read out of 50']]));
/* coke-oven: tonnes of cleaned oven gas to tonnes sent back to fire the ovens, two fifths */
T('5·chme15.fuel','5·chme15','tonnes','tonnes','the coke-oven technique',
  (q,c)=>q.v.q===1&&q.v.p>=5&&q.v.p<=50000&&q.v.p%5===0?{}:null,
  ()=>'that is the cleaned gas from a coke oven battery, and about two fifths of it goes back to fire the ovens, the rest to furnaces and boilers across the works: find the gas that fires the ovens, in tonnes',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V_r05chme15(qm(x,Q(2,5)),[[qm(x,Q(3,5)),'the gas sent across the works is given'],[qm(x,Q(1,5)),'only one fifth is counted'],[qm(x,Q(5,2)),'the gas is divided by two fifths'],[qd(x,Q(2)),'two fifths is read as a half']]));
/* sinter: tonnes of lumps the furnace takes to tonnes of cake the strand makes, return fines 25% of the cake */
T('5·chme15.cake','5·chme15','tonnes','tonnes','the sinter technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=50000&&q.v.p%3===0?{}:null,
  ()=>'that is the sinter lumps a blast furnace takes, and 25 parts in every 100 of the broken cake are fines sent back to the mixer, so the furnace gets the other 75: find the cake the strand must make, in tonnes',
  (p,x)=>qm(x,Q(4,3)),
  (p,x)=>V_r05chme15(qm(x,Q(4,3)),[[qm(x,Q(5,4)),'25% of the lumps is added on, not the lumps divided by 75%'],[x,'the strand is taken to make just what it sends'],[qm(x,Q(3,4)),'the fines are taken off what the furnace needs'],[qm(x,Q(1,3)),'the return fines are given, not the cake'],[qa(x,Q(25)),'25 tonnes are added, not 25 in every 100']]));
/* oxygen-blowing: kilograms of molten iron to kilograms of carbon to burn off, 4.5% */
T('5·chme15.carbon','5·chme15','kilograms','kilograms','the oxygen-blowing technique',
  (q,c)=>q.v.q===1&&q.v.p>=200&&q.v.p<=50000&&q.v.p%200===0?{}:null,
  ()=>'that is the molten iron poured into an oxygen converter, iron that holds 45 parts of carbon in every 1000, nearly all to be burned off as gas: find the carbon in it, in kilograms',
  (p,x)=>qm(x,Q(45,1000)),
  (p,x)=>V_r05chme15(qm(x,Q(45,1000)),[[qm(x,Q(45,100)),'45 in every 1000 is read as 45 in every 100'],[qm(x,Q(955,1000)),'the iron left is given, not the carbon'],[qm(x,Q(4,100)),'the half part is dropped, so 4 in every 100'],[qm(x,Q(5,100)),'the 4.5 is rounded up to 5 in every 100']]));
/* oxygen-blowing: tonnes of molten iron to tonnes of scrap charged with it, for the scrap's share p of the whole charge */
T('5·chme15.scrap','5·chme15','tonnes','tonnes','the oxygen-blowing technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>60000) return null; const s=pk([20,20,25,10].filter(s=>(q.v.p*s)%(100-s)===0)); return s?{s}:null; },
  p=>'that is the molten iron poured into an oxygen converter, and scrap dropped in first is to make '+p.s+' parts in every 100 of the whole charge, iron and scrap together, to soak up the surplus heat: find the scrap, in tonnes',
  (p,x)=>Q(x.p*p.s,100-p.s),
  (p,x)=>V_r05chme15(Q(x.p*p.s,100-p.s),[[Q(x.p*p.s,100),'the share is taken of the iron alone, not the whole charge'],[Q(x.p*100,100-p.s),'the whole charge is given, not the scrap'],[x,'as much scrap is taken as iron'],[Q(p.s),'the share’s '+p.s+' is read as tonnes']]));
/* arc-furnace: kilograms of steel tapped to megajoules of electrical work, about 1500 a tonne, so 3 for every 2 kilograms */
T('5·chme15.arc','5·chme15','kilograms','megajoules','the arc-furnace technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=60000&&q.v.p%2===0?{}:null,
  ()=>'that is the steel tapped from an arc furnace melting scrap, and each tonne, 1000 kilograms, takes about 1500 megajoules of electrical work: find the work, in megajoules',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r05chme15(qm(x,Q(3,2)),[[qm(x,Q(1500)),'the kilograms are taken as tonnes'],[qm(x,Q(2,3)),'the kilograms are divided by 1.5, not multiplied'],[x,'a megajoule is taken for each kilogram'],[qm(x,Q(15)),'a nought too few is put on the 1000 kilograms']]));
/* arc-furnace: tonnes of charge to tonnes of clean iron mixed in, so the copper the scrap brings stays under the limit */
T('5·chme15.dilute','5·chme15','tonnes','tonnes','the arc-furnace technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>50000) return null; const k=pk([[30,15],[40,10],[40,20],[30,10],[50,20]].filter(([a,b])=>(q.v.p*(a-b))%a===0&&(q.v.p*b)%a===0)); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is the whole charge of an arc furnace, scrap that holds '+p.a+' parts of copper in every 10,000 mixed with clean iron that holds none, and the steel may hold at most '+p.b+' parts in 10,000; oxygen cannot burn copper out: find the least clean iron in the charge, in tonnes',
  (p,x)=>qm(x,Q(p.a-p.b,p.a)),
  (p,x)=>V_r05chme15(qm(x,Q(p.a-p.b,p.a)),[[qm(x,Q(p.b,p.a)),'the most scrap is given, not the clean iron'],[x,'the charge is taken to be all clean iron'],[qa(x,Q(-p.b)),'the limit’s '+p.b+' parts are taken off as tonnes'],[qm(x,Q(p.a-p.b,100)),'the parts are read in every 100, not shared']]));
/* gas-shaft: moles of iron wanted to grams of pure oxide fed, Fe₂O₃ 160 grams a mole holding two irons */
T('5·chme15.oxide','5·chme15','moles','grams','the gas-shaft technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=1000?{}:null,
  ()=>'that is the iron, counted in moles, that a gas shaft is to free, the ore taken as pure Fe₂O₃, 160 grams a mole, each holding two irons: find the oxide that must be fed, in grams',
  (p,x)=>qm(x,Q(80)),
  (p,x)=>V_r05chme15(qm(x,Q(80)),[[qm(x,Q(160)),'one iron is counted in the oxide, not two'],[qm(x,Q(56)),'the iron’s own 56 grams a mole is used'],[qm(x,Q(320)),'the two irons are multiplied in, not shared'],[qm(x,Q(24)),'only the oxygen taken off is given']]));
/* hydrogen-shaft: moles of iron to grams of hydrogen, three hydrogens for two irons, hydrogen gas 2 grams a mole */
T('5·chme15.h2','5·chme15','moles','grams','the hydrogen-shaft technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=5000?{}:null,
  ()=>'that is the iron, counted in moles, freed in a shaft fed with hydrogen alone, by Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O, hydrogen gas weighing 2 grams a mole: find the hydrogen used, in grams',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r05chme15(qm(x,Q(3)),[[qm(x,Q(27)),'the water made is given, not the hydrogen'],[qm(x,Q(2)),'one hydrogen is taken for each iron'],[qm(x,Q(6)),'three hydrogens are taken for each iron, not for two'],[qd(qm(x,Q(3)),Q(2)),'the moles of hydrogen are given, not the grams']]));
//@src
S('5·chme15.s_coal','5·chme15','tonnes','coal for the coke ovens',()=>{ const n=pk([100,200,400,600,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the coal charged to a battery of coke ovens at '+AT()+' in a day: '+n.toLocaleString('en-US')+' tonnes.'}; });
S('5·chme15.s_iron','5·chme15','moles','iron to free from ore',()=>{ const n=pk([10,20,50,100,200,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' plans a test run of a hydrogen shaft at '+AT()+' to free '+n+' moles of iron.'}; });
