/* 26·math4 Which Functions Repeat in Two Directions? (mathematics, rung 26). Techniques: figure-sine, pendulum-sine, second-period,
   two-period, grid-function, square-power.
   No amount with a unit on the page is worked (the track lengths and the pendulum's period come out of integrals that are not exact),
   so no stations and no sources: number links only, on what the page computes exactly.
   Numbers from the page: k = sin(A/2) for a release at A (90° gives k² = 1/2), so cos A = 1 − 2k²; sn² + cn² = 1, dn² = 1 − k² sn²; k′² = 1 − k²;
   sn(K + iK′) = 1/k; at u = K/2, sn = 1/√(1 + k′), so sn² = 1/(1 + k′); a two-period function takes every value as often in a cell as it
   has poles, never with one simple pole; about 8n grid points at size near n; ℘′² = 4℘³ − g₂℘ − g₃ with g₃ = 0 on the square grid;
   the slide turns n² into n² + 2n = (n + 1)² − 1.
   No link: the figure-sine lengths (1.31103, ϖ) and the doubling formula carry roots that are not exact; the quarter period K and the
   square-power sum K = (π/2)(1 + 2q + …)² carry π and e^(−π). */
//@nl
const W_r26math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26math4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const U_r26math4=x=>!!x&&x.p>0&&x.p<x.q;
/* pendulum-sine: a release at A from the bottom gives k = sin(A/2), so k² = (1 − cos A)/2 */
/* pendulum-sine: from k = sin(A/2), the release angle's cosine is cos A = 1 − 2k² (for a release below level, k² < 1/2) */
nl('26·math4.kk',{cite:'the pendulum-sine technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum swings exactly as sin(θ/2) = k sn(√(g/L) t), with k = sin(A/2) for its release angle A, and k² = '+nm+'; give cos A, the cosine of the release angle',
  f:x=>x.p>0&&2*x.p<x.q?G_r26math4(qa(Q(1),qn(qm(Q(2),x)))):null,
  w:x=>W_r26math4(qa(Q(1),qn(qm(Q(2),x))),[['the angle is not halved, so k² is taken as sin² A',qa(Q(1),qn(x))],['2k² is taken as cos A itself',qm(Q(2),x)],['the 2 is put under k², not in front',qa(Q(1),qn(qd(x,Q(2))))],['k² is squared again, as if k were k²',qa(Q(1),qn(qm(Q(2),qm(x,x))))]]),
  ln:(x,p,r)=>'cos A = 1 − 2 sin²(A/2) = 1 − 2 · '+qs(x)+' = '+r});
/* pendulum-sine: the third function, dn² = 1 − k² sn² */
nl('26·math4.dn',{cite:'the pendulum-sine technique',mk:()=>({k:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,3)])}),
  say:(p,x,nm)=>'a pendulum sine of modulus k² = '+qs(p.k)+' has sn² u = '+nm+' at some u; give dn² u, the square of the third function',
  f:(x,p)=>U_r26math4(x)?G_r26math4(qa(Q(1),qn(qm(p.k,x)))):null,
  w:(x,p)=>W_r26math4(qa(Q(1),qn(qm(p.k,x))),[['k² is left out, giving cn² instead of dn²',qa(Q(1),qn(x))],['k² sn² is added to 1, not taken from it',qa(Q(1),qm(p.k,x))],['only k² sn² is given, not 1 less it',qm(p.k,x)],['k² is taken from 1 and sn² left out',qa(Q(1),qn(p.k))]]),
  ln:(x,p,r)=>'dn² = 1 − k² sn² = 1 − '+qs(p.k)+' · '+qs(x)+' = '+r});
/* second-period: the upright period uses the complementary modulus, k′² = 1 − k² */
nl('26·math4.comp',{cite:'the second-period technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum sine has modulus k² = '+nm+'; its upright period 2iK′ uses the same quarter integral with k replaced by k′: give k′²',
  f:x=>U_r26math4(x)?G_r26math4(qa(Q(1),qn(x))):null,
  w:x=>W_r26math4(qa(Q(1),qn(x)),[['k′ is taken to be k, so the upright period is read as the floor one',x],['1 over k² is taken, the value of sn² at the pole’s corner',qd(Q(1),x)],['k² is added to 1',qa(Q(1),x)]]),
  ln:(x,p,r)=>'k′² = 1 − k² = 1 − '+qs(x)+' = '+r});
