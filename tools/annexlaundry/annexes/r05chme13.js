/* 5·chme13 How Does a Fuel Cell Stack Handle Its Water and Heat? (chemical engineering, rung 5: whole numbers only).
   Techniques: stack, water, heat, hot-ceramic, family. Numbers only from the page: 1 kg of hydrogen takes 8 kg of oxygen and makes
   9 kg of water; air blown at an air ratio of 2 (35 kg needed, 70 kg blown); 120 MJ a kilogram of hydrogen, about half as work, the rest
   heat; a solid oxide cabinet per 100 MJ of gas: 55 as work, 30 as hot water, 15 up the flue, 85 put to use. An air ratio of 3 is a stated case.
   No link: the stack technique (layers and sides) and the family technique (what carries charge fixes the warmth) have nothing to count;
   oxygen to air at 23% by mass is left out because it never comes out whole. */
//@st
const V_r05chme13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* water: kilograms of hydrogen to kilograms of water made, 9 for each */
T('5·chme13.water','5·chme13','kilograms','kilograms','the water technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=5000?{}:null,
  ()=>'that is the hydrogen a low-warmth fuel cell stack uses, and each kilogram of hydrogen joins 8 kilograms of oxygen to make 9 kilograms of water, all on the air side: find the water it makes, in kilograms',
  (p,x)=>qm(x,Q(9)),
  (p,x)=>V_r05chme13(qm(x,Q(9)),[[qm(x,Q(8)),'the oxygen it takes is given, not the water it makes'],[qm(x,Q(18)),'water’s 18 is used for each kilogram of hydrogen, as if hydrogen weighed 1 a mole, not 2'],[x,'the water is taken to weigh what the hydrogen weighed'],[qm(x,Q(10)),'the hydrogen is added on top of the water']]));
/* water: kilograms of hydrogen to kilograms of oxygen taken, one oxygen for two hydrogens, 8 for each */
T('5·chme13.oxygen','5·chme13','kilograms','kilograms','the water technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=5000?{}:null,
  ()=>'that is the hydrogen a low-warmth fuel cell stack uses, and one oxygen joins two hydrogens, so each kilogram of hydrogen takes 8 kilograms of oxygen: find the oxygen it takes, in kilograms',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r05chme13(qm(x,Q(8)),[[qm(x,Q(9)),'the water made is given, not the oxygen taken'],[qm(x,Q(16)),'one oxygen is taken for each hydrogen, not for two'],[qm(x,Q(32)),'a whole oxygen molecule, 32, is taken for each kilogram of hydrogen'],[qm(x,Q(4)),'the oxygen is halved twice']]));
/* water: kilograms of air the oxygen needs to kilograms blown, the air ratio times that */
T('5·chme13.air','5·chme13','kilograms','kilograms','the water technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>20000) return null; return {r:pk([2,2,3])}; },
  p=>'that is the air whose oxygen a low-warmth stack needs, and the stack blows air at an air ratio of '+p.r+', the extra air sweeping water vapour out: find the air blown, in kilograms',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r05chme13(qm(x,Q(p.r)),[[x,'the air blown is taken to be just the air the oxygen needs'],[qa(x,Q(p.r)),'the air ratio is added, not multiplied'],[qm(x,Q(p.r+1)),'the air needed is added on top of '+p.r+' times itself'],[qm(x,Q(p.r-1)),'only the extra air is counted']]));
/* heat: kilograms of hydrogen to megajoules of heat, 120 MJ a kilogram, half as work */
T('5·chme13.heat','5·chme13','kilograms','megajoules','the heat technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=1000?{}:null,
  ()=>'that is the hydrogen a low-warmth stack uses; each kilogram gives about 120 megajoules, and the stack turns about half of it into electrical work and the rest into heat inside the cells: find the heat the coolant must carry away, in megajoules',
  (p,x)=>qm(x,Q(60)),
  (p,x)=>V_r05chme13(qm(x,Q(60)),[[qm(x,Q(120)),'the whole energy is taken as heat'],[qm(x,Q(30)),'the half is taken off twice'],[qm(x,Q(180)),'the work is added to the energy in, not taken from it'],[Q(60),'the kilograms are left out, one kilogram’s heat given']]));
/* hot-ceramic: megajoules of mains gas to megajoules put to use, 55 as work and 30 as hot water in every 100 */
T('5·chme13.use','5·chme13','megajoules','megajoules','the hot-ceramic technique',
  (q,c)=>q.v.q===1&&q.v.p>=20&&q.v.p<=50000&&q.v.p%20===0?{}:null,
  ()=>'that is the mains gas a solid oxide cabinet burns, and of every 100 megajoules about 55 come out as electrical work, 30 as hot water and 15 go up the flue: find the energy put to use, in megajoules',
  (p,x)=>qm(x,Q(85,100)),
  (p,x)=>V_r05chme13(qm(x,Q(85,100)),[[qm(x,Q(55,100)),'only the work is counted as put to use'],[qm(x,Q(15,100)),'the flue loss is given'],[x,'all the gas is taken as put to use'],[qm(x,Q(30,100)),'only the hot water is counted']]));
//@src
S('5·chme13.s_h2','5·chme13','kilograms','hydrogen for a fuel cell stack',()=>{ const n=pk([1,2,3,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the hydrogen a forklift stack used over a week at '+AT()+': '+n+' kilogram'+(n===1?'':'s')+'.'}; });
S('5·chme13.s_gas','5·chme13','megajoules','mains gas to a cell cabinet',()=>{ const n=pk([100,200,300,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the gas meter of a fuel cell cabinet at '+AT()+': '+n.toLocaleString('en-US')+' megajoules of mains gas in a morning.'}; });
