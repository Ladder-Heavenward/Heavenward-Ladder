/* 34·math How Do Holes Multiply and Pair? (topology, rung 34). Techniques: product-holes, clock-signs, pairing, kept-point-count.
   No amount with a unit on the page, so number links only, on the counts the page works with: the hole polynomial of n hinges,
   (1 + t)ⁿ, with 1, 2, 1 holes for two and 1, 3, 3, 1 for three; χ(X × Y) = χ(X)χ(Y) (a hollow ball has χ = 2); on the clock of a prime
   the k-holes number rₖ + tₖ + tₖ₋₁; a sphere wrapped d times has Λ = 1 + d. Other counts are cases.
   No link: the pairing technique (rₖ = r_{n−k} hands back the count it is given); the torus map's Λ = det(I − A) (−1 for the page's
   scrambler: its value is mostly 0 or below, which no later link can take). */
//@nl
const W_r34math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* product-holes: n circles multiplied have (1 + t)ⁿ, so n(n − 1)/2 two-holes */
nl('34·math.pairs',{cite:'the product-holes technique',mk:()=>({}),
  say:(p,x,nm)=>'a robot arm has '+nm+' hinges that each turn all the way round, so its positions are that many circles multiplied; give the number of 2-holes, the coefficient of t² in the product of the hole polynomials 1 + t',
  f:x=>{ const n=wh(x); return n&&n>=2&&n*(n-1)/2<=999?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r34math(Q(n*(n-1)/2),[['each pair of hinges is counted in both orders',Q(n*(n-1))],['the 1-holes are given',Q(n)],['the hole counts are added, not multiplied, so the circles give none',Q(0)],['each hinge is paired with itself too',Q(n*(n+1)/2)]]); },
  ln:(x,p,r)=>'coefficient of t² in (1 + t)^'+qs(x)+' = '+qs(x)+' · '+(wh(x)-1)+'/2 = '+r});
/* product-holes: the holes of every dimension together, (1 + 1)ⁿ */
nl('34·math.all',{cite:'the product-holes technique',mk:()=>({}),
  say:(p,x,nm)=>'a space is '+nm+' circles multiplied together, the positions of an arm with that many full-turn hinges; give the number of its holes of every dimension together, the hole polynomial read at t = 1',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r34math(Q(Math.pow(2,n)),[['the circles’ holes are added, not multiplied',Q(2*n)],['the polynomial is read at t = −1, the alternating count',Q(0)],['one hole for each hinge and one more is counted',Q(n+1)],['the number of hinges is squared',Q(n*n)]]); },
  ln:(x,p,r)=>'(1 + 1)^'+qs(x)+' = '+r});
/* product-holes: χ(X × Y) = χ(X)χ(Y) */
nl('34·math.chi',{cite:'the product-holes technique',mk:()=>pick([{y:'a hollow ball',c:2},{y:'three separate points',c:3},{y:'two separate hollow balls',c:4}]),
  say:(p,x,nm)=>'a space has alternating count '+nm+' and is multiplied by '+p.y+', of alternating count '+p.c+'; give the alternating count of the product',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.c<=999?Q(n*p.c):null; },
  w:(x,p)=>W_r34math(qm(x,Q(p.c)),[['the alternating counts are added',qa(x,Q(p.c))],['the second factor is taken to change nothing',x],['the second count is squared before multiplying',qm(x,Q(p.c*p.c))]]),
  ln:(x,p,r)=>'χ(X × Y) = '+qs(x)+' × '+p.c+' = '+r});
/* clock-signs: on the clock of a prime p the k-holes number rₖ + tₖ + tₖ₋₁ */
nl('34·math.clock',{cite:'the clock-signs technique',mk:()=>({t:pick([1,2,3]),s:pick([1,2])}),
  say:(p,x,nm)=>'a space’s whole-number Hₖ has '+nm+' whole-number directions and '+p.t+' clock part'+(p.t===1?'':'s')+' ℤ/2, and its Hₖ₋₁ has '+p.s+' clock part'+(p.s===1?'':'s')+' ℤ/2; give the dimension of its k-holes with signs on the clock of 2',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(n+p.t+p.s):null; },
  w:(x,p)=>W_r34math(Q(x.p+p.t+p.s),[['the clock parts are left out',x],['the extra from one dimension down is forgotten',Q(x.p+p.t)],['the clock parts in Hₖ itself are forgotten',Q(x.p+p.s)],['the clock parts are taken away, not added',Q(x.p-p.t-p.s)]]),
  ln:(x,p,r)=>'rₖ + tₖ + tₖ₋₁ = '+qs(x)+' + '+p.t+' + '+p.s+' = '+r});
/* kept-point-count: a map wrapping the sphere d times has Λ = 1 + d (H₀ gives 1, H₂ gives d) */
nl('34·math.kept',{cite:'the kept-point-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a continuous map of the hollow ball to itself wraps it '+nm+' times round, multiplying H₂ by that number; give its kept-point number Λ, the alternating sum of the middle sums',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=998?Q(n+1):null; },
  w:x=>W_r34math(qa(x,Q(1)),[['H₀ is left out',x],['the alternating count of the sphere, 2, is given for every map',Q(2)],['the signs are not alternated, but H₂ counted twice',qm(x,Q(2))],['the sphere’s count 2 is added to the wrapping',qa(x,Q(2))],['the wrapping is squared',qa(qm(x,x),Q(1))]]),
  ln:(x,p,r)=>'Λ = 1 + '+qs(x)+' = '+r});
sd('34·math.counts','34·math','hinges, counts and wrappings',()=>pick([pick([2,3,4,5,6]),pick([1,2,3,7,8,10])]));
