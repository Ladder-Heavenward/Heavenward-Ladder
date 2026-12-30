/* 31·comp7 Where Should a Machine Draw the Line? (computing, rung 31). Techniques: cut-count, widest-gap, product-swap,
   stretched-ruler, pair-rank, share-curve.
   Numbers only from the page: C(N, d) = 2 Σ binom(N − 1, k); lines in the plane make N² − N + 2 labellings (14 of 16 at N = 4), and at
   N = 2d exactly half of the 2ᴺ; the strip width 2/|w|; the swap (1 + x · y)²; the ruler L = diag(2, 1/3) taking a gap (0, 3) to
   squared distance 1 and (1, 0) to 4; the pair-rank weights (5/4, 3/4) giving scores 3.5, 4.5, 5.5; log odds of μ fitted as a line,
   μ = 0.5 at log odds 0; beta(μφ, (1 − μ)φ), beta(10, 10) at μ = 0.5, φ = 20. Other stretches and shares are made-up cases.
   No station: the readings (colour, softness, wetness, weeks) carry no unit the technique changes.
   No link: the beta spread μ(1 − μ)/(1 + φ) leaves twelfths for every sureness the page uses; the link takes the beta's counts. */
//@nl
const W_r31comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31comp7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* cut-count: lines with an offset in the plane (d = 3) make N² − N + 2 labellings; lines through 0 in the plane (d = 2) make 2N */
nl('31·comp7.cuts',{cite:'the cut-count technique',mk:()=>({d:pick([2,3,3])}),
  say:(p,x,nm)=>'there are '+nm+' points in general position in the plane, cut by '+(p.d===3?'any straight line':'straight lines through 0')+'; give how many of their labellings such a cut can make',
  f:(x,p)=>{ const N=wh(x); return N&&N>=2&&N<=31?Q(p.d===3?N*N-N+2:2*N):null; },
  w:(x,p)=>{ const N=wh(x), r=p.d===3?N*N-N+2:2*N; return W_r31comp7(Q(r),[['every labelling is taken to be cut',N<=9?Math.pow(2,N):null],['the count for one reading fewer is used',p.d===3?2*N:2],['the 2 is left off the sum',r/2],['the square of the points is taken',N*N]]); },
  ln:(x,p,r)=>p.d===3?qs(x)+'² − '+qs(x)+' + 2 = '+r:'2 × '+qs(x)+' = '+r});
/* cut-count: at N = 2d exactly half of the 2ᴺ labellings can be cut */
nl('31·comp7.half',{cite:'the cut-count technique',mk:()=>({}),
  say:(p,x,nm)=>'there are twice '+nm+' points in general position in '+nm+' readings, cut by flat cuts through 0; give how many of their labellings a cut can make',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=5?Q(Math.pow(2,2*d-1)):null; },
  w:x=>{ const d=wh(x); return W_r31comp7(Q(Math.pow(2,2*d-1)),[['every labelling is taken to be cut',Math.pow(2,2*d)],['the labellings of half the points are counted',Math.pow(2,d)],['the points are counted, not the labellings',2*d]]); },
  ln:(x,p,r)=>'2^(2 × '+qs(x)+') ÷ 2 = '+r});
/* widest-gap: the strip between w · x + b = ±1 is 2/|w| wide */
nl('31·comp7.strip',{cite:'the widest-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'the widest cut has weights of size '+nm+', scaled so the edge points satisfy y(w · x + b) = 1; give the width of its empty strip',
  f:x=>x.p>0?G_r31comp7(qd(Q(2),x)):null,
  w:x=>W_r31comp7(qd(Q(2),x),[['the strip is measured to one side only',qd(Q(1),x)],['the size of w is multiplied, not divided',qm(Q(2),x)],['the 2 is put below the size',qd(x,Q(2))]]),
  ln:(x,p,r)=>'2 ÷ '+qs(x)+' = '+r});
