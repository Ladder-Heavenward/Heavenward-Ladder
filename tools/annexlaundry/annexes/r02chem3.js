/* 2·chem3 How Do You Pull a Mixture Apart? (chemistry, rung 2: whole numbers only). Techniques: property, order, wash, soil.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with
   (parts listed against properties as a grid; a plan as a tree of forks into two; four compounds sent by three washes).
   No link: the soil technique matches a kind of cleaner to a kind of soil, and its four factors trade with no numbers given. */
//@nl
/* property: the parts listed against the properties as a grid, one yes-or-no cell for each part and property (2j12) */
nl('2·chem3.grid',{cite:'the property technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'the parts of a mixture, '+nm+' of them, are listed against '+p.m+' properties as a grid, one cell for each part and each property; give how many yes-or-no cells must be filled',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=12&&n*p.m!==n+p.m?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the parts and the properties are added, not crossed',Q(n+p.m)],['one cell is filled for each part only',Q(n)],['the row and the column of names are counted as cells too',Q((n+1)*(p.m+1))]]; },
  ln:(x,p,r)=>'a cell for each part and each property: '+qs(x)+' × '+p.m+' = '+r});
/* order: a plan is a tree of forks, each a partition into two; n parts each on its own need n − 1 forks */
nl('2·chem3.forks',{cite:'the order technique',mk:()=>({}),
  say:(p,x,nm)=>'a mixture holds '+nm+' parts, and a plan is a tree in which each fork sends some of the parts one way and the rest the other; give the fewest forks that leave every part on its own',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['an operation is counted for every part, the last one alone as well',Q(n)],['the last fork, which parts the final two, is left out',Q(n-2)],['each fork is counted twice, once for each way it sends',Q(2*(n-1))]]; },
  ln:(x,p,r)=>'each fork parts one group into two, so '+qs(x)+' parts need '+qs(x)+' − 1 = '+r});
/* wash: each wash charges exactly one compound still in the oil; the compound that answers none is what is left */
nl('2·chem3.washes',{cite:'the wash technique',mk:()=>({}),
  say:(p,x,nm)=>'an oily liquid holds '+nm+' dissolved compounds: one answers no wash, and each of the others is charged by a wash of its own that charges nothing else still in the oil; give how many washes put every compound in its own layer',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=8?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['a wash is counted for the compound that is neither, which stays in the oil',Q(n)],['the weak and the strong base washes are made one, which charges both acids and sends them to one layer',Q(n-2)],['each layer’s turning-back wash is counted as well',Q(2*(n-1))]]; },
  ln:(x,p,r)=>'one wash for each compound but the one left in the oil: '+qs(x)+' − 1 = '+r});
sd('2·chem3.parts','2·chem3','parts of a mixture',()=>pick([3,4,5,6,7,8]));
