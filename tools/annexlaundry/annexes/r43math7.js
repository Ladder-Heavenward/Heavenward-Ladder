/* 43·math7 How Do You Prove a Huge Number Is Prime? (mathematics, rung 43). Techniques: wheel-and-block, odd-double, form-count,
   prime-count, split-count, full-order, part-split, doubled-power, half-power, squaring-down, key-prime.
   Nothing with a unit, so number links only, on the page's counts: a wheel of 30 keeps 8 of every 30; the first multiple p⌈A/p⌉ in a
   block (31 starts at 1023 in the block from 1000); Mike's sieve leaves 14 of 1 to 24; 13 = 4 + 9, one answer of 4x² + y²; π(100) = 25
   and the survivor count φ(x, a); the powers a full-order check takes (96, 48, 32 for 97); the order of 5 on the clock of 97 is 96;
   about 2ᵏ squarings for a doubled-power number; N = h · 2ᵐ + 1 (97 = 3 · 2⁵ + 1); s ↦ s² − 2 on the clock of 127 (4, 14, 67, 42,
   111, 0).
   No link: split-count needs the prime counts up to x over the cube root and the survivor count together, past what one step shows;
   part-split is the full-order check on a part of n − 1, linked there; key-prime's ln N is no exact number. */
//@nl
const W_r43math7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||q.p<0||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PR_r43math7=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const PI_r43math7=n=>{ let c=0; for(let k=2;k<=n;k++) if(PR_r43math7(k)) c++; return c; };
const FC_r43math7=n=>{ const f=[]; for(let d=2;d*d<=n;d++){ let e=0; while(n%d===0){ n/=d; e++; } if(e) f.push([d,e]); } if(n>1) f.push([n,1]); return f; };
const ORD_r43math7=(a,p)=>{ let r=a%p, k=1; while(r!==1){ r=r*a%p; k++; if(k>p) return null; } return k; };
const FM_r43math7=n=>{ let c=0; for(let x=1;4*x*x<n;x++){ const y=Math.round(Math.sqrt(n-4*x*x)); if(y>=1&&y*y===n-4*x*x) c++; } return c; };
const SV_r43math7=(n,a)=>{ const ps=[2,3,5,7].slice(0,a); let c=0; for(let k=1;k<=n;k++) if(ps.every(p=>k%p)) c++; return c; };
/* wheel-and-block: a wheel keeps φ(W) of every W numbers */
nl('43·math7.wheel',{cite:'the wheel-and-block technique',mk:()=>pick([{W:30,k:8,ps:[2,3,5]},{W:6,k:2,ps:[2,3]}]),
  say:(p,x,nm)=>'a wheel of '+p.W+' keeps only the numbers that share nothing with '+p.W+', '+p.k+' of every '+p.W+'; give how many of the numbers from 1 to '+nm+' it keeps',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.W||n>999) return null; let c=0; for(let k=1;k<=n;k++) if(p.ps.every(q=>k%q)) c++; return c; },
  w:(x,p)=>{ const n=wh(x); let c=0, o=0, s=0; for(let k=1;k<=n;k++){ if(p.ps.every(q=>k%q)) c++; if(k%2) o++; if(k%2&&k%3) s++; }
    return W_r43math7(Q(c),[['only the even numbers are struck out',o],['the struck numbers are counted instead of the kept',n-c],[p.W===30?'the wheel of 6 is used, striking only 2 and 3':'the multiples of 3 alone are struck out',p.W===30?s:n-Math.floor(n/3)],['the share '+p.k+'/'+p.W+' is taken of the count and rounded up',Math.ceil(n*p.k/p.W)]]); },
  ln:(x,p,r)=>'numbers from 1 to '+qs(x)+' sharing nothing with '+p.W+': '+r});
/* wheel-and-block: a prime p starts at its first multiple in the block, p⌈A/p⌉ */
nl('43·math7.start',{cite:'the wheel-and-block technique',mk:()=>({p:pick([7,11,13,17,19,23,29,31])}),
  say:(p,x,nm)=>'a block of the sieve starts at '+nm+', and the prime '+p.p+' crosses out its multiples from the first one in the block, '+p.p+' times ⌈A/'+p.p+'⌉; give that first multiple',
  f:(x,p)=>{ const A=wh(x); return A!==null&&A>p.p&&A%p.p!==0&&p.p*Math.ceil(A/p.p)<=999?p.p*Math.ceil(A/p.p):null; },
  w:(x,p)=>{ const A=wh(x), r=p.p*Math.ceil(A/p.p); return W_r43math7(Q(r),[['the floor is taken, giving a multiple below the block',p.p*Math.floor(A/p.p)],['the prime is added to the start of the block',A+p.p],['the count ⌈A/p⌉ is given, not the multiple',Math.ceil(A/p.p)],['the crossing out starts at the square of the prime',p.p*p.p]]); },
  ln:(x,p,r)=>p.p+' · ⌈'+qs(x)+'/'+p.p+'⌉ = '+p.p+' · '+Math.ceil(wh(x)/p.p)+' = '+r});
