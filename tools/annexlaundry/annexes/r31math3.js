/* 31·math3 How Do You Certify That Something Is Never Negative? (linear algebra, rung 31). Techniques: bump-space, bump-axes,
   square-sum, grid-demand, ever-alternating. Numbers only from the page: p = x⁴ + 2x³ + 3x² + 2x + 2 with Q's middle entry 3 − 2q;
   corner determinants 2, 5, 3 at q = 0; Joy's A with rows (−1, 2), (0, −3), so a = ½; min(s, t) on [0, 1] with stretches adding to ½;
   (−1)ⁿ (1/(1 + t))⁽ⁿ⁾ = n!/(1 + t)ⁿ⁺¹ and the grid of 1/(1 + t) at t = 0, 1 with determinant 1/12. Other coefficients, rates and
   intervals are made-up cases. No amount with a unit, so number links only.
   No link: the bump-space fit itself (e^(−(x − y)²) gives grids of e⁻¹ and the like, never exact). */
//@nl
const SU_r31math3=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const PQ_r31math3=v=>v.q===1&&v.p>=0?qs(v):'('+qs(v)+')';
const W3_r31math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* square-sum: the x² coefficient c is matched by Q's middle entry plus the two corners q, so the middle entry is c − 2q */
nl('31·math3.middle',{cite:'the square-sum technique',mk:()=>({q:pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a quartic in x is written as zᵀQz with z = (1, x, x²); its x² coefficient is '+nm+' and the free corner entry of Q, standing for both corners that pair 1 with x², is set at '+qs(p.q)+'; give the middle entry of Q',
  f:(x,p)=>{ const r=qsub(x,qm(Q(2),p.q)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31math3(qsub(x,qm(Q(2),p.q)),[['the corner is counted once, though it sits in two places',qsub(x,p.q)],['the corners are added instead of taken away',qa(x,qm(Q(2),p.q))],['the coefficient is taken as the middle entry, the corners left out',x]]),
  ln:(x,p,r)=>'middle entry = '+qs(x)+' − 2 × '+qs(p.q)+' = '+r});
/* square-sum / grid-demand: the second corner determinant of a symmetric grid with rows (a, b), (b, c) is ac − b² */
nl('31·math3.corner',{cite:'the square-sum technique',mk:()=>({b:pick([Q(1),Q(1,2),Q(1,4),Q(2),Q(1,3)]),c:pick([Q(1),Q(2),Q(3),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a symmetric grid has rows ('+nm+', '+qs(p.b)+') and ('+qs(p.b)+', '+qs(p.c)+'); give its second corner determinant, which with a first corner above 0 says whether it is positive definite',
  f:(x,p)=>{ const r=qsub(qm(x,p.c),qm(p.b,p.b)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r31math3(qsub(qm(x,p.c),qm(p.b,p.b)),[['the off-diagonal product is added, not taken away',qa(qm(x,p.c),qm(p.b,p.b))],['the off-diagonal entry is taken away unsquared',qsub(qm(x,p.c),p.b)],['the diagonal entries are added, not multiplied',qsub(qa(x,p.c),qm(p.b,p.b))],['only the first corner is read',x]]),
  ln:(x,p,r)=>'det = '+qs(x)+' × '+qs(p.c)+' − '+PQ_r31math3(p.b)+'² = '+r});
/* grid-demand: for A with rows (−r, s), (0, −t), AᵀP + PA = −I gives the corner a of P from −2ra = −1 */
nl('31·math3.lyap',{cite:'the grid-demand technique',mk:()=>({s:pick([1,2,3]),t:pick([2,3,4])}),
  say:(p,x,nm)=>'two gaps obey x′ = Ax with A of rows (−r, '+p.s+') and (0, −'+p.t+'), where r = '+nm+' is the rate the first gap fades at; the measure V = xᵀPx is asked to fall as −|x|², so AᵀP + PA = −I: give the corner a of P',
  f:x=>qpos(x)?qd(Q(1),qm(Q(2),x)):null,
  w:x=>W3_r31math3(qd(Q(1),qm(Q(2),x)),[['the 2 from the two sides AᵀP and PA is dropped',qd(Q(1),x)],['the equation is solved upside down',qm(Q(2),x)],['the rate is halved instead of one over twice it',qd(x,Q(2))]]),
  ln:(x,p,r)=>'−2 × '+qs(x)+' × a = −1, so a = 1/(2 × '+qs(x)+') = '+r});
/* ever-alternating: (−1)ⁿ times the n-th slope of 1/(1 + t) is n!/(1 + t)ⁿ⁺¹ */
nl('31·math3.alt',{cite:'the ever-alternating technique',mk:()=>({t:pick([0,1,1,2])}),
  say:(p,x,nm)=>'the fading glow is 1/(1 + t); take its slope of order n = '+nm+', times (−1)ⁿ, at t = '+p.t+', which must be at least 0 for an ever-alternating function: give it',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>6) return null; let f=1; for(let k=2;k<=n;k++) f*=k; return Q(f,Math.pow(1+p.t,n+1)); },
  w:(x,p)=>{ const n=wh(x); let f=1; for(let k=2;k<=n;k++) f*=k; return W3_r31math3(Q(f,Math.pow(1+p.t,n+1)),[['the power below is n, not n + 1',Q(f,Math.pow(1+p.t,n))],['the factorial is left off',Q(1,Math.pow(1+p.t,n+1))],['the factorial stops one short',Q(f/n,Math.pow(1+p.t,n+1))],['the power below is n + 2',Q(f,Math.pow(1+p.t,n+2))]]); },
  ln:(x,p,r)=>{ const n=wh(x); let f=1; for(let k=2;k<=n;k++) f*=k; return n+'!/(1 + '+p.t+')'+SU_r31math3(n+1)+' = '+f+'/'+Math.pow(1+p.t,n+1)+' = '+r; }});
/* bump-axes: the stretches of min(s, t) on [0, L] add to the total along the diagonal, ∫₀ᴸ s ds = L²/2 */
nl('31·math3.trace',{cite:'the bump-axes technique',mk:()=>({}),
  say:(p,x,nm)=>'the bump rule k(s, t) = min(s, t) on [0, L] with L = '+nm+' splits along the axes of the map it defines; give the sum of all its stretches',
  f:x=>qpos(x)&&qlt(x,Q(40))?qd(qm(x,x),Q(2)):null,
  w:x=>W3_r31math3(qd(qm(x,x),Q(2)),[['the length of the interval is given, not the total along the diagonal',x],['the half is left off',qm(x,x)],['the diagonal is taken as 1 all along, not s',qd(x,Q(2))]]),
  ln:(x,p,r)=>'Σ λₙ = the total of s from 0 to '+qs(x)+' = '+PQ_r31math3(x)+'²/2 = '+r});
sd('31·math3.cases','31·math3','coefficients, rates, slope orders and lengths',()=>pick([pick([1,2,3,4,5,6]),pick([Q(1,2),Q(3,2),Q(5,2),Q(1,3),Q(1,4)]),pick([3,4,5,6,7,8,10])]));
