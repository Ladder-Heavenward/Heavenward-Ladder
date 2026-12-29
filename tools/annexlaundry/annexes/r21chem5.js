/* 21·chem5 What Does It Cost a Molecule to Bend or Crowd? (chemistry, rung 21). Techniques: clash-ledger, ring-price,
   beside-the-double-bond, hydrogen-shift, bond-shuffle, bent-triple. Numbers only from the page: 3.8 kJ/mol a side-by-side pair, 7.6
   for a methyl on the axis, 15 for two methyls on the axis pointing at each other; each 5.7 kJ/mol of gap makes the lower shape ten
   times as common; an open chain gives 658.6 kJ/mol a CH₂ on burning, and the table of heats a CH₂ and ring prices for rings of 3 to 10;
   one double traded for two singles gains 2 × 348 − 614 = 82 kJ/mol; rings and doubles of CₙHₙ add to (n + 2)/2. Mole counts and the
   share ratios fed to the gap link are made-up cases.
   No link: beside-the-double-bond (10^(−16/5.7)) and the hydrogen-shift sum (1506 against 1435, a gap of about 71) give no exact
   share, and the C=C form is not a power of ten off; bent-triple’s cos(π − α) = 1.73/3.00 is not an exact angle. */
//@nl
const W_r21chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* clash-ledger: a shape k times as common as another lies 5.7 log₁₀ k kJ/mol below it */
nl('21·chem5.gap',{cite:'the clash-ledger technique',mk:()=>({}),
  say:(p,x,nm)=>'at room temperature one shape of a molecule is '+nm+' times as common as another, and each 5.7 kJ/mol of gap makes the lower shape ten times as common; give the gap in kJ/mol',
  f:x=>{ const n=wh(x); if(!n) return null; const k=[10,100,1000,10000].indexOf(n); return k<0?null:Q(57*(k+1),10); },
  w:x=>{ const k=String(wh(x)).length-1; return W_r21chem5(Q(57*k,10),[['the 5.7 kJ/mol is left out and the power of ten given',Q(k)],['the 1 of an even split is counted as one more power of ten',Q(57*(k+1),10)],['the gap is counted twice, once for each shape',Q(57*k,5)],['the gap is halved, as if shared by the two shapes',Q(57*k,20)]]); },
  ln:(x,p,r)=>'log₁₀ '+qs(x)+' = '+(String(wh(x)).length-1)+'; '+(String(wh(x)).length-1)+' × 5.7 = '+r});
/* bond-shuffle: each double traded for two singles gains 2 × 348 − 614 = 82 kJ/mol of bond depth */
nl('21·chem5.trade',{cite:'the bond-shuffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a bond-shuffle partner of a molecule has '+nm+' fewer double bonds between carbons, each traded for two single ones of 348 kJ/mol in place of a double of 614; give the bond depth it gains, in kJ/mol',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(82*n):null; },
  w:x=>{ const n=wh(x); return W_r21chem5(Q(82*n),[['the double’s depth is not taken off',Q(696*n)],['one single is counted for each double',Q(266*n)],['the gain is shared by the two carbons of each bond',Q(41*n)]]); },
  ln:(x,p,r)=>qs(x)+' × (2 × 348 − 614) = '+qs(x)+' × 82 = '+r});
/* bond-shuffle: CₙHₙ, each carbon with one hydrogen, has rings plus doubles (2n + 2 − n)/2 */
nl('21·chem5.rings',{cite:'the bond-shuffle technique',mk:()=>({}),
  say:(p,x,nm)=>'a formula has '+nm+' carbons, each holding exactly one hydrogen; give the count of rings plus double bonds that every way of joining them must have',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60&&n%2===0?Q((n+2)/2):null; },
  w:x=>{ const n=wh(x); return W_r21chem5(Q((n+2)/2),[['the hydrogens are left out',Q(n+1)],['the 2 is left out',Q(n/2)],['the sum is not halved',Q(n+2)]]); },
  ln:(x,p,r)=>'(2 · '+qs(x)+' + 2 − '+qs(x)+') ÷ 2 = '+r});
