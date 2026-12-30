/* 31·math5 How Fast Can Polynomials Catch a Function? (analysis, rung 31). Techniques: wobble-rate, slope-power, enough-powers,
   family-sum, zero-turns. Numbers only from the page: ω(f, λδ) ≤ (1 + λ) ω(f, δ); Eₙ(f) ≤ Cₖ‖f⁽ᵏ⁾‖/nᵏ; ⟨xᵃ, xᵇ⟩ = 1/(a + b + 1);
   the best n points are exact up to degree 2n − 1, each weight one over the family sum at its root (K = 9/8 gives 8/9); sines with
   zeros π/k apart. Other counts and widths are made-up cases. No amount with a unit, so number links only.
   No link: the enough-powers product itself (1/(4√3) and the like are never exact; its grid entries are linked instead). */
//@nl
const W3_r31math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* wobble-rate: splitting a gap into steps of δ gives ω(f, λδ) ≤ (1 + λ) ω(f, δ) */
nl('31·math5.wobble',{cite:'the wobble-rate technique',mk:()=>({l:pick([Q(2),Q(3),Q(4),Q(1,2),Q(5),Q(3,2)])}),
  say:(p,x,nm)=>'a continuous function wobbles by at most '+nm+' across a width δ; give the bound the steps give on its wobble across a width '+qs(p.l)+' times as wide',
  f:(x,p)=>qpos(x)?qm(qa(Q(1),p.l),x):null,
  w:(x,p)=>W3_r31math5(qm(qa(Q(1),p.l),x),[['the wobble is taken to grow just as the width, leaving off the 1',qm(p.l,x)],['the wobble is taken to stay the same',x],['the 1 is added after multiplying, not before',qa(qm(p.l,x),Q(1))]]),
  ln:(x,p,r)=>'ω ≤ (1 + '+qs(p.l)+') × '+qs(x)+' = '+r});
/* slope-power: with k slopes the bound goes as 1/nᵏ, so doubling the degree divides it by 2ᵏ */
nl('31·math5.power',{cite:'the slope-power technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a function with '+p.k+(p.k===1?' continuous slope':' continuous slopes')+' has a bound of '+nm+' on its miss Eₙ at degree n, from Cₖ‖f⁽ᵏ⁾‖/nᵏ; give that bound at twice the degree',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W3_r31math5(qd(x,Q(Math.pow(2,p.k))),[['one power of n is used whatever the slopes',qd(x,Q(2))],['the bound is divided by k, not by 2 to the power k',qd(x,Q(2*p.k))],['the bound is multiplied, as if a higher degree missed by more',qm(x,Q(Math.pow(2,p.k)))],['one more power is used than there are slopes',qd(x,Q(Math.pow(2,p.k+1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+['','','²','³'][p.k]+' = '+r});
/* enough-powers: the grid of the powers on [0, 1] has entries ⟨xᵃ, xᵇ⟩ = 1/(a + b + 1) */
nl('31·math5.gram',{cite:'the enough-powers technique',mk:()=>({b:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'on [0, 1] with the product ⟨f, g⟩ = the total of fg, the powers xᵃ and xᵇ are paired, with a = '+nm+' and b = '+p.b+'; give their product',
  f:(x,p)=>qpos(x)?qd(Q(1),qa(x,Q(p.b+1))):null,
  w:(x,p)=>W3_r31math5(qd(Q(1),qa(x,Q(p.b+1))),[['the powers are added and the 1 from the total is forgotten',qd(Q(1),qa(x,Q(p.b)))],['the powers are multiplied, not added',qd(Q(1),qa(qm(x,Q(p.b)),Q(1)))],['the fraction is turned over',qa(x,Q(p.b+1))]]),
  ln:(x,p,r)=>'1/('+qs(x)+' + '+p.b+' + 1) = '+r});
/* family-sum: the best n points are exact for every polynomial of degree up to 2n − 1 */
nl('31·math5.exact',{cite:'the family-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule integrates with the best points, the roots of the n-th member of a weight’s family, where n = '+nm+'; give the highest degree of polynomial it integrates exactly',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W3_r31math5(Q(2*n-1),[['a rule on n points is taken to be exact only up to degree n − 1, as for points chosen anyhow',Q(n-1)],['the degree is taken as twice the points',Q(2*n)],['the degree is taken as the number of points',Q(n)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − 1 = '+r});
/* family-sum: each weight is one over the family sum Kₙ at its root */
nl('31·math5.weight',{cite:'the family-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'the family sum Σ pₖ(x)²/hₖ over k below n, at one root of pₙ, comes to '+nm+'; give the weight the best-point rule puts on that root',
  f:x=>qpos(x)?qd(Q(1),x):null,
  w:x=>W3_r31math5(qd(Q(1),x),[['the sum itself is taken as the weight',x],['the total weight 2 of the interval is put on top',qd(Q(2),x)],['the sum is halved',qd(x,Q(2))]]),
  ln:(x,p,r)=>'λ = 1/'+qs(x)+' = '+r});
/* zero-turns: with q = k², the solution 0 at 0 is sin kx, with zeros π/k apart; inner zeros on (0, Lπ) are kL − 1 */
nl('31·math5.zeros',{cite:'the zero-turns technique',mk:()=>({L:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a string obeys y″ + k²y = 0 with k = '+nm+', held at 0 so that y is a sine, with zeros π/k apart; give how many still points it has strictly between 0 and '+(p.L===1?'π':p.L+'π'),
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k*p.L>=2&&k*p.L<=200?Q(k*p.L-1):null; },
  w:(x,p)=>{ const k=wh(x); return W3_r31math5(Q(k*p.L-1),[['the zero at the far end is counted',Q(k*p.L)],['both end zeros are counted',Q(k*p.L+1)],['the length is left out, as if the string ran from 0 to π',Q(k-1)],['the zeros are taken π/(2k) apart, half a wave each',Q(2*k*p.L-1)]]); },
  ln:(x,p,r)=>'zeros at π/'+qs(x)+' steps: '+qs(x)+' × '+p.L+' − 1 = '+r});
sd('31·math5.cases','31·math5','degrees, powers, wobbles and counts',()=>pick([pick([1,2,3,4,5,6,8,10]),pick([Q(1,2),Q(3,2),Q(9,8),Q(5,4),Q(1,4)])]));
