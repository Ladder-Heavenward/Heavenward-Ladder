/* 34·math3 How Strange Can a Space or a Knot Be? (topology, rung 34). Techniques: fourteen-sets, open-progressions, three-lakes,
   fixed-set, cover-dimension, edge-dimension, circle-fibre, free-loop, fewest-crossings, flype, signature, Arf.
   No amount with a unit on the page, so number links only, on the counts the page works with: bins every 3rd day and market every
   7th meet every 21st; the leftover of a step-b progression is b − 1 progressions; digs reach 1, ½, ¼ … metres in 1, ½, ¼ … days;
   the copier makes 2ⁿ bars and cuts every gap to a third; cover dimension n means overlap n + 1; a reduced alternating drawing of
   c crossings has spread 4c and a + b = c + 2 loops; discs less bands is χ = 1 − 2g (two discs and three bands give g = 1).
   No link: fourteen-sets (fixed at fourteen, no step on a count); circle-fibre and free-loop (every linking count is 1 or a word,
   not a number in hand); flype, signature and Arf (moves on drawings, and a sign count and a 0-or-1 read off a grid). */
//@nl
const W_r34math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r34math3=(a,b)=>b?G_r34math3(b,a%b):a;
/* open-progressions: two progressions sharing a day overlap in the progression whose step is the least common multiple */
nl('34·math3.both',{cite:'the open-progressions technique',mk:()=>({b:pick([2,3,4,6,7,10])}),
  say:(p,x,nm)=>'one two-way progression of days has step '+nm+' and another, sharing a day with it, has step '+p.b+'; give the step of the progression of days that lie in both',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n===p.b) return null; const l=n*p.b/G_r34math3(n,p.b); return l<=999&&l!==n?Q(l):null; },
  w:(x,p)=>{ const n=wh(x), g=G_r34math3(n,p.b); return W_r34math3(Q(n*p.b/g),[['the steps are multiplied, not their least common multiple taken',Q(n*p.b)],['the greatest common factor is taken',Q(g)],['the steps are added',Q(n+p.b)],['the larger step is taken',Q(Math.max(n,p.b))]]); },
  ln:(x,p,r)=>'least common multiple of '+qs(x)+' and '+p.b+' = '+r});
/* open-progressions: the leftover of a step-b progression is b − 1 progressions of step b */
nl('34·math3.left',{cite:'the open-progressions technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-way progression of whole numbers has step '+nm+'; give how many progressions of the same step make up its leftover, the union that shows it is closed',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r34math3(Q(n-1),[['the progression itself is counted among them',Q(n)],['the leftover is taken as one progression',Q(1)],['the steps on both sides of 0 are counted twice',Q(2*(n-1))]]); },
  ln:(x,p,r)=>'a + j + bℤ for j = 1, … , '+qs(x)+' − 1: '+r});
/* three-lakes: dig number n reaches to within 1/2ⁿ⁻¹ metres */
nl('34·math3.reach',{cite:'the three-lakes technique',mk:()=>({r:pick([1,2,4])}),
  say:(p,x,nm)=>'three lakes are dug in turn, the first dig bringing water within '+p.r+' m of every point of the land left and each later dig within half the distance of the one before; give the distance in metres for dig number '+nm,
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>8) return null; const r=Q(p.r,Math.pow(2,n-1)); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math3(Q(p.r,Math.pow(2,n-1)),[['the digs are counted from 0, so one halving too many',Q(p.r,Math.pow(2,n))],['the distance is taken as the first over the dig number',Q(p.r,n)],['the distance is halved for each round of three lakes, not for each dig',Q(p.r,Math.pow(2,Math.floor((n-1)/3)))],['one halving too few is made',Q(p.r,Math.pow(2,n-2))]]); },
  ln:(x,p,r)=>p.r+'/2^('+qs(x)+' − 1) = '+r});
/* three-lakes: the digs take 1, ½, ¼ … days, so n digs take 2 − 1/2ⁿ⁻¹ */
nl('34·math3.days',{cite:'the three-lakes technique',mk:()=>({d:pick([1,2,4])}),
  say:(p,x,nm)=>'three lakes are dug in turn, the first dig taking '+(p.d===1?'a day':p.d+' days')+' and each later dig half the time of the one before; give the days that digs 1 to '+nm+' take together',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>8) return null; const r=qa(Q(2*p.d),Q(-p.d,Math.pow(2,n-1))); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math3(qa(Q(2*p.d),Q(-p.d,Math.pow(2,n-1))),[['each dig is taken to last as long as the first',Q(n*p.d)],['the whole of twice the first dig is given, as if the digs never stopped',Q(2*p.d)],['only the last dig is counted',Q(p.d,Math.pow(2,n-1))],['one dig too many is added',qa(Q(2*p.d),Q(-p.d,Math.pow(2,n)))]]); },
  ln:(x,p,r)=>p.d+' · (2 − 1/2^('+qs(x)+' − 1)) = '+r});
