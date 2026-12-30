/* 45·math2 How Many Tangents, Flexes and Crossings Does a Curve Have? (mathematics). Techniques: dot-picture, degree-count,
   fixed-flex, double-tangent, square-root, pair-sum, special-place. No amount with a unit on the page: number links only, on the
   counts the page works with. Numbers only from the page: an edge falling by k in j while rising by r in i gives answers of size
   x^(r/k) (y² = x³ gives 3/2); d(d − 1) − 2c − 3s tangents from a point, 3d(d − 2) − 6c − 8s flexes, (d − 1)(d − 2)/2 − c − s
   handles (6 and 9 for a cubic, 12 and 24 for a quartic); the double tangents from d = d*(d* − 1) − 2b − 3f on the tangent curve
   (28 for a quartic, 0 for a cubic); y² = f of degree n has (n − 1)/2 handles rounded down, yᵐ = f has (m − 1)(n − 1)/2.
   No link: fixed-flex fixes nine points and twelve lines for every smooth cubic, one set, not a count that moves with an input;
   pair-sum adds pairs of points, worked on polynomials, not on amounts; special-place counts (2 wires, 8 circles, 3264 conics) are
   fixed answers of fixed problems, and 6⁵ = 7776 is too big to show. */
//@nl
const W_r45math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* degree-count: tangents from a point in general position to a smooth curve of degree d, d(d − 1) */
nl('45·math2.tangents',{cite:'the degree-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a smooth curve has degree '+nm+'; give how many lines through a point in general position touch it',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=31?Q(d*(d-1)):null; },
  w:x=>{ const d=wh(x); return W_r45math2(Q(d*(d-1)),[['the touching points are taken as meetings with a second curve of the same degree d',d*d],['the flex count 3d(d − 2) is given',3*d*(d-2)],['the handle count (d − 1)(d − 2)/2 is given',(d-1)*(d-2)/2],['the second curve is given degree d − 2',d*(d-2)]]); },
  ln:(x,p,r)=>'d(d − 1) = '+qs(x)+' · '+(wh(x)-1)+' = '+r});
/* degree-count: flexes of a smooth curve of degree d, its meetings with the bend test of degree 3(d − 2) */
nl('45·math2.flexes',{cite:'the degree-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a smooth curve has degree '+nm+'; its flexes are its meetings with the bend test; give how many flexes it has',
  f:x=>{ const d=wh(x); return d&&d>=3&&d<=19?Q(3*d*(d-2)):null; },
  w:x=>{ const d=wh(x); return W_r45math2(Q(3*d*(d-2)),[['the bend test is given degree d − 2, the degree of one entry, not of the determinant',d*(d-2)],['the tangent count d(d − 1) is given',d*(d-1)],['every curve is given the nine flexes of a cubic',9],['the bend test is given degree 3(d − 1)',3*d*(d-1)]]); },
  ln:(x,p,r)=>'3d(d − 2) = 3 · '+qs(x)+' · '+(wh(x)-2)+' = '+r});
