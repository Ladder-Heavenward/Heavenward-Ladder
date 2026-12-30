/* 43·math3 How Do Remainders Shorten a Search? (mathematics, rung 43). Techniques: clock-sieve, two-ended, covering, fifteen-check,
   zero-sum.
   Nothing with a unit, so number links only, on the page's counts: the hour of 2ⁿ − 7 on the clock of 11, where 2ⁿ repeats every ten;
   the hour of a fifth power on the clock of 11 (0, 1 or −1, written 10); the length of the sorted list of sums of two powers; the
   order of 2 on a prime's clock (2, 4, 3, 12, 8, 24 for 3, 5, 7, 13, 17, 241) and the covering on the clock of 24 for 509 203; the
   fifteen-check list 1, 2, 3, 5, 6, 7, 10, 14, 15; 2n − 1 numbers for a group of n adding to a multiple of n.
   Every technique has a link. */
//@nl
const W_r43math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||q.p<0||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PR_r43math3=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const PW_r43math3=(a,e,m)=>{ let r=1%m; a%=m; for(let i=0;i<e;i++) r=r*a%m; return r; };
const ORD_r43math3=(a,p)=>{ let r=a%p, k=1; while(r!==1){ r=r*a%p; k++; if(k>p) return null; } return k; };
const CV_r43math3=n=>{ const h=n%24; return h%2===0?3:h%4===1?5:(h===11||h===23)?7:(h===7||h===19)?13:h===15?17:241; };
const FL_r43math3=[1,2,3,5,6,7,10,14,15];
/* clock-sieve: the hour of 2ⁿ − 7 on the clock of 11, 2ⁿ repeating every ten */
nl('43·math3.sieve',{cite:'the clock-sieve technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of 11, 2 to a power repeats every ten steps of the power; give the hour of 2 to the power '+nm+', less 7, on that clock',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?((PW_r43math3(2,n%10,11)-7)%11+11)%11:null; },
  w:x=>{ const n=wh(x), r=((PW_r43math3(2,n%10,11)-7)%11+11)%11;
    return W_r43math3(Q(r),[['the 7 is not taken off',PW_r43math3(2,n%10,11)],['the power is cut on the clock of 11, not of 10',((PW_r43math3(2,n%11,11)-7)%11+11)%11],['the 7 is added, not taken off',(PW_r43math3(2,n%10,11)+7)%11],['the power itself is taken as the hour, less 7',((n-7)%11+11)%11]]); },
  ln:(x,p,r)=>qs(x)+' leaves '+(wh(x)%10)+' on the clock of 10, and 2^'+(wh(x)%10)+' − 7 on the clock of 11 = '+r});
/* two-ended: on the clock of 11 every fifth power is 0, 1 or −1 */
nl('43·math3.fifth',{cite:'the two-ended technique',mk:()=>({}),
  say:(p,x,nm)=>'clocks strike out pairs before they are tried, and on the clock of 11 every fifth power is 0, 1 or −1, written 10; give the hour of '+nm+' to the fifth power on the clock of 11',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999&&n%11!==0?PW_r43math3(n,5,11):null; },
  w:x=>{ const n=wh(x), r=PW_r43math3(n,5,11);
    return W_r43math3(Q(r),[['the number itself is put on the clock, not its fifth power',n%11],['every fifth power is taken to keep its hour, as on the clocks of 2, 3 and 5',n%11],['the hour is read as 1 whatever the number',1],['the square is put on the clock instead of the fifth power',n*n%11],['the sign is dropped, so −1 is read as 1',r===10?1:null]]); },
  ln:(x,p,r)=>qs(x)+' is '+(wh(x)%11)+' on the clock of 11, and '+(wh(x)%11)+'⁵ there = '+r});