/* odd-double: among 1 to N the numbers left after crossing out i + j + 2ij are the halves of the odd primes up to 2N + 1 */
nl('43·math7.left',{cite:'the odd-double technique',mk:()=>({}),
  say:(p,x,nm)=>'the numbers from 1 to '+nm+' are written and every i + j + 2ij with 1 ≤ i ≤ j is crossed out; k is left exactly when 2k + 1 is an odd prime: give how many numbers are left',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=499?PI_r43math7(2*n+1)-1:null; },
  w:x=>{ const n=wh(x), r=PI_r43math7(2*n+1)-1; return W_r43math7(Q(r),[['the prime 2 is counted as well',r+1],['the primes up to N are counted, not up to 2N + 1',PI_r43math7(n)],['the odd numbers up to N are counted',Math.ceil(n/2)],['the odd primes up to 2N − 1 are counted',PI_r43math7(2*n-1)-1]]); },
  ln:(x,p,r)=>'odd primes up to 2 · '+qs(x)+' + 1 = '+(2*wh(x)+1)+': '+r});
/* form-count: the answers of 4x² + y² = n in whole x, y ≥ 1 */
nl('43·math7.form',{cite:'the form-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the form-count sieve flips the mark on a number in hour 1 or 5 of the clock of 12 once for each answer of 4x² + y² = N in whole x, y ≥ 1; give how many answers there are for N = '+nm,
  f:x=>{ const n=wh(x); if(n===null||n<5||n>999) return null; const r=FM_r43math7(n); return r>0?r:null; },
  w:x=>{ const n=wh(x), r=FM_r43math7(n); let z=0; for(let a=0;4*a*a<=n;a++){ const b=Math.round(Math.sqrt(n-4*a*a)); if(b*b===n-4*a*a) z+=b===0?1:2; } let s=0; for(let a=1;a*a<n;a++){ const b=Math.round(Math.sqrt(n-a*a)); if(b>=1&&b*b===n-a*a) s++; }
    return W_r43math7(Q(r),[['the answers of x² + y² are counted instead',s],['y and −y are both counted, and x = 0 let in',z],['each answer is counted twice, as x and y swapped',2*r],['the form is taken to have one answer exactly when the number is prime',PR_r43math7(n)?(r===1?null:1):0]]); },
  ln:(x,p,r)=>'4x² + y² = '+qs(x)+': '+(()=>{ const n=wh(x), o=[]; for(let a=1;4*a*a<n;a++){ const b=Math.round(Math.sqrt(n-4*a*a)); if(b>=1&&b*b===n-4*a*a) o.push('4 · '+a*a+' + '+b*b); } return o.join(', '); })()+': '+r+' answer'+(r==='1'?'':'s')});
