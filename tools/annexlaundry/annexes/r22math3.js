/* 22·math3 How Do You Test a Sum That the Easy Tests Miss? (analysis and calculus, rung 22). Techniques: triangle, digit-block,
   finer-ratio, step-ratio, held-under, split-count. Numbers only from the page: each diagonal after the first adds to the top entry of
   the one before (½ + ⅙ + 1/12 + ⋯ = 1, ⅓ + 1/12 + ⋯ = ½); k digits with no 9 make 8 · 9ᵏ⁻¹ numbers and the blocks stay under
   Σ 8(9/10)ᵏ⁻¹ = 80; the level-score chance has uₙ₊₁/uₙ = (2n + 1)/(2n + 2), n(uₙ/uₙ₊₁ − 1) = n/(2n + 1) → ½, its cube R = 3/2;
   squares against n³ give ⅓; eˣ = Σ xᵏ/k!; grid walks 4, 12, 36, 100, 284 split under products, 2ⁿ ≤ cₙ ≤ 4 · 3ⁿ⁻¹.
   Striking several digits and k-th powers in the step ratio are the page's rules run on other cases. No amount with a unit: number
   links only. Every technique linked. */
//@nl
const W_r22math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* triangle: diagonal k (k ≥ 2) adds to the top entry of diagonal k − 1, which is 1/(k − 1) */
nl('22·math3.diag',{cite:'the triangle technique',mk:()=>({}),
  say:(p,x,nm)=>'in the triangle of unit fractions where each entry is the sum of the two below it, the diagonals are counted from the edge, the first being 1, ½, ⅓, …; give what diagonal number '+nm+' adds to',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=13?Q(1,k-1):null; },
  w:x=>{ const k=wh(x); return W_r22math3(Q(1,k-1),[['its own top entry is given',Q(1,k)],['the top entry two diagonals back is used',k>2?Q(1,k-2):null],['the sum is halved, as for the third diagonal’s Σ 1/(n(n + 1)(n + 2))',Q(1,2*(k-1))],['the diagonal is taken to wander like the first',null]]); },
  ln:(x,p,r)=>'diagonal '+qs(x)+' adds to the top of diagonal '+(wh(x)-1)+': 1/'+(wh(x)-1)+' = '+r});
/* digit-block: k-digit numbers with no 9 number 8 · 9ᵏ⁻¹ */
nl('22·math3.nonine',{cite:'the digit-block technique',mk:()=>({}),
  say:(p,x,nm)=>'numbers of '+nm+' digits are kept only if no digit is a 9; give how many are kept',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=3?Q(8*Math.pow(9,k-1)):null; },
  w:x=>{ const k=wh(x); return W_r22math3(Q(8*Math.pow(9,k-1)),[['a first digit of 0 is allowed',Math.pow(9,k)],['every digit is given eight choices',Math.pow(8,k)],['the first digit is given nine choices and the others eight',9*Math.pow(8,k-1)],['all numbers of that length are counted',9*Math.pow(10,k-1)]]); },
  ln:(x,p,r)=>'8 · 9^('+qs(x)+' − 1) = '+r});
/* digit-block: striking j nonzero digits leaves blocks under a geometric sum 10(9 − j)/j */
nl('22·math3.ceiling',{cite:'the digit-block technique',mk:()=>({}),
  say:(p,x,nm)=>'the harmonic sum loses every term whose number holds any of '+nm+' chosen digits, none of them 0; give the ceiling the digit-block technique puts on what is left',
  f:x=>{ const j=wh(x); return j&&j>=1&&j<=8?Q(10*(9-j),j):null; },
  w:x=>{ const j=wh(x); return W_r22math3(Q(10*(9-j),j),[['a first digit of 0 is allowed',Q(10*(10-j),j)],['the 10 is lost from 1/(1 − ratio)',Q(9-j,j)],['the first block is taken as the whole',9-j],['the geometric sum is not divided by its 1 − ratio',10*(9-j)]]); },
  ln:(x,p,r)=>'(9 − '+qs(x)+') ÷ (1 − (10 − '+qs(x)+')/10) = '+r});