/* two-ended: the sorted list of sums of two powers a⁵ + b⁵ with 1 ≤ a ≤ b ≤ n has n(n + 1)/2 members */
nl('43·math3.pairs',{cite:'the two-ended technique',mk:()=>({}),
  say:(p,x,nm)=>'the two fingers walk a sorted list of the sums a⁵ + b⁵ with 1 ≤ a ≤ b ≤ '+nm+'; give how many sums the list holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=44?n*(n+1)/2:null; },
  w:x=>{ const n=wh(x); return W_r43math3(Q(n*(n+1)/2),[['a and b are counted in both orders',n*n],['a sum of a power with itself is left out',n*(n-1)/2],['the list is taken as long as the range',n],['every a, b, c, d is counted',Math.pow(n,4)]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' + 1) ÷ 2 = '+r});
/* covering: the order of 2 on the clock of an odd prime */
nl('43·math3.order',{cite:'the covering technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of the odd number '+nm+', the powers of 2 repeat; give the order of 2, the least power that comes back to 1',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=999&&n%2===1?ORD_r43math3(2,n):null; },
  w:x=>{ const n=wh(x), r=ORD_r43math3(2,n);
    return W_r43math3(Q(r),[['the order is taken to be the full n − 1, as if every hour but 0 were a power of 2',n-1],['half of n − 1 is taken',(n-1)/2],['the order is read as one step short, the power before 1',r-1],['the order is read as one step long',r+1]]); },
  ln:(x,p,r)=>'2^'+r+' ≡ 1 on the clock of '+qs(x)+', and no smaller power is'});
/* covering: for k = 509 203, which of 3, 5, 7, 13, 17, 241 divides k·2ⁿ − 1, read on the clock of 24 */
nl('43·math3.cover',{cite:'the covering technique',mk:()=>({}),
  say:(p,x,nm)=>'for k = 509 203, the prime 3 divides k·2ⁿ − 1 for even n, 5 for n ≡ 1 (mod 4), 7 for n ≡ 2 (mod 3), 13 for n ≡ 7 (mod 12), 17 for n ≡ 7 (mod 8) and 241 for n ≡ 3 (mod 24); give the prime that the covering assigns to n = '+nm+' when read on the clock of 24',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=9999?CV_r43math3(n):null; },
  w:x=>{ const n=wh(x), r=CV_r43math3(n), ordOf={3:2,5:4,7:3,13:12,17:8,241:24};
    return W_r43math3(Q(r),[['the order of 2 on the prime’s clock is given, not the prime',ordOf[r]],['n is read on the clock of 12, not of 24',CV_r43math3(n%12)],['the hour is read off by n + 1',CV_r43math3(n+1)],['n is read on the clock of 8',CV_r43math3(n%8)]]); },
  ln:(x,p,r)=>qs(x)+' is hour '+(wh(x)%24)+' on the clock of 24, which the covering gives to '+r});
/* fifteen-check: the next number on the list 1, 2, 3, 5, 6, 7, 10, 14, 15 to check */
nl('43·math3.list',{cite:'the fifteen-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a sum of four weighted squares takes every whole value exactly when it takes 1, 2, 3, 5, 6, 7, 10, 14 and 15; it has been checked up to '+nm+': give the next number on the list still to check',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>9) return null; return FL_r43math3.find(v=>v>n); },
  w:x=>{ const n=wh(x), r=FL_r43math3.find(v=>v>n);
    return W_r43math3(Q(r),[['the next whole number is checked, as if every one were on the list',n+1],['the number already checked is given again',n],['the list is read past one entry',FL_r43math3[FL_r43math3.indexOf(r)+1]],['the last number, 15, is taken as the only one that matters',15]]); },
  ln:(x,p,r)=>'after '+qs(x)+', the list goes on with '+r});
/* zero-sum: among 2n − 1 whole numbers some n add to a multiple of n; 2n − 2 are not enough */
nl('43·math3.zero',{cite:'the zero-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' is to be chosen whose numbers add to a multiple of '+nm+'; give the fewest whole numbers that always hold such a group, whatever they are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?2*n-1:null; },
  w:x=>{ const n=wh(x); return W_r43math3(Q(2*n-1),[['n − 1 zeros and n − 1 ones are forgotten, so 2n − 2 is taken',2*n-2],['the group size itself is taken as enough',n],['twice the group size is taken',2*n],['one more than the group size is taken',n+1]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 1 = '+r});
sd('43·math3.counts','43·math3','exponents, primes and group sizes',()=>pick([pick([3,5,7,9,11,13,15,19,21,23]),pick([3,5,7,11,13,17,19,23,29,31,37,41,241]),pick([2,3,4,5,6,8,10,12])]));
