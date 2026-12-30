/* 43·comp2 Can Chance Make Hard Problems Easier to Reason About? (theory of computing). Techniques: checked-answer, look-test,
   letter-at-a-time, self-hiding, walk-down, parity-isolation. No amount with a unit on the page, so no stations and no sources:
   number links on the counts the page works with. Numbers only from the page: one look is about log₂ of the list's length in reads
   (20 for a million), k looks miss with chance at most e^(−εk) (ε 0.01, 300 looks, e^(−3)); a sum over every 0 or 1 input of v
   letters has 2^v terms, and a false sum survives on at most vd bad hours; log₂ 7 on the clock of 11 from log₂ 1 = 0 and r = 3;
   the walk-down keeps r with chance r/N (9/10); m clues with 2^(m−2) ≤ s ≤ 2^(m−1), each answer passing with chance 2^(−m).
   No link: the checked-answer technique returns a witness (a split, an odd cycle, the gcd's multipliers) and its check is yes or no,
   not an amount. */
//@nl
const W_r43comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* look-test: each look is a halving search, j reads on a list of 2^j entries */
nl('43·comp2.reads',{cite:'the look-test technique',mk:()=>({j:pick([10,12,16,20])}),
  say:(p,x,nm)=>'a look test on a list of 2 to the power '+p.j+' different entries makes '+nm+' looks, each a halving search for the value at a random place; give how many reads the test makes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.j<=999?Q(n*p.j):null; },
  w:(x,p)=>{ const n=wh(x); return W_r43comp2(Q(n*p.j),[['each look is taken as one read',n],['the reads of one look are given',p.j],['the reads of the looks are added to the looks, not multiplied',n+p.j],['each look reads twice, for a neighbouring pair',2*n]]); },
  ln:(x,p,r)=>qs(x)+' looks × '+p.j+' reads = '+r});
