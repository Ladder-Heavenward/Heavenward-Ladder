/* 4·math6 How Many Ways Can Sweets Be Shared Out? (combinatorics, rung 4: whole numbers, powers and factorials as the page uses them).
   Techniques: bar-row, twelve-cell, grid, coin-table, round-table, circle, ruler, menu, numbering-plan.
   Numbers only from the page: 7 toffees, 3 children, 9 choose 2 = 36; one each first, 6 choose 2 = 15; 3 parcels, 4 lockers: 64, 24, 20;
   4 east 3 north, 35 routes; 1p, 2p, 5p, 10 pence in 10 ways; five round a table, 4! = 24; six players, five evenings; 4 marks, 6 pairs;
   11 choices at 16 places, 2 at 6 places; area codes 8 · 10 · 10 = 800. No amount with a unit: number links only.
   All techniques linked. */
//@nl
const W_r04math6=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>99999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const C_r04math6=(n,k)=>{ if(k<0||n<k) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
const F_r04math6=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const B_r04math6=b=>b+(b===1?' bar':' bars');
/* bar-row: n alike things among k boxes, any may be empty: choose the k − 1 bar places among n + k − 1 */
nl('4·math6.bars',{cite:'the bar-row technique',mk:()=>({k:pick([2,3,3,4])}),
  say:(p,x,nm)=>'toffees, all alike and '+nm+' of them, are shared among '+p.k+' children, and a child may get none; give how many sharings there are, by counting bar rows',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=40&&C_r04math6(n+p.k-1,p.k-1)<=99999?Q(C_r04math6(n+p.k-1,p.k-1)):null; },
  w:(x,p)=>{ const n=wh(x), k=p.k; return W_r04math6(C_r04math6(n+k-1,k-1),[['the toffees alone are chosen among, as many as there are children, with no bars',C_r04math6(n,k)],['one bar is laid for each child, not one fewer',C_r04math6(n+k,k)],['every child is made to get at least one',C_r04math6(n-1,k-1)],['the bars are left out of the places',C_r04math6(n,k-1)],['the bar places are counted in order',(n+k-1)*(n+k-2)]]); },
  ln:(x,p,r)=>qs(x)+' stars and '+B_r04math6(p.k-1)+' make '+(wh(x)+p.k-1)+' places; choose the '+(p.k-1)+' for the bars: '+r});
/* bar-row: every box at least one: one each first, then a bar row for the rest */
nl('4·math6.each',{cite:'the bar-row technique',mk:()=>({k:pick([2,3,3,4])}),
  say:(p,x,nm)=>'toffees, all alike and '+nm+' of them, are shared among '+p.k+' children, and every child must get at least one; give how many sharings there are',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=40&&C_r04math6(n-1,p.k-1)<=99999?Q(C_r04math6(n-1,p.k-1)):null; },
  w:(x,p)=>{ const n=wh(x), k=p.k; return W_r04math6(C_r04math6(n-1,k-1),[['a child is still let get none',C_r04math6(n+k-1,k-1)],['only one toffee in all is handed out first',C_r04math6(n+k-2,k-1)],['the toffees alone are chosen among, as many as there are children',C_r04math6(n,k)],['one toffee too many is handed out first',C_r04math6(n-2,k-1)]]); },
  ln:(x,p,r)=>'one each leaves '+(wh(x)-p.k)+'; '+(wh(x)-p.k)+' stars and '+B_r04math6(p.k-1)+': choose '+(p.k-1)+' of '+(wh(x)-1)+' places = '+r});
