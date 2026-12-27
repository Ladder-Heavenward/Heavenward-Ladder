/* 1·logic4 Does This Sentence Say Anything at All? (predicate logic, rung 1: whole numbers only). Techniques: missing-marks,
   kind-and-difference, hunt, clash-hunting, empty-statement, self-application. No amount with a unit on the page, so no stations
   and no sources: number links only, on the things a definition lets in and the rows a sentence rules out.
   No link: missing-marks, kind-and-difference, clash-hunting and self-application work on words and on true and false, not on
   numbers. */
//@nl
/* hunt: of the things a definition lets in, those the word leaves out show it too wide; the rest are rightly let in */
nl('1·logic4.hunt',{cite:'the hunt technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a definition, tried on many things, lets in '+nm+' of them, and '+p.k+' of those the word itself leaves out; give how many things it rightly lets in',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=40&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the things let in wrongly are kept',x],['the things let in wrongly are counted instead',Q(p.k)],['the things let in wrongly are counted twice',Q(x.p+p.k)]],
  ln:(x,p,r)=>'let in, less too wide: '+qs(x)+' − '+p.k+' = '+r});
/* empty-statement: a sentence says something by the rows where its column gives 0 */
nl('1·logic4.rules',{cite:'the empty-statement technique',mk:()=>({k:pick([1,2,3,5,7])}),
  say:(p,x,nm)=>'a sentence written in letters has a table of '+nm+' rows, and its column gives 1 in '+p.k+' of them; give how many ways things could be it rules out',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=64&&(n&(n-1))===0&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the rows where it gives 1 are counted, as if those were what it denies',Q(p.k)],['every row is taken as ruled out',x],['a sentence with any 1 in its column is taken to say nothing',Q(0)]],
  ln:(x,p,r)=>'rows where it gives 0: '+qs(x)+' − '+p.k+' = '+r});
sd('1·logic4.counts','1·logic4','things tried and rows',()=>pick([4,6,8,8,10,12,16]));
