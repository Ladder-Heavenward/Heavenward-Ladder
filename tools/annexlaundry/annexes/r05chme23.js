/* 5·chme23 How Else Can Salt Be Taken Out of Water? (chemical engineering, rung 5: fractions allowed). Techniques: charged-skin,
   charged-carbon, plate-dose, draw, dry-skin. Numbers only from the page: a mole of electrons is 26.8 ampere-hours; each mole of
   electrons moves about a mole of common salt across every cell pair, times the useful share (100 cell pairs, 90%; 50 and 200 pairs
   are cases); carbon holds 10 mg of salt a gram, 0.5 g taken from each litre (1 g to 0.5 g), a 10 L flush; aluminium 27 g a mole,
   three electrons, 9 g a mole of electrons (iron, 56 g a mole and two electrons, the page's other plate); 20 mg of aluminium a litre
   (10 and 30 are cases); a draw of 3 mol/L weakened to 1 (2 and 3/2 are cases); vapour pressure 2.3, 7.4, 19.9, 31.2, 47.4 kPa at
   20, 40, 60, 70, 80 °C (the source hands over one), cool side 20 °C. All techniques linked. */
//@nl
const W_r05chme23=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* charged-carbon: the share of water won in a cycle that makes L litres and is flushed with 10 L */
nl('5·chme23.won',{cite:'the charged-carbon technique',mk:()=>({}),
  say:(p,x,nm)=>'one hold-and-release cycle of a charged-carbon unit makes '+nm+' litres of fresh water and then flushes its carbon with 10 litres sent to waste; give the share of the water taken in that is won',
  f:x=>qpos(x)&&qlt(x,Q(5001))?qd(x,qa(x,Q(10))):null,
  w:x=>W_r05chme23(qd(x,qa(x,Q(10))),[['the flush is taken over the fresh water',qd(Q(10),x)],['the flush is taken as a share of the whole',qd(Q(10),qa(x,Q(10)))],['the fresh water is taken over the flush alone',qd(x,Q(10))],['the flush is counted twice',qd(x,qa(x,Q(20)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 10) = '+r});
sd('5·chme23.counts','5·chme23','litres of fresh water made in a cycle',()=>pick([20,30,40,50,90,190]));
//@st
const qsb_r05chme23=(a,b)=>qa(a,qm(b,Q(-1)));
const V_r05chme23=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* charged-skin: moles of common salt removed to moles of electrons, over the cell pairs times the useful share */
T('5·chme23.pairs','5·chme23','moles','moles of electrons','the charged-skin technique',
  q=>{ if(!(q.v.p>0)) return null; const m=pk([[100,9,10],[100,9,10],[50,9,10],[200,4,5]].filter(([n,a,b])=>nice(qd(q.v,Q(n*a,b))))); return m?{n:m[0],a:m[1],b:m[2]}:null; },
  p=>'that is the common salt a stack of charged sheets takes from weakly salty well water; the stack has '+p.n+' cell pairs and '+p.a+' parts in '+p.b+' of its current do useful work, and each mole of electrons moves a mole of salt across every cell pair: find the charge through the electrodes, in moles of electrons',
  (p,x)=>qd(x,Q(p.n*p.a,p.b)),
  (p,x)=>V_r05chme23(qd(x,Q(p.n*p.a,p.b)),[[qd(x,Q(p.n)),'the useful share is left out'],[qd(x,Q(p.a,p.b)),'the cell pairs are left out, as if one mole of electrons moved one mole of salt'],[qm(qd(x,Q(p.n)),Q(p.a,p.b)),'the stack is multiplied by the useful share, not divided']]));
/* charged-skin and plate-dose: moles of electrons passed in an hour to the steady current in amps, 26.8 ampere-hours a mole */
T('5·chme23.amps','5·chme23','moles of electrons','amps','the plate-dose technique',
  q=>q.v.p>0&&qf(q.v)<=2000&&nice(qm(q.v,Q(134,5)))?{}:null,
  ()=>'that is the charge an electric water-cleaning unit passes through its electrodes in one hour, and a mole of electrons is 26.8 ampere-hours: find the steady current, in amps',
  (p,x)=>qm(x,Q(134,5)),
  (p,x)=>V_r05chme23(qm(x,Q(134,5)),[[qd(x,Q(134,5)),'the moles are divided by 26.8, not multiplied'],[qm(x,Q(268,5)),'two electrons are counted for each mole'],[qm(x,Q(268)),'the 26.8 is read as 268']]));
/* plate-dose: cubic metres of water treated to grams of metal dosed, at a dose of d milligrams a litre */
T('5·chme23.dose','5·chme23','cubic metres','grams','the plate-dose technique',
  q=>{ if(!(q.v.p>0)) return null; const d=pk([20,20,10,30].filter(d=>nice(qm(q.v,Q(d)))&&qf(q.v)*d<=60000)); return d?{d}:null; },
  p=>'that is cloudy rinse water to be dosed with '+p.d+' milligrams of aluminium in each litre from wearing plates, and a cubic metre is 1000 litres: find the aluminium dosed, in grams',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r05chme23(qm(x,Q(p.d)),[[qm(x,Q(p.d*1000)),'the milligrams are not turned to grams'],[qd(x,Q(p.d)),'the water is divided by the dose, not multiplied'],[qm(x,Q(p.d,1000)),'the cubic metres are taken as litres']]));
/* plate-dose: grams of metal to moles of electrons, aluminium 27 g a mole and three electrons; iron 56 and two */
T('5·chme23.plate','5·chme23','grams','moles of electrons','the plate-dose technique',
  q=>{ if(!(q.v.p>0)) return null; const m=pk([['aluminium, 27 grams a mole, each atom giving up three electrons',9,'a'],['aluminium, 27 grams a mole, each atom giving up three electrons',9,'a'],['iron, 56 grams a mole, each atom giving up two electrons',28,'i']].filter(m=>nice(qd(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1],t:m[2]}:null; },
  p=>'that is the metal wearing plates must dissolve into the water, the plates being '+p.s+': find the charge it takes, in moles of electrons',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05chme23(qd(x,Q(p.k)),p.t==='a'?[[qd(x,Q(27)),'the three electrons an atom gives up are left out'],[qd(x,Q(81)),'the moles of metal are divided by three, not multiplied'],[qm(x,Q(9)),'the grams are multiplied by 9, not divided']]
    :[[qd(x,Q(56)),'the two electrons an atom gives up are left out'],[qd(x,Q(112)),'the moles of metal are divided by two, not multiplied'],[qd(x,Q(9)),'aluminium’s figure is used']]));
/* charged-carbon: grams of porous carbon to litres of fresh water made in one cycle, 10 mg held a gram, 0.5 g taken from each litre */
T('5·chme23.carbon','5·chme23','grams','litres','the charged-carbon technique',
  q=>q.v.p>0&&qf(q.v)<=99999&&nice(qd(q.v,Q(50)))?{}:null,
  ()=>'that is the porous carbon of a charged-carbon unit, holding 10 milligrams of salt on each gram when charged, and it takes water from 1 gram of salt a litre to 0.5 grams: find the fresh water one cycle makes, in litres',
  (p,x)=>qd(x,Q(50)),
  (p,x)=>V_r05chme23(qd(x,Q(50)),[[qd(x,Q(100)),'each litre’s whole gram of salt is taken as removed, not half of it'],[qd(x,Q(200)),'the salt held is halved, not divided by the half gram'],[qm(x,Q(20)),'the 10 milligrams are taken as 10 grams']]));
/* draw: litres of draw to litres of water it takes, its moles kept as it weakens from s to e mol/L */
T('5·chme23.draw','5·chme23','litres','litres','the draw technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([[3,1],[3,1],[3,2],[2,1],[3,Q(3,2)]].map(([s,e])=>[s,typeof e==='number'?Q(e):e]).filter(([s,e])=>nice(qm(q.v,qsb_r05chme23(qd(Q(s),e),Q(1)))))); return m?{s:m[0],e:m[1]}:null; },
  p=>'that is the start volume of a draw solution of '+p.s+' moles a litre run past a skin from fruit juice; water crosses to it on its own until it is down to '+qs(p.e)+' mole'+(qe(p.e,Q(1))?'':'s')+' a litre, its moles staying put: find the water taken from the juice, in litres',
  (p,x)=>qm(x,qsb_r05chme23(qd(Q(p.s),p.e),Q(1))),
  (p,x)=>V_r05chme23(qm(x,qsb_r05chme23(qd(Q(p.s),p.e),Q(1))),[[qm(x,qd(Q(p.s),p.e)),'the draw’s final volume is given, not the water it took'],[qm(x,qd(p.e,Q(p.s))),'the strengths are put upside down'],[qm(x,Q(p.s)),'the draw’s moles are given'],[x,'the draw is taken to take its own volume'],[qm(x,qa(qd(Q(p.s),p.e),Q(1))),'the start volume is added to the final volume, not taken off']]));
/* dry-skin: the vapour pressure at the warm side to the push across the skin, less 2.3 kPa at a cool side of 20 °C */
T('5·chme23.push','5·chme23','kilopascals','kilopascals','the dry-skin technique',
  (q,c)=>q.v.p>0&&qf(q.v)>2.3&&qf(q.v)<=101?{}:null,
  ()=>'that is the pressure of water vapour at the warm side of a dry water-repelling skin with warm brine running past it, and clean water at 20 °C runs past the other side, where the vapour’s pressure is 2.3 kilopascals; the push is the gap between the two sides: find the push across the skin, in kilopascals',
  (p,x)=>qsb_r05chme23(x,Q(23,10)),
  (p,x)=>V_r05chme23(qsb_r05chme23(x,Q(23,10)),[[x,'the warm side’s pressure is given, not the gap'],[qa(x,Q(23,10)),'the cool side’s pressure is added, not taken off'],[qd(x,Q(23,10)),'the warm side’s pressure is divided by the cool side’s, not the one taken from the other']]),{par:1});
//@src
S('5·chme23.s_al','5·chme23','grams','aluminium for a coagulant',()=>{ const n=pk([90,180,200,270,450,900]), w=pk(WHO); return {v:Q(n),story:w+' sets a vehicle wash’s plate unit at '+AT()+' to dissolve '+n+' grams of aluminium an hour.'}; });
S('5·chme23.s_brine','5·chme23','kilopascals','waste warmth for a brine',()=>{ const [t,v]=pk([[40,Q(37,5)],[60,Q(199,10)],[70,Q(156,5)],[80,Q(237,5)]]), w=pk(WHO); return {v,story:w+' warms a brine with cooling water a factory throws away at '+AT()+', to '+t+' °C, and reads from a table the pressure of water vapour there: '+qs(v)+' kilopascals.'}; });