/* degree-count: handles of a smooth curve of degree d, (d − 1)(d − 2)/2 */
nl('45·math2.handles',{cite:'the degree-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a smooth curve has degree '+nm+'; give how many handles it has',
  f:x=>{ const d=wh(x); return d&&d>=3&&d<=45?Q((d-1)*(d-2)/2):null; },
  w:x=>{ const d=wh(x); return W_r45math2(Q((d-1)*(d-2)/2),[['the product is not halved',(d-1)*(d-2)],['d(d − 1)/2 is used',d*(d-1)/2],['the square-root rule (d − 1)/2, rounded down, is used',Math.floor((d-1)/2)]]); },
  ln:(x,p,r)=>'(d − 1)(d − 2)/2 = '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 2 = '+r});
/* degree-count: each crossing takes six from the flexes */
nl('45·math2.crossflex',{cite:'the degree-count technique',mk:()=>({d:pick([4,5,6])}),
  say:(p,x,nm)=>'a curve of degree '+p.d+' has '+nm+' crossings and no other bad points; give how many flexes it has',
  f:(x,p)=>{ const c=wh(x), d=p.d; return c&&c>=1&&c<=(d-1)*(d-2)/2&&3*d*(d-2)-6*c>0?Q(3*d*(d-2)-6*c):null; },
  w:(x,p)=>{ const c=wh(x), d=p.d, F=3*d*(d-2); return W_r45math2(Q(F-6*c),[['the crossings are taken to cost nothing',F],['each crossing is taken to cost two, as it does the tangents',F-2*c],['each crossing is taken to cost eight, as a sharp point does',F-8*c]]); },
  ln:(x,p,r)=>'3d(d − 2) − 6c = '+(3*p.d*(p.d-2))+' − 6 · '+qs(x)+' = '+r});
/* degree-count: each sharp point takes three from the tangents from a point */
nl('45·math2.sharptan',{cite:'the degree-count technique',mk:()=>({d:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a curve of degree '+p.d+' has '+nm+' sharp points and no other bad points; give how many lines through a point in general position touch it',
  f:(x,p)=>{ const s=wh(x), d=p.d; return s&&s>=1&&s<=(d-1)*(d-2)/2&&d*(d-1)-3*s>0?Q(d*(d-1)-3*s):null; },
  w:(x,p)=>{ const s=wh(x), d=p.d, T=d*(d-1); return W_r45math2(Q(T-3*s),[['the sharp points are taken to cost nothing',T],['each sharp point is taken to cost two, as a crossing does',T-2*s],['each sharp point is taken to cost one, as it does the handles',T-s]]); },
  ln:(x,p,r)=>'d(d − 1) − 3s = '+(p.d*(p.d-1))+' − 3 · '+qs(x)+' = '+r});
/* double-tangent: the degree-count on the tangent curve, d = d*(d* − 1) − 2b − 3f, solved for b */
nl('45·math2.bitangent',{cite:'the double-tangent technique',mk:()=>({}),
  say:(p,x,nm)=>'a smooth curve has degree '+nm+'; its tangent curve has degree the number of tangents from a point, and its flexes become the tangent curve’s sharp points; give how many lines touch the curve twice',
  f:x=>{ const d=wh(x); if(!d||d<4||d>7) return null; const D=d*(d-1), F=3*d*(d-2); return Q((D*(D-1)-d-3*F)/2); },
  w:x=>{ const d=wh(x), D=d*(d-1), F=3*d*(d-2), b=(D*(D-1)-d-3*F)/2; return W_r45math2(Q(b),[['the tangents from a point are given instead',D],['the sum is not halved',2*b],['the flexes are left out',(D*(D-1)-d)/2],['the curve’s own degree is left out',(D*(D-1)-3*F)/2]]); },
  ln:(x,p,r)=>{ const d=wh(x), D=d*(d-1), F=3*d*(d-2); return 'd* = '+D+', f = '+F+': 2b = '+D+' · '+(D-1)+' − '+d+' − 3 · '+F+' = '+(D*(D-1)-d-3*F)+', so b = '+r; }});
/* square-root: y² = f(x), f of degree n with no repeated root, has (n − 1)/2 handles rounded down */
nl('45·math2.sqroot',{cite:'the square-root technique',mk:()=>({}),
  say:(p,x,nm)=>'a curve is y² = f(x), with f of degree '+nm+' and no repeated root; give how many handles it has',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(Math.floor((n-1)/2)):null; },
  w:x=>{ const n=wh(x); return W_r45math2(Q(Math.floor((n-1)/2)),[n%2?['the point over infinity is left out of the branch points',Q(n-2,2)]:['the point over infinity is counted as a branch point, though there the sheets stay apart',Q(n-1,2)],['half the degree, rounded up, is taken',Math.ceil(n/2)],['the handle count of a smooth plane curve of degree n is used',(n-1)*(n-2)/2]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (n%2?n+' roots and infinity, '+(n+1):n+' roots, '+n)+' branch points: 2 − 2g = 4 − '+(n%2?n+1:n)+', so g = '+r; }});
/* square-root: yᵐ = f(x), m and n sharing no factor, has (m − 1)(n − 1)/2 handles */
nl('45·math2.power',{cite:'the square-root technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a curve is y to the power '+p.m+' = f(x), with f of degree '+nm+', sharing no factor with '+p.m+', and no repeated root; give how many handles it has',
  f:(x,p)=>{ const n=wh(x), g=(a,b)=>b?g(b,a%b):a; return n&&n>=2&&n<=60&&g(n,p.m)===1?Q((p.m-1)*(n-1)/2):null; },
  w:(x,p)=>{ const n=wh(x), m=p.m; return W_r45math2(Q((m-1)*(n-1)/2),[['the product is not halved',(m-1)*(n-1)],['the square-root rule (n − 1)/2 is used whatever the power',Math.floor((n-1)/2)],['the handle count of a plane curve of degree n is used',(n-1)*(n-2)/2],['the power and the degree are multiplied and halved',Q(m*n,2)]]); },
  ln:(x,p,r)=>'(m − 1)(n − 1)/2 = '+(p.m-1)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* dot-picture: an edge falling k in j while rising r in i gives answers of size x^(r/k) */
nl('45·math2.edge',{cite:'the dot-picture technique',mk:()=>({r:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'an edge of the dot picture of a curve, facing the corner, falls by '+nm+' in j while it rises by '+p.r+' in i; give the power of x that the answers y along it are of size about',
  f:(x,p)=>{ const k=wh(x); return k&&k<=12&&k!==p.r?Q(p.r,k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r45math2(Q(p.r,k),[['the power is turned over, fall over rise',Q(k,p.r)],['the fall is left out',p.r],['the rise and the fall are multiplied',p.r*k]]); },
  ln:(x,p,r)=>'y ≈ c x^(r/k) with r = '+p.r+' and k = '+qs(x)+': r/k = '+r});
sd('45·math2.degrees','45·math2','degrees of curves and counts of points',()=>pick([1,2,3,4,4,5,5,6,6,7,8,9,10]));
