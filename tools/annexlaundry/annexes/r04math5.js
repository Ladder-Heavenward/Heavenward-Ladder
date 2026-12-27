/* 4·math5 How Many Moves Does the Tower Need? (puzzles, rung 4: whole numbers, powers of two and factorials as the page uses them).
   Techniques: smaller-tower, least-count, park-first, counter, reflect, survivor, doubling-stage, plain-changes, factorial-places,
   shift. Numbers only from the page: T(n + 1) = 2 · T(n) + 1, T(n) + 1 = 2ⁿ; the four-peg table F = 1, 3, 5, 9, 13, 17, 25, 33;
   move i moves the disc at the place of the rightmost 1 of i; 13 = 8 + 5, last at 2 · 5 + 1 = 11; toothpicks 3 + 1 = 4 · 1,
   43 + 1 = 4 · 11; (n + 1) · n! orderings; places worth 1, 2, 6, 24 (10 = 1 · 6 + 2 · 2); five night steps, pile + 4 a multiple of
   5⁵, least 3121 (the shift link uses two or three night steps and leaves out the morning split, to keep the numbers small). No units on the page: number links only.
   No link: the least-count technique gives the same count as the smaller tower (a link would repeat it), and the reflect technique's
   bit changed at step i is the counter's, already linked. */
