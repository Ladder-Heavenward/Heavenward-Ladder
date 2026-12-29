/* 23·math3 How Do You Squeeze Out the Digits of π? (mathematics, rung 23). Techniques: nested-root, positive-area, rim-sum,
   closed-estimate, merge. Numbers only from the page: each nested-root factor cuts the error to a quarter; ∫₀¹ x⁴(1 − x)⁴/(1 + x²) dx
   = 22/7 − π, its pieces areas of powers, 1/(k + 1); the bottom 1 + x² between 1 and 2 fences the gap between half and all of the
   top's area; e² = 1 − b²/a² and h = ((a − b)/(a + b))² for an oval with half-axes a and b (5 m and 3 m on the page); stretches kept as
   T/Q, one piece T = 1, Q = a + 1, merged by Q = Q₁Q₂ and T = T₁Q₂ + T₂ (pairs 3/2, 5/12).
   The oval's rim is π times a sum, so no answer in metres can be exact: the half-axes stay plain numbers and there are no stations.
   No link: the closed estimates hold a square root and π and come out exact for no oval but a circle. */
//@nl
const W_r23math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r23math3=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* nested-root: each new factor of the product cuts the error to a quarter */
nl('23·math3.quarter',{cite:'the nested-root technique',mk:()=>({k:pick([1,2,2,3])}),
  say:(p,x,nm)=>'the product of nested root halves gives π off by '+nm+' millionths; each new factor cuts the error to a quarter: give the error, in millionths, after '+p.k+' more '+(p.k===1?'factor':'factors'),
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,Q(Math.pow(4,p.k))); return OK_r23math3(v)?v:null; },
  w:(x,p)=>W_r23math3(qd(x,Q(Math.pow(4,p.k))),[['each factor is taken to halve the error',qd(x,Q(Math.pow(2,p.k)))],['the quarter is taken once for all the factors',p.k>1?qd(x,Q(4)):null],['the quarters are added, not multiplied',qd(x,Q(4*p.k))],['each factor is taken to cut the error by a fifth',qd(x,Q(Math.pow(5,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 4'+(p.k>1?'^'+p.k:'')+' = '+r});
/* positive-area: each piece of the divided top is the area of a power, ∫₀¹ xᵏ dx = 1/(k + 1) */
nl('23·math3.power',{cite:'the positive-area technique',mk:()=>({}),
  say:(p,x,nm)=>'after the division, the area that is a fraction less π is worked out piece by piece from antiderivatives; give the area under x to the power '+nm+' from 0 to 1',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=11?Q(1,k+1):null; },
  w:x=>{ const k=wh(x); return W_r23math3(Q(1,k+1),[['the power is not raised by one, 1/k',Q(1,k)],['the antiderivative is read at 1 without dividing, 1',Q(1)],['the power is raised by one on top as well, (k + 1)/(k + 2)',Q(k+1,k+2)],['the slope is taken, k',Q(k)]]); },
  ln:(x,p,r)=>'x^'+(wh(x)+1)+' ÷ '+(wh(x)+1)+' from 0 to 1 = '+r});
/* positive-area: the bottom 1 + x² lies between 1 and 2, so the gap lies between half and all of the top's area */
nl('23·math3.fence',{cite:'the positive-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a top that is never below 0 has area '+nm+' thousandths on [0, 1], and the bottom 1 + x² lies between 1 and 2; give the least the gap, the area of top over bottom, can be, in thousandths',
  f:x=>qpos(x)&&x.p<=999?qm(x,Q(1,2)):null,
  w:x=>W_r23math3(qm(x,Q(1,2)),[['the largest the gap can be is given, the bottom taken as 1',x],['the bottom is multiplied in, not divided',qm(x,Q(2))],['the middle of the bottom, 3/2, is used',qm(x,Q(2,3))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* rim-sum: e² = 1 − b²/a² for half-axes a ≥ b */
nl('23·math3.ecc',{cite:'the rim-sum technique',mk:()=>({b:pick([1,1,1,2])}),
  say:(p,x,nm)=>'an oval has long half-axis '+nm+' and short half-axis '+p.b+', in metres; the rim-sum runs in powers of e² = 1 − b²/a²: give e²',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.b),x)) return null; const v=qsub(Q(1),qd(Q(p.b*p.b),qm(x,x))); return OK_r23math3(v)?v:null; },
  w:(x,p)=>W_r23math3(qsub(Q(1),qd(Q(p.b*p.b),qm(x,x))),[['the half-axes are not squared, 1 − b/a',qsub(Q(1),qd(Q(p.b),x))],['b²/a² itself is given',qd(Q(p.b*p.b),qm(x,x))],['the square is taken of 1 − b/a',qm(qsub(Q(1),qd(Q(p.b),x)),qsub(Q(1),qd(Q(p.b),x)))]]),
  ln:(x,p,r)=>'1 − '+p.b+'² ÷ '+qs(x)+'² = '+r});
/* closed-estimate: the stretch measure h = ((a − b)/(a + b))² */
nl('23·math3.stretch',{cite:'the closed-estimate technique',mk:()=>({b:pick([1,1,2,3])}),
  say:(p,x,nm)=>'an oval has long half-axis '+nm+' and short half-axis '+p.b+', in metres; the closed estimates measure its stretch by h = ((a − b)/(a + b))²: give h',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.b),x)) return null; const t=qd(qsub(x,Q(p.b)),qa(x,Q(p.b))), v=qm(t,t); return OK_r23math3(v)?v:null; },
  w:(x,p)=>{ const t=qd(qsub(x,Q(p.b)),qa(x,Q(p.b))); return W_r23math3(qm(t,t),[['the square is left off',t],['the half-axes are squared before taking the share, (a² − b²)/(a² + b²)',qd(qsub(qm(x,x),Q(p.b*p.b)),qa(qm(x,x),Q(p.b*p.b)))],['e² is used instead, 1 − b²/a²',qsub(Q(1),qd(Q(p.b*p.b),qm(x,x)))],['the bottom is taken as a alone',qm(qd(qsub(x,Q(p.b)),x),qd(qsub(x,Q(p.b)),x))]]); },
  ln:(x,p,r)=>'(('+qs(x)+' − '+p.b+') ÷ ('+qs(x)+' + '+p.b+'))² = '+r});
/* merge: the pair of pieces 1/(a + 1) and 1/((a + 1)(a + 2)) merged as one fraction T/Q */
nl('23·math3.pair',{cite:'the merge technique',mk:()=>({}),
  say:(p,x,nm)=>'the stretch from piece a + 1 to a + 2 of the sum for e is 1/(a + 1) + 1/((a + 1)(a + 2)); with a = '+nm+', merge the two one-piece stretches by Q = Q₁Q₂ and T = T₁Q₂ + T₂: give T/Q',
  f:x=>{ const a=wh(x); if(!a||a<1||a>9) return null; const v=Q(a+3,(a+1)*(a+2)); return OK_r23math3(v)?v:null; },
  w:x=>{ const a=wh(x); return W_r23math3(Q(a+3,(a+1)*(a+2)),[['the tops are added over the product, T₁ + T₂ = 2',Q(2,(a+1)*(a+2))],['the second stretch is not carried on the first’s bottom, 1/(a + 1) + 1/(a + 2)',Q(2*a+3,(a+1)*(a+2))],['the tops are multiplied, T₁T₂ = 1',Q(1,(a+1)*(a+2))]]); },
  ln:(x,p,r)=>{ const a=wh(x); return '(1 · '+(a+2)+' + 1) ÷ ('+(a+1)+' · '+(a+2)+') = '+r; }});
/* merge: the bottom of the stretch of the first n pieces is the product of all the one-piece bottoms, n! */
nl('23·math3.bottom',{cite:'the merge technique',mk:()=>({}),
  say:(p,x,nm)=>'the first '+nm+' pieces of the sum for e, 1 + 1/2 + 1/(2·3) and so on, are merged in halves, and every merge multiplies the bottoms, Q = Q₁Q₂: give the bottom Q of the whole stretch',
  f:x=>{ const n=wh(x); if(!n||n<2||n>6) return null; let r=1; for(let i=2;i<=n;i++) r*=i; return Q(r); },
  w:x=>{ const n=wh(x); let r=1; for(let i=2;i<=n;i++) r*=i; return W_r23math3(Q(r),[['the bottoms are added, not multiplied',n*(n+1)/2],['the product runs one piece too far',r*(n+1)],['the bottom of the last piece alone is taken',n],['the bottom is taken as 2 to the number of pieces, a doubling at each merge',Math.pow(2,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x), f=[]; for(let i=1;i<=n;i++) f.push(i); return f.join(' · ')+' = '+r; }});
sd('23·math3.counts','23·math3','half-axes, powers and pieces',()=>pick([pick([2,3,4,5,6]),pick([2,3,4,5,6,8,10]),pick([16,32,48,64,96,128])]));
