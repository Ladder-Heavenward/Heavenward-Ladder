/* 11·chem3 Can a Molecule’s Properties Be Added up From Its Parts? (chemistry, rung 11). Techniques: atom-sum, group-sum, base-plus,
   balanced-bond, bracketing, onset-cycle. Numbers only from the page: atom amounts hydrogen 9.6, oxygen 16.7, heavier atoms about 26
   joules a mole a degree (ice 35.9, salt 52, Fe₂O₃ 102.1); groups CH₃ −42, CH₂ −21, CH −8 kJ (butane 126, branched 134, pentane 147
   given out); colour base 217 nm, +5 a carbon group hung on, +30 a double bond added; ethane −84.0 and propane −104.7 kJ, butane =
   2 propane − ethane; methyl electron 949 kJ a mole, methane fragment onset about 1382, bond 433. The magnesium oxide and lime sums, and the
   longer chains, are the page’s tables applied as cases, not measured values.
   No link: bracketing gives a stretch between two rungs of the ladder, not a value to compute. */
//@nl
const W3_r11chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* group-sum: a straight chain of n carbons is two CH₃ at the ends and n − 2 CH₂ between: 2 · 42 + 21(n − 2) given out */
nl('11·chem3.chain',{cite:'the group-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight-chain fuel has '+nm+' carbons; by groups, each CH₃ at an end gives out about 42 kJ a mole and each CH₂ between two carbons about 21: give the size of its making heat, in kJ given out a mole',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(42+21*n):null; },
  w:x=>{ const n=wh(x); return n?W3_r11chem3(Q(42+21*n),[['every carbon is taken as a CH₂',21*n],['every carbon is taken as a CH₃, atoms counted rather than groups',42*n],['only one end is counted as a CH₃',21+21*n],['the ends are counted as CH₂ as well as CH₃',84+21*n]]):[]; },
  ln:(x,p,r)=>'2 · 42 + 21 · ('+qs(x)+' − 2) = '+r});
/* balanced-bond: butane + ethane → 2 propane keeps every kind of bond, so ΔH ≈ 0 and butane = 2 · propane − ethane */
nl('11·chem3.balance',{cite:'the balanced-bond technique',mk:()=>({}),
  say:(p,x,nm)=>'a table gives ethane’s making heat as 84 kJ given out a mole and propane’s as '+nm+'; write butane and ethane going to two propanes, every kind of bond balanced, so the change’s heat is close to 0: give butane’s making heat, in kJ given out a mole',
  f:x=>x&&x.p>0&&qlt(Q(60),x)&&qlt(x,Q(400))?qsub(qm(x,Q(2)),Q(84)):null,
  w:x=>W3_r11chem3(qsub(qm(x,Q(2)),Q(84)),[['only one propane is written',qsub(x,Q(84))],['ethane is added, not taken away',qa(qm(x,Q(2)),Q(84))],['ethane is left out',qm(x,Q(2))]]),
  ln:(x,p,r)=>'butane = 2 · '+qs(x)+' − 84 = '+r});
/* balanced-bond: count the C-H bonds of a straight chain, to check a change keeps them balanced */
nl('11·chem3.ch',{cite:'the balanced-bond technique',mk:()=>({}),
  say:(p,x,nm)=>'to check that a change keeps every kind of bond, count the C-H bonds in a straight chain of '+nm+' carbons, each carbon making four bonds: give that count',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(2*n+2):null; },
  w:x=>{ const n=wh(x); return n?W3_r11chem3(Q(2*n+2),[['the two extra hydrogens at the ends are forgotten',2*n],['all four bonds of every carbon are taken as C-H',4*n],['the C-C bonds are counted instead',n-1],['the C-C bonds are counted in with the C-H',3*n+1]]):[]; },
  ln:(x,p,r)=>'C-H bonds = 2 · '+qs(x)+' + 2 = '+r});
/* base-plus: a colour from the base 217 nm, 5 for each carbon group hung on, 30 for each double bond added to the run */
nl('11·chem3.colour',{cite:'the base-plus technique',mk:()=>({d:pick([0,1,2])}),
  say:(p,x,nm)=>'a run of double bonds starts from the tabled base of 217 billionths of a metre; '+nm+' carbon groups are hung on, 5 each, and '+(p.d===0?'no double bond is':p.d===1?'1 double bond is':p.d+' double bonds are')+' added to the run, 30 each: give the wavelength it takes in most, in nanometres',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=6?Q(217+5*k+30*p.d):null; },
  w:(x,p)=>{ const k=wh(x); return k?W3_r11chem3(Q(217+5*k+30*p.d),[['the base is left out',5*k+30*p.d],['the 5 and the 30 are swapped',217+30*k+5*p.d],['the groups hung on are left out',217+30*p.d],['one group hung on is counted for all of them',217+5+30*p.d]]):[]; },
  ln:(x,p,r)=>'217 + 5 · '+qs(x)+' + 30 · '+p.d+' = '+r});
/* onset-cycle: the onset is the bond’s price plus the electron’s, so the electron’s price is the onset 1382 less the bond’s */
nl('11·chem3.onset',{cite:'the onset-cycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a fragment ion, CH₃⁺, first appears from methane at an onset of about 1382 kJ a mole, and the price of the bond broken is '+nm+' kJ a mole; give the price of taking the electron off the fragment, in kJ a mole',
  f:x=>x&&x.p>0&&x.q===1&&x.p>=383&&x.p<1382?Q(1382-x.p):null,
  w:x=>{ const b=wh(x); return b?W3_r11chem3(Q(1382-b),[['the bond’s price is taken as the electron’s',b],['what is left is shared between the fragment and the hydrogen atom',Q(1382-b,2)],['the bond’s price is taken off twice',1382-2*b],['the bond’s price and the onset are added, then halved',Q(1382+b,2)]]):[]; },
  ln:(x,p,r)=>'1382 − '+qs(x)+' = '+r});
