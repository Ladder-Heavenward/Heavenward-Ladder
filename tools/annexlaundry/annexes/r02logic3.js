/* 2·logic3 How Far Can the Old Four Sentences Take You? (predicate logic, rung 2: whole numbers only). Techniques: term, corner, chain,
   triad, kind, two-case, grounding, region. No amount with a unit on the page, so no stations and no sources: number links only, on the
   counts the page works with. Numbers only from the page: two pieces of S give three ways with an S, four pieces for the cube; four notes
   chain through three middle terms; each new quality doubles the kinds (1g1); eight relations between regions, a table of chains for pairs.
   No link: the term technique (which sentences may be swapped, flipped, turned), the triad technique (a pattern of two empties and one
   filled piece), the two-case and grounding techniques work on true and false and on names, not on numbers. */
//@nl
/* kind: one more one-gap quality doubles the kinds (1g1) */
nl('2·logic3.kinds',{cite:'the kind technique',mk:()=>({}),
  say:(p,x,nm)=>'the one-gap claims of an argument sort things into '+nm+' kinds, one for each row over their qualities; one more quality is added; give how many kinds there are now',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=256&&(n&(n-1))===0?Q(2*n):null; },
  w:x=>[['the new quality is taken to add one kind',qa(x,Q(1))],['the new quality is taken to add two kinds, one with it and one without',qa(x,Q(2))],['the new quality is taken to change nothing',x]],
  ln:(x,p,r)=>'each new quality doubles the kinds: '+qs(x)+' × 2 = '+r});
/* corner: with an S, the pieces of S can be filled in every way but the one that leaves them all empty */
nl('2·logic3.ways',{cite:'the corner technique',mk:()=>({}),
  say:(p,x,nm)=>'the subject region S is split into '+nm+' pieces, each empty or filled, and there is an S; give how many ways the pieces can be',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=6?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the way that leaves every piece empty is kept, though there is an S',Q(Math.pow(2,n))],['each piece is taken as one way',Q(n)],['the two choices of each piece are added, not doubled piece by piece',Q(2*n)]]; },
  ln:(x,p,r)=>{ const n=wh(x); return 'each piece doubles the ways: '+Array(n).fill('2').join(' × ')+' = '+Math.pow(2,n)+', less the way with every piece empty: '+Math.pow(2,n)+' − 1 = '+r; }});
/* chain: a pile of n everys that chains has n + 1 terms; all but the two ends are middle terms and vanish */
nl('2·logic3.middles',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a pile of '+nm+' every-sentences chains into one conclusion, each middle term met once as a then-part and once as an if-part; give how many middle terms vanish',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=12?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['every line is taken to lose one term',Q(n)],['every term is counted, the two ends too',Q(n+1)],['each middle term is counted twice, once for each line it is in',Q(2*(n-1))]]; },
  ln:(x,p,r)=>qs(x)+' lines link '+qs(x)+' + 1 terms; less the two ends: '+qs(x)+' + 1 − 2 = '+r});
/* region: a table of chains has an entry for each relation a to b with each relation b to c */
nl('2·logic3.table',{cite:'the region technique',mk:()=>({}),
  say:(p,x,nm)=>'regions may stand in any one of '+nm+' relations; a table of chains has one entry for each relation of a to b with each relation of b to c; give how many entries it has',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(n*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the two clues are added, not paired',Q(2*n)],['one entry is given to each relation',Q(n)],['a relation is chosen for a to c as well, as if it were a third clue',Q(n*n*n)]]; },
  ln:(x,p,r)=>'one entry for each pair: '+qs(x)+' × '+qs(x)+' = '+r});
sd('2·logic3.counts','2·logic3','pieces, kinds, lines and relations',()=>pick([3,4,4,5,6,8,8]));
