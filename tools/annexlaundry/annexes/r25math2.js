/* 25·math2 Where Do a Polynomial's Complex Roots Sit? (mathematics, rung 25). Techniques: hull, fence, two-point, all-at-once,
   root-squaring, every-k-th, bowed-row, whole-power, prime-digits.
   Numbers only from the page: the slope's roots average to the roots' average, so they add to (n − 1)/n of the roots' sum
   (2(4 + 4i)/3); the quick bound 1 + M (13 for z³ − 3z² + 4z − 12); V(a) − V(b) real roots or fewer by an even number; after one
   all-at-once round the guesses add to −uₙ₋₁/uₙ (3); z² − 3z + 2 squared to w² − 5w + 4, then 17, then 257, each middle number
   s² − 2P; every third count (2ⁿ + 2cos(nπ/3))/3 (22 for 6, 43 for 7); eₖ = aₖ over n choose k (11/3); power sums 2, 1, 3, 4, 7, ...
   123, and 3, 0, 2, s_{n+3} = s_{n+1} + s_n, ... 277.
   Other degrees, numbers in front, sign counts and sizes are made-up cases.
   No link: the fence polynomial's own root is found by bisection and is not exact; the prime-digits technique only proves that a
   polynomial cannot be factored, a yes or no, not an amount. */