/* fixed-set: each copy turns every bar into two, so n copies make 2ⁿ bars */
nl('34·math3.bars',{cite:'the fixed-set technique',mk:()=>({}),
  say:(p,x,nm)=>'a copier prints two copies of a page, each a third as wide, at the left and right edges; a black bar is copied '+nm+' times over; give the number of bars',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r34math3(Q(Math.pow(2,n)),[['the bars are taken to add two a copy',Q(2*n)],['the thirds are counted instead of the bars kept',Q(Math.pow(3,n))],['the first bar is counted as a copy too',Q(Math.pow(2,n+1))],['the bars are taken to grow by one a copy',Q(n+1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* fixed-set: each lens shrinks by 3, so the gap between two sets falls to at most a third each copy */
nl('34·math3.gap',{cite:'the fixed-set technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'two closed, finitely covered sets lie a gap '+nm+' apart, and a copier of two lenses, each shrinking every distance to a third, is run on both '+(p.k===1?'once':'twice')+'; give the most the gap can then be',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(1,Math.pow(3,p.k))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r34math3(qm(x,Q(1,Math.pow(3,p.k))),[['the two lenses are taken to keep two thirds',qm(x,Q(Math.pow(2,p.k),Math.pow(3,p.k)))],[p.k===1?'the copy is taken twice':'the third is taken once, not once a copy',qm(x,Q(1,Math.pow(3,3-p.k)))],['the gap is divided by 3 times the copies',qm(x,Q(1,3*p.k))],['the gap is multiplied by 3',qm(x,Q(Math.pow(3,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' · (1/3)'+(p.k===2?'²':'')+' = '+r});
/* cover-dimension: dimension at most n means finer covers with overlap at most n + 1 */
nl('34·math3.overlap',{cite:'the cover-dimension technique',mk:()=>({}),
  say:(p,x,nm)=>'a space has cover dimension '+nm+'; give the most members of a finer open cover that any one point need lie in',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r34math3(Q(n+1),[['the overlap is taken as the dimension',Q(n)],['the overlap is taken as twice the dimension, as for squares meeting at a corner',Q(2*n)],['the overlap is taken as two more than the dimension',Q(n+2)]]); },
  ln:(x,p,r)=>'overlap at most '+qs(x)+' + 1 = '+r});
/* fewest-crossings: a reduced alternating drawing of c crossings has spread 4c */
nl('34·math3.spread',{cite:'the fewest-crossings technique',mk:()=>({}),
  say:(p,x,nm)=>'a reduced alternating knot drawing has '+nm+' crossings; give the spread between the highest and lowest powers of s in its bracket',
  f:x=>{ const n=wh(x); return n&&n>=3&&4*n<=999?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W_r34math3(Q(4*n),[['the spread is taken as twice the crossings',Q(2*n)],['the regions, c + 2, are given',Q(n+2)],['the loops a + b are added to the crossings',Q(2*n+2)],['the spread is taken as the crossings',Q(n)]]); },
  ln:(x,p,r)=>'spread = 4 · '+qs(x)+' = '+r});
/* fewest-crossings: dark loops and light loops together are c + 2 */
nl('34·math3.light',{cite:'the fewest-crossings technique',mk:()=>({a:pick([2,3,4])}),
  say:(p,x,nm)=>'an alternating knot drawing on the sphere has '+nm+' crossings, and opening every crossing the s way leaves '+p.a+' loops round the dark regions; give the loops left round the light regions when every crossing is opened the other way',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n+2-p.a>=1&&n<=900?Q(n+2-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r34math3(Q(n+2-p.a),[['the regions are taken as the crossings, not c + 2',Q(n-p.a)],['all the regions are given',Q(n+2)],['the light loops are taken to equal the dark',Q(p.a)],['the regions are taken as c + 1',Q(n+1-p.a)]]); },
  ln:(x,p,r)=>'b = '+qs(x)+' + 2 − '+p.a+' = '+r});
/* signature (the surface built on the knot): discs less bands is χ = 1 − 2g */
nl('34·math3.genus',{cite:'the signature technique',mk:()=>({d:pick([2,3,4])}),
  say:(p,x,nm)=>'a two-sided surface on a knot is built from '+p.d+' discs joined by '+nm+' bands with a half twist each, and its edge is the one knot; give its number of handles',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.d+1||n>999) return null; const t=n-p.d+1; return t%2===0&&t>=2?Q(t/2):null; },
  w:(x,p)=>{ const n=wh(x), t=n-p.d+1; return W_r34math3(Q(t/2),[['1 − χ is not halved',Q(t)],['−χ is taken as the handles',Q(n-p.d)],['the bands less the discs are halved, the edge forgotten',(n-p.d)%2===0?Q((n-p.d)/2):Q(0)],['each band is taken as a handle',Q(n)]]); },
  ln:(x,p,r)=>'χ = '+p.d+' − '+qs(x)+' = 1 − 2g, so g = ('+qs(x)+' − '+p.d+' + 1)/2 = '+r});
sd('34·math3.counts','34·math3','steps, digs, copies and crossings',()=>pick([pick([2,3,4]),pick([3,5,6,7,8,9,10])]));
