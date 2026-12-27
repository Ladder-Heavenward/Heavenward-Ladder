/* 5·chem3 Can a Table Predict What a Substance Will Do? (chemistry, rung 5: whole numbers only). Techniques: rule-table, net-equation,
   sorting, diagonal, slipped-box, eight, same-count, neighbour, oxygen-count. Numbers only from the page: an atom in main column g shows
   charge counts up to +g, the sizes of the two ends adding to eight; hydrogen +1, oxygen −2, a molecule’s counts adding to 0 (H₂SO₄ gives
   sulfur +6, HClO₄ chlorine +7, H₃PO₄ phosphorus +5); an ion of charge q has q fewer electrons than its atoms bring (CN⁻: 6 + 7 + 1);
   the neighbour mean over four boxes; each further hydrogen of an acid scores about 5 higher than the last.
   No stations: the page’s amounts with units (grams a mole, grams a cubic centimetre of the neighbours) are decimals, past this rung.
   No link: rule-table, net-equation and sorting look pairings up and sort changes into kinds; diagonal and slipped-box read places
   on the chart; the oxygen-count’s first score 8 − 5m goes below zero for two bare oxygens, so only its later-hydrogen step is linked. */
//@nl
const W3_r05chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* eight: the top count +g and the size of the lowest count add to eight */
nl('5·chem3.eight',{cite:'the eight technique',mk:()=>({}),
  say:(p,x,nm)=>'an atom stands in main column '+nm+' of the chart, counting columns 1 to 8, so its highest charge count is that column number; give the size of its lowest charge count, the one below zero',
  f:x=>{ const g=wh(x); return g&&g>=4&&g<=7?Q(8-g):null; },
  w:x=>{ const g=wh(x); return W3_r05chem3(Q(8-g),[['the lowest count is taken to be as big as the highest',g],['eight is given whole',8],['the column is added to eight, not taken from it',8+g],['the columns are counted from 0',9-g]]); },
  ln:(x,p,r)=>'8 − '+qs(x)+' = '+r});
/* eight: an acid with four oxygens and h hydrogens; the counts add to 0, so the central atom counts 8 − h */
nl('5·chem3.central',{cite:'the eight technique',mk:()=>({}),
  say:(p,x,nm)=>'an acid molecule has one central atom, four oxygens and '+nm+' hydrogens; hydrogen counts +1, oxygen −2, and a molecule’s charge counts add to 0: give the central atom’s count',
  f:x=>{ const h=wh(x); return h&&h>=1&&h<=4?Q(8-h):null; },
  w:x=>{ const h=wh(x); return W3_r05chem3(Q(8-h),[['the hydrogens are left out',8],['the hydrogens are added, as if they counted −1',8+h],['each oxygen is taken to count −1',4-h],['two hydrogens are counted, whatever the formula',6]]); },
  ln:(x,p,r)=>qs(x)+' · (+1) + c + 4 · (−2) = 0, so c = 8 − '+qs(x)+' = '+r});
/* same-count: an ion with an extra negative charge of c has c more electrons than its atoms bring */
nl('5·chem3.count',{cite:'the same-count technique',mk:()=>({c:pick([1,2])}),
  say:(p,x,nm)=>'the atoms of an ion bring '+nm+' electrons when neutral, and the ion carries '+(p.c===1?'one extra negative charge':'two extra negative charges')+'; give its count of electrons, to match it with a molecule built alike',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(n+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem3(Q(n+p.c),[['the charge’s sign is lost, so electrons are taken away',n-p.c],['the charge is left out',n],['each negative charge is counted as two electrons',n+2*p.c]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.c+' = '+r});
/* neighbour: a gap's guess is the mean of its four neighbours above, below, left and right */
nl('5·chem3.mean',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'a gap in the chart has four neighbours, above, below, left and right, whose values of one number add to '+nm+'; give the guess for the gap',
  f:x=>{ const n=wh(x); return n&&n>=8&&n%4===0&&n<=40000?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W3_r05chem3(Q(n/4),[['only the boxes above and below are counted, so the sum is halved',n/2],['the sum is given, not the mean',n],['the sum is shared among five, the gap counted too',n/5],['the sum is shared among three',n/3]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
/* oxygen-count: each further hydrogen an acid gives up scores about 5 higher than the last */
nl('5·chem3.next',{cite:'the oxygen-count technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'an acid’s first hydrogen has a strength score of '+nm+'; give the score of its '+(p.k===1?'second':'third')+' hydrogen, each further hydrogen being held harder than the last',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(n+5*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem3(Q(n+5*p.k),[['the later hydrogen is taken to go more readily, so 5 comes off',n-5*p.k],['every hydrogen is taken to score the same',n],[p.k===1?'the 5 is added twice':'the 5 is added once, not once for each step',p.k===1?n+10:n+5],['the first score is taken as 8, as for an acid with no bare oxygen',8+5*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+(p.k===1?'5':'5 + 5')+' = '+r});
sd('5·chem3.counts','5·chem3','columns, hydrogens, electrons and sums',()=>pick([pick([4,5,6,7]),pick([1,2,3]),pick([14,10,18,26]),pick([100,120,200,240,280])]));