//@nl
const W_r04math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* smaller-tower: the closed count, 2ⁿ − 1 */
nl('4·math5.tower',{cite:'the smaller-tower technique',mk:()=>({}),
  say:(p,x,nm)=>'a tower of '+nm+' discs on three pegs is moved by moving the smaller tower aside, the biggest disc across, and the smaller tower back; give the moves it takes, one less than 2 to the power of the discs',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r04math5(Math.pow(2,n)-1,[['the one is not taken off the power',Math.pow(2,n)],['each disc is taken to add two moves, not to double the count',2*n-1],['the discs are multiplied by themselves',n*n],['the power is taken one disc short',Math.pow(2,n-1)-1],['one is added to the power, not taken off',Math.pow(2,n)+1],['one move is taken for each disc',n]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+', less 1 = '+r});
/* smaller-tower: one more disc, twice the count plus one */
nl('4·math5.step',{cite:'the smaller-tower technique',mk:()=>({}),
  say:(p,x,nm)=>'a tower takes '+nm+' moves on three pegs; give the moves for a tower of one more disc, the smaller tower moved twice and the biggest disc once',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=499?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r04math5(2*n+1,[['only two moves are added for the new disc',n+2],['the biggest disc’s own move is left out',2*n],['the smaller tower is moved once, not twice',n+1],['the smaller tower is moved three times',3*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* park-first: four pegs, F(n) the least over k of 2 · F(k) + T(n − k) */
const F_r04math5=[0,1,3,5,9,13,17,25,33], T_r04math5=n=>Math.pow(2,n)-1;
nl('4·math5.four',{cite:'the park-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a tower of '+nm+' discs is moved on four pegs by parking the top k with all four, moving the rest with three, and bringing the k back, with the split that costs least; give the moves',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=8?Q(F_r04math5[n]):null; },
  w:x=>{ const n=wh(x), h=Math.floor(n/2); return W_r04math5(F_r04math5[n],[['the fourth peg is not used, as with three pegs',T_r04math5(n)],['half the discs are always parked',2*F_r04math5[h]+T_r04math5(n-h)],['the parked discs are moved only once',F_r04math5[1]+T_r04math5(n-1)],['one disc is always parked',2+T_r04math5(n-1)],['all but the biggest disc are parked',2*F_r04math5[n-1]+1],['the three-peg count is halved',Math.floor(T_r04math5(n)/2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let bk=1; for(let k=1;k<n;k++) if(2*F_r04math5[k]+T_r04math5(n-k)<2*F_r04math5[bk]+T_r04math5(n-bk)) bk=k; return '2 · F('+bk+') + T('+(n-bk)+') = 2 · '+F_r04math5[bk]+' + '+T_r04math5(n-bk)+' = '+r; }});
/* counter: move i moves the disc at the place of the rightmost 1 of i, discs numbered from the smallest at 0 */
nl('4·math5.disc',{cite:'the counter technique',mk:()=>({}),
  say:(p,x,nm)=>'in the smaller-tower way the discs are numbered from the smallest, starting at 0, and the move numbered '+nm+' moves the disc at the place of the rightmost 1 of the move’s number in twos; give the disc moved',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999||n%2) return null; let j=0; while(((n>>j)&1)===0) j++; return Q(j); },
  w:x=>{ const n=wh(x); let j=0; while(((n>>j)&1)===0) j++; let l=0; while(Math.pow(2,l+1)<=n) l++; return W_r04math5(j,[['the leftmost 1 is read',l],['the places are counted from 1',j+1],['the 1s in the number are counted',n.toString(2).split('').filter(c=>c==='1').length],['the digits in twos are counted',n.toString(2).length],['the move’s number is taken as the disc',n]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+': rightmost 1 at place '+r});
/* survivor: n = 2ᵏ + l, the last one standing at 2 · l + 1 */
nl('4·math5.survivor',{cite:'the survivor technique',mk:()=>({}),
  say:(p,x,nm)=>'a circle of '+nm+' children counts from place 1, and every second child sits down until one is left; write the count as a power of two plus a part less than it, and give the place of the last one standing',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>999||((n+1)&n)===0) return null; let q=1; while(2*q<=n) q*=2; return Q(2*(n-q)+1); },
  w:x=>{ const n=wh(x); let q=1; while(2*q<=n) q*=2; const l=n-q; return W_r04math5(2*l+1,[['the last place is taken to stay',n],['the part over the power is doubled with no one added',2*l],['the part over the power is given',l],['the power of two itself is given',q],['the part over the power is given, one added',l+1],['place 2, where the counting-out starts, is taken',2],['the last place in the circle, less one, is taken',n-1],['the middle of the circle is taken',n%2?null:n/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); let q=1; while(2*q<=n) q*=2; return n+' = '+q+' + '+(n-q)+': 2 · '+(n-q)+' + 1 = '+r; }});
/* doubling-stage: one more than the count is four times the count at the stage before */
nl('4·math5.tooth',{cite:'the doubling-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'a toothpick pattern has '+nm+' toothpicks at one doubling stage, and one more than the count at the next doubling stage is four times this count; give the count at the next doubling stage',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=249?Q(4*n-1):null; },
  w:x=>{ const n=wh(x); return W_r04math5(4*n-1,[['the one is not taken off',4*n],['the one is added, not taken off',4*n+1],['the count is doubled, as the stage is',2*n],['the count is doubled and one taken off',2*n-1]]); },
  ln:(x,p,r)=>'4 · '+qs(x)+' − 1 = '+r});
/* plain-changes: from n! arrangements to (n + 1) · n! */
nl('4·math5.bells',{cite:'the plain-changes technique',mk:()=>({}),
  say:(p,x,nm)=>'a neighbour-swap list holds all '+nm+' orders of some bells; one new bell is walked through each order in turn, giving one more order than there are bells for each; give how many orders the new list holds',
  f:x=>{ const v=wh(x), n={1:1,2:2,6:3,24:4,120:5}[v]; return n&&v>=2?Q(v*(n+1)):null; },
  w:x=>{ const v=wh(x), n={1:1,2:2,6:3,24:4,120:5}[v]; return W_r04math5(v*(n+1),[['one order is added, not one more place for each',v+1],['the new bell is given only as many places as the old bells',v*n],['the orders are doubled',2*v],['the new bell is given two more places than the old bells',v*(n+2)]]); },
  ln:(x,p,r)=>{ const v=wh(x), n={1:1,2:2,6:3,24:4,120:5}[v]; return qs(x)+' = '+n+'!: '+qs(x)+' · '+(n+1)+' = '+r; }});
/* factorial-places: the digit at the place worth 3! of a number below 5!, after the digit at the place worth 4! is taken off */
nl('4·math5.places',{cite:'the factorial-places technique',mk:()=>({}),
  say:(p,x,nm)=>'an order number is '+nm+', below 120, written in the factorial places worth 1, 2, 6 and 24; give its digit at the place worth 6',
  f:x=>{ const n=wh(x); if(n===null||n<12||n>119) return null; const r=Math.floor((n%24)/6); return r>0?Q(r):null; },
  w:x=>{ const n=wh(x), r=Math.floor((n%24)/6); return W_r04math5(r,[['the place worth 24 is left out, so the whole number is divided by 6',Math.floor(n/6)],['the digit at the place worth 24 is given',Math.floor(n/24)],['the remainder by 6 is given, not the quotient',n%6],['the rest after 24s is divided by 2, the next place down',Math.floor((n%24)/2)],['the places are counted from 1, so one is added',r+1],['the place worth 6 is read as worth 4',Math.floor((n%24)/4)],['the rest after 24s is divided by 3',Math.floor((n%24)/3)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' = 24 · '+Math.floor(n/24)+' + '+(n%24)+', '+(n%24)+' = 6 · '+r+' + '+(n%6)+': '+r; }});
/* shift: n night steps by k shares, one nut over each time; pile + (k − 1) must split by k n times over: least k to the power n, less (k − 1) */
nl('4·math5.nuts',{cite:'the shift technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'a pile of nuts goes through '+p.n+' night steps, each splitting it into '+nm+' equal shares with one nut over, giving that nut away, hiding a share and heaping the rest; lend the pile one nut fewer than the shares, so each split is exact, and give the least pile for which every night step comes out',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<3||k>12) return null; const P=Math.pow(k,p.n); return P<=999?Q(P-(k-1)):null; },
  w:(x,p)=>{ const k=wh(x), P=Math.pow(k,p.n); return W_r04math5(P-(k-1),[['the lent nuts are not taken back',P],['the lent nuts are added again, not taken back',P+(k-1)],['one nut only is taken back',P-1],['one night step too few is counted',Math.pow(k,p.n-1)-(k-1)]]); },
  ln:(x,p,r)=>{ const k=wh(x); return qs(x)+' to the power '+p.n+' = '+Math.pow(k,p.n)+', less '+(k-1)+' = '+r; }});
sd('4·math5.counts','4·math5','discs, children and toothpicks',()=>pick([pick([3,4,5,6,7,8]),pick([13,7,11,43,15]),pick([6,24,10,12]),pick([3,4,5])]));
