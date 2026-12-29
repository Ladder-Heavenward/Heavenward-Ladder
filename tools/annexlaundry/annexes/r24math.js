/* 24·math How Do You Approximate a Hard Equation by Series? (mathematics, rung 24). Techniques: drifting-pace, one-wave balance,
   balance-hunt, turning-point, bend, fixed-recipe, straight-chain, master-sum. No amount with a unit on the page, so number links
   only, on what the page computes: ω ≈ 1 + ⅜εa²; ω² = 1 + ¾εA² − F/A (ε = 4/3, F = 2 gives ω = 2 at A = 2); the door opens to about
   εV; (k + 2)(k + 1)u_{k+2} = u_{k−1}; the bend sum 1 − t + t² − ⋯ = 1/(1 + t) for t below 1; y_{n+1} = area of A_n, one power up;
   the straight chain's gap s³ then s⁷, the order 2k + 1; the master ratio (j + a)(j + b)/((j + c)(j + 1)) and the rising product.
   Every technique has a link. */
//@nl
const P_r24math=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r24math=(a,b,d)=>{ let s=Q(1); for(let i=0;i<b;i++) s=qm(s,qa(a,Q((d||1)*i))); return s; };
/* drifting-pace: x″ + x + εx³ = 0 let go from height a swings at ω ≈ 1 + ⅜εa² */
nl('24·math.drift',{cite:'the drifting-pace technique',mk:()=>({a:pick([1,2])}),
  say:(p,x,nm)=>'a swing obeys x″ + x + εx³ = 0 with ε = '+nm+', let go from height '+p.a+' at rest; removing the push in time with the swing gives ω₁ = ⅜ times the height squared: give the pace ω ≈ 1 + εω₁',
  f:(x,p)=>x&&x.p>0&&x.p<=x.q?qa(Q(1),qm(x,Q(3*p.a*p.a,8))):null,
  w:(x,p)=>W_r24math(qa(Q(1),qm(x,Q(3*p.a*p.a,8))),[['the height squared is left out',qa(Q(1),qm(x,Q(3,8)))],['ω² ≈ 1 + 2εω₁ is read as the pace itself',qa(Q(1),qm(x,Q(3*p.a*p.a,4)))],['the stiff cord is taken to slow the swing',qa(Q(1),qn(qm(x,Q(3*p.a*p.a,8))))],['the whole cube is kept, not its ¾ share in time with the swing',qa(Q(1),qm(x,Q(p.a*p.a,2)))]]),
  ln:(x,p,r)=>'ω ≈ 1 + ⅜ · '+P_r24math(x)+' · '+p.a+'² = '+r});
/* one-wave balance: ω² = 1 + ¾εA² − F/A, one pace for each size */
nl('24·math.wave',{cite:'the one-wave balance technique',mk:()=>pick([{e:Q(4,3),F:2},{e:Q(4,3),F:1},{e:Q(4),F:2},{e:Q(2,3),F:1}]),
  say:(p,x,nm)=>'a stiffening spring is shaken: x″ + x + εx³ = F cos ωt with ε = '+qs(p.e)+' and F = '+p.F+'; balancing the one wave at the motor’s pace gives ω² = 1 + ¾εA² − F/A: give ω² for the size A = '+nm,
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qa(qa(Q(1),qm(qm(Q(3,4),p.e),qm(x,x))),qn(qd(Q(p.F),x))); return r.p>0?r:null; },
  w:(x,p)=>W_r24math(qa(qa(Q(1),qm(qm(Q(3,4),p.e),qm(x,x))),qn(qd(Q(p.F),x))),[['the push is put on the other side',qa(qa(Q(1),qm(qm(Q(3,4),p.e),qm(x,x))),qd(Q(p.F),x))],['the ¾ from the triple angle is dropped',qa(qa(Q(1),qm(p.e,qm(x,x))),qn(qd(Q(p.F),x)))],['F times the size is taken, not F over it',qa(qa(Q(1),qm(qm(Q(3,4),p.e),qm(x,x))),qn(qm(Q(p.F),x)))],['the plain spring’s 1 is forgotten',qa(qm(qm(Q(3,4),p.e),qm(x,x)),qn(qd(Q(p.F),x)))]]),
  ln:(x,p,r)=>'ω² = 1 + ¾ · '+P_r24math(p.e)+' · '+P_r24math(x)+'² − '+p.F+'/'+P_r24math(x)+' = '+r});
