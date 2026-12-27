/* 5·chme6 How Is Fuel Ethanol Made From Corn? (chemical engineering, rung 5: fractions as Q values).
   Techniques: starch, column, sieve-bed, leftover, steep, countercurrent wash, recovery. Numbers only from the page: one sugar, 180,
   gives two ethanol, 92, and two carbon dioxide, 88; 100 kg of corn gives about 33 kg of ethanol, 32 of carbon dioxide and 30 of feed;
   citric acid about a tenth of the broth.
   No link: the starch technique (grind, cook, two enzymes), the column technique (trays, the 95 in 100 ceiling), the sieve-bed technique
   (two beds in turn), the steep technique (soak, open gently, whirl) and the countercurrent wash technique (fresh water where the solid
   leaves) set an order or a ceiling, with no amount the page works from them. No number links, so no seed. */
//@st
const V_r05chme6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* leftover: moles of sugar to moles of ethanol, two for each */
T('5·chme6.mol','5·chme6','moles','moles','the leftover technique',
  q=>{ const v=qm(q.v,Q(2)); return nice(v)&&qf(q.v)<=20000?{}:null; },
  ()=>'that is the sugar a fermenter’s yeast uses, and each sugar molecule gives two of ethanol and two of carbon dioxide: find the ethanol made, in moles',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r05chme6(qm(x,Q(2)),[[x,'one ethanol is taken for each sugar'],[qm(x,Q(4)),'the carbon dioxide is counted with the ethanol'],[qd(x,Q(2)),'two sugars are taken for each ethanol']]));
/* leftover: kilograms of sugar to kilograms of ethanol, 92 of every 180 */
T('5·chme6.eth','5·chme6','kilograms','kilograms','the leftover technique',
  q=>{ const v=qm(q.v,Q(23,45)); return nice(v)&&qf(q.v)<=50000?{}:null; },
  ()=>'that is the sugar a fermenter’s yeast uses; one sugar, 180 by molar mass, gives two ethanol, 92, and two carbon dioxide, 88: find the ethanol made, in kilograms',
  (p,x)=>qm(x,Q(23,45)),
  (p,x)=>V_r05chme6(qm(x,Q(23,45)),[[qm(x,Q(22,45)),'the carbon dioxide’s 88 is used'],[qm(x,Q(23,90)),'one ethanol, 46, is taken for each sugar'],[qm(x,Q(45,23)),'the sugar is divided by the share instead of multiplied']]));
/* leftover: kilograms of sugar to kilograms of carbon dioxide, 88 of every 180 */
T('5·chme6.gas','5·chme6','kilograms','kilograms','the leftover technique',
  q=>{ const v=qm(q.v,Q(22,45)); return nice(v)&&qf(q.v)<=50000?{}:null; },
  ()=>'that is the sugar a fermenter’s yeast uses; one sugar, 180 by molar mass, gives two ethanol, 92, and two carbon dioxide, 88: find the carbon dioxide given off, in kilograms',
  (p,x)=>qm(x,Q(22,45)),
  (p,x)=>V_r05chme6(qm(x,Q(22,45)),[[qm(x,Q(23,45)),'the ethanol’s 92 is used'],[qm(x,Q(11,45)),'one carbon dioxide, 44, is taken for each sugar'],[x,'all the sugar is taken to leave as gas']]));
/* leftover: kilograms of corn to kilograms of ethanol, about 33 in 100 */
T('5·chme6.fuel','5·chme6','kilograms','kilograms','the leftover technique',
  q=>{ const v=qm(q.v,Q(33,100)); return nice(v)&&qf(q.v)<=60000?{}:null; },
  ()=>'that is the corn into a dry-grind plant, and a balance box round the kernel splits it roughly into thirds: of every 100 kg, about 33 kg leave as ethanol, 32 as carbon dioxide and 30 as feed: find the ethanol, in kilograms',
  (p,x)=>qm(x,Q(33,100)),
  (p,x)=>V_r05chme6(qm(x,Q(33,100)),[[qm(x,Q(32,100)),'the carbon dioxide is given'],[qm(x,Q(3,10)),'the feed is given'],[qm(x,Q(92,180)),'the sugar’s share of ethanol is used as if the corn were all sugar']]));
/* leftover: kilograms of corn to kilograms of dried feed, about 30 in 100 */
T('5·chme6.feed','5·chme6','kilograms','kilograms','the leftover technique',
  q=>{ const v=qm(q.v,Q(3,10)); return nice(v)&&qf(q.v)<=60000?{}:null; },
  ()=>'that is the corn into a dry-grind plant; of every 100 kg about 33 kg leave as ethanol, 32 as carbon dioxide and 30 as dried distillers grains, an animal feed: find the feed, in kilograms',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>V_r05chme6(qm(x,Q(3,10)),[[qm(x,Q(33,100)),'the ethanol is given'],[qm(x,Q(65,100)),'the ethanol and carbon dioxide together are given'],[qm(x,Q(1,3)),'the thirds are taken as exact']]));
/* recovery: kilograms of broth to kilograms of citric acid in it, about a tenth */
T('5·chme6.acid','5·chme6','kilograms','kilograms','the recovery technique',
  q=>{ const v=qm(q.v,Q(1,10)); return nice(v)&&qf(q.v)>=10&&qf(q.v)<=60000?{}:null; },
  ()=>'that is a broth drawn from a tank where a mould gives off citric acid, and the acid is about a tenth of the broth, the rest mostly water to be cut away by the cheap steps first: find the citric acid in it, in kilograms',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>V_r05chme6(qm(x,Q(1,10)),[[qm(x,Q(9,10)),'the water and the rest are given, not the acid'],[x,'the broth is taken as all product'],[qm(x,Q(1,100)),'a tenth is taken as a hundredth']]));
//@src
S('5·chme6.s_sugar','5·chme6','kilograms','sugar for a fermenter',()=>{ const n=pk([90,180,360,450,900,1800]), w=pk(WHO); return {v:Q(n),story:w+' works out the sugar freed into a fermenter at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·chme6.s_corn','5·chme6','kilograms','corn into a plant',()=>{ const n=pk([100,200,500,1000,2000,10000]), w=pk(WHO); return {v:Q(n),story:w+' weighs corn off a truck at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
