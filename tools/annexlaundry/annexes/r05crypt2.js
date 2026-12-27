/* 5·crypt2 Can Writing a Message in a Square Hide It? (cryptography, rung 5). Techniques: sign, grid-pair, column, anagram,
   pull-apart, pair, pair-tally. No amount with a unit on the page, so no stations and no sources: number links only, on what the page
   counts (a as 0 to z as 25, the backward alphabet 25 − p; a square of side n holds n · n signs, 5 · 5 and 6 · 6; k! orders of
   k columns; twenty letters cut into columns that divide twenty; 25 · 24 = 600 pairs of different letters).
   No link: the pull-apart technique's 6 · 6 is the grid-pair link's count; the pair-tally technique ranks pairs and rebuilds a square,
   with nothing to count from one number. */
//@nl
const W_r05crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null||!Number.isInteger(v)||v<1||v>99999) continue; const q=Q(v); if(qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sign: the backward alphabet, a as 0 to z as 25, sends p to 25 − p */
nl('5·crypt2.back',{cite:'the sign technique',mk:()=>({}),
  say:(p,x,nm)=>'letters are numbered a as 0 to z as 25, and the alphabet read backwards swaps a with z, b with y and so on; give the number letter '+nm+' is swapped for',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=24?Q(25-n):null; },
  w:x=>{ const n=wh(x); return W_r05crypt2(Q(25-n),[['the letters are counted from 1, so 26 is used',26-n],['the swap is taken from 24',24-n],['the alphabet is shifted, not turned round',n+13<=25?n+13:n-13],['the number is added to 25',25+n]]); },
  ln:(x,p,r)=>'25 − '+qs(x)+' = '+r});
/* grid-pair: a square of side n holds n · n signs */
nl('5·crypt2.cells',{cite:'the grid-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a square has '+nm+' rows and as many columns, and each sign is sent as its row and its column; give how many signs it holds',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r05crypt2(Q(n*n),[['the rows and the columns are added',2*n],['the sides of the square are counted round it',4*n],['the numbers are taken to run one past the side',(n+1)*(n+1)],['one cell is taken to share, as i and j do',n*n-1]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* column: k columns can be read out in k! orders */
nl('5·crypt2.orders',{cite:'the column technique',mk:()=>({}),
  say:(p,x,nm)=>'a message is written in rows of '+nm+' letters and the columns read out in the order a key gives; give how many orders of the columns there are',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=7?Q([1,1,2,6,24,120,720,5040][k]):null; },
  w:x=>{ const k=wh(x), F=[1,1,2,6,24,120,720,5040]; return W_r05crypt2(Q(F[k]),[['each place is given a free choice of all the columns, used or not',k*k],['each column is taken in or out',Math.pow(2,k)],['the first place is taken as fixed',F[k-1]],['the columns are counted as the orders',k],['only the first two places are counted',k*(k-1)]]); },
  ln:(x,p,r)=>{ const k=wh(x); return Array.from({length:k},(_,i)=>k-i).join(' · ')+' = '+r; }});
/* anagram: a text of n letters cut into c full columns holds n ÷ c letters a column */
nl('5·crypt2.cut',{cite:'the anagram technique',mk:()=>({c:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a column-shuffled text of '+nm+' letters is cut into '+p.c+' columns of the same length, as a full grid has; give the letters in each column',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.c&&n%p.c===0&&n<=300?Q(n/p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05crypt2(Q(n/p.c),[['the columns are given, not their length',p.c],['the letters are multiplied by the columns',n*p.c],['the columns are taken off the letters',n-p.c]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+r});
/* pair: a square of L letters works on L · (L − 1) pairs of different letters */
nl('5·crypt2.pairs',{cite:'the pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a keyed square holds '+nm+' letters and a pair cipher replaces pairs of two different letters, in order; give how many pairs it works on',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=36?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r05crypt2(Q(n*(n-1)),[['pairs of the same letter are counted too',n*n],['a pair and its reverse are counted once',n*(n-1)/2],['the letters are doubled, not paired',2*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' = '+r});
sd('5·crypt2.counts','5·crypt2','letter numbers, square sides and column counts',()=>pick([pick([3,4,5,6,7]),pick([4,5,6]),pick([20,24,25,26,30,36]),pick([1,2,7,11,14,22])]));