//@nl
const W_r25math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hull: the n − 1 roots of the slope add to (n − 1)/n of the sum of the n roots, so both lists have one average */
nl('25·math2.hull',{cite:'the hull technique',mk:()=>({n:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a polynomial of degree '+p.n+' has roots adding to '+nm+'; the '+(p.n-1)+' '+(p.n===2?'root':'roots')+' of its slope have the same average as its own roots: give what the slope’s roots add to',
  f:(x,p)=>x.p>0?qm(x,Q(p.n-1,p.n)):null,
  w:(x,p)=>W_r25math2(qm(x,Q(p.n-1,p.n)),[['the slope’s roots are taken to add to the same sum',x],['the average is given, not the sum',qd(x,Q(p.n))],['the sum is multiplied by n − 1 and not divided by n',qm(x,Q(p.n-1))],['one root fewer is taken as one less in the sum',qsub(x,Q(1))]]),
  ln:(x,p,r)=>'('+(p.n-1)+'/'+p.n+') · '+qs(x)+' = '+r});
/* fence: the quick bound 1 + M, M the largest |uₖ/uₙ| below the top */
nl('25·math2.fence',{cite:'the fence technique',mk:()=>pick([{c:[3,4,12]},{c:[2,5,6]},{c:[1,6,8]},{c:[4,4,9]},{c:[2,3,10]}]),
  say:(p,x,nm)=>'a polynomial of degree 3 has top number '+nm+', and the sizes of its other numbers in front are '+p.c.join(', ')+'; every root has size at most 1 + M, M the largest of those sizes over the top number’s: give 1 + M',
  f:(x,p)=>x.p>0?qa(Q(1),qd(Q(Math.max(...p.c)),x)):null,
  w:(x,p)=>{ const M=Math.max(...p.c), s=p.c[0]+p.c[1]+p.c[2]; return W_r25math2(qa(Q(1),qd(Q(M),x)),[['the sizes are not divided by the top number',Q(1+M)],['the 1 is left off',qd(Q(M),x)],['all the sizes are added for M',qa(Q(1),qd(Q(s),x))],['only the last number in front is used',qa(Q(1),qd(Q(p.c[2]),x))]]); },
  ln:(x,p,r)=>'1 + '+Math.max(...p.c)+' ÷ '+qs(x)+' = '+r});
/* two-point: at most V(a) − V(b) real roots in a < x ≤ b */
nl('25·math2.count',{cite:'the two-point technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a polynomial and its slopes, listed at a point a, change sign '+nm+' times, and at a point b past a they change sign '+p.k+(p.k===1?' time':' times')+'; give the most real roots it can have between a and b',
  f:(x,p)=>{ const v=wh(x); return v&&v>p.k&&v<=12?Q(v-p.k):null; },
  w:(x,p)=>{ const v=wh(x); return v?W_r25math2(Q(v-p.k),[['the two counts are added',Q(v+p.k)],['the count at a alone is taken',Q(v)],['the count at b alone is taken',Q(p.k)],['the even number is taken off as if it had to go',v-p.k>2?Q(v-p.k-2):null]]):[]; },
  ln:(x,p,r)=>'V(a) − V(b) = '+qs(x)+' − '+p.k+' = '+r});
/* all-at-once: after one round the guesses add to −uₙ₋₁/uₙ, the sum of the roots */
nl('25·math2.guess',{cite:'the all-at-once technique',mk:()=>pick([{k:3,m:12},{k:6,m:6},{k:4,m:8},{k:5,m:2},{k:9,m:3}]),
  say:(p,x,nm)=>'the all-at-once step chases every root of a cubic whose top number is '+nm+', whose next number in front is −'+p.k+' and whose last is −'+p.m+'; after the first round the guesses add to the sum of the roots, −uₙ₋₁/uₙ: give what they add to',
  f:(x,p)=>x.p>0?qd(Q(p.k),x):null,
  w:(x,p)=>W_r25math2(qd(Q(p.k),x),[['the next number is not divided by the top',Q(p.k)],['the division is turned over',qd(x,Q(p.k))],['the last number is used, as for the product of the roots',qd(Q(p.m),x)]]),
  ln:(x,p,r)=>'−(−'+p.k+') ÷ '+qs(x)+' = '+r});
/* root-squaring: z² − sz + P squared gives w² − (s² − 2P)w + P² */
nl('25·math2.square',{cite:'the root-squaring technique',mk:()=>({P:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'the polynomial z² − '+nm+'z + '+p.P+' is multiplied by its own value at −z, squaring each root; the result is w² − Bw + '+(p.P*p.P)+' in w = z², with B = s² − 2P: give B',
  f:(x,p)=>x.p>0&&qlt(Q(2*p.P),qm(x,x))?qsub(qm(x,x),Q(2*p.P)):null,
  w:(x,p)=>W_r25math2(qsub(qm(x,x),Q(2*p.P)),[['the cross term 2P is forgotten',qm(x,x)],['the cross term is added',qa(qm(x,x),Q(2*p.P))],['P is taken once, not twice',qsub(qm(x,x),Q(p.P))],['the middle number is doubled, not squared',qsub(qm(x,Q(2)),Q(2*p.P))]]),
  ln:(x,p,r)=>'B = '+qs(x)+'² − 2 · '+p.P+' = '+r});
/* every-k-th: choices of n toppings whose count is a multiple of 3, (2ⁿ + 2cos(nπ/3))/3 */
nl('25·math2.third',{cite:'the every-k-th technique',mk:()=>({}),
  say:(p,x,nm)=>'a pizza may have any choice of '+nm+' toppings, none included; averaging (1 + x)ⁿ at the three equal parts of a turn keeps every third term: give how many choices have a number of toppings that is a multiple of 3',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q((Math.pow(2,n)+[2,1,-1,-2,-1,1][n%6])/3):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const r=Q((Math.pow(2,n)+[2,1,-1,-2,-1,1][n%6])/3); return W_r25math2(r,[['the two turned terms are taken as 1 each, whatever n is',Q(Math.pow(2,n)+2,3)],['the even part is used, as for every second term',Q(Math.pow(2,n-1))],['all the choices are shared out evenly',Q(Math.pow(2,n),3)],['the empty choice is left out',qsub(r,Q(1))]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '(2^'+n+' + 2cos('+n+'π/3)) ÷ 3 = ('+Math.pow(2,n)+' + '+[2,1,-1,-2,-1,1][n%6]+') ÷ 3 = '+r; }});
/* bowed-row: eₖ is aₖ over the choose number n over k */
nl('25·math2.bow',{cite:'the bowed-row technique',mk:()=>pick([{n:3,k:1,C:3},{n:3,k:2,C:3},{n:4,k:1,C:4},{n:4,k:2,C:6},{n:4,k:3,C:4},{n:5,k:1,C:5},{n:5,k:2,C:10},{n:6,k:1,C:6}]),
  say:(p,x,nm)=>'a polynomial of degree '+p.n+' has '+nm+' in front of x'+(p.k===1?'':['','','²','³'][p.k])+'; to test the bow, divide by the choose number '+p.n+' over '+p.k+', which is '+p.C+': give e'+['','₁','₂','₃'][p.k],
  f:(x,p)=>x.p>0?qd(x,Q(p.C)):null,
  w:(x,p)=>W_r25math2(qd(x,Q(p.C)),[['the number is multiplied by the choose number',qm(x,Q(p.C))],['it is divided by the degree',qd(x,Q(p.n))],['it is divided by the power k',qd(x,Q(p.k))],['it is divided by all 2ⁿ choices',qd(x,Q(Math.pow(2,p.n)))]]),
  ln:(x,p,r)=>'e = '+qs(x)+' ÷ '+p.C+' = '+r});
/* whole-power: the n-th power sum of the roots, from the polynomial's own rule */
const S_r25math2=(a,b,c,n,k)=>{ const s=k===3?[a,b,c]:[a,b]; while(s.length<=n) s.push(k===3?s[s.length-2]+s[s.length-3]:s[s.length-1]+s[s.length-2]); return s[n]; };
nl('25·math2.power',{cite:'the whole-power technique',mk:()=>pick([{k:2},{k:3}]),
  say:(p,x,nm)=>p.k===2?'the roots φ and ψ of t² = t + 1 have power sums sₙ = φⁿ + ψⁿ with s₀ = 2, s₁ = 1 and each the sum of the two before; give s for n = '+nm+', the whole number φⁿ closes in on'
    :'the roots of r³ = r + 1 have power sums with s₀ = 3, s₁ = 0, s₂ = 2 and s(n + 3) = s(n + 1) + s(n); give s for n = '+nm+', the whole number the n-th power of the real root closes in on',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=(p.k===2?14:24)?Q(S_r25math2(p.k===2?2:3,p.k===2?1:0,2,n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const s=m=>S_r25math2(p.k===2?2:3,p.k===2?1:0,2,m,p.k); return W_r25math2(Q(s(n)),[['the list is read one place early',Q(s(n-1))],['the list is read one place late',Q(s(n+1))],p.k===2?['the rabbit counts from 1 and 1 are used',Q(S_r25math2(1,1,0,n-1,2))]:['the list is started from 1, 1, 1',Q(S_r25math2(1,1,1,n,3))]]); },
  ln:(x,p,r)=>(p.k===2?'2, 1, 3, 4, 7, … each the sum of the two before':'3, 0, 2, 3, 2, 5, … each the sum of the second and third before')+', at n = '+qs(x)+': '+r});
sd('25·math2.counts','25·math2','degrees, sign counts and numbers in front',()=>pick([1,2,3,4,5,6,7,8,9,10,11,12]));
