/* 5·inde13 How Much Electricity Does a Tonne of Copper or Aluminium Take? (industrial engineering, rung 5: fractions allowed).
   Techniques: refining, winning, potline, chlor-alkali, cell-voltage, stack. Numbers only from the page: a mole of electrons is 26.8
   ampere-hours; copper 2 electrons an atom (63.5 g a mole), aluminium 3 (27 g a mole), chlorine gas 2 a molecule; current shares 95, 90, 94 and 96 in 100; cell
   volts 0.3 refining copper, 2.0 winning it, 4.2 a pot, 3.0 a chlorine cell, 0.5 a stack pair; a potline of about 300 pots on
   300,000 amperes, 1260 V across the row; 2 moles of caustic soda (40 g a mole) to each of chlorine; least voltage 2.2 of 3.0;
   200 cell pairs at 9 in 10. Other currents, pot counts, salt amounts and pair counts are stated cases.
   New unit: kiloampere-hours, the page's own measure of charge (no live unit for ampere-hours); in from kilograms of metal and
   hours, out to kilowatt-hours. The lye link takes the live unit moles of electrons. All techniques linked. The cell-voltage share kept (least voltage over cell voltage, times the current share) has no link of
   its own: as a station it seldom gave an amount the web could carry on. */
//@nl
const W_r05inde13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* potline: pots in a row share one current, so the row's voltage is the pots times the volts of one */
nl('5·inde13.row',{cite:'the potline technique',mk:()=>({}),
  say:(p,x,nm)=>'a potline has '+nm+' pots in a row on one current, each running at about 4.2 volts; give the volts across the whole row',
  f:x=>{ const n=wh(x); return n&&n>=2?qm(Q(n),Q(21,5)):null; },
  w:x=>{ const n=wh(x), r=qm(Q(n),Q(21,5)); return W_r05inde13(r,[['the row is taken to run at one pot’s volts, as if the pots stood side by side',Q(21,5)],['the volts are added to the pots, not multiplied',qa(Q(n),Q(21,5))],['the pots are divided by the volts',qd(Q(n),Q(21,5))]]); },
  ln:(x,p,r)=>qs(x)+' × 4.2 = '+r});
/* stack: each mole of electrons moves about a mole of salt across every pair, so the electrons are the salt over the pairs times the current share */
nl('5·inde13.stack',{cite:'the stack technique',mk:()=>pick([{m:900},{m:1800},{m:450},{m:360},{m:2700}]),
  say:(p,x,nm)=>'an electrodialysis stack of '+nm+' cell pairs, with a current share of 9 in 10, is to move '+p.m.toLocaleString('en-US')+' moles of salt; give the moles of electrons that must pass through it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?qd(Q(p.m),qm(Q(n),Q(9,10))):null; },
  w:(x,p)=>{ const n=wh(x), r=qd(Q(p.m),qm(Q(n),Q(9,10))); return W_r05inde13(r,[['the current share is left out',Q(p.m,n)],['the current share multiplies, not divides',qm(Q(p.m,n),Q(9,10))],['the pairs are left out, as if each electron moved salt across one pair',qd(Q(p.m),Q(9,10))]]); },
  ln:(x,p,r)=>p.m+' ÷ ('+qs(x)+' × 9/10) = '+r});