/* prime-count: π(x) = π(√x) − 1 + the sum of μ(d)⌊x/d⌋ */
nl('43·math7.pi',{cite:'the prime-count technique',mk:()=>({}),
  say:(p,x,nm)=>'add and take away ⌊x/d⌋ over the products d of the primes up to the root of x, take 1 out and put those primes back; give π(x), the number of primes up to '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=10&&n<=999?PI_r43math7(n):null; },
  w:x=>{ const n=wh(x), r=PI_r43math7(n), s=PI_r43math7(Math.floor(Math.sqrt(n)));
    return W_r43math7(Q(r),[['the primes up to the root are not put back, and 1 not taken out',r-s+1],['1 is not taken out',r+1],['the primes up to the root are not put back',r-s],['the odd numbers are counted',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>'π('+qs(x)+') = '+r});
/* prime-count: the survivor count φ(x, a), numbers up to x with none of the first a primes as a factor */
nl('43·math7.surv',{cite:'the prime-count technique',mk:()=>({a:pick([2,3,4])}),
  say:(p,x,nm)=>'the survivor count φ(x, a) is the number of numbers up to x with none of the first a primes as a factor, 1 included; give it for x = '+nm+' and a = '+p.a,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=10&&n<=999?SV_r43math7(n,p.a):null; },
  w:(x,p)=>{ const n=wh(x), r=SV_r43math7(n,p.a), ps=[2,3,5,7].slice(0,p.a);
    return W_r43math7(Q(r),[['the multiples are taken away once each and nothing added back',n-ps.reduce((s,q)=>s+Math.floor(n/q),0)],['1 is left out',r-1],['the first a primes themselves are kept',r+p.a],['one prime too few is used',SV_r43math7(n,p.a-1)]]); },
  ln:(x,p,r)=>'φ('+qs(x)+', '+p.a+') = '+r});
/* full-order: the powers the check takes, n − 1 and (n − 1)/q for each prime q of n − 1 */
nl('43·math7.checks',{cite:'the full-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a full-order check on the clock of '+nm+' takes the power n − 1, and the power (n − 1)/q for every prime q dividing n − 1; give how many powers it takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=99999&&n%2===1?1+FC_r43math7(n-1).length:null; },
  w:x=>{ const n=wh(x), f=FC_r43math7(n-1), r=1+f.length; let d=1; f.forEach(([q,e])=>{ d*=e+1; });
    return W_r43math7(Q(r),[['the power n − 1 itself is forgotten',r-1],['each prime of n − 1 is counted as often as it divides',1+f.reduce((s,[q,e])=>s+e,0)],['every divisor of n − 1 is tried',d],['only the power n − 1 is taken, as a one-base test does',1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+FC_r43math7(wh(x)-1).map(([q,e])=>e>1?q+'^'+e:q).join(' · ')+': 1 + '+FC_r43math7(wh(x)-1).length+' = '+r});
/* full-order: the order of a on the clock of a prime */
nl('43·math7.ord',{cite:'the full-order technique',mk:()=>({a:pick([3,5])}),
  say:(p,x,nm)=>'on the clock of the prime '+nm+', give the order of '+p.a+', the least power of it that comes back to 1',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.a+1&&n<=999&&PR_r43math7(n)?ORD_r43math7(p.a,n):null; },
  w:(x,p)=>{ const n=wh(x), r=ORD_r43math7(p.a,n); return W_r43math7(Q(r),[['the order is taken to be the full n − 1',n-1],['half of n − 1 is taken',(n-1)/2],['the power just before 1 is given',r-1],['the order is read one step long',r+1]]); },
  ln:(x,p,r)=>p.a+'^'+r+' ≡ 1 on the clock of '+qs(x)+', and no smaller power is'});
/* doubled-power: 3^((F − 1)/2) for F = 2^(2ᵏ) + 1 takes 2ᵏ − 1 squarings */
nl('43·math7.squarings',{cite:'the doubled-power technique',mk:()=>({}),
  say:(p,x,nm)=>'the doubled-power number F = 2 to the power 2ᵏ, plus 1, is tested by one power, 3 to the (F − 1)/2, found by squaring 3 again and again; for k = '+nm+', give how many squarings it takes',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=9?Math.pow(2,k)-1:null; },
  w:x=>{ const k=wh(x); return W_r43math7(Q(Math.pow(2,k)-1),[['the power F − 1 is reached, not its half',Math.pow(2,k)],['the exponent (F − 1)/2 is taken as the count of steps',Math.pow(2,Math.pow(2,k)-1)],['one squaring is taken for each k',k],['F itself is given',Math.pow(2,Math.pow(2,k))+1]]); },
  ln:(x,p,r)=>'(F − 1)/2 = 2^(2^'+qs(x)+' − 1): 2^'+qs(x)+' − 1 = '+r+' squarings'});
/* half-power: N = h · 2ᵐ + 1 with h odd: the odd part h */
nl('43·math7.half',{cite:'the half-power technique',mk:()=>({}),
  say:(p,x,nm)=>'write N = h · 2ᵐ + 1 with h odd, so that one a with a to the (N − 1)/2 equal to −1 proves N prime when h is below 2ᵐ; for N = '+nm+', give h',
  f:x=>{ const n=wh(x); if(n===null||n<5||n>99999||n%2===0) return null; let h=n-1; while(h%2===0) h/=2; return h<=999&&h>1?h:null; },
  w:x=>{ const n=wh(x); let h=n-1, m=0; while(h%2===0){ h/=2; m++; } return W_r43math7(Q(h),[['the power m is given, not h',m],['N − 1 is halved once only',(n-1)/2],['2ᵐ is given',Math.pow(2,m)],['N − 1 is given',n-1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+(wh(x)-1)+' = '+r+' · 2^'+(()=>{ let h=wh(x)-1, m=0; while(h%2===0){ h/=2; m++; } return m; })()});
/* squaring-down: s ↦ s² − 2 on the clock of M = 2ᵖ − 1 */
nl('43·math7.sq',{cite:'the squaring-down technique',mk:()=>({M:pick([31,127,127])}),
  say:(p,x,nm)=>'the squaring-down test for '+p.M+' starts at 4 and replaces each s by s² − 2 on the clock of '+p.M+'; for s = '+nm+', give the next s',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=2&&s<p.M?((s*s-2)%p.M+p.M)%p.M:null; },
  w:(x,p)=>{ const s=wh(x), r=((s*s-2)%p.M+p.M)%p.M; return W_r43math7(Q(r),[['the 2 is not taken off',s*s%p.M],['the square is not put on the clock',s*s-2],['s is doubled, not squared',2*s-2],['2 is added, not taken off',(s*s+2)%p.M]]); },
  ln:(x,p,r)=>qs(x)+'² − 2 = '+(wh(x)*wh(x)-2)+' ≡ '+r+' on the clock of '+p.M});
sd('43·math7.counts','43·math7','whole numbers and primes',()=>pick([pick([30,60,90,120,6,12,24]),pick([24,50,100,200,1000,1009]),pick([13,17,29,37,41,53,61,73,89,97,101]),pick([2,3,4,5,6]),pick([4,14,67,42,111])]));
