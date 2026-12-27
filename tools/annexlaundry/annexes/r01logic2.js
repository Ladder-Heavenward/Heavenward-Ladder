/* 1·logic2 How Many Ways Can Reasoning Be Laid Out on Paper? (propositional logic, rung 1: whole numbers only). Techniques: gap,
   leans-on, drawing, map, card. No amount with a unit on the page, so no stations and no sources: number links only, on the counts
   the page works with (open gaps on the pile, letters of a front-written string, givens a line leans on, columns of a rule card).
   No link: the drawing technique's moves and the map technique's boxes work on shapes and links, not on numbers. */
//@nl
/* gap: a two-part mark fills one gap and opens two, a letter fills one, ¬ fills one and opens one: so letters = two-part marks + 1 */
nl('1·logic2.letters',{cite:'the gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a front-written string has '+nm+' two-part marks, any number of ¬, and nothing else but letters; give how many letters it must have to be a statement',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n+1):null; },
  w:x=>[['each two-part mark is given one letter',x],['each two-part mark is given two letters of its own',Q(2*x.p)],['the start gap is counted as needing a letter of its own as well',Q(x.p+2)]],
  ln:(x,p,r)=>'each two-part mark adds one open gap to the one at the start, each letter fills one: '+qs(x)+' + 1 = '+r});
/* gap: the pile after a two-part mark */
nl('1·logic2.pile',{cite:'the gap technique',mk:()=>({}),
  say:(p,x,nm)=>'reading a front-written string, the pile holds '+nm+' open gaps, and the next mark is ∧; give the open gaps after it',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n+1):null; },
  w:x=>[['the mark is taken to open two gaps without filling one',Q(x.p+2)],['the mark is read as a letter, which only fills',Q(x.p-1)],['the mark is read as ¬, which fills one and opens one',x]],
  ln:(x,p,r)=>'∧ fills one gap and opens two: '+qs(x)+' − 1 + 2 = '+r});
/* leans-on: a line leans on everything the lines it came from lean on */
nl('1·logic2.leans',{cite:'the leans-on technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a line comes by carry-through from two lines; one leans on '+nm+' givens and the other on '+p.k+' other givens, none shared; give how many givens the new line leans on',
  f:(x,p)=>{ const n=wh(x); return n&&n<=30&&n!==p.k?Q(n+p.k):null; },
  w:(x,p)=>[['only the first line’s leans-on is carried',x],['only the second line’s leans-on is carried',Q(p.k)],['the two lines it came from are added to its leans-on as well',Q(x.p+p.k+2)]],
  ln:(x,p,r)=>'leans-on of both, none shared: '+qs(x)+' + '+p.k+' = '+r});
/* card: columns that pair off, each pair differing in one condition and sharing an action, merge two into one */
nl('1·logic2.merge',{cite:'the card technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule card has '+nm+' columns, and they pair off, each pair sharing an action and differing in one condition only; give the columns after every pair is merged',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=64&&n%2===0?Q(n/2):null; },
  w:x=>[['only one pair is merged',Q(x.p-1)],['all the columns are merged into one at a stroke',Q(1)],['the merge is taken to double the columns, as a new condition does',Q(2*x.p)]],
  ln:(x,p,r)=>'each pair becomes one column: '+qs(x)+' ÷ 2 = '+r});
sd('1·logic2.counts','1·logic2','marks, gaps and columns',()=>pick([3,4,5,6,8,8,16]));