/* cell-voltage: the volts a cell loses as heat are its cell voltage less the least voltage the reaction needs */
nl('5·inde13.loss',{cite:'the cell-voltage technique',mk:()=>pick([{l:Q(11,5),t:'a chlorine cell, whose reaction needs 2.2 volts'},{l:Q(6,5),t:'an aluminium pot, whose reaction needs 1.2 volts'}]),
  say:(p,x,nm)=>'a cell runs at '+nm+' volts; it is '+p.t+'; give the volts lost as heat in the extra push at the plates and the resistance drop',
  f:(x,p)=>qpos(x)&&qlt(p.l,x)&&qlt(x,Q(8))?qsub(x,p.l):null,
  w:(x,p)=>W_r05inde13(qsub(x,p.l),[['the least voltage is given, not the loss',p.l],['the least voltage is added, not taken away',qa(x,p.l)],['the share kept is given, not the volts lost',qd(p.l,x)]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.l)+' = '+r});
sd('5·inde13.counts','5·inde13','pots and cell pairs in a row, and cell volts',()=>pick([pick([100,150,200,250,300]),pick([20,50,100,200]),pick([3,Q(7,2),4,Q(9,2),5])]));
//@st
const V_r05inde13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kiloampere-hours']='kiloampere-hour';
const EL_r05inde13=[['aluminium',3,Q(27),'Al³⁺ ion'],['copper',2,Q(127,2),'Cu²⁺ ion']];
/* refining: kilograms of metal plated out to the charge it takes, its moles times the electrons each ion takes times 26.8 ampere-hours;
   the metal rides as q.sub */
const CH_r05inde13=(x,a)=>qm(qm(qd(qm(x,Q(1000)),a[2]),Q(a[1])),Q(67,2500));
T('5·inde13.charge','5·inde13','kilograms','kiloampere-hours','the refining technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const ms=q.sub?EL_r05inde13.filter(a=>a[0]===q.sub):EL_r05inde13; const m=pk(ms.filter(a=>nice(CH_r05inde13(q.v,a)))); return m?{s:m[0],k:m[1],M:m[2],a:m[3],dealt:!q.sub}:null; },
  p=>'that is the '+p.s+' a row of cells plates out; '+p.s+' is '+qs(p.M)+' g a mole, each '+p.a+' takes '+p.k+' electrons from the current to come out as metal, and a mole of electrons is 26.8 ampere-hours, a thousand ampere-hours making a kiloampere-hour: find the charge, in kiloampere-hours',
  (p,x)=>CH_r05inde13(x,[p.s,p.k,p.M]),
  (p,x)=>V_r05inde13(CH_r05inde13(x,[p.s,p.k,p.M]),[[CH_r05inde13(x,[p.s,1,p.M]),'one electron is counted for each atom'],[CH_r05inde13(x,[p.s,p.k===3?2:3,p.M]),'the electrons of the other metal are used'],[qm(CH_r05inde13(x,[p.s,p.k,p.M]),Q(1000)),'the ampere-hours are not turned into kiloampere-hours'],[qd(qm(qm(x,Q(1000)),Q(p.k)),p.M),'the moles of electrons are given, not the charge']]));
/* winning and refining: the charge the product needs to the charge passed, divided by the current share */
T('5·inde13.share','5·inde13','kiloampere-hours','kiloampere-hours','the winning technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([[95,'refining copper'],[90,'winning copper from a liquor'],[94,'an aluminium pot'],[96,'a chlorine cell']].filter(m=>nice(qd(q.v,Q(m[0],100))))); return m?{s:m[0],t:m[1]}:null; },
  p=>'that is the charge a tonne of product needs by counting its electrons; in '+p.t+' only '+p.s+' in 100 parts of the current make product, the rest lost to stray reactions and shorts: find the charge that must pass, in kiloampere-hours',
  (p,x)=>qd(x,Q(p.s,100)),
  (p,x)=>V_r05inde13(qd(x,Q(p.s,100)),[[qm(x,Q(p.s,100)),'the charge is multiplied by the current share, not divided'],[x,'the current share is left out'],[qd(x,Q(100-p.s,100)),'the lost share is used, not the useful one']]));
/* potline: hours a pot runs to the charge passed, at the line's current in kiloamperes */
T('5·inde13.pot','5·inde13','hours','kiloampere-hours','the potline technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const a=pk([300,300,200,400,350]); return nice(qm(q.v,Q(a)))?{a}:null; },
  p=>'that is how long a pot on a potline runs, and the whole row carries one current of '+(p.a*1000).toLocaleString('en-US')+' amperes, that is '+p.a+' kiloamperes, through every pot: find the charge one pot passes, in kiloampere-hours',
  (p,x)=>qm(x,Q(p.a)),
  (p,x)=>V_r05inde13(qm(x,Q(p.a)),[[qm(x,Q(p.a*300)),'the charge of the whole row of 300 pots is given, as if each pot took its own current'],[qd(x,Q(p.a)),'the hours are divided by the current'],[qm(x,Q(p.a*60)),'the hours are turned into minutes']]));
/* winning, refining, potline, chlor-alkali: the charge to the energy, kiloampere-hours times the volts of one cell */
T('5·inde13.energy','5·inde13','kiloampere-hours','kilowatt-hours','the potline technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([[Q(3,10),'a copper refining tank, with about 0.3'],[Q(2),'a copper winning tank, with about 2.0'],[Q(21,5),'an aluminium pot, with about 4.2'],[Q(3),'a chlorine cell, with about 3.0']].filter(m=>nice(qm(q.v,m[0])))); return m?{v:m[0],t:m[1]}:null; },
  p=>'that is the charge passed through '+p.t+' volts across it, and kiloampere-hours times volts gives kilowatt-hours: find the energy that charge takes, in kilowatt-hours',
  (p,x)=>qm(x,p.v),
  (p,x)=>V_r05inde13(qm(x,p.v),[[qd(x,p.v),'the charge is divided by the volts'],[qm(x,qm(p.v,Q(1000))),'the kiloampere-hours are taken as ampere-hours twice over'],[qa(x,p.v),'the volts are added to the charge']]));
/* chlor-alkali: moles of electrons through a chlorine cell to the grams of caustic soda made, one NaOH (40 g a mole) for each electron */
T('5·inde13.lye','5·inde13','moles of electrons','grams','the chlor-alkali technique',
  q=>q.v.p>0&&qf(q.v)<=2000&&nice(qm(q.v,Q(40)))?{}:null,
  ()=>'that is the charge through a membrane cell splitting brine, 2 NaCl + 2 H₂O → Cl₂ + H₂ + 2 NaOH, two electrons for each Cl₂ and so one mole of caustic soda, 40 g a mole, for each mole of electrons: find the caustic soda made, in grams',
  (p,x)=>qm(x,Q(40)),
  (p,x)=>V_r05inde13(qm(x,Q(40)),[[qm(x,Q(20)),'one mole of caustic soda is taken for each Cl₂, two electrons'],[qm(x,Q(71,2)),'the chlorine made, 71 g for two electrons, is given'],[x,'the moles of caustic soda are given, not the grams']]));
/* cell-voltage: the least voltage a cell's reaction needs to its cell voltage, the extra push at the plates and the resistance drop added */
T('5·inde13.cellv','5·inde13','volts','volts','the cell-voltage technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5) return null; return pk([{e:'0.1 at each of the two plates',d:'0.6',r:Q(4,5),k:'at its design current'},{e:'0.1 at each of the two plates',d:'0.3, half the 0.6 at its design current, since the cells run at half the current through each square metre',r:Q(1,2),k:'run gentler'}]); },
  p=>'that is the least voltage a cell’s reaction needs; the extra push adds '+p.e+', and the resistance drop through the liquid, the membrane, the bubbles and the bars adds '+p.d+': find the cell voltage, in volts',
  (p,x)=>qa(x,p.r),
  (p,x)=>V_r05inde13(qa(x,p.r),[[qa(x,qa(p.r,Q(-1,10))),'the extra push is counted at one plate only'],[qa(x,qa(p.r,Q(-1,5))),'the extra push is left out'],[qa(x,Q(1,5)),'the resistance drop is left out'],[p.r,'the least voltage is left out']]),{par:1});
//@src
S('5·inde13.s_pot','5·inde13','hours','a pot’s run',()=>{ const n=pk([24,24,12,8,48]), w=pk(WHO); return {v:Q(n),story:w+' logs one pot on an aluminium potline at '+AT()+': it has run '+n+' hours since its metal was last taken out.'}; });
S('5·inde13.s_meter','5·inde13','kiloampere-hours','a charge meter on a cell row',()=>{ const n=pk([900,960,1880,1900,2400]), w=pk(WHO); return {v:Q(n),story:w+' reads a charge count for one tonne of product at '+AT()+': '+n.toLocaleString('en-US')+' kiloampere-hours, counted from the electrons it takes.'}; });
S('5·inde13.s_metal','5·inde13','kilograms','metal plated in a day',()=>{ const m=pk([['aluminium',[45,90,135,180,225,27]],['aluminium',[45,90,135]],['copper',[127,254]]]), n=pk(m[1]), w=pk(WHO); return {v:Q(n),sub:m[0],story:w+' weighs the '+m[0]+' one cell gave in a day at '+AT()+': '+n+' kilograms.'}; });
S('5·inde13.s_volts','5·inde13','volts','a cell’s voltage',()=>{ const n=pk([[Q(3),'3.0'],[Q(5,2),'2.5'],[Q(4),'4.0'],[Q(21,5),'4.2']]), w=pk(WHO); return {v:n[0],story:w+' reads the voltage across one cell at '+AT()+': '+n[1]+' volts.'}; });
