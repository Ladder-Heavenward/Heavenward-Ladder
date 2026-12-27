/* 5·chem5 How Many Molecules Can a Few Choices Make? (chemistry, rung 5: whole numbers only). Techniques: several-part, split-and-pool,
   lettered-drawing, share, weighed-version, hidden-compound. Numbers only from the page: shelves of 10, 8, 5 and 3; k rounds of n piles
   give n to the power k chains (3³ = 27, 20⁵) from k · n additions; R₁ of 4 with R₂ of 3 and R₃ of 2, R₁ and R₂ not both Cl, 22;
   two alike places from a list of 3 give 6 compounds; a middle hydrogen taken 4 times as easily as an end one (5 in 2-methylpropane);
   k alike chlorines give k + 1 weighed versions; three chlorides, silver catching only those outside the bracket.
   No stations: the page counts products and versions, with no amount in a unit. */
//@nl
const W3_r05chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* several-part: one member from each list, so the products are the product of the lists' sizes */
nl('5·chem5.parts',{cite:'the several-part technique',mk:()=>pick([{b:8,c:5},{b:5,c:3},{b:8,c:3}]),
  say:(p,x,nm)=>'a reaction joins one member from each of three lists, with '+nm+', '+p.b+' and '+p.c+' members, and different choices give different products; give how many products it can make',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.b*p.c<=99999?Q(n*p.b*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem5(Q(n*p.b*p.c),[['the lists’ sizes are added',n+p.b+p.c],['the last list is left out',n*p.b],['one more member is counted on the first list',(n+1)*p.b*p.c],['the first list is left out',p.b*p.c]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' · '+p.c+' = '+r});
/* split-and-pool: k rounds of n piles make n to the power k chains */
nl('5·chem5.pool',{cite:'the split-and-pool technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'beads are split into '+nm+' piles, one building block added to each pile, then pooled, '+p.k+' rounds in all; give how many different chains the beads carry',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=20?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem5(Q(Math.pow(n,p.k)),[['the additions are counted, not the chains',p.k*n],['the power is turned round',Math.pow(p.k,n)],['one round too few is counted',Math.pow(n,p.k-1)],['the piles and rounds are added',n+p.k]]); },
  ln:(x,p,r)=>qs(x)+(p.k===2?'²':'³')+' = '+r});
/* lettered-drawing: two places alike by symmetry, each from a list of n, give n same fillings and n(n − 1)/2 mixed pairs */
nl('5·chem5.alike',{cite:'the lettered-drawing technique',mk:()=>({}),
  say:(p,x,nm)=>'a drawing has two places that the molecule’s symmetry makes alike, each filled from the same list of '+nm+' parts, and swapping their fillings gives the same compound; give how many compounds it covers',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=100?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r05chem5(Q(n*(n+1)/2),[['every drawing is counted as its own compound',n*n],['the drawings with the same filling twice are left out',n*(n-1)/2],['all the drawings are halved',n%2===0?n*n/2:null],['the two lists’ sizes are added',2*n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' alike + '+(n*(n-1))+' ÷ 2 mixed = '+n+' + '+(n*(n-1)/2)+' = '+r; }});
/* lettered-drawing: R₁ from a list holding Cl, R₂ of 3 holding Cl, R₃ of 2, and R₁ and R₂ not both Cl */
nl('5·chem5.claim',{cite:'the lettered-drawing technique',mk:()=>({}),
  say:(p,x,nm)=>'a patent drawing fills R₁ from a list of '+nm+' parts that holds Cl, R₂ from F, Cl or Br, and R₃ from OH or OCH₃, but R₁ and R₂ may not both be Cl; give how many compounds it claims',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=2000?Q(6*n-2):null; },
  w:x=>{ const n=wh(x); return W3_r05chem5(Q(6*n-2),[['the rule is left out',6*n],['the barred pair is taken out once, not once for each R₃',6*n-1],['every R₂ is barred when R₁ is Cl',6*n-6]]); },
  ln:(x,p,r)=>'1 · 2 · 2 + '+(wh(x)-1)+' · 3 · 2 = 4 + '+(6*(wh(x)-1))+' = '+r});
/* share: a kind of hydrogen's weight is its count times how easily it is taken */
nl('5·chem5.weight',{cite:'the share technique',mk:()=>({e:pick([4,5])}),
  say:(p,x,nm)=>'a molecule has '+nm+' hydrogens of one kind, each taken '+p.e+' times as easily as an end hydrogen by a chlorine atom; give that kind’s weight, the count times the ease, to set against the end hydrogens’',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=10000?Q(n*p.e):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05chem5(Q(n*p.e),[['the count alone is used, as if every hydrogen were taken equally',n],['the ease is added, not multiplied',n+p.e],['the ease alone is used',p.e]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.e+' = '+r});
/* weighed-version: k alike atoms of two masses give k + 1 versions, by how many are heavy */
nl('5·chem5.versions',{cite:'the weighed-version technique',mk:()=>({}),
  say:(p,x,nm)=>'a molecule holds '+nm+' chlorine atoms in alike places, each weighing 35 or 37; give how many weighed versions it has',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W3_r05chem5(Q(n+1),[['every ordered choice is counted, as if no places were alike',Math.pow(2,n)],['the all-light version is forgotten',n],['two versions are counted for each atom',2*n]]); },
  ln:(x,p,r)=>'none to '+qs(x)+' heavy: '+qs(x)+' + 1 = '+r});
/* hidden-compound: of three chlorides, silver catches only those outside the bracket */
nl('5·chem5.caught',{cite:'the hidden-compound technique',mk:()=>({}),
  say:(p,x,nm)=>'a chromium compound written CrCl₃·6H₂O holds '+nm+' of its three chlorides inside the bracket; give how many silver catches from a solution of it',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=2?Q(3-n):null; },
  w:x=>{ const n=wh(x); return W3_r05chem5(Q(3-n),[['the chlorides inside are taken as the ones caught',n],['silver is taken to catch every chloride',3],['the inside chlorides are added, not taken away',3+n]]); },
  ln:(x,p,r)=>'3 − '+qs(x)+' = '+r});
sd('5·chem5.counts','5·chem5','list sizes, piles and atoms',()=>pick([pick([3,4,5,10,20]),pick([1,2]),pick([2,3,6,9])]));
