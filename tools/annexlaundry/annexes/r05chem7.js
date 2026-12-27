/* 5·chem7 How Much of the Sample Was the Part You Wanted? (chemistry, rung 5: whole numbers only). Techniques: fixed-share,
   weighing-solid, crystal-water, count-by-solid, group-count, assay. Numbers only from the page: copper takes 1.60 g or 0.80 g of oxygen,
   a ratio of 2 to 1; silver chloride 143.5 and salt 58.5 grams a mole, chlorine 35.5, so 287 g of solid stand for 117 g of salt;
   water 18, five waters for each CuSO₄; chlorines 0.01 over 0.005 moles = 2; a mole of gas fills about 24 L at 20 °C and open-air
   pressure, one methane for each freed hydrogen; gold in a thousand to gold in twenty-four (750 to 18). Masses that are whole
   multiples of 287 g, the moles and the second masses of oxygen in the links are stated cases. All techniques linked. */
//@nl
const W3_r05chem7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* fixed-share: masses of oxygen joining a fixed mass of one metal in two compounds stand in a small whole-number ratio */
const RC_r05chem7=(a,b)=>W3_r05chem7(a/b,[['the masses are taken away, not divided',a-b],['the first mass is read as the ratio',a],['the masses are added, not divided',a+b]]);
nl('5·chem7.ratio',{cite:'the fixed-share technique',mk:()=>({b:pick([2,3,4,5,8])}),
  say:(p,x,nm)=>'two compounds of the same metal and oxygen are weighed: in one, a fixed mass of the metal takes '+nm+' grams of oxygen, in the other '+p.b+' grams; give how many times as much oxygen the first takes, the small whole number the fixed-share technique expects',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a%p.b) return null; const r=a/p.b; return r>=2&&r<=6&&RC_r05chem7(a,p.b).length===3?Q(r):null; },
  w:(x,p)=>RC_r05chem7(wh(x),p.b),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+' = '+r});
/* crystal-water: moles of water driven off over moles of dry substance left is the count of crystal water for each formula */
const RW_r05chem7=(a,d)=>W3_r05chem7(a/d,[['the moles of water are taken as the count',a],['the moles are multiplied, not divided',a*d],['the dry moles are taken away, not divided into the water',a-d],['the dry moles are given as the count',d]]);
nl('5·chem7.count',{cite:'the crystal-water technique',mk:()=>({d:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'heating crystals until two weighings agree drives off '+nm+' moles of water and leaves '+p.d+' moles of dry substance; give the count of crystal water for each formula',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a%p.d) return null; const r=a/p.d; return r>=1&&r<=10&&RW_r05chem7(a,p.d).length===3?Q(r):null; },
  w:(x,p)=>RW_r05chem7(wh(x),p.d),
  ln:(x,p,r)=>'waters for each formula = '+qs(x)+' ÷ '+p.d+' = '+r});
