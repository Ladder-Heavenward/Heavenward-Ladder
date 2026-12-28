/* 19·math How Do You Map Out a Small Group? (algebra, rung 19). Techniques: middle-member, loop-map, one-per-divisor, part-group-map,
   chain, move-and-turn, ping-pong. No amount with a unit on the page, so no stations and no sources: number links on the counts the
   page works with. Numbers only from the page: k · n² checks for k builders, not n³ (4 · 4 · 4 = 64 against 16); the square card's 8
   moves, one loop of four and four of two; one part-group for each divisor of 12; ten part-groups of the square, sizes dividing;
   class times keepers, 4 · 2 · 1 = 8; 3! · 2³ = 48 coins moves, kⁿ · |P|; the slide (x, y) to (x + 2ny, y). Other sizes are cases.
   No link: the two-sided test compares sets of members, not counts. */
//@nl
const W3_r19math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r19math=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
const gcd_r19math=(a,b)=>b?gcd_r19math(b,a%b):a;
/* middle-member: a table of n members with k builders needs k · n² checks, not n³ */
nl('19·math.checks',{cite:'the middle-member technique',mk:()=>({k:pick([1,1,2,2,3])}),
  say:(p,x,nm)=>'a table of '+nm+' members has '+p.k+' '+(p.k===1?'builder':'builders')+', and its brackets are checked with only a builder in the middle; give how many checks that takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=30?ok_r19math(Q(p.k*n*n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19math(Q(p.k*n*n),[['every three members are checked, as without the test',n*n*n],['one check is made for each member and builder',p.k*n],['the builders are added to the table’s entries, not multiplied',n*n+p.k],['the builders are left out, one table of entries in all',n*n]]); },
  ln:(x,p,r)=>'k · n² = '+p.k+' · '+qs(x)+'² = '+r});
