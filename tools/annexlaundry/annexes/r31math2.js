/* 31·math2 How Do You Bound an Operator? (analysis, rung 31). Techniques: row-and-column, running-average, stretch-size, two-ends,
   shrink-rate, function-picture. Numbers only from the page: the blur with every row and column adding to 1 (α = β = 1); the running
   average factor p/(p − 1), 2 at p = 2; stretches 3√5 and √5 (sizes 3√5, √50, 4√5); column bound 1.1 and row bound 0.9; the step grid
   with diagonal ½, ½ and r = ½; the echo 1 + z/2 whose undo has size 2. Other grids, powers and echoes are made-up cases.
   No amount with a unit, so number links only. Roots are taken only where they come out exact (αβ a square, stretches a right-angle triple). */
//@nl
const PQ_r31math2=v=>v.q===1&&v.p>=0?qs(v):'('+qs(v)+')';
const W3_r31math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r31math2=v=>{ if(!v||!(v.p>0)) return null; const a=isq(v.p), b=isq(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* row-and-column: rows against the tests at most α, columns at most β, so the stretch size is at most √(αβ) */
nl('31·math2.schur',{cite:'the row-and-column technique',mk:()=>({b:pick([Q(1),Q(2),Q(3),Q(4),Q(1,2),Q(1,3),Q(1,4),Q(9),Q(8),Q(6)])}),
  say:(p,x,nm)=>'a grid with no negative entry is tested with every test number equal to 1: each row adds to at most '+nm+' and each column to at most '+qs(p.b)+'; give the bound on its stretch size',
  f:(x,p)=>qpos(x)&&!qe(x,p.b)?RT_r31math2(qm(x,p.b)):null,
  w:(x,p)=>{ const r=RT_r31math2(qm(x,p.b)); return W3_r31math2(r,[['the rows alone are used, as if the largest row sum bounded the energy',x],['the columns alone are used',p.b],['the root of the product is not taken',qm(x,p.b)],['the two bounds are averaged instead of multiplied under a root',qd(qa(x,p.b),Q(2))]]); },
  ln:(x,p,r)=>'‖K‖ ≤ √(αβ) = √('+qs(x)+' × '+qs(p.b)+') = '+r});
/* running-average: for p above 1 the p-size of the running averages is at most p/(p − 1) times that of the readings */
nl('31·math2.hardy',{cite:'the running-average technique',mk:()=>({}),
  say:(p,x,nm)=>'readings with no negative value are measured by the p-size with p = '+nm+'; give the least factor by which the p-size of their running averages can exceed theirs',
  f:x=>qlt(Q(1),x)?qd(x,qsub(x,Q(1))):null,
  w:x=>{ const r=qd(x,qsub(x,Q(1))); return W3_r31math2(r,[['the fraction is turned over',qd(qsub(x,Q(1)),x)],['the power itself is taken as the factor',x],['the power p is left off the top',qd(Q(1),qsub(x,Q(1)))],['1 is added below instead of taken away',qd(x,qa(x,Q(1)))]]); },
  ln:(x,p,r)=>'factor = p/(p − 1) = '+qs(x)+'/('+qs(x)+' − 1) = '+r});
/* stretch-size: two stretches in a right-angle ratio a : b; the 2 size is the root of the sum of their squares, x·c/a */
nl('31·math2.schatten',{cite:'the stretch-size technique',mk:()=>pick([{a:3,b:4,c:5},{a:5,b:12,c:13},{a:8,b:15,c:17},{a:4,b:3,c:5}]),
  say:(p,x,nm)=>'a grid has just two stretches, in the ratio '+p.a+' to '+p.b+', the first of them '+nm+'; give its 2 stretch size, the root of the sum of the squares of the stretches',
  f:(x,p)=>qpos(x)?qm(x,Q(p.c,p.a)):null,
  w:(x,p)=>W3_r31math2(qm(x,Q(p.c,p.a)),[['the stretch sum, the 1 size, is given',qm(x,Q(p.a+p.b,p.a))],['the top stretch, the size as p grows, is given',qm(x,Q(Math.max(p.a,p.b),p.a))],['the squares are added and the root is not taken',qm(qm(x,x),Q(p.c*p.c,p.a*p.a))]]),
  ln:(x,p,r)=>'second stretch = '+qs(x)+' × '+p.b+'/'+p.a+' = '+qs(qm(x,Q(p.b,p.a)))+'; the 2 size = √('+PQ_r31math2(x)+'² + '+PQ_r31math2(qm(x,Q(p.b,p.a)))+'²) = '+r});
/* two-ends: from the 1-size (θ = 0) to the highest size (θ = 1), 1/p = 1 − θ */
nl('31·math2.ends',{cite:'the two-ends technique',mk:()=>({}),
  say:(p,x,nm)=>'a map is bounded from the 1-size to itself and from the highest size to itself, and the two-ends technique is read at θ = '+nm+' of the way from the first end; give the p of the size it then bounds, from 1/p = (1 − θ)/1 + θ/∞',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(Q(1),qsub(Q(1),x)):null,
  w:x=>{ const r=qd(Q(1),qsub(Q(1),x)); return W3_r31math2(r,[['θ is measured from the wrong end',qd(Q(1),x)],['1/p is given, not p',qsub(Q(1),x)],['θ itself is taken as 1/p',x],['the highest size is taken as p = 2, not endless',qd(Q(1),qa(qsub(Q(1),x),qd(x,Q(2))))]]); },
  ln:(x,p,r)=>'1/p = 1 − '+qs(x)+' = '+qs(qsub(Q(1),x))+', so p = '+r});
/* shrink-rate: for a triangular step grid the limit of ‖Mⁿ‖ to the power 1/n is the larger diagonal entry */
nl('31·math2.rate',{cite:'the shrink-rate technique',mk:()=>({d:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)]),o:pick([Q(1,2),Q(1),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a step grid has rows ('+nm+', 0) and ('+qs(p.o)+', '+qs(p.d)+'), so its stretches are its two diagonal entries; give r, the rate its powers shrink or grow at in the long run',
  f:(x,p)=>qpos(x)&&!qe(x,p.d)?(qlt(x,p.d)?p.d:x):null,
  w:(x,p)=>{ const r=qlt(x,p.d)?p.d:x; return W3_r31math2(r,[['the smaller diagonal entry is taken',qlt(x,p.d)?x:p.d],['the entry below the diagonal is taken as the rate',p.o],['the diagonal entries are added',qa(x,p.d)],['the diagonal entries are multiplied',qm(x,p.d)]]); },
  ln:(x,p,r)=>'r(M) = the larger of '+qs(x)+' and '+qs(p.d)+' = '+r});
/* function-picture: the echo 1 + cz has an undo of finite size exactly when |c| is below 1, of size Σ cᵏ = 1/(1 − c) */
nl('31·math2.echo',{cite:'the function-picture technique',mk:()=>({}),
  say:(p,x,nm)=>'an echo filter is 1 + cz with c = '+nm+', each sample coming back one step later at that strength; its undo is the power sum of 1/(1 + cz), sized by the sum of the sizes of its numbers: give that size',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(Q(1),qsub(Q(1),x)):null,
  w:x=>{ const r=qd(Q(1),qsub(Q(1),x)); return W3_r31math2(r,[['the signs are kept, so the sum alternates',qd(Q(1),qa(Q(1),x))],['the echo’s own size is given',qa(Q(1),x)],['the size of 1 − c is given',qsub(Q(1),x)]]); },
  ln:(x,p,r)=>'Σ '+qs(x)+'ᵏ = 1/(1 − '+qs(x)+') = '+r});
sd('31·math2.cases','31·math2','row sums, powers, stretches and echo strengths',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(3,2),Q(4,3)]),pick([2,3,4,6,8,9]),pick([3,4,5,6,8,12,15,24]),pick([1,2,3,4,8,9,16])]));