/* look-test: k looks miss an ε-far list with chance at most e^(−εk), so a bound e^(−c) needs k = c/ε */
nl('43·comp2.looks',{cite:'the look-test technique',mk:()=>({c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a list is far from sorted by a share ε, one over '+nm+', of its entries, and k looks miss it with chance at most e to the power −εk; give the looks that bring that bound down to e to the power −'+p.c,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.c<=999?Q(n*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r43comp2(Q(n*p.c),[['the looks are taken as one over ε, whatever the bound',n],['c is divided by the size of ε’s bottom',Q(p.c,n)],['c and one over ε are added',n+p.c],['the looks are taken as c',p.c]]); },
  ln:(x,p,r)=>'εk = '+p.c+', so k = '+p.c+' × '+qs(x)+' = '+r});
/* letter-at-a-time: the sum runs over 2^v inputs of 0s and 1s */
nl('43·comp2.terms',{cite:'the letter-at-a-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a polynomial in '+nm+' letters is summed over every input of 0s and 1s; give how many inputs the full sum adds, the work the checker is spared',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r43comp2(Q(Math.pow(2,n)),[['the letters are doubled, not two raised to them',2*n],['the rounds are counted, one per letter',n],['the power is turned round',n*n],['one fewer power is taken',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* letter-at-a-time: a false sum survives only on at most v·d bad hours of the clock */
nl('43·comp2.bad',{cite:'the letter-at-a-time technique',mk:()=>({d:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a claimed sum of a polynomial in '+nm+' letters, of degree at most '+p.d+' in each, is checked one letter a round at random hours of a large prime clock; give the most hours, over all the rounds, on which a false sum can slip through',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.d<=999?Q(n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r43comp2(Q(n*p.d),[['one round’s bad hours are given',p.d],['each round is taken to have one bad hour',n],['the letters and the degree are added',n+p.d],['the degree is taken as a power',p.d<=4&&Math.pow(p.d,n)<=999?Math.pow(p.d,n):null]]); },
  ln:(x,p,r)=>qs(x)+' rounds × '+p.d+' hours at most = '+r});
/* self-hiding: on the clock of 11 with base 2, the log of a is the program's answer less r, on the clock of 10 */
nl('43·comp2.unhide',{cite:'the self-hiding technique',mk:()=>({r:rint(1,9)}),
  say:(p,x,nm)=>'on the clock of 11 with base 2 a hidden question a is turned into a times 2 to the power '+p.r+', and the program answers that its log is '+nm+'; give the log of a, on the clock of 10',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<0||n>9) return null; const v=((n-p.r)%10+10)%10; return v>0?Q(v):null; },
  w:(x,p)=>{ const n=wh(x), v=((n-p.r)%10+10)%10; return W_r43comp2(Q(v),[['r is added, not taken away',(n+p.r)%10],['the answer is taken as the log of a',n],['the clock of 11 is used for the logs',((n-p.r)%11+11)%11],['r is taken as the log',p.r]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.r+' on the clock of 10 = '+r});
/* walk-down: the product r of the primes met is kept with chance r/N */
nl('43·comp2.keep',{cite:'the walk-down technique',mk:()=>({N:pick([10,12,20,30,60])}),
  say:(p,x,nm)=>'a walk down from '+p.N+' meets primes whose product is '+nm+'; give the chance the walk-down draw keeps it',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>p.N) return null; const r=Q(n,p.N); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r43comp2(Q(n,p.N),[['the chance is turned over',Q(p.N,n)],['every product is kept with the same chance, one over N',Q(1,p.N)],['the chance is taken as one over the product',Q(1,n)],['every product at most N is kept',1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.N+' = '+r});
/* parity-isolation: s answers, not a power of two, call for m clues with 2^(m−2) ≤ s ≤ 2^(m−1) */
nl('43·comp2.clues',{cite:'the parity-isolation technique',mk:()=>({}),
  say:(p,x,nm)=>'a yes-or-no question has '+nm+' answers; give the count m of random parity clues with 2 to the (m − 2) at most the answers and the answers at most 2 to the (m − 1)',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>999||(n&(n-1))===0) return null; return Q(Math.floor(Math.log2(n))+2); },
  w:x=>{ const n=wh(x), m=Math.floor(Math.log2(n))+2; return W_r43comp2(Q(m),[['one clue fewer is taken',m-1],['one clue more is taken',m+1],['one clue per answer is taken',n],['the clues are halved from the answers',n%2===0?n/2:null]]); },
  ln:(x,p,r)=>{ const m=Math.floor(Math.log2(wh(x)))+2; return '2^'+(m-2)+' = '+Math.pow(2,m-2)+' ≤ '+qs(x)+' ≤ '+Math.pow(2,m-1)+' = 2^'+(m-1)+', so m = '+r; }});
/* parity-isolation: each answer passes m random clues with chance 2^(−m) */
nl('43·comp2.pass',{cite:'the parity-isolation technique',mk:()=>({}),
  say:(p,x,nm)=>'an answer of a yes-or-no question meets '+nm+' random parity clues; give the chance it passes them all',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=3?Q(1,Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r43comp2(Q(1,Math.pow(2,n)),[['each clue is taken to cut a share one over the count, not a half',Q(1,n)],['the chance two answers both pass is given',Math.pow(4,n)<=12?Q(1,Math.pow(4,n)):null],['the halves are added, not multiplied',n===1?null:Q(n,2)],['the chance of failing is given',Q(Math.pow(2,n)-1,Math.pow(2,n))],['one half is taken whatever the clues',n>1?Q(1,2):null]]); },
  ln:(x,p,r)=>'(1/2)^'+qs(x)+' = '+r});
sd('43·comp2.counts','43·comp2','counts of looks, letters and answers',()=>pick([pick([2,3,4,5,6,7,8]),pick([10,20,30,50,100]),pick([3,5,6,7,9,10,12,13,20]),pick([1,2,3,4,5,6,7,8,9])]));
