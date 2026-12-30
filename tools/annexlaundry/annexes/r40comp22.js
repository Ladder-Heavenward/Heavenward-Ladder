/* 40·comp22 Which Rule Wins on a Document Tree? (data and databases, rung 40). Techniques: path, fire-rule, shape-grammar, weight,
   crossing.
   No amount with a unit on the page (the minutes on a recipe step are a label, not worked with), so no stations and no sources:
   number links on the counts the page works with. Numbers from the page: "//step" picks every step at any depth, "/book/recipe[2]/step"
   the steps of one recipe; a book holds a title, one or more authors, perhaps a year; weights are triples (ids, classes, element names)
   compared from the first count, so one class beats any number of names, and a tie goes to the later rule; a sentence crossing a line
   end is cut into pieces, or marked by posts at its start and end. Counts of recipes, steps, authors, names and lines are cases.
   No link: the fire-rule technique picks the narrower of two patterns, a choice between patterns, not a count. */
//@nl
const W_r40comp22=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* path: //step reaches every depth, so it picks every step of every recipe */
nl('40·comp22.path',{cite:'the path technique',mk:()=>({s:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a recipe book holds '+nm+' recipes, each with '+p.s+' steps as children of the recipe; give how many nodes the path //step picks out',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp22(Q(n*p.s),[['“//” is read as one step down, so only the steps of one recipe are counted, as /book/recipe[2]/step would pick',p.s],['one step is counted for each recipe',n],['the recipes and steps are added',n+p.s]]):[]; },
  ln:(x,p,r)=>'every step at any depth: '+qs(x)+' recipes × '+p.s+' = '+r});
/* shape-grammar: book: title, author+, year? with one to n authors allows 2n lists of child names */
nl('40·comp22.lists',{cite:'the shape-grammar technique',mk:()=>({}),
  say:(p,x,nm)=>'a catalogue’s grammar lets a book entry hold a title, then one to '+nm+' authors, then perhaps a year, in that order and nothing else; give how many different lists of child names fit',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp22(Q(2*n),[['the year that may be left out is forgotten',n],['an entry with no author is let in',2*n+2],['the year is counted as one more list, not a choice for every list',n+1]]):[]; },
  ln:(x,p,r)=>'author counts 1 to '+qs(x)+', each with or without a year: 2 × '+qs(x)+' = '+r});
/* weight: triples compared from the first count; the fewest classes a rule with n names needs to beat (0, c, a), a tie going to the other */
nl('40·comp22.weight',{cite:'the weight technique',mk:()=>pick([{c:1,a:1},{c:1,a:2},{c:2,a:1},{c:1,a:3},{c:2,a:2},{c:3,a:1}]),
  say:(p,x,nm)=>'one style rule fits an element with weight (0, '+p.c+', '+p.a+'); a second rule, with no id, holds '+nm+' element names, and a tie would go to the first; give the fewest classes the second needs to win',
  f:(x,p)=>{ const n=wh(x); return n&&n<=40?Q(n>p.a?p.c:p.c+1):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const r=n>p.a?p.c:p.c+1; return W_r40comp22(Q(r),[[n>p.a?'the extra names are taken to count for nothing, so one more class is added':'the names are taken to settle the tie, though there are not more of them',n>p.a?p.c+1:p.c],['the counts are added up, as if they were digits of one number',p.c+p.a-n+1],['each class is taken to be worth one element name',p.c+p.a],['the names are taken to need a class each',n],['two more classes are taken, one to tie and one to win',p.c+2]]); },
  ln:(x,p,r)=>'(0, k, '+qs(x)+') against (0, '+p.c+', '+p.a+'): the classes decide first'+(wh(x)>p.a?', and '+qs(x)+' names beat '+p.a+' on a tie of classes':', and '+qs(x)+' names cannot break a tie of classes')+', so k = '+r});
/* crossing: a sentence across n line ends is cut into n + 1 pieces */
nl('40·comp22.pieces',{cite:'the crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'a sentence of a poem starts partway through one verse line and runs over '+nm+' line ends; it is cut into pieces at each crossing, the pieces labelled to be joined again; give the pieces',
  f:x=>{ const n=wh(x); return n&&n<=200?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp22(Q(n+1),[['the crossings are counted as the pieces',n],['each crossing is taken to make two new pieces',2*n],['the lines are counted with one more at each end',n+2]]):[]; },
  ln:(x,p,r)=>qs(x)+' cuts make '+qs(x)+' + 1 = '+r});
/* crossing: posts, an empty mark at each start and each end of every sentence */
nl('40·comp22.posts',{cite:'the crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'the verse lines of a poem are kept as the tree and its '+nm+' sentences are marked by posts, one empty mark at each sentence’s start and one at its end; give the posts',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp22(Q(2*n),[['one post is taken for each sentence',n],['the end of one sentence and the start of the next are taken as one post',n+1],['the posts are taken to wrap the sentence as a mark does, and each is counted with its closing mark',4*n]]):[]; },
  ln:(x,p,r)=>'a start and an end each: 2 × '+qs(x)+' = '+r});
sd('40·comp22.counts','40·comp22','counts of recipes, authors, names and sentences',()=>pick([pick([2,3,4,5,6]),pick([1,2,3,4,5,8,12]),pick([2,3,5,10,20])]));
