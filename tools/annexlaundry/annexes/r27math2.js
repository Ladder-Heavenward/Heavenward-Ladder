/* 27·math2 What Tricks Do Special Matrices Hide? (mathematics, rung 27). Techniques: fraction-grid, function-of-a-grid, two-row root,
   choosing-grid, product-of-shapes, corner-grid, fraction-step.
   Numbers from the page: f(A) = f(λ₁)E₁ + f(λ₂)E₂, so a polynomial of a grid stretches each stretched vector by that polynomial of
   its stretch; s(A) + 2 det R = s(R)² for R² = A; e^(xN) holds (i choose j) x^(i − j); a panel’s area squared is the sum of its
   shadows’ areas squared (2, 4, 0 give 20); the loop of corner grids leaves ab′ − a′b in the corner; the ladder of 1 Ω resistors steps
   R′ = (2R + 1)/(R + 1). Panels with shadows (1, 2, 2) and (2, 3, 6), whole areas 3 and 7, are made-up cases.
   No link: the fraction-grid technique's determinants have denominators far past twelfths (1/12, 1/2160) and are not dealt one amount at a time. */
//@nl
const W_r27math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27math2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* function-of-a-grid: A² + cI stretches A's stretched vector by λ² + c */
nl('27·math2.fn',{cite:'the function-of-a-grid technique',mk:()=>({c:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a grid A stretches one vector by '+nm+'; give by how much the grid A² + '+p.c+'I stretches that same vector',
  f:(x,p)=>x.p>0?G_r27math2(qa(qm(x,x),Q(p.c))):null,
  w:(x,p)=>W_r27math2(qa(qm(x,x),Q(p.c)),[['A is taken for A², the stretch not squared',qa(x,Q(p.c))],['the '+p.c+'I is left out',qm(x,x)],['the '+p.c+'I is taken to stretch by '+p.c+' times the stretch',qa(qm(x,x),qm(x,Q(p.c)))]]),
  ln:(x,p,r)=>'f(λ) = λ² + '+p.c+' = '+qs(x)+'² + '+p.c+' = '+r});
/* two-row root: for a grid R of two rows, s(R²) = s(R)² − 2 det R */
nl('27·math2.root',{cite:'the two-row root technique',mk:()=>({d:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a grid R of two rows has middle sum '+nm+' and determinant '+p.d+'; give the middle sum of A = R², from R² − s(R)R + (det R)I = 0',
  f:(x,p)=>x.p>0?G_r27math2(qa(qm(x,x),Q(-2*p.d))):null,
  w:(x,p)=>W_r27math2(qa(qm(x,x),Q(-2*p.d)),[['the middle sum of R² is taken as s(R)²',qm(x,x)],['twice the determinant is added, not taken off',qa(qm(x,x),Q(2*p.d))],['the determinant is taken off once, not twice',qa(qm(x,x),Q(-p.d))]]),
  ln:(x,p,r)=>'s(A) = s(R)² − 2 det R = '+qs(x)+'² − 2 · '+p.d+' = '+r});
/* choosing-grid: e^(xN) holds (i choose j) x^(i − j) in row i, column j */
nl('27·math2.choose',{cite:'the choosing-grid technique',mk:()=>{ const c=pick([[2,0,1],[3,1,3],[3,2,3],[4,2,6],[4,1,4],[3,0,1],[4,3,4],[5,3,10]]); return {i:c[0],j:c[1],C:c[2]}; },
  say:(p,x,nm)=>'N has 1, 2, 3, … just below the middle and 0 elsewhere; give the entry of e^(xN) with x = '+nm+' in row '+p.i+', column '+p.j+', counting from 0',
  f:(x,p)=>x.p>0?G_r27math2(qm(Q(p.C),qpow(x,p.i-p.j))):null,
  w:(x,p)=>{ const k=p.i-p.j; return W_r27math2(qm(Q(p.C),qpow(x,k)),[['the choosing number is forgotten',qpow(x,k)],['x is not raised to the power i − j',qm(Q(p.C),x)],['x is left out, as in e^N',Q(p.C)],['the power is taken as i, not i − j',qm(Q(p.C),qpow(x,p.i))]]); },
  ln:(x,p,r)=>'('+p.i+' choose '+p.j+') · '+qs(x)+'^'+(p.i-p.j)+' = '+p.C+' · '+qs(qpow(x,p.i-p.j))+' = '+r});
/* corner-grid: g h g⁻¹ h⁻¹ leaves ab′ − a′b in the corner */
nl('27·math2.loop',{cite:'the corner-grid technique',mk:()=>({b:pick([0,1,2]),a2:pick([0,1,2]),b2:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a corner grid g has first places '+nm+' and '+p.b+', and a corner grid h has '+p.a2+' and '+p.b2+'; give the corner of g h g⁻¹ h⁻¹, the signed area of the loop',
  f:(x,p)=>{ const v=qa(qm(x,Q(p.b2)),Q(-p.a2*p.b)); return x.p>0&&v.p>0?G_r27math2(v):null; },
  w:(x,p)=>{ const v=qa(qm(x,Q(p.b2)),Q(-p.a2*p.b)); return W_r27math2(v,[['the two products are added, not taken one from the other',qa(qm(x,Q(p.b2)),Q(p.a2*p.b))],['the a′b term is dropped',qm(x,Q(p.b2))],['the loop is taken as the first grid’s own product ab',p.b?qm(x,Q(p.b)):qa(x,Q(p.b2))],['the corner is halved, as for a triangle',qd(v,Q(2))]]); },
  ln:(x,p,r)=>'ab′ − a′b = '+qs(x)+' · '+p.b2+' − '+p.a2+' · '+p.b+' = '+r});
/* fraction-step: a rung side by side with 1 Ω, then 1 Ω in a row: R′ = (2R + 1)/(R + 1) */
nl('27·math2.step',{cite:'the fraction-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a ladder of 1 Ω resistors so far measures '+nm+' Ω; one more rung sets it side by side with one resistor and then adds one resistor in a row: give the new ladder in ohms',
  f:x=>x.p>0?G_r27math2(qd(qa(qm(x,Q(2)),Q(1)),qa(x,Q(1)))):null,
  w:x=>W_r27math2(qd(qa(qm(x,Q(2)),Q(1)),qa(x,Q(1))),[['the side-by-side step is forgotten',qa(x,Q(1))],['the resistor in a row is forgotten',qd(x,qa(x,Q(1)))],['the fraction is turned over',qd(qa(x,Q(1)),qa(qm(x,Q(2)),Q(1)))]]),
  ln:(x,p,r)=>'(2 · '+qs(x)+' + 1)/('+qs(x)+' + 1) = '+r});
sd('27·math2.counts','27·math2','stretches, middle sums and resistances',()=>pick([1,2,3,4,5,6,Q(1,2),Q(3,2)]));
//@st
const D_r27math2=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
const S4_r27math2=v=>{ const f=qf(v); return f>0&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* product-of-shapes: a panel's area squared is the sum of its three shadows' areas squared */
T('27·math2.panel','27·math2','square metres','square metres','the product-of-shapes technique',
  (q,c)=>{ const t=pk([[1,2,2,3],[2,1,2,3],[2,2,1,3],[2,3,6,7],[6,2,3,7],[3,6,2,7],[4,4,7,9],[8,1,4,9]].filter(([a,b,cc,d])=>{ const s=qd(q.v,Q(a)); return [b,cc,d,a+b+cc].every(k=>nice(qm(s,Q(k)))&&S4_r27math2(qm(s,Q(k))))&&qf(q.v)<=500; })); if(!t) return null; const s=qd(q.v,Q(t[0])); return {b:qm(s,Q(t[1])),c:qm(s,Q(t[2])),A:qm(s,Q(t[3])),sum:qm(s,Q(t[0]+t[1]+t[2]))}; },
  p=>'that is the area of the shadow a flat, tilted panel casts straight down on the floor; its shadows on two walls at right angles are '+D_r27math2(p.b)+' and '+D_r27math2(p.c)+' square metres, and its area squared is the sum of its three shadows’ areas squared: find its area in square metres',
  (p,x)=>p.A,
  (p,x)=>[[p.sum,'the shadows’ areas are added, not their squares'],[x,'the floor shadow is taken as the panel’s area'],[qa(x,p.b),'only two shadows are counted, added']]);
//@src
S('27·math2.s_panel','27·math2','square metres','the shadow of a tilted panel',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' measures, at noon at '+AT()+', the shadow a tilted solar panel casts straight down on the flat roof below it: '+n+' square metres.'}; });
