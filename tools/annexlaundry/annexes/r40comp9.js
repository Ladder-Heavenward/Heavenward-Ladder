/* 40·comp9 How Does a Compiler Read a Program? (computing). Techniques: notation, word-cutting, routine-per-rule, shift-reduce, rank,
   two-tree, ordered-choice, layout, hung-value, name-table, binding. No amount with a unit on the page, so number links only, on the
   counts the page works with: words cut from a line (total = price*12 + tax is seven), shifts and reduces for a sum (2 → term → sum:
   one shift, two reduces), routine calls for brackets, back-written sums worked on a pile (2 3 4 × + = 14), close brackets from a pile
   of columns (0 4 then 0: one close), tables looked through on a pile of name tables.
   No link: notation, two-tree, ordered-choice and binding decide which strings, trees or declarations are meant, not amounts
   (the two-tree count for one else among n ifs is n itself, a link that returns its input). */
//@nl
const W_r40comp9=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* word-cutting: a line "name = name + name + … + name" with n names on the right cuts into 2n + 1 words */
nl('40·comp9.words',{cite:'the word-cutting technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule sets one name equal to a sum of '+nm+' names joined by plus signs, with spaces between; give how many words the compiler cuts it into',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp9(Q(2*n+1),[['the name set and its = are forgotten',2*n-1],['only the names are counted',n+1],['the spaces are counted as words too',4*n],['the = is forgotten',2*n]]):[]; },
  ln:(x,p,r)=>'1 name + 1 sign + '+qs(x)+' names + '+(wh(x)-1)+' plus signs = '+r});
/* routine-per-rule: a number inside k pairs of brackets: term, then sum and term again for each pair, 2k + 2 routine calls */
nl('40·comp9.calls',{cite:'the routine-per-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a top-down reader of sums, one routine for sum and one for term, reads a single number inside '+nm+' pairs of brackets, starting with the routine for sum; give how many routine calls it makes',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=200?Q(2*k+2):null; },
  w:x=>{ const k=wh(x); return k?W_r40comp9(Q(2*k+2),[['one call is counted for each pair of brackets and one for the number',k+1],['the first call, to sum, is left out',2*k+1],['each bracket is taken to need its own call',4*k+2]]):[]; },
  ln:(x,p,r)=>'sum and term at the top, then sum and term for each of '+qs(x)+' pairs: 2 + 2 · '+qs(x)+' = '+r});
/* shift-reduce: a sum of n numbers by sum ::= sum + term | term, term ::= num: shift every word, reduce twice for each number */
nl('40·comp9.reduce',{cite:'the shift-reduce technique',mk:()=>({}),
  say:(p,x,nm)=>'a leaf-up reader reads a sum of '+nm+' numbers joined by plus signs, by the rules sum ::= sum + term or term, and term ::= number; give how many reduces it makes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp9(Q(2*n),[['the shifts are counted instead',2*n-1],['one reduce is counted for each number',n],['every move is counted, shifts and reduces',4*n-1]]):[]; },
  ln:(x,p,r)=>'each number to term, and the first term and every sum + term to sum: '+qs(x)+' + '+qs(x)+' = '+r});
/* rank: a back-written sum n b c × + is worked on a pile as n + b · c */
nl('40·comp9.back',{cite:'the rank technique',mk:()=>({b:pick([2,3,4,5]),c:pick([2,3,4,6])}),
  say:(p,x,nm)=>'the back-written sum '+nm+' '+p.b+' '+p.c+' × + is worked on a pile, each sign taking the top two numbers; give its value',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=900?Q(n+p.b*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp9(Q(n+p.b*p.c),[['the signs are worked left to right as an ordinary sum',(n+p.b)*p.c],['the × is put between the first two numbers',n*p.b+p.c],['both signs are read as +',n+p.b+p.c],['the first number is dropped from the pile',p.b*p.c]]):[]; },
  ln:(x,p,r)=>p.b+' '+p.c+' × gives '+(p.b*p.c)+', then '+qs(x)+' '+(p.b*p.c)+' + = '+r});
/* rank: a back-written sum n b + c × is worked as (n + b) · c */
nl('40·comp9.back2',{cite:'the rank technique',mk:()=>({b:pick([1,2,3,5]),c:pick([2,3,4])}),
  say:(p,x,nm)=>'the back-written sum '+nm+' '+p.b+' + '+p.c+' × is worked on a pile, each sign taking the top two numbers; give its value',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&(n+p.b)*p.c<=999?Q((n+p.b)*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp9(Q((n+p.b)*p.c),[['× is worked first, as its rank would say in an ordinary sum',n+p.b*p.c],['the last number is added, not multiplied',n+p.b+p.c],['only the top number is multiplied',n*p.c+p.b]]):[]; },
  ln:(x,p,r)=>qs(x)+' '+p.b+' + gives '+(wh(x)+p.b)+', then '+(wh(x)+p.b)+' '+p.c+' × = '+r});
/* layout: the pile holds column 0 and n more, each 4 to the right of the last; a line at column 4c closes the n − c blocks right of it */
nl('40·comp9.close',{cite:'the layout technique',mk:()=>({c:pick([1,2,3])}),
  say:(p,x,nm)=>'a pile of column numbers holds column 0 and '+nm+' more above it, each 4 to the right of the one below, and the next line starts at column '+(4*p.c)+'; give how many close brackets are handed on',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n<=200?Q(n-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp9(Q(n-p.c),[['the column the line stops at is closed too',n-p.c+1],['the columns are counted, not the blocks',4*(n-p.c)],['every block is closed back to column 0',n],['the block the line lands in is left open too',n-p.c-1]]):[]; },
  ln:(x,p,r)=>'pop the columns right of '+(4*p.c)+': '+qs(x)+' − '+p.c+' = '+r});
/* hung-value: a value flowing up a sum node, v = v₁ + v₂, the left part already a sum of k numbers of one value */
nl('40·comp9.up',{cite:'the hung-value technique',mk:()=>({k:pick([2,3,4,5]),t:pick([1,2,3,5,10])}),
  say:(p,x,nm)=>'a sum node’s left part is a sum of '+p.k+' leaves each worth '+nm+', and its right part is a leaf worth '+p.t+'; values flow up from the parts: give the value at the node',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&p.k*n+p.t<=999?Q(p.k*n+p.t):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp9(Q(p.k*n+p.t),[['the left part is taken as one leaf',n+p.t],['the value is handed down from the node, not up',n],['the right part is counted as one more leaf of the left part',(p.k+1)*n]]):[]; },
  ln:(x,p,r)=>p.k+' · '+qs(x)+' + '+p.t+' = '+r});
/* name-table: a use is looked up from the top table down; a name declared only in the block d levels below the top is found after d + 1 looks */
nl('40·comp9.looks',{cite:'the name-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a name is used in a block nested inside '+nm+' others, and it is declared only in the outermost; give how many tables on the pile are looked in before it is found, counting the one it is found in',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=50?Q(d+1):null; },
  w:x=>{ const d=wh(x); return d?W_r40comp9(Q(d+1),[['the table it is found in is not counted',d],['only the top table is looked in',1],['the tables are looked in from the bottom',2]]):[]; },
  ln:(x,p,r)=>'the top table and '+qs(x)+' below it: '+r});
sd('40·comp9.counts','40·comp9','counts of words, numbers and blocks',()=>pick([pick([1,2,3,4,5]),pick([2,3,6,7,9]),pick([8,12,16,20])]));
