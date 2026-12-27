/* 1·logic3 Which Rules of Inference Can You Trust? (proof and deduction, rung 1: whole numbers only). Techniques: horn, not-both,
   keep-the-condition, counterfeit, same-shape, clashing-ifs, broken-promise, self-if, balance. No amount with a unit on the page,
   so no stations and no sources: number links only, on the rows of a table (a power of two, each letter doubling them, 1g1)
   that a bad-row hunt reads.
   No link: not-both, keep-the-condition, counterfeit, same-shape, self-if and balance are judged by one row or a shape, and the
   broken-promise technique leaves no row whatever the size of the table, so none gives a count that moves with the number in hand. */
//@nl
/* clashing-ifs: "if P then Q" and "if P then not Q" together say "not P": they stand in the half of the rows where P is F */
nl('1·logic3.clash',{cite:'the clashing-ifs technique',mk:()=>({}),
  say:(p,x,nm)=>'a table over P, Q and some other letters has '+nm+' rows; give how many rows “if P then Q” and “if P then not Q” stand in together',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=64&&(n&(n-1))===0?Q(n/2):null; },
  w:x=>[['the two ifs are taken as a clash that stands in no row',Q(0)],['they are taken to stand in every row',x],['they are taken to stand only where P and Q are both F',Q(x.p/4)]],
  ln:(x,p,r)=>'together they say not P, so the rows where P is F: '+qs(x)+' ÷ 2 = '+r});
/* horn: the mirror form's end gives 0 only where B and K are both T, a quarter of the rows */
nl('1·logic3.horn',{cite:'the horn technique',mk:()=>({}),
  say:(p,x,nm)=>'the mirror form of a two-horned argument is hunted for a bad row in a table over B, K and other letters with '+nm+' rows; its end gives 0 only where B and K are both T; give how many rows the hunt must look at',
  f:x=>{ const n=wh(x); return n&&n>=8&&n<=64&&(n&(n-1))===0?Q(n/4):null; },
  w:x=>[['every row is looked at',x],['only B is fixed to T',Q(x.p/2)],['one row is taken, whatever the other letters',Q(1)]],
  ln:(x,p,r)=>'B and K both T: a half of a half of the rows: '+qs(x)+' ÷ 4 = '+r});
sd('1·logic3.rows','1·logic3','rows of a table',()=>pick([4,8,8,16,16,32]));