/* count-by-solid: moles of one element caught in a weighing solid over moles of sample are its atoms in each molecule */
const RS_r05chem7=(a,d)=>W3_r05chem7(a/d,[['each silver chloride is taken as a whole molecule of the sample',a],['the moles are multiplied, not divided',a*d],['the moles of sample are given',d],['the moles are added',a+d]]);
nl('5·chem7.atoms',{cite:'the count-by-solid technique',mk:()=>({d:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a sample of '+p.d+' moles of a carbon compound is destroyed so that every chlorine in it ends in silver chloride, one chlorine for each, and the solid holds '+nm+' moles; give the chlorines in each molecule',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a%p.d) return null; const r=a/p.d; return r>=1&&r<=6&&RS_r05chem7(a,p.d).length===3?Q(r):null; },
  w:(x,p)=>RS_r05chem7(wh(x),p.d),
  ln:(x,p,r)=>'chlorines in each molecule = '+qs(x)+' ÷ '+p.d+' = '+r});
/* assay: gold in twenty-four to gold in a thousand, the same share scaled */
const RA_r05chem7=a=>{ const r=a*1000/24; return W3_r05chem7(r,[['the silver and copper are counted, not the gold',1000-r],['the twenty-four is read as a hundred',10*a],['the twenty-fourths are multiplied by 24, not divided',24*a],['the stamp is multiplied by a thousand and not divided by 24',1000*a]]); };
nl('5·chem7.carat',{cite:'the assay technique',mk:()=>({}),
  say:(p,x,nm)=>'a metal is stamped '+nm+' in twenty-four, its gold share counted in twenty-fourths; give its gold in a thousand, the grams of gold in every 1000 grams',
  f:x=>{ const a=wh(x); return a>0&&a<24&&a%3===0&&RA_r05chem7(a).length===3?Q(a*1000/24):null; },
  w:x=>RA_r05chem7(wh(x)),
  ln:(x,p,r)=>qs(x)+' ÷ 24 × 1000 = '+r});
sd('5·chem7.counts','5·chem7','moles caught, grams of oxygen, gold in twenty-four',()=>pick([pick([4,6,8,10,12,15,20]),pick([16,24,32,48,80,160,240]),pick([9,12,14,18,21,22])]));
//@st
/* weighing-solid: grams of dried silver chloride to grams of the salt it came from, one multiplier, 117 for every 287 */
T('5·chem7.salt','5·chem7','grams','grams','the weighing-solid technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p%287===0&&q.v.p<=28700?{}:null,
  ()=>'that is the mass of a dried weighing solid, silver chloride at 143.5 grams a mole, made from all the salt in a sample; each mole of it came from one mole of salt at 58.5 grams a mole, so every 287 grams of solid stand for 117 grams of salt: find the grams of salt',
  (p,x)=>qm(x,Q(117,287)),
  (p,x)=>[[x,'the grams of solid are taken as grams of salt'],[qm(x,Q(71,287)),'only the chlorine is weighed, not the salt it came from'],[qm(x,Q(2,287)),'the moles of solid are given, not the grams of salt']]);
/* crystal-water: moles of dry copper sulfate left to grams of crystal water driven off, five waters of 18 grams for each */
T('5·chem7.water','5·chem7','moles','grams of water','the crystal-water technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=600?{}:null,
  ()=>'that is the dry copper sulfate left when blue crystals are heated until two weighings agree; the crystals held 5 waters for each, and water is 18 grams a mole: find the grams of crystal water driven off',
  (p,x)=>qm(x,Q(90)),
  (p,x)=>[[qm(x,Q(18)),'one water is counted for each, not five'],[qm(x,Q(5)),'the moles of water are given, not their grams'],[qm(x,Q(80)),'each water is weighed as its oxygen alone, 16 grams']]);
/* group-count: litres of methane freed to moles, about 24 litres a mole at 20 °C and open-air pressure */
T('5·chem7.gas','5·chem7','litres of gas','moles of gas','the group-count technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p%24===0&&q.v.p<=2400?{}:null,
  ()=>'that is the methane a weighed sample gives with a magnesium reagent, one methane for each hydrogen joined to an oxygen or a nitrogen, measured at 20 °C and open-air pressure, where a mole of any gas fills about 24 litres: find the moles of methane, which are the moles of such hydrogens',
  (p,x)=>qd(x,Q(24)),
  (p,x)=>[[qm(x,Q(24)),'the litres are multiplied by 24, not divided'],[x,'the litres are taken as moles'],[qd(x,Q(6)),'each methane’s four hydrogens are all counted as freed']]);
//@src
S('5·chem7.s_solid','5·chem7','grams','a weighing solid off a filter',()=>{ const n=pk([287,574,861,1435,2870]), w=pk(WHO); return {v:Q(n),story:w+' filters, dries and weighs the white solid caught from a large batch of brine at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
S('5·chem7.s_gas','5·chem7','litres of gas','gas from a weighed sample',()=>{ const n=pk([24,48,72,96,120,240]), w=pk(WHO); return {v:Q(n),story:w+' collects the gas a large weighed sample gives off at '+AT()+': '+n+' litres.'}; });
