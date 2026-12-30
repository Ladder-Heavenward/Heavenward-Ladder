/* 40·comp21 When Do Rewrite Rules Reach the Same Answer? (theory of computing, rung 40). Techniques: finished-form, fork, mending,
   class-merging, shared-table.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers from the page: the tidy rules each take 2 marks away, 7 marks to 5 to 3 to 1; forks sit where two left sides overlap, looked
   for over every pair of rules (a rule with itself as in aa, both ways round); Mike's mending ends with one rule xy → y for each pair
   of letters, ab, ba, aa, bb; each merge makes the count of classes one smaller; a shared table's member is a mark over classes, so
   forms share their argument classes. Counts of marks, rules, letters, pieces and members are cases.
   All five techniques linked. */
//@nl
const W_r40comp21=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* finished-form: each rule takes 2 marks away, so a term of n marks (n odd) reaches one mark after (n − 1)/2 rewrites at most */
nl('40·comp21.stop',{cite:'the finished-form technique',mk:()=>({}),
  say:(p,x,nm)=>'a term of '+nm+' marks is tidied by rules that each take exactly 2 marks away, and no term has fewer than 1 mark; give the most rewrites before the rewriting must stop',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=999?Q((n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp21(Q((n-1)/2),[['each rewrite is taken to take one mark away',n-1],['the finished form is counted as one more rewrite',(n+1)/2],['the marks are counted, not the rewrites',n],['the measure is taken to fall to 0, not 1',(n+1)/2]]):[]; },
  ln:(x,p,r)=>'the marks fall by 2 a rewrite from '+qs(x)+' to 1: ('+qs(x)+' − 1) ÷ 2 = '+r});
/* fork: the pairs of rules to look over, every rule with every rule, itself included, each way round: r² */
nl('40·comp21.pairs',{cite:'the fork technique',mk:()=>({}),
  say:(p,x,nm)=>'a set of '+nm+' rules is checked for forks; the overlaps are looked for between every rule and every rule, a rule with itself included, and each way round, the end of one left side over the start of the other; give how many such pairs are looked over',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp21(Q(n*n),[['a rule with itself is left out',n*(n-1)],['each pair is taken one way round only, itself left out',n*(n-1)/2],['each pair is taken one way round only',n*(n+1)/2],['the rules are counted, not the pairs',n]]):[]; },
  ln:(x,p,r)=>'every rule with every rule, each way round: '+qs(x)+' × '+qs(x)+' = '+r});
/* mending: Mike's loop for a log where only the last press counts ends with one rule xy → y for each ordered pair of letters */
nl('40·comp21.mend',{cite:'the mending technique',mk:()=>({}),
  say:(p,x,nm)=>'a log of presses uses '+nm+' letters and only the last press counts; the mending loop, run with the order shorter first, ends with one rule xy → y for each pair of letters x and y, equal letters included; give how many rules it ends with',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp21(Q(n*n),[['the rules for a doubled letter, such as aa → a, are forgotten, as at the start of the loop',n*(n-1)],['only the rules for a doubled letter are counted',n],['each pair of different letters is given one rule, not one each way',n*(n-1)/2+n]]):[]; },
  ln:(x,p,r)=>'one rule xy → y for each of '+qs(x)+' × '+qs(x)+' pairs = '+r});
/* class-merging: every piece in its own class, and each merge makes the count of classes one smaller */
nl('40·comp21.merge',{cite:'the class-merging technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a checker puts each of '+nm+' pieces of some terms in a class of its own, and then makes '+p.k+' '+(p.k===1?'merge':'merges')+', each joining two different classes; give the classes left',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp21(Q(n-p.k),[['a merge is taken to remove both classes',n-2*p.k],['a merge is taken to leave the count as it was',n],['the merges are counted, not the classes left',p.k],['the first merge is not counted',n-p.k+1]]):[]; },
  ln:(x,p,r)=>'one class fewer a merge: '+qs(x)+' − '+p.k+' = '+r});
/* class-merging: it never loops, since n classes can be merged at most n − 1 times */
nl('40·comp21.most',{cite:'the class-merging technique',mk:()=>({}),
  say:(p,x,nm)=>'a checker starts with '+nm+' pieces of some terms, each in a class of its own, and every merge joins two different classes; give the most merges it can make before nothing more merges',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp21(Q(n-1),[['each piece is taken to merge once',n],['every pair of pieces is taken to merge',n*(n-1)/2],['each merge is taken to join two pieces that were alone',n%2===0?n/2:(n-1)/2]]):[]; },
  ln:(x,p,r)=>'each merge makes one class fewer, from '+qs(x)+' down to 1: '+qs(x)+' − 1 = '+r});
/* shared-table: a member is a two-place mark over two classes, so it stands for (forms in one) × (forms in the other) whole forms */
nl('40·comp21.forms',{cite:'the shared-table technique',mk:()=>pick([{a:2,b:2},{a:2,b:3},{a:3,b:3},{a:2,b:4},{a:1,b:3},{a:3,b:4}]),
  say:(p,x,nm)=>'the top class of a shared table holds '+nm+' members, each a two-place mark over one class of '+p.a+' '+(p.a===1?'form':'forms')+' and another of '+p.b+' forms; give how many whole forms the top class stands for',
  f:(x,p)=>{ const n=wh(x); return n&&n*p.a*p.b<=999?Q(n*p.a*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp21(Q(n*p.a*p.b),[['the members and classes are added, as the room they take',n+p.a+p.b],['the argument classes are added, not multiplied',n*(p.a+p.b)],['the members are counted as the forms',n],['one member is taken for the whole class',p.a*p.b]]):[]; },
  ln:(x,p,r)=>qs(x)+' members × '+p.a+' × '+p.b+' = '+r});
sd('40·comp21.counts','40·comp21','counts of marks, rules, letters and pieces',()=>pick([pick([5,7,9,11,13,15]),pick([2,3,4,5]),pick([6,8,10,12,16,20])]));
