/* 21·math8 Which Extra Line Cracks a Geometry Puzzle? (geometry, rung 21). Techniques: extra-line, centres, best-view, round-mirror,
   closing-route, row-count, nearest-pair. Numbers only from the page: rim-half-centre (∠BDE = ½∠BFE = 30°); circles of radii a and b
   on a line touch it 2√(ab) apart; the small tin 1/√c = 1/√a + 1/√b (4 and 1 cm: 4/9 cm); bends 1/4, 1, 9/4 and the shelf 0 obey the
   bend rule; the best spot √(ab) from the wall (1 and 4 m: 2 m); n points make at most n(n − 1)/6 rows of three (9 trees: 12);
   2n points on an n by n grid with no three in a row, reached up to n = 46; d(F, PC) = PF · FC / PC. Roots only where they come out
   exact; other sizes are made-up cases.
   No link: the round-mirror technique (its equal case is a point on a bisector, the general case an equation of degree four); the
   closing-route technique (a fixed point found by halving, no amount). */
//@nl
const W3_r21math8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKn_r21math8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RTn_r21math8=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* centres: two touching circles on a line, bends k₁ and k₂: the circle in the gap has bend k₁ + k₂ + 2√(k₁k₂) */
nl('21·math8.bend',{cite:'the centres technique',mk:()=>({k:pick([Q(1),Q(4),Q(9),Q(1,4),Q(9,4),Q(1,9),Q(4,9)])}),
  say:(p,x,nm)=>'two touching circles resting on a line have bends (one over the radius) '+nm+' and '+qs(p.k)+', the line’s bend being 0; give the bend of the circle in the gap beneath where they touch, resting on the line and touching both, by the bend rule',
  f:(x,p)=>{ const s=RTn_r21math8(qm(x,p.k)); if(!s) return null; const r=qa(qa(x,p.k),qm(Q(2),s)); return OKn_r21math8(r)?r:null; },
  w:(x,p)=>{ const s=RTn_r21math8(qm(x,p.k)); if(!s) return []; return W3_r21math8(qa(qa(x,p.k),qm(Q(2),s)),[['the root term is left out',qa(x,p.k)],['the 2 is left off the root term',qa(qa(x,p.k),s)],['the root term is taken away, which gives the circle on the far side',qsub(qa(x,p.k),qm(Q(2),s))]]); },
  ln:(x,p,r)=>{ const s=RTn_r21math8(qm(x,p.k)); return 'k = '+qs(x)+' + '+qs(p.k)+' + 2√('+qs(x)+' · '+qs(p.k)+') = '+qs(x)+' + '+qs(p.k)+' + 2 · '+qs(s)+' = '+r; }});
/* row-count: n points make at most n(n − 1)/6 rows of exactly three */
nl('21·math8.rows',{cite:'the row-count technique',mk:()=>({}),
  say:(p,x,nm)=>'an orchard of '+nm+' trees is laid out in straight rows of exactly three, and no pair of trees can lie in two rows; give the most rows the count of pairs allows',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=40?Q(Math.floor(n*(n-1)/6)):null; },
  w:x=>{ const n=wh(x); if(!n) return []; return W3_r21math8(Q(Math.floor(n*(n-1)/6)),[['the pairs are counted, not the rows',n*(n-1)/2],['each row is taken to use two pairs',Math.floor(n*(n-1)/4)],['the triples are counted',n*(n-1)*(n-2)/6],['each tree is taken to start one row',n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' · '+(n-1)+' ÷ 2 = '+(n*(n-1)/2)+' pairs, 3 to a row: at most '+r; }});
/* row-count: on an n by n grid, each grid row holds at most two points with no three in a row, so at most 2n */
nl('21·math8.grid',{cite:'the row-count technique',mk:()=>({}),
  say:(p,x,nm)=>'points are put on a square grid '+nm+' points a side, with no three in one straight row; give the most there can be, each grid row holding at most two',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=46?Q(2*n):null; },
  w:x=>{ const n=wh(x); if(!n) return []; return W3_r21math8(Q(2*n),[['one point a grid row is taken',n],['every grid point is counted',n*n],['three a grid row are taken',3*n],['the two diagonals are given two more',2*n+2]]); },
  ln:(x,p,r)=>'two a grid row: 2 · '+qs(x)+' = '+r});
/* nearest-pair: F, the foot from P on a line, is PF · FC / PC from the line PC */
nl('21·math8.nearest',{cite:'the nearest-pair technique',mk:()=>pick([{s:3,t:4},{s:4,t:3}]),
  say:(p,x,nm)=>'a point P is '+nm+' from a line, F the foot of its square line, and a point C of the line is '+p.t+'/'+p.s+' of that from F; give the distance from F to the line PC, twice the area of PFC over PC',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.t,5)); return OKn_r21math8(r)?r:null; },
  w:(x,p)=>W3_r21math8(qm(x,Q(p.t,5)),[['FC is given, not divided by PC',qm(x,Q(p.t,p.s))],['the long side PC is given',qm(x,Q(5,p.s))],['PF and FC are swapped',qm(x,Q(p.s,5))],['the distance from P is kept',x],['the area of PFC is not doubled',qm(x,Q(p.t,10))]]),
  ln:(x,p,r)=>'PF = '+qs(x)+', FC = '+qs(qm(x,Q(p.t,p.s)))+', PC = '+qs(qm(x,Q(5,p.s)))+': PF · FC ÷ PC = '+r});
