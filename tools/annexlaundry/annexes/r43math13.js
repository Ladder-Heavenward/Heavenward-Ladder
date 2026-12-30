/* 43·math13 How Does a Machine Do Clock Arithmetic Fast? (mathematics, rung 43). Techniques: digit-pass, error-halving, pair-root,
   two-squares, full-order, squaring-list, plane-count.
   Nothing with a unit, so number links only, on the page's numbers: n′ ≡ −n⁻¹ on the clock of 10 (97 gives 7), two passes taking
   1292 to 75 on the clock of 97; a root a^((p + 1)/4) on a clock three more than a multiple of 4 (5 on the clock of 19 gives 9);
   p − 1 = 2ˢd (41: s = 3); 41 = 5² + 4² from the gcd steps; the order of 5 on the clock of 97 is 96; the list 4, 14, 8, 0 on the
   clock of 31; t with (t + 1)³ above m and at most 3t planes (1290 and 3870 for 2³¹).
   No link: the pair-root technique gives the same root as the error-halving one by pair products; its only number of its own is
   the power (p + 1)/2, a step too slight to be a link. */
//@nl
const W_r43math13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const E_r43math13=(a,e,m)=>{ let r=1; a%=m; while(e>0){ if(e&1) r=r*a%m; a=a*a%m; e>>=1; } return r; };
const P_r43math13=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const I10_r43math13=d=>[1,3,7,9].find(u=>d*u%10===1);
/* digit-pass: T + mn with m = (T mod 10) · n′ on the clock of 10, then drop a digit; k passes */
const DP_r43math13=(T,n,k)=>{ const np=(10-I10_r43math13(n%10))%10; for(let i=0;i<k;i++){ const m=(T%10)*np%10; T=(T+m*n)/10; } return T; };
/* digit-pass: only the undo of the clock's last digit is kept, n′ ≡ −n⁻¹ on the clock of 10 */
nl('43·math13.nprime',{cite:'the digit-pass technique',mk:()=>({}),
  say:(p,x,nm)=>'a clock of '+nm+' is reduced in round form one decimal digit at a time; give n′, minus the undo of its last digit on the clock of 10',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>99999||n%2===0||n%5===0) return null; return Q((10-I10_r43math13(n%10))%10); },
  w:x=>{ const n=wh(x), u=I10_r43math13(n%10); return W_r43math13(Q((10-u)%10),[['the minus is forgotten: the undo itself',u],['the last digit itself is taken',n%10],['the last digit is taken from 10',10-n%10]]); },
  ln:(x,p,r)=>'last digit '+(wh(x)%10)+', undo '+I10_r43math13(wh(x)%10)+', so n′ = −'+I10_r43math13(wh(x)%10)+' ≡ '+r});
/* digit-pass: two passes reduce T to T/100 on the clock of n */
nl('43·math13.pass',{cite:'the digit-pass technique',mk:()=>{ const n=pick([97,89,83,91,77]); return {n,np:(10-I10_r43math13(n%10))%10}; },
  say:(p,x,nm)=>'on the clock of '+p.n+', with n′ = '+p.np+', a reduction in round form takes '+nm+' through two passes, each adding the multiple of '+p.n+' that makes the last digit 0 and dropping that digit; give the result',
  f:(x,p)=>{ const T=wh(x); if(T===null||T<1||T>99999) return null; const r=DP_r43math13(T,p.n,2); return r>0?Q(r):null; },
  w:(x,p)=>{ const T=wh(x); return W_r43math13(Q(DP_r43math13(T,p.n,2)),[['one pass only is made',DP_r43math13(T,p.n,1)],['the digits are dropped without adding the multiple',Math.floor(T/100)],['a plain remainder is taken, not the round form',T%p.n],['a third pass is made',DP_r43math13(T,p.n,3)]]); },
  ln:(x,p,r)=>qs(x)+' → '+DP_r43math13(wh(x),p.n,1)+' → '+r});
/* error-halving: on a clock p three more than a multiple of 4 a root of a square a is a^((p + 1)/4) */
nl('43·math13.root',{cite:'the error-halving technique',mk:()=>({p:pick([19,23,31,43,47])}),
  say:(p,x,nm)=>'on the clock of '+p.p+', three more than a multiple of 4, the hour '+nm+' is a square; give its root a^(('+p.p+' + 1)/4)',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>=p.p) return null; const r=E_r43math13(a,(p.p+1)/4,p.p); return r*r%p.p===a?Q(r):null; },
  w:(x,p)=>{ const a=wh(x), r=E_r43math13(a,(p.p+1)/4,p.p), o=[['the power (p + 1)/2 is taken, which gives back the hour itself',a],['the hour is multiplied by the power, not raised to it',a*(p.p+1)/4%p.p],['the power (p − 1)/4 is used, rounded down',E_r43math13(a,Math.floor((p.p-1)/4),p.p)],['the power (p + 3)/4 is used',E_r43math13(a,(p.p+3)/4,p.p)]].filter(z=>z[1]!==p.p-r); return W_r43math13(Q(r),o); },
  ln:(x,p,r)=>qs(x)+'^'+((p.p+1)/4)+' on the clock of '+p.p+' = '+r});
