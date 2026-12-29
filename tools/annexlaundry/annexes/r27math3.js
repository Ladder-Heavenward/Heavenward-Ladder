/* 27·math3 When Must Convex Shapes Overlap or Hold a Grid Point? (mathematics, rung 27). Techniques: point-sum, evening, crossing-split,
   from-three-to-all, wall, widest-gap, plank, nearly-dentless, grid-point, swelling-count.
   Numbers from the page: perimeters add under a point sum (12 + 4 = 16); a pen on a 6 m wall, 4 m high, evened, uses 2√(3² + 4²) = 10 m;
   (r − 1)(n + 1) + 1 points split into r groups; every line through the deepest point leaves at least a third of the beds on each side;
   strips covering a disc add to at least its diameter; a total of 47.3 shared among 100 households in [0, 1] is 47 ones, 0.3 and zeros;
   Joy's region |q| ≤ 10, |0.2422q − p| ≤ 0.1 has area 20 × 0.2 = 4; L(t) = At² + (B/2)t + 1 (30, 18 give 40 and 139).
   No link: from-three-to-all and the wall technique say whether shapes meet or part, not an amount; the widest-gap radius d/√3 is not
   exact. */
//@nl
const W_r27math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27math3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* point-sum: the sides of both shapes laid end to end, so perimeters add */
nl('27·math3.perim',{cite:'the point-sum technique',mk:()=>({s:pick([1,2,3])}),
  say:(p,x,nm)=>'a dentless polygon of perimeter '+nm+' is point-summed with a square of side '+p.s+'; give the perimeter of the point sum',
  f:(x,p)=>x.p>0?G_r27math3(qa(x,Q(4*p.s))):null,
  w:(x,p)=>W_r27math3(qa(x,Q(4*p.s)),[['the square’s sides are taken to vanish in the sum',x],['only two of the square’s sides are counted',qa(x,Q(2*p.s))],['the perimeters are multiplied',qm(x,Q(4*p.s))]]),
  ln:(x,p,r)=>qs(x)+' + 4 · '+p.s+' = '+r});
