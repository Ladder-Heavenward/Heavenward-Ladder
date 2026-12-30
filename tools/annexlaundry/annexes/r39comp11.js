/* 39·comp11 How Does Remembering Answers Solve Big Problems? (computing, rung 39). Techniques: capacity-table, run-end, subset-table,
   turned-table, range-table, seam, break-table, pattern-score, even-colour.
   Numbers from the page: a table of (n + 1)(C + 1) cells against 2ⁿ sets; 8 books with a longest rising run of 4 leave 4 to move;
   2ⁿ · n cells and (n − 1)! orders; two eggs and d drops reach 1 + 2 + … + d floors; a tree's cost is the sum of how often each key is
   asked for times its depth (5, 1, 4: 16 against 19); grids p by q and q by r cost pqr; about three looks a dot; badness the spare
   room squared; 3 spare letters over 9 gaps less a 1 % stretch of 60 letters. Other sizes and weights are cases, said as cases.
   No stations: every amount here is a count, a score or a cost in looks; the rucksack's kilograms are only the table's columns.
   No link: the pattern-score technique works on letters and the parity of digits in gaps, not on an amount. */
//@nl
const W_r39comp11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r39comp11=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* capacity-table: (n + 1)(C + 1) cells */
nl('39·comp11.cells',{cite:'the capacity-table technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a bag takes '+nm+' kg, weighed in whole kilograms, and '+p.n+' things may go in; give the cells of the table over things and capacities, counting the row for no things and the column for 0 kg',
  f:(x,p)=>{ const C=wh(x); return C&&C>=2&&(p.n+1)*(C+1)<=999?Q((p.n+1)*(C+1)):null; },
  w:(x,p)=>{ const C=wh(x); return C?W_r39comp11(Q((p.n+1)*(C+1)),[['the empty row and the 0 kg column are left out',p.n*C],['every set of the things is counted',Math.pow(2,p.n)],['two looks a cell are counted as cells',2*(p.n+1)*(C+1)]]):[]; },
  ln:(x,p,r)=>'('+p.n+' + 1)('+qs(x)+' + 1) = '+r});
