/* 27·bio How Does an Age Table Predict the Future? (biology, rung 27). Techniques: stage-grid, lean, share-lean, carried-growth.
   Counts of animals carry no unit, so number links only, on the grid's entries and counts.
   Numbers from the page: the stage grid [[stay, young], [grow up, stay]], λ² − (middle sum)λ + det = 0; the turtle grid's worth vector
   (2, 7) and make-up (3, 2), vᵀw = 20, leans v_i w_j/20 (1.05 for growing up, 0.2 for young); share leans adding to 1;
   the deer grid at replacement with w = (1, 1, 1), v = (2, 2, 1), vᵀw = 5, a start (4, 2, 1) settling to 7.8 in all.
   Made-up grids are said as cases. */
//@nl
const W_r27bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r27bio=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* stage-grid: [[s, f], [g, s]] has (λ − s)² = g f, so its largest stretch is s + √(g f) */
nl('27·bio.stretch',{cite:'the stage-grid technique',mk:()=>pick([{s:Q(1,2),g:Q(1,4)},{s:Q(1,4),g:Q(1,4)},{s:Q(1,3),g:Q(1,9)},{s:Q(1,2),g:Q(1)},{s:Q(1,3),g:Q(1,4)},{s:Q(1,2),g:Q(1,2)},{s:Q(1,4),g:Q(1,3)},{s:Q(1,3),g:Q(1,2)}]),
  say:(p,x,nm)=>'a stage grid has juveniles and adults each staying a year with share '+qs(p.s)+', a share '+qs(p.g)+' of juveniles growing up, and each adult adding '+nm+' young; its stretches solve (λ − '+qs(p.s)+')² = '+qs(p.g)+' × (young): give the yearly growth factor, the largest stretch',
  f:(x,p)=>{ const r=R_r27bio(qm(p.g,x)); return qpos(x)&&r?qa(p.s,r):null; },
  w:(x,p)=>{ const r=R_r27bio(qm(p.g,x)); return W_r27bio(qa(p.s,r),[['the root is forgotten',qa(p.s,qm(p.g,x))],['the middle sum is given',qm(Q(2),p.s)],['the smaller stretch is given',qlt(r,p.s)?qsub(p.s,r):null],['the staying share is left out',r]]); },
  ln:(x,p,r)=>'λ = '+qs(p.s)+' + √('+qs(p.g)+' · '+qs(x)+') = '+r});
/* lean: dλ = v_i w_j/(vᵀw) × the nudge; the turtle grid, v = (2, 7), w = (3, 2), vᵀw = 20; a nudge of x tenths, answered in hundredths */
nl('27·bio.lean',{cite:'the lean technique',mk:()=>pick([{e:'a₂₁ for growing up',i:7,j:3,si:2,sj:2},{e:'a₁₂ for young',i:2,j:2,si:7,sj:3},{e:'a₁₁ for juveniles staying',i:2,j:3,si:7,sj:2},{e:'a₂₂ for adults staying',i:7,j:2,si:2,sj:3}]),
  say:(p,x,nm)=>'a turtle stage grid has worth vector v = (2, 7) and settled make-up w = (3, 2), so vᵀw = 20, and its entry '+p.e+' is raised by '+nm+' tenths: give how much the growth factor moves, in hundredths',
  f:(x,p)=>qpos(x)?qm(x,Q(p.i*p.j,2)):null,
  w:(x,p)=>W_r27bio(qm(x,Q(p.i*p.j,2)),[['the worth and make-up of the wrong stages are used',qm(x,Q(p.si*p.sj,2))],['vᵀw is left out',qm(x,Q(10*p.i*p.j))],['vᵀw is taken as the sum of the entries of v and w, 14',qm(x,Q(5*p.i*p.j,7))]]),
  ln:(x,p,r)=>'dλ = '+p.i+' · '+p.j+'/20 × '+qs(x)+' tenths = '+r+' hundredths'});
/* share-lean: the share leans of all entries add to 1 */
nl('27·bio.split',{cite:'the share-lean technique',mk:()=>({}),
  say:(p,x,nm)=>'the share leans of three entries of a two-stage grid add to '+nm+'; give the share lean of the fourth entry',
  f:x=>qpos(x)&&qlt(x,Q(1))?qsub(Q(1),x):null,
  w:x=>W_r27bio(qsub(Q(1),x),[['the three are taken to make the whole growth factor',x],['the plain leans’ sum is mixed in, as if the four added to 2',qsub(Q(2),x)],['the share is split evenly among the four entries',Q(1,4)]]),
  ln:(x,p,r)=>'the share leans add to 1: 1 − '+qs(x)+' = '+r});
/* carried-growth: at replacement the counts settle to (vᵀx₀/vᵀw) w; the deer grid, w = (1, 1, 1), v = (2, 2, 1), vᵀw = 5 */
nl('27·bio.settle',{cite:'the carried-growth technique',mk:()=>pick([{b:2,c:1},{b:3,c:1},{b:2,c:2},{b:4,c:2},{b:1,c:1}]),
  say:(p,x,nm)=>'a herd whose grid has growth factor exactly 1, make-up w = (1, 1, 1) and worth vector v = (2, 2, 1) starts with '+nm+' young does, '+p.b+' in the middle class and '+p.c+' old; give the total it settles to',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=100?Q(3*(2*n+2*p.b+p.c),5):null; },
  w:(x,p)=>{ const s=2*x.p+2*p.b+p.c; return W_r27bio(Q(3*s,5),[['births at replacement are taken to stop the growth, so the start’s total is kept',Q(x.p+p.b+p.c)],['vᵀw is left out',Q(3*s)],['one class’s settled count is given, not the total',Q(s,5)]]); },
  ln:(x,p,r)=>'vᵀx₀ = 2·'+qs(x)+' + 2·'+p.b+' + '+p.c+', ÷ 5, × 3 classes = '+r});
sd('27·bio.counts','27·bio','young, does and nudges',()=>pick([1,2,3,4,5,6,8,9,12,16,Q(1,2),Q(1,4),Q(3,4),Q(2,3)]));