/* loop-map: a member whose loop has n dots; its k-th power runs round every k-th dot, a loop of n / gcd(n, k) */
nl('19·math.order',{cite:'the loop-map technique',mk:()=>({k:pick([2,3,4,6])}),
  say:(p,x,nm)=>'in a loop map a member’s loop of powers has '+nm+' dots, its order; its power to the '+p.k+' takes every '+(p.k===2?'second':p.k===3?'third':p.k===4?'fourth':'sixth')+' dot of that loop: give the length of that power’s own loop',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(n/gcd_r19math(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n/gcd_r19math(n,p.k)); return W3_r19math(r,[['the loop length is divided by the power, as if it always went in evenly',Q(n,p.k)],['the power is taken to run round the same loop',n],['the power itself is given as the loop length',p.k],['the loop length is multiplied by the power',n*p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ gcd('+qs(x)+', '+p.k+') = '+r});
/* one-per-divisor: a one-loop group of n members has one part-group for each divisor of n */
nl('19·math.parts',{cite:'the one-per-divisor technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-loop group has '+nm+' members, every member a power of one; give how many part-groups it has, {e} and the whole group among them',
  f:x=>{ const n=wh(x); if(!n||n<2||n>200) return null; let d=0; for(let i=1;i<=n;i++) if(n%i===0) d++; return Q(d); },
  w:x=>{ const n=wh(x); let d=0; for(let i=1;i<=n;i++) if(n%i===0) d++; return W3_r19math(Q(d),[['a part-group is taken for every size up to the group’s',n],['{e} and the whole group are left out',d-2],['only the sizes from 2 up to half the group are counted',Math.floor(n/2)-1],['{e} is left out',d-1]]); },
  ln:(x,p,r)=>{ const n=wh(x), ds=[]; for(let i=1;i<=n;i++) if(n%i===0) ds.push(i); return 'divisors of '+qs(x)+': '+ds.join(', ')+', so '+r; }});
/* one-per-divisor: the part-group of size d is the powers of a to the power n/d */
nl('19·math.power',{cite:'the one-per-divisor technique',mk:()=>({d:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a one-loop group of '+nm+' members is built by a; its one part-group of size '+p.d+' is the powers of a single power of a: give that power',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n%p.d===0&&n<=240?Q(n/p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19math(Q(n/p.d),[['the size itself is taken as the power',p.d],['the size is taken off the group’s members',n-p.d],['the size is taken one less, as a count of steps',n/p.d-1],['the members are multiplied by the size',n*p.d]]); },
  ln:(x,p,r)=>'a to the power n/d = '+qs(x)+'/'+p.d+' = '+r});
/* part-group-map: along a line the lower size divides the higher, its copies sharing out the members */
nl('19·math.copies',{cite:'the part-group-map technique',mk:()=>({h:pick([2,3,4])}),
  say:(p,x,nm)=>'a part-group of '+p.h+' members sits below a group of '+nm+' members on the part-group map, and its copies aH share out the group’s members, '+p.h+' each: give how many copies there are',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.h&&n%p.h===0&&n<=240?Q(n/p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19math(Q(n/p.h),[['the part-group’s members are taken away, not shared out',n-p.h],['each copy is taken to hold one member',n],['the copies are taken to be the part-group’s size',p.h],['the sizes are multiplied',n*p.h]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+r});
/* chain: the size is the first class times the next class under the keepers, down to {e} */
nl('19·math.chain',{cite:'the chain technique',mk:()=>({c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a group of shuffles moves its first place round a class of '+nm+' places; the keepers of that place move the second place round a class of '+p.c+', and the keepers of both keep everything: give the group’s size',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?ok_r19math(Q(n*p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19math(Q(n*p.c),[['the class sizes are added, not multiplied',n+p.c],['the second class is taken under the whole group, not under the keepers',n*n],['the chain is stopped after the first class',n],['the first class is counted twice',n*n*p.c]]); },
  ln:(x,p,r)=>'class times keepers: '+qs(x)+' · '+p.c+' · 1 = '+r});
/* move-and-turn: n pieces, each k ways round, places shuffled by a group P: kⁿ · |P| moves */
nl('19·math.turns',{cite:'the move-and-turn technique',mk:()=>pick([{n:2,k:2},{n:3,k:2},{n:4,k:2},{n:2,k:3},{n:3,k:3},{n:2,k:4}]),
  say:(p,x,nm)=>'a puzzle has '+p.n+' pieces that each sit '+p.k+' ways round, and its places are shuffled by a group of '+nm+' shuffles; give how many moves the puzzle’s group has',
  f:(x,p)=>{ const s=wh(x); return s&&s>=1&&s<=120?ok_r19math(Q(Math.pow(p.k,p.n)*s)):null; },
  w:(x,p)=>{ const s=wh(x); return W3_r19math(Q(Math.pow(p.k,p.n)*s),[['the turns are counted once for each piece, k · n, not k to the n',p.k*p.n*s],['the turns and the shuffles are added, not multiplied',Math.pow(p.k,p.n)+s],['the power is turned round, n to the k',Math.pow(p.n,p.k)*s],['the shuffles are left out',Math.pow(p.k,p.n)]]); },
  ln:(x,p,r)=>p.k+'^'+p.n+' · '+qs(x)+' = '+Math.pow(p.k,p.n)+' · '+qs(x)+' = '+r});
/* ping-pong: the slide a sends (x, y) to (x + 2y, y), so its n-th power sends it to (x + 2ny, y) */
nl('19·math.slide',{cite:'the ping-pong technique',mk:()=>({a:pick([1,2,3,4,5]),n:pick([2,3,4])}),
  say:(p,x,nm)=>'a slide moves each point sideways by twice its height; a point '+p.a+' across, at a height of '+nm+', is slid '+p.n+' times over: give how far across it ends',
  f:(x,p)=>qpos(x)&&x.q<=4?ok_r19math(qa(Q(p.a),qm(x,Q(2*p.n)))):null,
  w:(x,p)=>W3_r19math(qa(Q(p.a),qm(x,Q(2*p.n))),[['the slide is done once only',qa(Q(p.a),qm(x,Q(2)))],['the 2 is left out',qa(Q(p.a),qm(x,Q(p.n)))],['the start across is left off',qm(x,Q(2*p.n))],['the slides are taken to double the distance across',Q(p.a*Math.pow(2,p.n))]]),
  ln:(x,p,r)=>'x + 2ny = '+p.a+' + 2 · '+p.n+' · '+qs(x)+' = '+r});
sd('19·math.sizes','19·math','group sizes, classes and heights',()=>pick([pick([4,6,8,12,24]),pick([2,3,4,5,6]),pick([10,12,16,18,20,30]),pick([Q(1,2),Q(3,2),Q(1),Q(5,2)])]));
