/* 9·comp4 What Can One Bit Tell You? (computing). Techniques: shift-and-xor, crossing, one-flip-each, named-flip, code-guess.
   No amount with a unit on the page, so number links only, on the numbers it works with: n ⊕ (n shifted right) (3 to 010, 6 to 101,
   run back 101 to 6); a block of four rows of four with a check on every row and column and one in the corner; heads at 5, 12, 33
   read 40, target 19, coin 59; seven places, three check bits for four data bits; two flips at 5 and 6 name 3; seven players win 7 in 8.
   All techniques linked. Powers of two only as the page uses them. */
//@nl
const W3_r09comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const UN_r09comp4=g=>{ let n=0; for(let s=g;s;s>>=1) n^=s; return n; };
const UNR_r09comp4=g=>{ let n=0, acc=0; for(let i=0;(g>>i)>0;i++){ acc^=(g>>i)&1; n|=acc<<i; } return n; };
/* shift-and-xor: the one-bit list's word for n is n ⊕ (n shifted right one place) */
nl('9·comp4.gray',{cite:'the shift-and-xor technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc position is numbered '+nm+'; give its word in the one-bit list, the number ⊕ the number shifted right one place, read as a number',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=255?Q(n^(n>>1)):null; },
  w:x=>{ const n=wh(x); return W3_r09comp4(Q(n^(n>>1)),[['the shifted number is given, not ⊕ with the number',n>>1],['the number is shifted left, not right',n^(n<<1)],['the number is left in plain twos',n],['the bits are added, not ⊕',n+(n>>1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n.toString(2)+' ⊕ '+(n>>1).toString(2)+' = '+(n^(n>>1)).toString(2)+' = '+r; }});
/* shift-and-xor run backwards: each bit of n is the ⊕ of the code's bits from the left end down to it */
nl('9·comp4.back',{cite:'the shift-and-xor technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc reads the one-bit-list word '+nm+', taken as a number; run the list backwards and give the position it stands for',
  f:x=>{ const g=wh(x); return g&&g>=1&&g<=255?Q(UN_r09comp4(g)):null; },
  w:x=>{ const g=wh(x); return W3_r09comp4(Q(UN_r09comp4(g)),[['the code is run back place for place, each bit ⊕ the code’s bit before it',g^(g>>1)],['the word is taken as the number itself',g],['the ⊕ is gathered from the right end, not the left',UNR_r09comp4(g)],['the code is shifted right and nothing more',g>>1]]); },
  ln:(x,p,r)=>{ const g=wh(x); return 'code '+g.toString(2)+': each bit ⊕ of the code’s bits from the left, '+UN_r09comp4(g).toString(2)+' = '+r; }});
/* crossing: a block of r rows and c columns takes r + c + 1 check bits */
nl('9·comp4.checks',{cite:'the crossing technique',mk:()=>({c:pick([3,4,5,8])}),
  say:(p,x,nm)=>'a block of '+nm+' rows and '+p.c+' columns gets an even-count check bit on every row and every column, and one in the corner for the checks; give the check bits',
  f:(x,p)=>{ const r=wh(x); return r&&r>=2&&r<=60?Q(r+p.c+1):null; },
  w:(x,p)=>{ const r=wh(x); return W3_r09comp4(Q(r+p.c+1),[['the corner bit is left out',r+p.c],['a check is counted for every bit of the block',r*p.c],['the corner is counted for both the row and the column checks',r+p.c+2]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.c+' + 1 = '+r});
/* one-flip-each: the coin to turn is numbered reading ⊕ target */
nl('9·comp4.coin',{cite:'the one-flip-each technique',mk:()=>({t:rint(1,63)}),
  say:(p,x,nm)=>'a board of sixty-four coins numbered 0 to 63 reads '+nm+', the ⊕ of the numbers of its heads, and the target is '+p.t+'; give the number of the coin to turn',
  f:(x,p)=>{ const r=wh(x); return r&&r>=1&&r<=63&&r!==p.t?Q(r^p.t):null; },
  w:(x,p)=>{ const r=wh(x); return W3_r09comp4(Q(r^p.t),[['the target’s own coin is turned',p.t],['the coin named by the reading is turned',r],['the reading and the target are subtracted, not ⊕',Math.abs(r-p.t)],['the reading and the target are added',r+p.t]]); },
  ln:(x,p,r)=>{ const a=wh(x); return a.toString(2)+' ⊕ '+p.t.toString(2)+' = '+(a^p.t).toString(2)+' = '+r; }});
/* one-flip-each: k bits need 2ᵏ coins, since one flip names no more targets than there are coins */
nl('9·comp4.coins',{cite:'the one-flip-each technique',mk:()=>({}),
  say:(p,x,nm)=>'one flip is to carry '+nm+' bits; give the fewest numbered coins the board needs, since one flip can name no more targets than there are coins',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W3_r09comp4(Q(Math.pow(2,k)),[['one coin is taken for each bit',k],['two coins are taken for each bit',2*k],['the coin numbered 0 is forgotten',Math.pow(2,k)-1],['one bit too many is planned for',Math.pow(2,k+1)],['the bits are squared',k*k]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* named-flip: with k check bits at the powers of two, 2ᵏ − 1 places hold 2ᵏ − 1 − k data bits */
nl('9·comp4.data',{cite:'the named-flip technique',mk:()=>({}),
  say:(p,x,nm)=>'a word whose ⊕ names its own flip has '+nm+' check bits, at the places that are powers of two, and its places run from 1 up to 2 to the power of the check bits, less 1; give the data bits it holds',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=9?Q(Math.pow(2,k)-1-k):null; },
  w:x=>{ const k=wh(x); return W3_r09comp4(Q(Math.pow(2,k)-1-k),[['every place is counted as data',Math.pow(2,k)-1],['the places are counted from 0, one too many',Math.pow(2,k)-k],['the data bits are taken as one more than the check bits',k+1],['the data bits are taken as twice the check bits',2*k]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' − 1 − '+qs(x)+' = '+r});
/* named-flip: two flips at places a and b make the reading a ⊕ b, a third place */
nl('9·comp4.two',{cite:'the named-flip technique',mk:()=>({b:rint(1,7)}),
  say:(p,x,nm)=>'a sound word of places 1 to 7 is hit by two flips, at place '+nm+' and at place '+p.b+'; give the place the reading names, one never touched',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=7&&a!==p.b?Q(a^p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r09comp4(Q(a^p.b),[['the first flip is taken to be named',a],['the second flip is taken to be named',p.b],['the places are added, not ⊕',a+p.b],['the places are subtracted',Math.abs(a-p.b)]]); },
  ln:(x,p,r)=>{ const a=wh(x); return a.toString(2)+' ⊕ '+p.b.toString(2)+' = '+(a^p.b).toString(2)+' = '+r; }});
/* code-guess: n players, n one less than a power of two, win n in n + 1 */
nl('9·comp4.win',{cite:'the code-guess technique',mk:()=>({}),
  say:(p,x,nm)=>'a team of '+nm+' players in red and blue hats, numbered from 1 up, the count one less than a power of two, guesses by the code plan; give the share of hat deals it wins',
  f:x=>{ const n=wh(x); return n===3||n===7?Q(n,n+1):null; },
  w:x=>{ const n=wh(x); return W3_r09comp4(Q(n,n+1),[['one player is taken to guess alone, right half the time',Q(1,2)],['the share lost is given',Q(1,n+1)],['the sound words are taken as one in n',Q(n-1,n)]]); },
  ln:(x,p,r)=>'lose only on a sound word, 1 in '+(wh(x)+1)+': 1 − 1/'+(wh(x)+1)+' = '+r});
sd('9·comp4.counts','9·comp4','positions, readings and counts of bits',()=>pick([pick([3,4,5,6,7]),pick([3,6,12,19,33,40,59]),pick([2,3,4,6]),pick([3,7])]));