/* balance-hunt: εy″ + y′ + y = 0, kicked open at speed V: the thin layer settles at about εV */
nl('24·math.door',{cite:'the balance-hunt technique',mk:()=>({e:pick([Q(1,10),Q(1,20),Q(1,5),Q(1,4)])}),
  say:(p,x,nm)=>'a light door obeys εy″ + y′ + y = 0 with ε = '+qs(p.e)+', shut at y = 0 and kicked open at speed '+nm+'; on the fast clock s = t/ε the thin layer gives y = c(1 − e^(−t/ε)) with the start fixing c: give how far it opens, about c',
  f:(x,p)=>x&&x.p>0?qm(x,p.e):null,
  w:(x,p)=>W_r24math(qm(x,p.e),[['the kick speed is divided by the mass, not multiplied',qd(x,p.e)],['the door is taken to open by the kick speed itself',x],['the mass is squared, from the ε in front of y″ and the stretch',qm(x,qm(p.e,p.e))]]),
  ln:(x,p,r)=>'c = εV = '+P_r24math(p.e)+' × '+P_r24math(x)+' = '+r});
/* turning-point: y″ = xy balanced at xᵏ gives (k + 2)(k + 1)u_{k+2} = u_{k−1} */
nl('24·math.turn',{cite:'the turning-point technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a sum solution of y″ = xy has coefficient '+nm+' on x to the power '+(p.k-1)+'; balancing x to the power '+p.k+' gives (k + 2)(k + 1)u_(k+2) = u_(k−1): give the coefficient on x to the power '+(p.k+2),
  f:(x,p)=>x&&x.p>0?qd(x,Q((p.k+2)*(p.k+1))):null,
  w:(x,p)=>W_r24math(qd(x,Q((p.k+2)*(p.k+1))),[['only one factor is divided out',qd(x,Q(p.k+2))],['the factors multiply instead of divide',qm(x,Q((p.k+2)*(p.k+1)))],['the factors are counted one lower',qd(x,Q((p.k+1)*p.k))]]),
  ln:(x,p,r)=>'u = '+P_r24math(x)+' ÷ ('+(p.k+2)+' · '+(p.k+1)+') = '+r});
/* bend: the knob sum 1 − t + t² − t³ + ⋯ reaches 1/(1 + t) for t below 1 */
nl('24·math.bend',{cite:'the bend technique',mk:()=>({}),
  say:(p,x,nm)=>'bending y′ = −y², y(0) = 1, from y′ = 0 by a knob and setting the knob to 1 gives the sum 1 − t + t² − t³ + ⋯; give what it adds to at t = '+nm+', where it still reaches',
  f:x=>x&&x.p>0&&x.p<x.q?qi(qa(Q(1),x)):null,
  w:x=>W_r24math(qi(qa(Q(1),x)),[['the signs are dropped, giving 1/(1 − t)',qi(qa(Q(1),qn(x)))],['only the first two terms are kept',qa(Q(1),qn(x))],['the sum is taken as 1 + t',qa(Q(1),x)]]),
  ln:(x,p,r)=>'1/(1 + '+qs(x)+') = '+r});
/* fixed-recipe: each piece of the solution is the area of the last piece of the square, one power up */
nl('24·math.recipe',{cite:'the fixed-recipe technique',mk:()=>({m:pick([2,4,6])}),
  say:(p,x,nm)=>'for y′ = 1 + y² written as y = s + the area of y², a piece of the square is '+nm+' times s to the power '+p.m+'; the next piece of the solution is its area from 0 to s: give that piece’s coefficient on s to the power '+(p.m+1),
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.m+1)):null,
  w:(x,p)=>W_r24math(qd(x,Q(p.m+1)),[['the area multiplies by the new power instead of dividing',qm(x,Q(p.m+1))],['the old power is divided out, as for a slope',qd(x,Q(p.m))],['the power is raised by two',qd(x,Q(p.m+2))]]),
  ln:(x,p,r)=>'area of '+P_r24math(x)+'s^'+p.m+' = '+P_r24math(x)+'/'+(p.m+1)+' · s^'+(p.m+1)+': '+r});