sd('21·math8.counts','21·math8','trees, grid sides, bends and distances',()=>pick([pick([5,6,7,8,9,10,12,16]),pick([1,4,9,Q(1,4),Q(9,4)]),pick([3,6,9,12,15])]));
//@st
const OK_r21math8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r21math8=(a,b)=>qa(a,qm(b,Q(-1)));
const RT_r21math8=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* centres: two touching circles on a line touch it 2√(ab) apart */
T('21·math8.gap','21·math8','centimetres','centimetres','the centres technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const b=pk([1,2,3,4,5,6,8,9,12,16,18,25,36].filter(b=>!qe(q.v,Q(b))&&RT_r21math8(qm(q.v,Q(b)))&&OK_r21math8(qm(Q(2),RT_r21math8(qm(q.v,Q(b)))),'centimetres'))); return b?{b}:null; },
  p=>'that is the radius of a round tin standing on a shelf, touching a second tin of radius '+p.b+' cm; the line between their centres, the sum of the radii, is the long side of a right triangle whose short upright side is the difference of the radii: find how far apart the two tins touch the shelf, in centimetres',
  (p,x)=>qm(Q(2),RT_r21math8(qm(x,Q(p.b)))),
  (p,x)=>V_r21math8(qm(Q(2),RT_r21math8(qm(x,Q(p.b)))),'centimetres',[[qa(x,Q(p.b)),'the distance between the centres is given'],[RT_r21math8(qm(x,Q(p.b))),'the root of the product is not doubled'],[qf(x)>p.b?SUB_r21math8(x,Q(p.b)):SUB_r21math8(Q(p.b),x),'the difference of the radii is given']]));
/* centres: the tin in the gap has 1/√c = 1/√a + 1/√b, so c = ab/(√a + √b)² */
T('21·math8.tin','21·math8','centimetres','centimetres','the centres technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const s=RT_r21math8(q.v); if(!s) return null; const b=pk([1,4,9,16,25,36].filter(b=>!qe(q.v,Q(b))&&OK_r21math8(qd(qm(q.v,Q(b)),qm(qa(s,Q(Math.sqrt(b))),qa(s,Q(Math.sqrt(b))))),'centimetres'))); return b?{b,s,t:Math.sqrt(b)}:null; },
  p=>'that is the radius of a round tin standing on a shelf and touching a second tin of radius '+p.b+' cm; the largest tin that fits in the gap beneath where they touch, resting on the shelf and touching both, has one over the root of its radius equal to the sum of one over the roots of theirs: find its radius in centimetres',
  (p,x)=>qd(qm(x,Q(p.b)),qm(qa(p.s,Q(p.t)),qa(p.s,Q(p.t)))),
  (p,x)=>V_r21math8(qd(qm(x,Q(p.b)),qm(qa(p.s,Q(p.t)),qa(p.s,Q(p.t)))),'centimetres',[[qd(qm(x,Q(p.b)),qa(x,Q(p.b))),'the bends are added without their roots'],[qd(qm(p.s,Q(p.t)),qa(p.s,Q(p.t))),'the root of the radius is given, not the radius'],[qe(p.s,Q(p.t))?null:qd(qm(x,Q(p.b)),qm(SUB_r21math8(p.s,Q(p.t)),SUB_r21math8(p.s,Q(p.t)))),'the roots are taken away, not added']]));
/* best-view: from the eye-level line, the picture is seen at the largest angle √(ab) from the wall */
T('21·math8.view','21·math8','metres','metres','the best-view technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const b=pk([2,3,4,5,6,8,9,12].filter(b=>qf(q.v)<b&&RT_r21math8(qm(q.v,Q(b)))&&OK_r21math8(RT_r21math8(qm(q.v,Q(b))),'metres'))); return b?{b}:null; },
  p=>'that is how far above eye level the bottom edge of a tall picture hangs, its top edge '+p.b+' m above eye level; the picture is seen at the largest angle from where a circle through its two edges touches the eye-level line, which is the root of the product of the two heights from the wall: find that distance in metres',
  (p,x)=>RT_r21math8(qm(x,Q(p.b))),
  (p,x)=>V_r21math8(RT_r21math8(qm(x,Q(p.b))),'metres',[[qd(qa(x,Q(p.b)),Q(2)),'the spot is taken halfway between the heights, their average'],[SUB_r21math8(Q(p.b),x),'the picture’s own height is taken'],[qd(SUB_r21math8(Q(p.b),x),Q(2)),'half the picture’s height is taken']]));
/* extra-line: once equal sides put the points on a circle about F, the rim angle is half the centre angle */
T('21·math8.rim','21·math8','degrees of angle','degrees of angle','the extra-line technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>=180) return null; return OK_r21math8(qm(q.v,Q(1,2)),'degrees of angle')?{}:null; },
  ()=>'that is the angle two points of a circle make at its centre, found once an extra line has made equal sides and put the points on that circle; an angle at the rim standing on the same arc, on the far side, is half the angle at the centre: find the rim angle in degrees',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r21math8(qm(x,Q(1,2)),'degrees of angle',[[qm(x,Q(2)),'the centre angle is doubled, not halved'],[x,'the rim angle is taken equal to the centre angle'],[SUB_r21math8(Q(180),qm(x,Q(1,2))),'the rim angle on the near arc is taken']]));
//@src
S('21·math8.s_tin','21·math8','centimetres','a round tin on a shelf',()=>{ const n=pk([1,4,9,16,25,36]), w=pk(WHO); return {v:Q(n),story:w+' stands a round tin on a shelf at '+AT()+': its radius is '+n+' cm.'}; });
S('21·math8.s_pic','21·math8','metres','a tall picture',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' looks up at a tall picture at '+AT()+': its bottom edge is '+n+' '+(n===1?'metre':'metres')+' above eye level.'}; });
