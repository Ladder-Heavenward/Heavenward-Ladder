/* 2·logic2 Is There a Faster Way Than the Whole Truth Table? (logic, rung 2: whole numbers only). Techniques: sweep, tree, name,
   cancel, forcing, core. No amount with a unit on the page, so no stations and no sources: number links on the counts the page
   works with (combinations a rule strikes, options in a join, or-lists left out of a core). Doubling is 1e6's.
   No link: the tree, name and forcing techniques close or open cases one by one, and how many depends on the order of breaking,
   not on a count the page fixes. */
//@nl
/* sweep: n words make 2^n combinations; a rule “every A is B” strikes the quarter with A and not B, 2^(n−2) of them */
nl('2·logic2.strike',{cite:'the sweep technique',mk:()=>({}),
  say:(p,x,nm)=>'words, '+nm+' of them, each taken or denied, make the combinations; one rule “every A is B” on two of the words strikes in one sweep every combination with A and not B: give how many it strikes',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=7?Q(Math.pow(2,n-2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['every combination with A is struck, B or not',Q(Math.pow(2,n-1))],['the combinations left standing are counted',Q(Math.pow(2,n)-Math.pow(2,n-2))],['one combination is struck, as one row at a time in a table',Q(1)]]; },
  ln:(x,p,r)=>'A and not-B fixed, the other '+(wh(x)-2)+' words doubled: '+r});
/* cancel: two or-lists holding a letter and its denial join with that one pair dropped */
nl('2·logic2.join',{cite:'the cancel technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'an or-list of '+nm+' options is joined with one of '+p.k+' '+(p.k===1?'option':'options')+'; one letter is in the first and its denial in the second, and no other option is shared: give how many options the join holds',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.k>=4&&n<=10?Q(n+p.k-2):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the letter and its denial are kept',Q(n+p.k)],['only the denial is dropped',Q(n+p.k-1)],['two letters are cancelled at once',Q(n+p.k-4)]]; },
  ln:(x,p,r)=>'join, dropping the one pair: '+qs(x)+' + '+p.k+' − 2 = '+r});
/* core: drop each member in turn, leaving it out while the rest still has no true row; the core cannot lose a member */
nl('2·logic2.core',{cite:'the core technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a set of '+nm+' or-lists has no true row, and trimming it, dropping each member in turn, leaves a clashing core of '+p.k+'; give how many or-lists were left out for good',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-p.k>=1&&n!==2*p.k&&n!==2*p.k-1&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the core is counted, not what was left out',Q(p.k)],['every or-list is taken to be dropped',Q(n)],['one member of the core is dropped too, as if a core could lose one',Q(n-p.k+1)]]; },
  ln:(x,p,r)=>'left out = all − the core = '+qs(x)+' − '+p.k+' = '+r});
sd('2·logic2.counts','2·logic2','words, options and or-lists',()=>pick([3,4,5,6,7,8]));