/* second-period: at the corner K + iK′ of the rectangle, sn = 1/k, so sn² = 1/k² */
nl('26·math4.corner',{cite:'the second-period technique',mk:()=>({}),
  say:(p,x,nm)=>'the walk of ∫₀ˣ dt/√((1 − t²)(1 − k²t²)) along the floor, with k² = '+nm+', reaches the corner K + iK′ of its rectangle as x reaches 1/k; give sn² at that corner',
  f:x=>U_r26math4(x)?G_r26math4(qd(Q(1),x)):null,
  w:x=>W_r26math4(qd(Q(1),x),[['sn is taken to stop at 1, its top on the floor',Q(1)],['k² itself is given, not one over it',x],['the complementary modulus is used, 1 over 1 − k²',qd(Q(1),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>'sn(K + iK′) = 1/k, so sn² = 1/'+qs(x)+' = '+r});
/* pendulum-sine: halfway through the quarter swing, sn² = 1/(1 + k′) */
nl('26·math4.half',{cite:'the pendulum-sine technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum sine has complementary modulus k′ = √(1 − k²) = '+nm+'; halfway through the quarter swing, at u = K/2, sn = 1/√(1 + k′): give sn² there',
  f:x=>U_r26math4(x)?G_r26math4(qd(Q(1),qa(Q(1),x))):null,
  w:x=>W_r26math4(qd(Q(1),qa(Q(1),x)),[['k′ is taken from 1, not added',qd(Q(1),qa(Q(1),qn(x)))],['a plain sine wave’s halfway value, sin² 45°, is used',Q(1,2)],['k′ is squared before it is added',qd(Q(1),qa(Q(1),qm(x,x)))],['1 + k′ is not turned over',qa(Q(1),x)]]),
  ln:(x,p,r)=>'sn²(K/2) = 1/(1 + k′) = 1/(1 + '+qs(x)+') = '+r});
/* two-period: a function with n poles in a cell takes each value n times there; a block of c cells takes it n · c times */
nl('26·math4.often',{cite:'the two-period technique',mk:()=>({c:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a function with two periods has '+nm+' poles in each cell, counted with their order; give how many times, counted with repeats, it takes the value 5 in a block of '+p.c+' cells',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*p.c):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r26math4(Q(n*p.c),[['each value is taken to come once a cell',Q(p.c)],['one cell is counted, not the block',Q(n)],['the zeros of f − 5 are counted once and the poles again',Q(2*n*p.c)],['the cells are taken to share their poles',Q(n+p.c)]]):[]; },
  ln:(x,p,r)=>'zeros of f − 5 = poles: '+qs(x)+' a cell × '+p.c+' cells = '+r});
/* grid-function: the square ring of grid points m + ni at size n holds 8n points */
nl('26·math4.ring',{cite:'the grid-function technique',mk:()=>({}),
  say:(p,x,nm)=>'the grid of every m + ni is cut into square rings, the ring at size '+nm+' holding the points with the larger of |m| and |n| equal to that size; give how many grid points it holds',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=100?Q(8*n):null; },
  w:x=>{ const n=wh(x); return n?W_r26math4(Q(8*n),[['each side is counted without its corners shared, 4 sides of 2n + 1 points',Q(4*(2*n+1))],['every point inside the square is counted',Q((2*n+1)*(2*n+1))],['one side of the ring is counted',Q(2*n+1)],['only the corners and the middles of the sides are counted',Q(8)]]):[]; },
  ln:(x,p,r)=>'(2·'+qs(x)+' + 1)² − (2·'+qs(x)+' − 1)² = 8 · '+qs(x)+' = '+r});
/* grid-function: on the square grid g₃ = 0, so the cubic gives y² = 4x³ − g₂x */
nl('26·math4.cubic',{cite:'the grid-function technique',mk:()=>({g:pick([1,2,4,8])}),
  say:(p,x,nm)=>'a square grid has g₂ = '+p.g+', and turning by i makes g₃ = 0; the grid function takes the value ℘ = '+nm+' at some z: give ℘′² there, from the cubic y² = 4x³ − g₂x − g₃',
  f:(x,p)=>{ if(!(x.p>0)) return null; const v=qa(qm(Q(4),qm(x,qm(x,x))),qn(qm(Q(p.g),x))); return v.p>0?G_r26math4(v):null; },
  w:(x,p)=>{ const c=qm(x,qm(x,x)), r=qa(qm(Q(4),c),qn(qm(Q(p.g),x))); return W_r26math4(r,[['g₂℘ is added, not taken away',qa(qm(Q(4),c),qm(Q(p.g),x))],['the 4 is left off the cube',qa(c,qn(qm(Q(p.g),x)))],['the g₂ term is left out',qm(Q(4),c)],['℘ is squared, not cubed',qa(qm(Q(4),qm(x,x)),qn(qm(Q(p.g),x)))]]); },
  ln:(x,p,r)=>'℘′² = 4·'+qs(x)+'³ − '+p.g+'·'+qs(x)+' = '+r});
/* square-power: slid by πτ, term n of the sum carries q to the power n² + 2n = (n + 1)² − 1 */
nl('26·math4.slide',{cite:'the square-power technique',mk:()=>({}),
  say:(p,x,nm)=>'the square-power sum Σ q^(n²) e^(2inz) is slid by πτ, which puts e^(2inπτ) = q^(2n) on each term; give the power of q that term n = '+nm+' then carries',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=30?Q(n*n+2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r26math4(Q(n*n+2*n),[['the slide is taken to add n, not 2n',Q(n*n+n)],['the −1 of (n + 1)² − 1 is left off',Q((n+1)*(n+1))],['the slide is taken to double the power',Q(2*n*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+'² + 2·'+qs(x)+' = ('+qs(x)+' + 1)² − 1 = '+r});
sd('26·math4.counts','26·math4','moduli and counts',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(1,5),Q(2,5)]),pick([2,3,4,5,6])]));