/* product-swap: the swap (1 + x · y)² from the plain product */
nl('31·comp7.swap',{cite:'the product-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'two points have plain product '+nm+'; give their swapped product (1 + x · y)², the product of their lifts into six readings',
  f:x=>x.p>0?G_r31comp7(qm(qa(Q(1),x),qa(Q(1),x))):null,
  w:x=>W_r31comp7(qm(qa(Q(1),x),qa(Q(1),x)),[['only the product is squared',qa(Q(1),qm(x,x))],['the 1 is left out',qm(x,x)],['the square is left off',qa(Q(1),x)],['the square of the product is left out',qa(Q(1),qm(Q(2),x))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+')² = '+r});
/* stretched-ruler: with L = diag(a, b), the squared distance of a gap (g, h) is a²g² + b²h² */
nl('31·comp7.ruler',{cite:'the stretched-ruler technique',mk:()=>pick([{a:Q(2),b:Q(1,3),h:3},{a:Q(2),b:Q(1,2),h:2},{a:Q(3),b:Q(1,2),h:4},{a:Q(1,2),b:Q(2),h:1},{a:Q(2),b:Q(1,3),h:6}]),
  say:(p,x,nm)=>'a ruler is stretched by the grid L with '+qs(p.a)+' and '+qs(p.b)+' on its diagonal and 0 off it; two songs differ by '+nm+' in the first reading and '+p.h+' in the second: give their squared distance in the stretched ruler',
  f:(x,p)=>x.p>0?G_r31comp7(qa(qm(qm(p.a,p.a),qm(x,x)),qm(qm(p.b,p.b),Q(p.h*p.h)))):null,
  w:(x,p)=>{ const r=qa(qm(qm(p.a,p.a),qm(x,x)),qm(qm(p.b,p.b),Q(p.h*p.h))); return W_r31comp7(r,[['plain distance is used',qa(qm(x,x),Q(p.h*p.h))],['the stretches are not squared',qa(qm(p.a,qm(x,x)),qm(p.b,Q(p.h*p.h)))],['the second reading is forgotten',qm(qm(p.a,p.a),qm(x,x))]]); },
  ln:(x,p,r)=>qs(p.a)+'² × '+qs(x)+'² + '+qs(p.b)+'² × '+p.h+'² = '+r});
/* pair-rank: score w · x with w = (5/4, 3/4) fitted to the differences */
nl('31·comp7.rank',{cite:'the pair-rank technique',mk:()=>({b:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'the widest gap through 0 on the judged differences gives weights 5/4 and 3/4; a book has '+nm+' words of the search in its title and was borrowed '+p.b+(p.b===1?' time':' times')+': give its score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?G_r31comp7(qa(qm(x,Q(5,4)),Q(3*p.b,4))):null; },
  w:(x,p)=>W_r31comp7(qa(qm(x,Q(5,4)),Q(3*p.b,4)),[['the weights are swapped',qa(qm(x,Q(3,4)),Q(5*p.b,4))],['the readings are added without weights',qa(x,Q(p.b))],['the second reading is forgotten',qm(x,Q(5,4))]]),
  ln:(x,p,r)=>'5/4 × '+qs(x)+' + 3/4 × '+p.b+' = '+r});
/* share-curve: log odds ln k give the average share μ = k/(1 + k) */
nl('31·comp7.odds',{cite:'the share-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'the fitted line gives the log odds of the average share as ln '+nm+'; give the average share',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=11?Q(k,k+1):null; },
  w:x=>{ const k=wh(x); return W_r31comp7(Q(k,k+1),[['the odds are read the wrong way up',Q(1,k+1)],['the odds are taken as the share',x],['the odds are turned over and taken as the share',Q(1,k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
/* share-curve: the beta scatter of average μ and sureness φ has counts μφ and (1 − μ)φ */
nl('31·comp7.beta',{cite:'the share-curve technique',mk:()=>({m:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,5),Q(4,5),Q(2,5)])}),
  say:(p,x,nm)=>'a beta scatter has average share '+qs(p.m)+' and sureness '+nm+'; give its first count, the one that goes with the share',
  f:(x,p)=>{ const f=wh(x); return f&&f>=1&&f<=400?G_r31comp7(qm(p.m,x)):null; },
  w:(x,p)=>W_r31comp7(qm(p.m,x),[['the count of the rest is given',qm(qa(Q(1),qn(p.m)),x)],['the sureness is divided by the share',qd(x,p.m)],['the spread is given instead',qd(qm(p.m,qa(Q(1),qn(p.m))),qa(Q(1),x))]]),
  ln:(x,p,r)=>qs(p.m)+' × '+qs(x)+' = '+r});
sd('31·comp7.counts','31·comp7','counts of points, readings and sizes',()=>pick([pick([3,4,5,6,7,8]),pick([1,2,3,4]),pick([10,20,40])]));