/* run-end: the items outside a longest rising run are the fewest to move */
nl('39·comp11.move',{cite:'the run-end technique',mk:()=>({L:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a shelf holds '+nm+' books in a jumbled order, and the longest rising run among them is '+p.L+' books long; give the fewest books that must be taken out and slid back to put the shelf in order',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.L&&n<=200?Q(n-p.L):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp11(Q(n-p.L),[['the run itself is moved',p.L],['one book of the run is moved too',n-p.L+1],['every book but one is moved',n-1]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.L+' = '+r});
/* subset-table: 2ⁿ sets by n ends */
nl('39·comp11.subset',{cite:'the subset-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a round trip calls at '+nm+' stops, and a table holds the shortest drive for each set of stops, written as a row of bits, and each stop it ends at; give its cells, 2ⁿ · n',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(Math.pow(2,n)*n):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp11(Q(Math.pow(2,n)*n),[['the ends are left out',Math.pow(2,n)],['the looks for each cell are counted as cells',Math.pow(2,n)*n*n],['every order of the stops is counted',FA_r39comp11(n)]]):[]; },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' · '+qs(x)+' = '+r});
/* subset-table: trying every order after the first, (n − 1)! */
nl('39·comp11.orders',{cite:'the subset-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a van leaves its depot, calls at '+nm+' shops and comes back; give how many orders trying every order of the shops after the first means, (n − 1)!',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=7?Q(FA_r39comp11(n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp11(Q(FA_r39comp11(n-1)),[['the first shop is not fixed',FA_r39comp11(n)],['the sets of shops are counted',Math.pow(2,n)],['the orders are taken as n²',n*n]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1)! = '+r});
/* turned-table: with two eggs, d drops reach R(2, d) = d(d + 1)/2 floors */
nl('39·comp11.reach',{cite:'the turned-table technique',mk:()=>({}),
  say:(p,x,nm)=>'two eggs and '+nm+' drops are allowed; the turned table fills R(2, d) = R(1, d − 1) + 1 + R(2, d − 1) with R(1, d) = d; give the most floors that surely find the breaking floor',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=44?Q(d*(d+1)/2):null; },
  w:x=>{ const d=wh(x); return d?W_r39comp11(Q(d*(d+1)/2),[['one egg is taken, one floor a drop',d],['the doubled sum is not halved',d*(d+1)],['the sum stops one short',d*(d-1)/2],['the drops are squared',d*d]]):[]; },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+r});
/* turned-table: the fewest drops for f floors, the first d with d(d + 1)/2 ≥ f */
nl('39·comp11.drops',{cite:'the turned-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a tower has '+nm+' floors and two eggs are allowed; stop at the first count of drops whose reach, 1 + 2 + … + d, covers the tower, and give it',
  f:x=>{ const f=wh(x); if(!f||f<3||f>990) return null; let d=0; while(d*(d+1)/2<f) d++; return Q(d); },
  w:x=>{ const f=wh(x); if(!f) return []; let d=0; while(d*(d+1)/2<f) d++; let h=0; while(Math.pow(2,h)<f+1) h++; return W_r39comp11(Q(d),[['one egg is used, a floor at a time',f],['halving is taken, as with eggs to spare',h],['the first count is passed by one',d+1],['the count before the tower is covered is given',d-1]]); },
  ln:(x,p,r)=>'the first d with d(d + 1)/2 ≥ '+qs(x)+' is '+r});
/* range-table: the cheapest search tree of three keys asked for a, b and c times */
const E2_r39comp11=(u,v)=>u+v+Math.min(u,v);
nl('39·comp11.tree',{cite:'the range-table technique',mk:()=>pick([{b:1,c:4},{b:2,c:3},{b:1,c:1},{b:3,c:5},{b:2,c:6}]),
  say:(p,x,nm)=>'three keys in order are asked for '+nm+', '+p.b+' and '+p.c+' times in every batch of looks, a look costing one comparison a level; give the cost of the cheapest search tree, by the range table',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>200) return null; return Q(a+p.b+p.c+Math.min(E2_r39comp11(p.b,p.c),a+p.c,E2_r39comp11(a,p.b))); },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const r=a+p.b+p.c+Math.min(E2_r39comp11(p.b,p.c),a+p.c,E2_r39comp11(a,p.b)); return W_r39comp11(Q(r),[['the balanced tree, middle key on top, is taken',p.b+2*a+2*p.c],['the range’s weight is left off',r-(a+p.b+p.c)],['every key is put on the top level',a+p.b+p.c],['the dearest top key is taken',a+p.b+p.c+Math.max(E2_r39comp11(p.b,p.c),a+p.c,E2_r39comp11(a,p.b))]]); },
  ln:(x,p,r)=>{ const a=wh(x); return 'W + min(E(2,3), E(1) + E(3), E(1,2)) = '+(a+p.b+p.c)+' + min('+E2_r39comp11(p.b,p.c)+', '+(a+p.c)+', '+E2_r39comp11(a,p.b)+') = '+r; }});
/* range-table: grids p by q and q by r cost pqr multiplications */
nl('39·comp11.chain',{cite:'the range-table technique',mk:()=>pick([{a:2,c:3},{a:3,c:4},{a:2,c:5},{a:4,c:5},{a:1,c:6}]),
  say:(p,x,nm)=>'a grid '+p.a+' by '+nm+' is multiplied by a grid '+nm+' by '+p.c+'; give the multiplications it costs',
  f:(x,p)=>{ const q=wh(x); return q&&q>=2&&p.a*q*p.c<=999?Q(p.a*q*p.c):null; },
  w:(x,p)=>{ const q=wh(x); return q?W_r39comp11(Q(p.a*q*p.c),[['the sizes are added',p.a+q+p.c],['the shared size is left out',p.a*p.c],['the shared size is counted twice',p.a*q*q*p.c]]):[]; },
  ln:(x,p,r)=>p.a+' · '+qs(x)+' · '+p.c+' = '+r});
/* seam: about three looks a dot */
nl('39·comp11.seam',{cite:'the seam technique',mk:()=>({c:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a picture '+nm+' rows tall and '+p.c+' dots wide has its least-total table filled row by row, each dot looking at up to three dots above it; give the looks, about three a dot',
  f:(x,p)=>{ const r=wh(x); return r&&r>=2&&3*r*p.c<=999?Q(3*r*p.c):null; },
  w:(x,p)=>{ const r=wh(x); return r?W_r39comp11(Q(3*r*p.c),[['one look a dot is counted',r*p.c],['three looks a row are counted',3*r],['every dot of the row above is looked at',r*p.c*p.c]]):[]; },
  ln:(x,p,r)=>'3 · '+qs(x)+' · '+p.c+' = '+r});
/* break-table: a line's badness is its spare room squared */
nl('39·comp11.bad',{cite:'the break-table technique',mk:()=>pick([{W:6,g:1},{W:10,g:2},{W:12,g:2},{W:20,g:3},{W:30,g:4}]),
  say:(p,x,nm)=>'a column '+p.W+' letters wide sets a line of words holding '+nm+' letters with '+p.g+' space'+(p.g===1?'':'s')+' between them; give the line’s badness, its spare room squared',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.g<p.W?Q((p.W-n-p.g)*(p.W-n-p.g)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp11(Q((p.W-n-p.g)*(p.W-n-p.g)),[['the spare room is not squared',p.W-n-p.g],['the spaces are forgotten',(p.W-n)*(p.W-n)],['the letters set are squared, not the room left',n*n]]):[]; },
  ln:(x,p,r)=>'('+p.W+' − '+qs(x)+' − '+p.g+')² = '+r});
/* even-colour: the spare room left after the letters stretch, shared over the gaps */
nl('39·comp11.even',{cite:'the even-colour technique',mk:()=>pick([{L:60,s:'3/5',g:2},{L:50,s:'1/2',g:3},{L:50,s:'1/2',g:5},{L:100,s:'1',g:4},{L:100,s:'1',g:6}]),
  say:(p,x,nm)=>'a justified line of '+p.L+' letters has '+nm+' letters of spare room over '+p.g+' gaps, and its letters are stretched 1 %, taking up '+p.s+' of a letter; give how much each gap widens, in letters',
  f:(x,p)=>{ const r=qsub(x,Q(p.L,100)); return x.p>0&&r.p>0?qd(r,Q(p.g)):null; },
  w:(x,p)=>{ const r=qsub(x,Q(p.L,100)); return r.p>0?W_r39comp11(qd(r,Q(p.g)),[['the letters are not stretched, so the spaces take it all',qd(x,Q(p.g))],['the stretch is added to the spare room',qd(qa(x,Q(p.L,100)),Q(p.g))],['the room is not shared over the gaps',r]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.s+') ÷ '+p.g+' = '+r});
sd('39·comp11.counts','39·comp11','sizes, counts and weights',()=>pick([pick([2,3,4,5,6,7]),pick([3,4,5,6,7]),pick([8,10,12,15,20]),pick([1,2,3,4,5])]));