sd('11·chem3.counts','11·chem3','carbons in a chain, groups hung on, a making heat, a bond’s price',()=>pick([pick([3,4,5,6,8,10]),pick([1,2,3,4]),pick([Q(1047,10),105,110,Q(1256,10)]),pick([432,433,400,450])]));
//@st
const F_r11chem3=a=>a.p/a.q, sub_r11chem3=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const SI_r11chem3=v=>{ if(!v||!(v.p>0)) return false; for(const E of [-6,-3,0,3,6]){ const num=v.p*10*(E<0?Math.pow(10,-E):1), den=v.q*(E>0?Math.pow(10,E):1); if(num%den===0){ const d=num/den; if(d>=10&&d<10000) return true; } } return false; };
const V3_r11chem3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||qe(v,r)||o.some(z=>qe(z[0],v))||F_r11chem3(v)>99999||(si&&!SI_r11chem3(v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['joules a degree']='joule a degree';
/* atom-sum: moles of a solid compound to joules a degree, the sum of the atoms’ tabled amounts; the compound is dealt */
const AT_r11chem3=[['ice, H₂O','2 hydrogens at 9.6 and 1 oxygen at 16.7',Q(359,10),3,Q(263,10)],['salt, NaCl','2 heavier atoms at 26',Q(52),2,Q(26)],
  ['iron oxide, Fe₂O₃','2 heavier atoms at 26 and 3 oxygens at 16.7',Q(1021,10),5,Q(427,10)],['magnesium oxide, MgO','1 heavier atom at 26 and 1 oxygen at 16.7',Q(427,10),2,Q(427,10)],
  ['aluminium oxide, Al₂O₃','2 heavier atoms at 26 and 3 oxygens at 16.7',Q(1021,10),5,Q(427,10)]];
T('11·chem3.atoms','11·chem3','moles','joules a degree','the atom-sum technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r11chem3(q.v)>200) return null; const m=pk(AT_r11chem3.filter(a=>nice(qm(q.v,a[2])))); return m?{s:m[0],t:m[1],k:m[2],n:m[3],o:m[4]}:null; },
  p=>'those moles are of solid '+p.s+'; by atoms its heat capacity is '+p.t+' joules a mole a degree, added up: find the joules a degree the whole amount takes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r11chem3(qm(x,p.k),[[qm(x,Q(26*p.n)),'every atom is taken at 26, light ones too'],[qm(x,p.o),'the formula’s small numbers are dropped, one of each atom counted'],[p.k,'the moles are left out, one mole’s sum given'],[qm(x,Q(167*p.n,10)),'every atom is taken at oxygen’s 16.7'],[qd(qm(x,p.k),Q(p.n)),'the sum is shared out among the atoms, as if it were for the whole formula']]));
/* atom-sum feeds q = mcΔT: joules a degree to joules for a warming of t degrees */
T('11·chem3.warm','11·chem3','joules a degree','joules','the atom-sum technique',
  q=>{ if(!(q.v.p>0)) return null; const t=pk([2,4,5,10,20].filter(t=>nice(qm(q.v,Q(t)))&&F_r11chem3(q.v)*t<=60000)); return t?{t}:null; },
  p=>'that is the heat capacity of a solid body found by adding its atoms; it is warmed by '+p.t+' degrees: find the heat it takes in joules',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V3_r11chem3(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the heat capacity is divided by the warming'],[qa(x,Q(p.t)),'the degrees are added, not multiplied'],[qm(x,Q(p.t+273)),'the temperature in kelvin is used, not the change'],[x,'the warming is left out']]));
/* group-sum: moles of a fuel gas made from its elements to the kilojoules given out, by groups; the gas is dealt */
const GR_r11chem3=[['propane','2 CH₃ at 42 and 1 CH₂ at 21',105,63,84,3],['butane','2 CH₃ at 42 and 2 CH₂ at 21',126,84,105,4],['branched butane','3 CH₃ at 42 and 1 CH at 8',134,126,168,4],
  ['pentane','2 CH₃ at 42 and 3 CH₂ at 21',147,105,126,5],['hexane','2 CH₃ at 42 and 4 CH₂ at 21',168,126,147,6]];
T('11·chem3.groups','11·chem3','moles','kilojoules of heat','the group-sum technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk(GR_r11chem3.filter(a=>nice(qm(q.v,Q(a[2])))&&F_r11chem3(q.v)*a[2]<=60000)); return m?{s:m[0],t:m[1],k:m[2],a:m[3],b:m[4],n:m[5]}:null; },
  p=>'those moles are of '+p.s+' gas made from its elements; by groups its making heat is '+p.t+', in kJ given out a mole, added up: find the kilojoules of heat given out',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r11chem3(qm(x,Q(p.k)),[[qm(x,Q(p.a)),p.s==='branched butane'?'the lone CH is left out':'every carbon is taken as a CH₂'],[qm(x,Q(p.b)),p.s==='branched butane'?'every carbon is taken as a CH₃':'only one end is counted as a CH₃'],[qm(x,Q(42*p.n)),'atoms are counted, not groups, every carbon taken at 42'],[Q(p.k),'the moles are left out'],[qm(x,Q(p.k+21)),'one CH₂ too many is counted']]));
/* onset-cycle: moles of methane to the kilojoules to pull one hydrogen off each molecule, the onset 1382 less 949 for the electron */
//@src
S('11·chem3.s_moles','11·chem3','moles','a sample in a jar',()=>{ const n=pk([1,2,3,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' weighs out a sample at '+AT()+': '+n+' mole'+(n===1?'':'s')+'.'}; });
