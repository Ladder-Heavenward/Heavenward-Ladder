/* 41·comp4 What Else Can Grammars and Small Machines Recognise? (theory of computing). Techniques: tidy-form, triangle, forked-stack,
   letter-count, endless-run, tree-machine. No amount with a unit on the page, so no stations and no sources: number links on the
   counts the page works with. Numbers only from the page: a sentence of n letters has a tree of 2n − 1 rules; the triangle's pieces,
   each with fewer than n cuts, about n³ steps; nodes at most states times places; gaps 3, 5, 7 between squares; the pair machine;
   a tree of ands and ors read from the leaves up. All techniques linked. */
//@nl
const W_r41comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tidy-form: n letter rules and n − 1 splitting rules */
nl('41·comp4.tree',{cite:'the tidy-form technique',mk:()=>({}),
  say:(p,x,nm)=>'a grammar in tidy form, each rule two placeholders or one letter, makes a sentence of '+nm+' letters; give how many rules its tree uses',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r41comp4(Q(2*n-1),[['only the splitting rules are counted',n-1],['only the letter rules are counted',n],['the splitting rules are taken as one for each letter',2*n],['the start placeholder is counted as one more rule',2*n]]); },
  ln:(x,p,r)=>qs(x)+' letter rules + ('+qs(x)+' − 1) splitting rules = '+r});
/* triangle: one cell for each piece of the string */
nl('41·comp4.cells',{cite:'the triangle technique',mk:()=>({}),
  say:(p,x,nm)=>'the triangle for a string of '+nm+' letters has one cell for each piece, from single letters up to the whole; give how many cells it has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r41comp4(Q(n*(n+1)/2),[['the pieces are taken as a full square',n*n],['the single letters are left out',n*(n-1)/2],['one cell is given to each letter only',n],['the square is halved but the diagonal forgotten',n*n%2===0?n*n/2:null]]); },
  ln:(x,p,r)=>qs(x)+' + ('+qs(x)+' − 1) + … + 1 = '+qs(x)+' × '+(wh(x)+1)+' ÷ 2 = '+r});
/* triangle: the cuts tried over the whole triangle, sum of (n − L + 1)(L − 1) = (n³ − n) ÷ 6 */
nl('41·comp4.cuts',{cite:'the triangle technique',mk:()=>({}),
  say:(p,x,nm)=>'filling the triangle for a string of '+nm+' letters tries every cut of every piece into two shorter parts; give how many cuts it tries in all, before the rules are counted',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=18?Q((n*n*n-n)/6):null; },
  w:x=>{ const n=wh(x); return W_r41comp4(Q((n*n*n-n)/6),[['the rough count n³ is taken as exact',n*n*n],['each piece is given one cut',n*(n-1)/2],['every piece is given n − 1 cuts',n*(n+1)/2*(n-1)],['the cuts of the whole string alone are counted',n-1]]); },
  ln:(x,p,r)=>'the sum over piece lengths L of (n − L + 1)(L − 1) = ('+qs(x)+'³ − '+qs(x)+') ÷ 6 = '+r});
/* forked-stack: each node fixed by a state and a place, places 0 to n */
nl('41·comp4.nodes',{cite:'the forked-stack technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a forked-stack reader with '+p.s+' states reads a string of '+nm+' letters, with a place before each letter and one after the last; give the most nodes its graph of stacks can hold',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&p.s*(n+1)<=999?Q(p.s*(n+1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp4(Q(p.s*(n+1)),[['the places are counted as the letters',p.s*n],['the stacks are taken to double at each letter',n<=9?Math.pow(2,n):null],['states and places are added, not multiplied',p.s+n+1],['every state is given every letter twice',2*p.s*n]]); },
  ln:(x,p,r)=>p.s+' states × ('+qs(x)+' + 1) places = '+r});
/* letter-count: the gap after the square m² to the next is 2m + 1 */
nl('41·comp4.gap',{cite:'the letter-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the lengths of a set of one-letter strings are the squares, and one member has length '+nm+'; give the gap to the next length in the set',
  f:x=>{ const n=wh(x); if(n===null||n<1) return null; const m=Math.round(Math.sqrt(n)); return m*m===n&&m<=400?Q(2*m+1):null; },
  w:x=>{ const n=wh(x), m=Math.round(Math.sqrt(n)); return W_r41comp4(Q(2*m+1),[['the gap to the square before is given',2*m-1],['the root is doubled but the 1 forgotten',2*m],['the gaps are taken to stay the same as the first, 3',3],['the next root is given, not the gap',m+1]]); },
  ln:(x,p,r)=>{ const m=Math.round(Math.sqrt(wh(x))); return '('+m+' + 1)² − '+m+'² = 2 × '+m+' + 1 = '+r; }});
/* endless-run: the pair machine has a state for each pair of states */
nl('41·comp4.pair',{cite:'the endless-run technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a controller with '+nm+' states is run beside a guessing machine of '+p.k+' states for the denial of its rule, as pairs; give the most states the pair machine has',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&p.k*n<=999?Q(p.k*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp4(Q(p.k*n),[['the states are added, not paired',n+p.k],['the guessing machine is taken as one more state',n+1],['the guesses are removed by sets of states first',n<=8?n*Math.pow(2,p.k):null],['the controller alone is counted',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* tree-machine: a tree of ands and ors of two children has one node fewer than leaves */
nl('41·comp4.rows',{cite:'the tree-machine technique',mk:()=>({}),
  say:(p,x,nm)=>'a condition held as a tree has '+nm+' leaves, true or false, and every node is an and or an or of two children; a tree machine reads one table row at each node: give how many rows it reads',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=900?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r41comp4(Q(n-1),[['a row is read at each leaf too',2*n-1],['a row is read at each leaf instead',n],['the nodes are taken as half the leaves',n%2===0?n/2:null],['each node is taken to read a row for each child',2*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+' leaves joined two at a time: '+qs(x)+' − 1 = '+r});
sd('41·comp4.counts','41·comp4','counts of letters, leaves and states',()=>pick([pick([2,3,4,5,6,7,8,9,10,12]),pick([4,9,16,25,36,49,64,81,100])]));
