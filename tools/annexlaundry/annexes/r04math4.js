/* 4·math4 How Do You Solve a Puzzle You Have Never Seen? (puzzles, rung 4: whole numbers only). Techniques: goal-first, fresh-look,
   unstated-rule, grid-rule, build-count. Numbers only from the page: red and green each leave and return, at least two moves each,
   four in all; jugs 21, 127, 3 → 100 = 127 − 21 − 3 − 3; 23, 49, 3 and 28, 76, 3 (A less C); every jug holds a multiple of the gcd
   of the jug sizes (4 and 6 make only multiples of 2); sixteen beads in four joins, 2³ < 15 ≤ 2⁴, 15 = 1111 in twos, six joins by
   doubling and adding. No units on the page (the jugs' sizes are given bare): number links only.
   No link: the unstated-rule technique strikes rules one added (nothing to count), and the grid-rule technique reads figures by
   rows and columns, its ⊕ working on strokes, not amounts. */
//@nl
const W_r04math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* goal-first: each piece that must leave its place and come back costs at least two moves */
nl('4·math4.goal',{cite:'the goal-first technique',mk:()=>({}),
  say:(p,x,nm)=>'working back from the goal on a board of pegs shows that '+nm+' balls must each leave their peg and come back to it; give the fewest moves any plan can take',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r04math4(2*n,[['each ball is put straight where it goes, one move each',n],['the leaving is counted but one return is shared',2*n-1],['the moves are counted for the balls together, two in all',2],['one move more than the balls is taken',n+1],['each ball is taken to need four moves',4*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
/* fresh-look: the old recipe, fill B, pour off A once and C twice */
nl('4·math4.recipe',{cite:'the fresh-look technique',mk:()=>pick([{a:21,c:3},{a:23,c:3},{a:28,c:3},{a:9,c:4},{a:14,c:5}]),
  say:(p,x,nm)=>'three jugs hold '+p.a+', '+nm+' and '+p.c+' measures; the recipe that worked before fills the '+nm+' jug and pours off the '+p.a+' jug once and the '+p.c+' jug twice: give the amount the recipe leaves',
  f:(x,p)=>{ const b=wh(x); return b!==null&&b>p.a+2*p.c&&b<=999?Q(b-p.a-2*p.c):null; },
  w:(x,p)=>{ const b=wh(x); return W_r04math4(b-p.a-2*p.c,[['the small jug is poured off once, not twice',b-p.a-p.c],['the small jug is left out',b-p.a],['the shorter recipe, the first jug less the small one, is given',p.a-p.c],['the big jug is given, nothing poured off',b],['the small jug is poured off three times',b-p.a-3*p.c]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.a+' − '+p.c+' − '+p.c+' = '+r});
/* fresh-look: every jug always holds a multiple of the gcd of the jug sizes */
nl('4·math4.gcd',{cite:'the fresh-look technique',mk:()=>({m:pick([4,6,9,12,15,21,27])}),
  say:(p,x,nm)=>'two jugs hold '+nm+' and '+p.m+' measures, and every fill, empty and pour leaves each jug holding a multiple of their gcd; give the least amount above 0 any jug can ever hold',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>999||n===p.m||p.m%n===0) return null; const g=(a,b)=>b?g(b,a%b):a; return Q(g(n,p.m)); },
  w:(x,p)=>{ const n=wh(x), g=(a,b)=>b?g(b,a%b):a; return W_r04math4(g(n,p.m),[['the difference of the jugs is taken',Math.abs(n-p.m)],['the smaller jug is taken',Math.min(n,p.m)],['any amount is taken to be reachable',1],['the jugs are added',n+p.m],['the larger jug is taken',Math.max(n,p.m)],['the jugs are multiplied',n*p.m]]); },
  ln:(x,p,r)=>'gcd of '+qs(x)+' and '+p.m+' = '+r});
/* build-count: at least the doublings that reach n */
nl('4·math4.floor',{cite:'the build-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of '+nm+' alike beads is built by joins, each join fixing two pieces end to end and any piece made used again; each join at most doubles the longest piece: give the fewest joins this count allows',
  f:x=>{ const n=wh(x); if(n===null||n<5||n>999) return null; let k=0; while(Math.pow(2,k)<n) k++; return Q(k); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<n) k++; return W_r04math4(k,[['the beads are joined one at a time',n-1],['the doublings that stay below the count are counted, one short',k-1],['one join is counted for each bead',n],['the joins are taken as half the beads',n%2?null:n/2],['one doubling past the count is taken',k+1]]); },
  ln:(x,p,r)=>{ const n=wh(x); let k=0; while(Math.pow(2,k)<n) k++; return '2 to the power '+(k-1)+' = '+Math.pow(2,k-1)+' < '+n+' ≤ 2 to the power '+k+' = '+Math.pow(2,k)+': '+r; }});
/* build-count: at most what the numeral in twos gives, a double for each digit after the first and an add for each later 1 */
nl('4·math4.twos',{cite:'the build-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of '+nm+' alike beads is built by doubling and adding one, read off the count in twos: one join to double for each digit after the first, and one to add for each 1 after the first; give the joins this way takes',
  f:x=>{ const n=wh(x); if(n===null||n<5||n>999) return null; const b=n.toString(2); return Q(b.length-1+b.split('').filter(c=>c==='1').length-1); },
  w:x=>{ const n=wh(x), b=n.toString(2), d=b.length-1, o=b.split('').filter(c=>c==='1').length-1; return W_r04math4(d+o,[['the first 1 is counted as an add too',d+o+1],['only the doubles are counted',d],['the digits in twos are counted, not the joins',b.length],['the beads are joined one at a time',n-1],['the first 1 is counted as both a double and an add',d+o+2],['the beads are counted, not the joins',n]]); },
  ln:(x,p,r)=>{ const b=wh(x).toString(2); return qs(x)+' in twos is '+b+': '+(b.length-1)+' doubles + '+(b.split('').filter(c=>c==='1').length-1)+' adds = '+r; }});
sd('4·math4.counts','4·math4','beads, balls and jug sizes',()=>pick([pick([15,16,12,31,100]),pick([127,49,76,10]),pick([2,3,4])]));