/* crossing-split: (r − 1)(n + 1) + 1 points in n dimensions split into r groups whose bands share a point */
nl('27·math3.split',{cite:'the crossing-split technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'points in '+p.n+(p.n===1?' dimension':' dimensions')+' are to be split into '+nm+' groups whose bands all share one point; give the fewest points that always split so',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>=2&&r<=40?G_r27math3(Q((r-1)*(p.n+1)+1)):null; },
  w:(x,p)=>{ const r=wh(x); return W_r27math3(Q((r-1)*(p.n+1)+1),[['the count for two groups, n + 2, is used',Q(p.n+2)],['the groups are counted, not one less',Q(r*(p.n+1)+1)],['the final 1 is forgotten',Q((r-1)*(p.n+1))],['the dimensions are counted, not one more',Q((r-1)*p.n+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1)('+p.n+' + 1) + 1 = '+r});
/* widest-gap (deepest point): every line through it leaves at least a third of the beds on each side */
nl('27·math3.depth',{cite:'the widest-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a garden has '+nm+' beds, and a line is drawn through the deepest point; give the fewest beds that must lie on each side, at least a third of them',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(Math.ceil(n/3)):null; },
  w:x=>{ const n=wh(x); return W_r27math3(Q(Math.ceil(n/3)),[['half the beds are promised, as on a line',Q(Math.floor(n/2))],['two thirds are promised',Q(Math.ceil(2*n/3))],['the third is rounded down',Q(Math.floor(n/3))],['a quarter is promised',Q(Math.ceil(n/4))]]); },
  ln:(x,p,r)=>'at least '+qs(x)+' ÷ 3, rounded up: '+r});
/* nearly-dentless: pushing pieces to the ends leaves at most one not at 0 or 1 */
nl('27·math3.cars',{cite:'the nearly-dentless technique',mk:()=>({N:pick([100,200,500])}),
  say:(p,x,nm)=>'a total of '+nm+' is written as a sum of '+p.N+' pieces, each from 0 to 1, and pieces are pushed to the ends until at most one is not 0 or 1; give how many pieces end at 1',
  f:(x,p)=>{ const f=x.p/x.q; return f>=1&&f<p.N?Q(Math.floor(f)):null; },
  w:(x,p)=>{ const n=Math.floor(x.p/x.q); return W_r27math3(Q(n),[['the total is rounded up',Q(n+1)],['the pieces at 0 are counted',Q(p.N-n-1)],['the piece left between is taken from the ones at 1',Q(n-1)]]); },
  ln:(x,p,r)=>qs(x)+' = '+r+' × 1 + '+qs(qa(x,Q(-Math.floor(x.p/x.q))))+' + zeros: '+r});
/* grid-point: the slanted region |x| ≤ X, |αx − y| ≤ w has area 2X × 2w; above 4 it holds a grid point */
nl('27·math3.par',{cite:'the grid-point technique',mk:()=>({w:pick([Q(1,10),Q(1,4),Q(1,2),Q(1,5),Q(1,3)])}),
  say:(p,x,nm)=>'a slanted parallelogram is |x| ≤ '+nm+', |αx − y| ≤ '+qs(p.w)+'; give its area, which says whether it must hold a grid point other than 0',
  f:(x,p)=>x.p>0?G_r27math3(qm(x,qm(p.w,Q(4)))):null,
  w:(x,p)=>W_r27math3(qm(x,qm(p.w,Q(4))),[['the bounds are taken as full widths, not half widths',qm(x,p.w)],['only one bound is doubled',qm(x,qm(p.w,Q(2)))],['the bounds are added, not multiplied',qa(qm(x,Q(2)),qm(p.w,Q(2)))]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' × 2 · '+qs(p.w)+' = '+r});
/* swelling-count: crossings in or on a copy t times as wide, At² + (B/2)t + 1 */
nl('27·math3.swell',{cite:'the swelling-count technique',mk:()=>{ const c=pick([[30,18],[6,6],[12,14],[2,6],[4,8],[8,12]]); return {A:c[0],B:c[1]}; },
  say:(p,x,nm)=>'a polygon with its corners on grid crossings has area '+p.A+' and '+p.B+' crossings on its edge; give the crossings in or on its copy '+nm+' times as wide',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>=1?G_r27math3(Q(p.A*t*t+p.B/2*t+1)):null; },
  w:(x,p)=>{ const t=wh(x); return W_r27math3(Q(p.A*t*t+p.B/2*t+1),[['the crossings strictly inside are counted',Q(p.A*t*t-p.B/2*t+1)],['all the edge crossings are added, not half',Q(p.A*t*t+p.B*t+1)],['the area is taken as the count',Q(p.A*t*t)]]); },
  ln:(x,p,r)=>p.A+' · '+qs(x)+'² + '+(p.B/2)+' · '+qs(x)+' + 1 = '+r});
sd('27·math3.counts','27·math3','groups, beds, totals and widths',()=>pick([2,3,4,5,6,9,10,12,15,30,Q(473,10)]));
//@st
const D_r27math3=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
const S4_r27math3=v=>{ const f=qf(v); return f>0&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* plank: strips covering a disc have widths adding to at least its diameter */
T('27·math3.plank','27·math3','metres','metres','the plank technique',
  q=>qf(q.v)>0&&qf(q.v)<=500&&nice(qm(q.v,Q(2)))?{}:null,
  p=>'that is the radius of a round pond; straight planks laid across it at any angles until no water shows, each band lifted to a ball on the pond having area 2πR times its width, must have widths adding to at least the diameter: find the least total width in metres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'the radius is taken as the width needed'],[qm(x,Q(4)),'the ball’s skin, 4πR², is divided by πR instead of 2πR'],[qd(x,Q(2)),'planks at clever angles are taken to cover with less']]);
/* evening: the even pen, its far corner over the wall's middle, uses least fence: 2√((b/2)² + h²) */
T('27·math3.pen','27·math3','metres','metres','the evening technique',
  (q,c)=>{ const t=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10]].filter(([hb,h,L])=>{ const s=qd(q.v,Q(h)); return [2*hb,2*L,L,2*hb+2*h].every(k=>nice(qm(s,Q(k)))&&S4_r27math3(qm(s,Q(k))))&&qf(q.v)<=200; })); if(!t) return null; const s=qd(q.v,Q(t[1])); return {b:qm(s,Q(2*t[0])),F:qm(s,Q(2*t[2])),one:qm(s,Q(t[2])),legs:qm(s,Q(2*t[0]+2*t[1]))}; },
  p=>'that is the height of a triangular pen fenced against a straight wall '+D_r27math3(p.b)+' m long, the wall its base; evened out, its far corner over the wall’s middle, it keeps its area and uses the least fence: find that fence in metres',
  (p,x)=>p.F,
  (p,x)=>[[qm(x,Q(2)),'each side is taken as the height'],[p.one,'only one side is counted'],[p.legs,'each side is taken as half the wall plus the height, not the slant']]);
//@src
S('27·math3.s_pond','27·math3','metres','a round pond',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures a round pond at '+AT()+' from its middle to its edge: '+n+' metres.'}; });