/* twelve-cell: labelled parcels into numbered lockers, any number a locker, or at most one */
nl('4·math6.cells',{cite:'the twelve-cell technique',mk:()=>({n:pick([2,3]),one:pick([0,1])}),
  say:(p,x,nm)=>p.n+' parcels with labels are sorted into '+nm+' numbered lockers, '+(p.one?'at most one parcel a locker':'any number of parcels a locker')+'; give how many sortings there are',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<p.n||k>12) return null; const r=p.one?F_r04math6(k)/F_r04math6(k-p.n):Math.pow(k,p.n); return k>=2?Q(r):null; },
  w:(x,p)=>{ const k=wh(x), n=p.n, fall=F_r04math6(k)/F_r04math6(k-n), pw=Math.pow(k,n);
    return W_r04math6(p.one?fall:pw,p.one?[['a locker is let hold any number',pw],['the parcels are taken as alike, so only the lockers used are chosen',C_r04math6(k,n)],['the lockers are taken to the power of the parcels the wrong way round',Math.pow(n,k)],['the parcels are taken as alike, any number a locker',C_r04math6(k+n-1,n)]]
      :[['the power is turned round, parcels to the lockers',Math.pow(n,k)],['a locker is held to one parcel',fall],['the parcels are taken as alike, so a bar row is counted',C_r04math6(k+n-1,n)],['the lockers are multiplied by the parcels',k*n]]); },
  ln:(x,p,r)=>{ const k=wh(x), n=p.n; if(!p.one) return qs(x)+' to the '+n+' = '+r; const f=[]; for(let i=0;i<n;i++) f.push(k-i); return 'stages: '+f.join(' · ')+' = '+r; }});
/* grid: a blocks east and b blocks north, a + b choose b routes */
nl('4·math6.grid',{cite:'the grid technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a walk crosses a street grid '+nm+' blocks east and '+p.b+(p.b===1?' block':' blocks')+' north, each block east or north; give how many routes there are',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=30&&C_r04math6(a+p.b,p.b)<=99999?Q(C_r04math6(a+p.b,p.b)):null; },
  w:(x,p)=>{ const a=wh(x), b=p.b; return W_r04math6(C_r04math6(a+b,b),[['the routes from west and south are multiplied, not added',a*b],['the blocks are added',a+b],['each block is taken as a free choice of two',Math.pow(2,a+b)],['the corner one block short is read',C_r04math6(a+b-1,b)],['the corner one block further is read',C_r04math6(a+b+1,b)]]); },
  ln:(x,p,r)=>'choose which '+p.b+' of the '+(wh(x)+p.b)+' blocks go north: '+r});
/* coin-table: ways to make an amount from 1p and 2p, or 1p, 2p and 5p, order not counting */
const CT_r04math6=(n,ks)=>{ if(n<0) return 0; const t=Array(n+1).fill(0); t[0]=1; ks.forEach(c=>{ for(let a=c;a<=n;a++) t[a]+=t[a-c]; }); return t[n]; };
nl('4·math6.coins',{cite:'the coin-table technique',mk:()=>({ks:pick([[1,2],[1,2,5],[1,2,5]])}),
  say:(p,x,nm)=>'an amount of '+nm+' pence is made from '+(p.ks.length===2?'1p and 2p coins':'1p, 2p and 5p coins')+', as many of each as wanted and the order not counting; give how many ways there are, filling the table one coin kind at a time',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n<=40?Q(CT_r04math6(n,p.ks)):null; },
  w:(x,p)=>{ const n=wh(x), r=CT_r04math6(n,p.ks); return W_r04math6(r,[p.ks.length===3?['the 5p coin is left out of the table',CT_r04math6(n,[1,2])]:['the 5p coin is let in too',CT_r04math6(n,[1,2,5])],['the newest coin is let be used only once',CT_r04math6(n,p.ks.slice(0,-1))+(n>=p.ks[p.ks.length-1]?CT_r04math6(n-p.ks[p.ks.length-1],p.ks.slice(0,-1)):0)],['one way is counted for each penny',n],['the way with no newest coin is missed',r-1]]); },
  ln:(x,p,r)=>{ const n=wh(x), c=p.ks[p.ks.length-1], a=CT_r04math6(n,p.ks.slice(0,-1)), b=CT_r04math6(n-c,p.ks); return 'without the '+c+'p coin '+a+', with one set aside the ways to make '+(n-c)+': '+b+'; '+a+' + '+b+' = '+r; }});