sd('21·chem5.counts','21·chem5','shares and counts of carbons and doubles',()=>pick([pick([10,100,1000,10000]),pick([1,2,3]),pick([4,6,8,10,12])]));
//@st
const V_r21chem5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RINGS_r21chem5=[[3,'cyclopropane',115],[4,'cyclobutane',110],[5,'cyclopentane',27],[7,'cycloheptane',26],[8,'cyclooctane',40],[9,'cyclononane',50],[10,'cyclodecane',50]];
/* ring-price: kJ/mol of heat a CH₂ on burning to the ring price, n × (heat − 658.6) */
T('21·chem5.ring','21·chem5','kilojoules a mole','kilojoules a mole','the ring-price technique',
  (q,c)=>{ const v=q.v.p/q.v.q; if(v<=658.6||v>720) return null; const m=q.sub?RINGS_r21chem5.find(r=>r[1]===q.sub):pk(RINGS_r21chem5); if(!m) return null; const r=qm(qa(q.v,Q(-6586,10)),Q(m[0])); return nice(r)?{n:m[0],sub:m[1]}:null; },
  p=>'that is the heat for each CH₂ when '+p.sub+', a ring of '+p.n+' CH₂ units, burns; an open chain gives 658.6 kJ/mol for each CH₂, and the ring price is the extra heat for each CH₂ times the units in the ring: find the ring price in kilojoules a mole',
  (p,x)=>qm(qa(x,Q(-6586,10)),Q(p.n)),
  (p,x)=>V_r21chem5(qm(qa(x,Q(-6586,10)),Q(p.n)),[[qa(x,Q(-6586,10)),'the extra heat is not multiplied by the units in the ring'],[qd(qa(x,Q(-6586,10)),Q(p.n)),'the extra heat is divided by the units, not multiplied'],[qm(qa(x,Q(-6586,10)),Q(p.n-1)),'one unit too few is counted, as if a ring had an end'],[qm(x,Q(p.n)),'the open chain’s heat is not taken off']]),{par:1});
/* ring-price: moles of a ring to kilojoules of extra heat on burning, moles × ring price */
T('21·chem5.strain','21·chem5','moles','kilojoules of heat','the ring-price technique',
  q=>{ const m=q.sub?RINGS_r21chem5.find(r=>r[1]===q.sub):pk(RINGS_r21chem5); if(!m||q.v.p/q.v.q>200) return null; return nice(qm(q.v,Q(m[2])))?{n:m[0],sub:m[1],k:m[2],dealt:!q.sub}:null; },
  p=>'those moles are of '+p.sub+', a ring of '+p.n+' CH₂ units whose ring price, read from burning heats, is about '+p.k+' kJ/mol: find how much more heat they give on burning than the same CH₂ units in an open chain, in kilojoules',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21chem5(qm(x,Q(p.k)),[[qm(x,Q(p.k*p.n)),'the ring price is taken as for each CH₂ and multiplied by the units again'],[qm(x,Q(p.k,p.n)),'the ring price is shared among the units, as if it were for the whole amount'],[Q(p.k),'the moles are left out']]));
/* clash-ledger: kJ/mol charged to a shape, plus the clash prices one more change of shape adds */
T('21·chem5.clash','21·chem5','kilojoules a mole','kilojoules a mole','the clash-ledger technique',
  (q,c)=>{ if(q.v.p/q.v.q>400) return null; const m=pk([['one methyl group is moved onto the ring’s axis, where it meets two hydrogens side by side at 3.8 kJ/mol a pair',Q(38,5),Q(19,5),Q(15)],['two methyl groups three carbons apart are moved onto the axis together; each meets one hydrogen side by side at 3.8 kJ/mol, and the two point straight at each other at 15 kJ/mol',Q(113,5),Q(151,5),Q(38,5)]]); return nice(qa(q.v,m[1]))?{d:m[0],k:m[1],a:m[2],b:m[3]}:null; },
  p=>'that is the energy charged to one shape of a molecule above its best shape; a further change of shape is made: '+p.d+': find the new total, in kilojoules a mole',
  (p,x)=>qa(x,p.k),
  (p,x)=>V_r21chem5(qa(x,p.k),[[qa(x,p.a),qe(p.a,Q(19,5))?'a methyl on the axis is charged for one pair, not two':'each methyl is charged 7.6, as if it met two hydrogens'],[qa(x,p.b),qe(p.b,Q(15))?'the head-on price is charged in place of the side-by-side pairs':'the head-on clash is forgotten'],[p.k,'the energy already charged is left out']]),{par:1});
//@src
S('21·chem5.s_burn','21·chem5','kilojoules a mole','a ring burned in a calorimeter',()=>{ const m=pk([[3,'cyclopropane',6971],[4,'cyclobutane',6862],[5,'cyclopentane',6640],[7,'cycloheptane',6623],[8,'cyclooctane',6636],[9,'cyclononane',6641],[10,'cyclodecane',6636]]), w=pk(WHO); return {v:Q(m[2],10),sub:m[1],story:w+' burns '+m[1]+' in a calorimeter at '+AT()+': it gives '+(m[2]/10).toFixed(1)+' kJ/mol for each CH₂.'}; });
S('21·chem5.s_ring','21·chem5','moles','a bottle of a ring compound',()=>{ const m=pk(['cyclopropane','cyclobutane','cyclopentane','cycloheptane','cyclooctane']), n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),sub:m,story:w+' has '+n+' mole'+(n===1?'':'s')+' of '+m+' to burn at '+AT()+'.'}; });
