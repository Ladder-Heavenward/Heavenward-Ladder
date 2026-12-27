/* 4·comp4 What Can a Grid of Simple Rules Grow? (computing, rung 4: whole numbers, powers of two as the page uses them).
   Techniques: count-rule, family, growth, recover, ring, chase, worm, copying. No amount with a unit on the page, so no stations and
   no sources: number links only, on the counts the page works with. Numbers from the page: eight neighbours, counts 0 to 8, 2⁹ lists;
   B36/S23’s small pattern makes two copies every twelve ticks; a traveller of five cells comes back after four ticks one cell along a
   diagonal; a gun adds one traveller of five cells a round; a breeder’s travellers 0 + 1 + … + k; a row of nine cells fired in the
   middle; four colours in a ring, the next after k the remainder of k + 1 by 4.
   No link: the chase technique reads a table of counts (its numbers are not made by a rule a learner can run), the worm technique
   decides stopping or not by running, and the copying technique copies a description, a matter of order, not amount. */
//@nl
const W3_r04comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SUP_r04comp4=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
/* count-rule: a cell that reads n neighbours sees a live count from 0 to n, and a birth list is any part of those n + 1 counts */
nl('4·comp4.lists',{cite:'the count-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'on a grid where each cell reads '+nm+' neighbours, a count rule’s birth list is drawn from the live counts a cell can see, 0 included; give how many birth lists there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=8?Q(Math.pow(2,n+1)):null; },
  w:x=>{ const n=wh(x); return W3_r04comp4(Q(Math.pow(2,n+1)),[['the count 0 is left out',Math.pow(2,n)],['the counts are counted, not the lists drawn from them',n+1],['the two choices for each count, in or out, are added, not multiplied',2*(n+1)],['the survival list is counted with it',Math.pow(2,2*n+2)]]); },
  ln:(x,p,r)=>'counts 0 to '+qs(x)+': '+(wh(x)+1)+' of them, each in or out: 2'+SUP_r04comp4(wh(x)+1)+' = '+r});
/* family: under B36/S23 one small pattern becomes two copies every twelve ticks, and the copies make copies */
nl('4·comp4.copies',{cite:'the family technique',mk:()=>({}),
  say:(p,x,nm)=>'under the count rule B36/S23 one small pattern becomes two copies of itself every twelve ticks, and every copy goes on copying; with room for all, give how many copies there are after '+nm+' ticks',
  f:x=>{ const n=wh(x); return n!==null&&n>0&&n%12===0&&n<=108?Q(Math.pow(2,n/12)):null; },
  w:x=>{ const n=wh(x), k=n/12; return W3_r04comp4(Q(Math.pow(2,k)),[['only the first pattern is taken to copy, one new copy each time',k+1],['each twelve ticks is taken to add two copies',2*k],['the first pattern is not counted',Math.pow(2,k)-1],['the copies are taken to double every tick',Math.pow(2,n)],['the doublings are counted, not the copies',k],['one doubling too many is counted, from tick 0',Math.pow(2,k+1)],['the ticks are taken as the copies',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 12 = '+(wh(x)/12)+' doubling'+(wh(x)===12?'':'s')+': 2'+SUP_r04comp4(wh(x)/12)+' = '+r});
/* growth: a traveller of five cells comes back after 4 ticks moved one cell along a diagonal */
nl('4·comp4.walk',{cite:'the growth technique',mk:()=>({}),
  say:(p,x,nm)=>'under B3/S23 a traveller of five cells comes back after every 4 ticks, moved one cell along a diagonal; give how many cells along the diagonal it has moved after '+nm+' ticks',
  f:x=>{ const n=wh(x); return n!==null&&n>0&&n%4===0&&n<=999?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W3_r04comp4(Q(n/4),[['it is taken to move one cell every tick',n],['it is taken to move four cells every tick',4*n],['its five cells are each counted as a move',5*n/4],['it is taken to move one cell every 2 ticks',n/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
/* growth: a gun adds one traveller of five cells a round, a fixed amount */
nl('4·comp4.gun',{cite:'the growth technique',mk:()=>({}),
  say:(p,x,nm)=>'under B3/S23 a gun sends out one traveller of five cells each round; give how many live cells the travellers it has sent hold after '+nm+' rounds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=199?Q(5*n):null; },
  w:x=>{ const n=wh(x); return W3_r04comp4(Q(5*n),[['each traveller is counted as one cell',n],['the five cells are added once, not each round',n+5],['the gun is taken to grow like the square of the rounds',5*n*n],['the first round’s traveller is left out',5*(n-1)]]); },
  ln:(x,p,r)=>'5 · '+qs(x)+' = '+r});
/* growth: a breeder lays one gun a round, so after n rounds its travellers are 0 + 1 + … + (n − 1), half of (n − 1) · n */
nl('4·comp4.breed',{cite:'the growth technique',mk:()=>({}),
  say:(p,x,nm)=>'a breeder lays one gun each round, and each gun sends out one traveller every round after the one it was laid in; give how many travellers there are after '+nm+' rounds',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r04comp4(Q(n*(n-1)/2),[['the doubled sum is not halved',n*(n-1)],['the newest gun is taken to have made one already',n*(n+1)/2],['the breeder is taken to grow like a gun, one traveller a round',n],['every gun is taken to have run every round',n*n],['only the first gun is counted, one traveller a round',n-1],['the gun laid the round before is left out too',(n-1)*(n-2)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '0 + 1 + … + '+(n-1)+' = '+(n-1)+' · '+n+' ÷ 2 = '+r; }});
/* recover: a row fired in the middle sends a wave each way, one cell a tick, never turning back */
nl('4·comp4.wave',{cite:'the recover technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' cells that rest, fire and recover has only its middle cell firing at tick 0; give how many ticks pass before the cells at both ends are firing',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n%2===1&&n<=999?Q((n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r04comp4(Q((n-1)/2),[['one wave is taken to run the whole row',n-1],['the middle cell is counted as a tick',(n+1)/2],['every cell is counted as a tick',n],['the wave is taken to run out and back',2*(n-1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ 2 = '+r});
/* ring: a cell that steps forward round a ring of k colours, from colour 0, shows the remainder of its steps by k */
nl('4·comp4.ring',{cite:'the ring technique',mk:()=>({k:pick([4,4,3,5])}),
  say:(p,x,nm)=>'colours numbered 0 to '+(p.k-1)+' sit in a ring, the next after the last being 0 again; a cell starts at colour 0 and steps forward round the ring '+nm+' times; give the colour it shows',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999&&n%p.k!==0?Q(n%p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04comp4(Q(n%p.k),[['the ring is not closed, so the steps are taken as the colour',n],['the start is counted as a step',(n+1)%p.k],['the ring is taken to hold one colour more',n%(p.k+1)],['the steps are counted back from the last colour',p.k-n%p.k],['the start colour is taken as the first step',(n-1)%p.k],['the turns round the ring are counted',Math.floor(n/p.k)]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.k+' · '+Math.floor(wh(x)/p.k)+' + '+r});
sd('4·comp4.counts','4·comp4','counts of ticks, rounds, neighbours and cells',()=>pick([pick([4,6,8]),pick([12,24,36,48]),pick([5,7,9,10,11,15,20]),pick([16,28,40])]));