/* round-table: n round a table, turning changing nothing, (n − 1)! */
nl('4·math6.round',{cite:'the round-table technique',mk:()=>({}),
  say:(p,x,nm)=>'friends, '+nm+' of them, sit round a table, and two seatings are the same when everyone moves round together; give how many seatings there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=8?Q(F_r04math6(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r04math6(F_r04math6(n-1),[['every turn is counted as a new seating, as in a row',F_r04math6(n)],['two seats are fixed, not one',F_r04math6(n-2)],['the friends are multiplied by one fewer',n*(n-1)],['a seating and its mirror are taken as the same too',F_r04math6(n-1)/2]]); },
  ln:(x,p,r)=>'fix one seat, arrange '+(wh(x)-1)+' in a row: '+(wh(x)-1)+'! = '+r});
/* circle: an even count of players meets every pair in one round fewer than the players; an odd count adds an empty place */
nl('4·math6.circle',{cite:'the circle technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' players plans evenings in which everyone plays one game at once, or rests, by fixing one and turning a circle of the rest, so that every pair plays exactly once; give how many evenings it takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(n%2?n:n-1):null; },
  w:x=>{ const n=wh(x), r=n%2?n:n-1; return W_r04math6(r,[n%2?['no empty place is added, as if the count were even',n-1]:['one evening is counted for each player',n],['the games an evening are given',Math.floor((n+1)/2)],['the pairs are counted, not the evenings',n*(n-1)/2],['two evenings are taken for each place round the circle',2*r]]); },
  ln:(x,p,r)=>wh(x)%2?qs(x)+' is odd: add an empty place, '+(wh(x)+1)+' − 1 = '+r:qs(x)+' is even: one fewer than the players, '+qs(x)+' − 1 = '+r});
/* ruler: k marks, k choose 2 pairs, so at most that many distances */
nl('4·math6.ruler',{cite:'the ruler technique',mk:()=>({}),
  say:(p,x,nm)=>'a strip of wood carries '+nm+' marks; give the most different distances between two marks it can show, one for each pair',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=60?Q(k*(k-1)/2):null; },
  w:x=>{ const k=wh(x); return W_r04math6(k*(k-1)/2,[['each pair is counted twice, once from each end',k*(k-1)],['only the distances from the first mark are counted',k-1],['one distance is taken for each mark',k],['the marks are squared',k*k]]); },
  ln:(x,p,r)=>qs(x)+' choose 2 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* menu: m options at each of n places, m to the n */
nl('4·math6.menu',{cite:'the menu technique',mk:()=>({m:pick([2,2,3])}),
  say:(p,x,nm)=>'a thing is built by a choice at each of '+nm+' places, with '+p.m+' options at every place; give how many things can be built',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&Math.pow(p.m,n)<=60000?Q(Math.pow(p.m,n)):null; },
  w:(x,p)=>{ const n=wh(x), m=p.m; return W_r04math6(Math.pow(m,n),[['the options are multiplied by the places, not taken to their power',m*n],['the power is turned round',Math.pow(n,m)],['the options at each place are added',m+n],['one place too few is counted',Math.pow(m,n-1)]]); },
  ln:(x,p,r)=>p.m+' to the '+qs(x)+' = '+r});
/* numbering-plan: a code of d digits whose first digit may not be 0 or 1 */
nl('4·math6.plan',{cite:'the numbering-plan technique',mk:()=>({}),
  say:(p,x,nm)=>'a numbering plan gives codes whose first digit may not be 0 or 1, followed by '+nm+' more digits that may be anything; give how many codes it allows',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=4?Q(8*Math.pow(10,d)):null; },
  w:x=>{ const d=wh(x); return W_r04math6(8*Math.pow(10,d),[['the first digit is let be anything',Math.pow(10,d+1)],['only 0 is kept off the first place',9*Math.pow(10,d)],['every place is held to eight digits',Math.pow(8,d+1)],['the choices at each place are added',8+10*d],['the first digit is left out of the count',Math.pow(10,d)]]); },
  ln:(x,p,r)=>'8'+' · 10'.repeat(wh(x))+' = '+r});
sd('4·math6.counts','4·math6','counts of toffees, players, marks and places',()=>pick([pick([2,3,4,5]),pick([5,6,7,8,9,10]),pick([6,7,10,12,15,20])]));