/* straight-chain: a gap of order sᵏ is squared, and one area adds a power: the next gap is of order s to the 2k + 1 */
nl('24·math.chain',{cite:'the straight-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight-chain guess for y′ = 1 + y² is off by a gap of order s to the power '+nm+'; the next gap comes from the square of this one, put through one area: give the power of s of the next gap',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=60?Q(2*k+1):null; },
  w:x=>{ const k=wh(x); return W_r24math(Q(2*k+1),[['the area’s extra power is forgotten',Q(2*k)],['each step is taken to add one right term, two powers',Q(k+2)],['the power is squared, not the gap',Q(k*k)]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* master-sum: the next coefficient from the ratio (j + a)(j + b)/((j + c)(j + 1)) */
nl('24·math.master',{cite:'the master-sum technique',mk:()=>{ const c=pick([[Q(1,2),Q(1,2),Q(1)],[Q(2),Q(1),Q(1)],[Q(3),Q(1),Q(1)],[Q(1),Q(1),Q(2)]]); return {a:c[0],b:c[1],c:c[2],j:rint(0,3)}; },
  say:(p,x,nm)=>'a master sum M(a, b; c; x) has a = '+qs(p.a)+', b = '+qs(p.b)+' and c = '+qs(p.c)+', and its coefficient on x to the power '+p.j+' is '+nm+'; neighbours have the ratio (j + a)(j + b)/((j + c)(j + 1)): give the coefficient on x to the power '+(p.j+1),
  f:(x,p)=>x&&x.p>0?qm(x,qd(qm(qa(Q(p.j),p.a),qa(Q(p.j),p.b)),qm(qa(Q(p.j),p.c),Q(p.j+1)))):null,
  w:(x,p)=>{ const J=Q(p.j), r=qm(x,qd(qm(qa(J,p.a),qa(J,p.b)),qm(qa(J,p.c),Q(p.j+1)))); return W_r24math(r,[['the j + 1 below is forgotten',qm(x,qd(qm(qa(J,p.a),qa(J,p.b)),qa(J,p.c)))],['the ratio is turned over',qm(x,qd(qm(qa(J,p.c),Q(p.j+1)),qm(qa(J,p.a),qa(J,p.b))))],['the ratio is taken at j + 1, one step late',qm(x,qd(qm(qa(Q(p.j+1),p.a),qa(Q(p.j+1),p.b)),qm(qa(Q(p.j+1),p.c),Q(p.j+2))))]]); },
  ln:(x,p,r)=>P_r24math(x)+' × ('+p.j+' + '+qs(p.a)+')('+p.j+' + '+qs(p.b)+') ÷ (('+p.j+' + '+qs(p.c)+')('+p.j+' + 1)) = '+r});
/* master-sum: the rising product (a)ⱼ = a(a + 1)⋯(a + j − 1) */
nl('24·math.rising',{cite:'the master-sum technique',mk:()=>({j:pick([2,3,4])}),
  say:(p,x,nm)=>'the rising product of '+nm+' over '+p.j+' factors is it times one more, and so on, '+p.j+' factors in all: give it',
  f:(x,p)=>x&&x.p>0?R_r24math(x,p.j):null,
  w:(x,p)=>W_r24math(R_r24math(x,p.j),[['the number is raised to the power instead',qpow(x,p.j)],['one factor too many is taken',R_r24math(x,p.j+1)],['the factors fall instead of rise',R_r24math(x,p.j,-1)],['the factors are added',qa(qm(x,Q(p.j)),Q(p.j*(p.j-1)/2))]]),
  ln:(x,p,r)=>'('+qs(x)+')'+['','','₂','₃','₄'][p.j]+' = '+Array.from({length:p.j},(_,i)=>i?'('+qs(x)+' + '+i+')':qs(x)).join(' · ')+' = '+r});
sd('24·math.smalls','24·math','small numbers, sizes and coefficients',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(1),Q(2),Q(3),Q(4),Q(5),Q(6),Q(10),Q(12)]));