/* finer-ratio: for the level-score chances, n(uₙ/uₙ₊₁ − 1) = n/(2n + 1) */
nl('22·math3.finer',{cite:'the finer-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'the chance of a level score after 2k fair tosses is uₖ, with uₖ₊₁/uₖ = (2k + 1)/(2k + 2); for k = '+nm+', give k(uₖ/uₖ₊₁ − 1)',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=5?Q(n,2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r22math3(Q(n,2*n+1),[['the ratio is used the right way up, k(1 − uₖ₊₁/uₖ)',Q(n,2*n+2)],['the limit is given, not the value at k',Q(1,2)],['the plain ratio uₖ₊₁/uₖ is given',Q(2*n+1,2*n+2)]]); },
  ln:(x,p,r)=>qs(x)+' · ((2·'+qs(x)+' + 2)/(2·'+qs(x)+' + 1) − 1) = '+r});
/* finer-ratio: the m-th power of the level-score chance has R = m/2 */
nl('22·math3.power',{cite:'the finer-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'the level-score chances uₖ have k(uₖ/uₖ₊₁ − 1) heading to ½; a sum adds their m-th powers, with m = '+nm+'; give the limit R of the finer ratio for the powered pieces',
  f:x=>{ const m=wh(x); return m&&m>=1&&m<=12?Q(m,2):null; },
  w:x=>{ const m=wh(x); return W_r22math3(Q(m,2),[['the half is divided by the power',Q(1,2*m)],['the half is forgotten',m],['the half is raised to the power',m<=3?Q(1,Math.pow(2,m)):null],['R is taken to stay at ½',Q(1,2)]]); },
  ln:(x,p,r)=>'(1 + 1/(2k))^'+qs(x)+' ≈ 1 + '+qs(x)+'/(2k): R = '+r});
/* step-ratio: (1ᵏ + ⋯ + nᵏ)/nᵏ⁺¹ heads to 1/(k + 1) */
nl('22·math3.steps',{cite:'the step-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'the sequences aₙ = 1ᵏ + 2ᵏ + ⋯ + nᵏ and bₙ = nᵏ⁺¹ have k = '+nm+'; compare their steps and give the limit of aₙ/bₙ',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=11?Q(1,k+1):null; },
  w:x=>{ const k=wh(x); return W_r22math3(Q(1,k+1),[['the power of the bottom step is taken as k',Q(1,k)],['the steps are taken as equal, ratio 1',1],['the ratio is taken as k/(k + 1)',Q(k,k+1)]]); },
  ln:(x,p,r)=>'(n + 1)^'+qs(x)+' ÷ ((n + 1)^'+(wh(x)+1)+' − n^'+(wh(x)+1)+') → 1/'+(wh(x)+1)+' = '+r});
/* held-under: the piece of power k in eˣ = Σ xᵏ/k! */
nl('22·math3.piece',{cite:'the held-under technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'the endless sum of xᵏ/k! gives eˣ; with x = '+nm+', give its piece of power '+p.k,
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(n,p.k),[1,1,2,6,24][p.k]):null; },
  w:(x,p)=>{ const n=wh(x), a=Math.pow(n,p.k); return W_r22math3(Q(a,[1,1,2,6,24][p.k]),[['the power is divided by k, not k!',Q(a,p.k)],['the factorial is forgotten',a],['x is multiplied by k, not raised to it',Q(n*p.k,[1,1,2,6,24][p.k])]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.k+' ÷ '+p.k+'! = '+r});
/* split-count: the walks of 2m blocks number at most the square of those of m */
nl('22·math3.split',{cite:'the split-count technique',mk:()=>({}),
  say:(p,x,nm)=>'walks on a square grid that never revisit a crossing number '+nm+' for some length; give the ceiling the split technique puts on the count for twice that length',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=31?Q(c*c):null; },
  w:x=>{ const c=wh(x); return W_r22math3(Q(c*c),[['the counts of the two halves are added, not multiplied',2*c],['the long count is doubled, one for each order of the halves',2*c*c],['the joined walk is taken to add nothing',c]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* split-count: never straight back, so cₙ ≤ 4 · 3ⁿ⁻¹ */
nl('22·math3.upper',{cite:'the split-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a walk on a square grid of '+nm+' blocks never steps straight back; give the ceiling this puts on the count of walks that never revisit a crossing',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=6?Q(4*Math.pow(3,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r22math3(Q(4*Math.pow(3,n-1)),[['stepping straight back is counted',Math.pow(4,n)],['the first block is given three choices too',Math.pow(3,n)],['the floor 2ⁿ is given',Math.pow(2,n)]]); },
  ln:(x,p,r)=>'4 · 3^('+qs(x)+' − 1) = '+r});
sd('22·math3.counts','22·math3','digits, diagonals, powers and walk counts',()=>pick([pick([1,2,3]),pick([2,3,4,5,6]),pick([4,12,36,100,284]),pick([1,2,3,4,5])]));