/* error-halving: write p − 1 = 2ˢd with d odd; at most s rounds are needed */
nl('43·math13.rounds',{cite:'the error-halving technique',mk:()=>({}),
  say:(p,x,nm)=>'the error-halving technique runs on the clock of the prime '+nm+', writing one less than it as 2ˢ times an odd number; give s, the most rounds it needs',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>99999||!P_r43math13(n)) return null; let m=n-1, s=0; while(m%2===0){ m/=2; s++; } return Q(s); },
  w:x=>{ const n=wh(x); let m=n-1, s=0; while(m%2===0){ m/=2; s++; } return W_r43math13(Q(s),[['the odd part is given',m],['one is added for the last check',s+1],['p − 1 is halved once only',(n-1)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); let m=n-1, s=0; while(m%2===0){ m/=2; s++; } return qs(x)+' − 1 = 2^'+s+' · '+m+', so s = '+r; }});
/* two-squares: run the gcd steps on p and a root of −1 below p/2; the first remainder below √p is a, and p − a² is a square */
const TS_r43math13=p=>{ let c=2; while(E_r43math13(c,(p-1)/2,p)!==p-1) c++; let r=E_r43math13(c,(p-1)/4,p); if(r>p/2) r=p-r; let a=p, b=r, prev=p; while(b*b>p){ const t=a%b; prev=b; a=b; b=t; } return {r,a:b,prev}; };
nl('43·math13.twosq',{cite:'the two-squares technique',mk:()=>({}),
  say:(p,x,nm)=>'the prime '+nm+' is one more than a multiple of 4; run the gcd steps on it and a root of −1 below half of it, and give the first remainder below its root, the a with that prime − a² a square',
  f:x=>{ const n=wh(x); if(n===null||n<5||n>997||n%4!==1||!P_r43math13(n)) return null; return Q(TS_r43math13(n).a); },
  w:x=>{ const n=wh(x), t=TS_r43math13(n), b=Math.round(Math.sqrt(n-t.a*t.a)); return W_r43math13(Q(t.a),[['the other square’s root is given',b],['the root of −1 is given',t.r],['the remainder before the stop is given',t.prev],['the whole part of the prime’s root is given',Math.floor(Math.sqrt(n))],['the square left over is given, not a',n-t.a*t.a],['a² is given, not a',t.a*t.a]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=TS_r43math13(n); return 'root of −1: '+t.r+'; first remainder below √'+n+' = '+r+', and '+n+' − '+r+'² = '+(n-t.a*t.a); }});
/* full-order: the order of a on the clock of a prime p, a divisor of p − 1 */
nl('43·math13.order',{cite:'the full-order technique',mk:()=>({a:pick([2,3,5])}),
  say:(p,x,nm)=>'on the clock of the prime '+nm+', give the order of '+p.a+', the least power that gives 1',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<7||n>997||!P_r43math13(n)||n===p.a) return null; let k=1, v=p.a%n; while(v!==1){ v=v*p.a%n; k++; } return Q(k); },
  w:(x,p)=>{ const n=wh(x); let k=1, v=p.a%n; while(v!==1){ v=v*p.a%n; k++; } return W_r43math13(Q(k),[['the order is taken to be full, p − 1',n-1],['half of p − 1 is taken',(n-1)/2],['the prime itself is given',n],['twice the order is given',2*k]]); },
  ln:(x,p,r)=>'the least k with '+p.a+'^k ≡ 1 on the clock of '+qs(x)+' is '+r});
/* squaring-list: s → s² − 2 on the clock of M = 2ᵖ − 1 */
nl('43·math13.lucas',{cite:'the squaring-list technique',mk:()=>({M:pick([31,127,127])}),
  say:(p,x,nm)=>'a squaring list for '+p.M+', one below a power of two, has reached '+nm+' on the clock of '+p.M+'; give its next value, the square less 2',
  f:(x,p)=>{ const s=wh(x); if(s===null||s<1||s>=p.M) return null; const r=((s*s-2)%p.M+p.M)%p.M; return r>0?Q(r):null; },
  w:(x,p)=>{ const s=wh(x), r=((s*s-2)%p.M+p.M)%p.M; return W_r43math13(Q(r),[['the 2 is not taken away',s*s%p.M],['the 2 is taken away before squaring',((s-2)*(s-2))%p.M],['the square less 2 is not read on the clock',s*s-2],['the hour is doubled, not squared',((2*s-2)%p.M+p.M)%p.M]]); },
  ln:(x,p,r)=>qs(x)+'² − 2 on the clock of '+p.M+' = '+r});
/* plane-count: the least t with (t + 1)³ above m; triples then lie on at most 3t planes */
nl('43·math13.planes',{cite:'the plane-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a multiply-and-add generator works on the clock of '+nm+'; with t the least whole number whose (t + 1)³ is above that clock, give the most planes its triples need, 3t',
  f:x=>{ const m=wh(x); if(m===null||m<2||m>99999) return null; let t=1; while(Math.pow(t+1,3)<=m) t++; return Q(3*t); },
  w:x=>{ const m=wh(x); let t=1; while(Math.pow(t+1,3)<=m) t++; let u=1; while(Math.pow(u+1,3)<m) u++; return W_r43math13(Q(3*t),[['t itself is given',t],['t + 1 is used',3*(t+1)],['(t + 1)³ is taken at least the clock, not above it',3*u]]); },
  ln:(x,p,r)=>{ const m=wh(x); let t=1; while(Math.pow(t+1,3)<=m) t++; return (t+1)+'³ = '+Math.pow(t+1,3)+' > '+m+', t = '+t+', 3t = '+r; }});
sd('43·math13.counts','43·math13','clocks, primes, hours and numbers to reduce',()=>Math.random()<0.5?pick([13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197]):pick([pick([97,89,83,73,61]),pick([4,5,6,7,9,14]),pick([125,343,500,729,1000]),pick([150,292,580,800])]));
