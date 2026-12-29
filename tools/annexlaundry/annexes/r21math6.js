/* 21·math6 What Do Circles Know About a Triangle? (geometry, rung 21). Techniques: four-sides, far-arc, four-point, corner-line,
   mirror, foot-triangle, bound, practice. Numbers only from the page: the frame 30 + 60 = 50 + 40 cm; the 3 m by 4 m rectangle on a
   circle, diagonals 5 m, 25 = 9 + 16; with A, B, C an equal-sided triangle the four-point rule gives PA = PB + PC; the plot BC = 8,
   CA = 7, AB = 5 m, BD = 3, DC = 5, b²m + c²n = a(d² + mn), d² = 19; OI² = R² − 2Rr (3-4-5: R = 5/2, r = 1, OI² = 5/4); EF = AP sin A;
   the median triangle has 3/4 of the area; a² + b² + c² + d² = e² + f² + 4g², g = 0 for a parallelogram. Sines at 3-4-5 values only;
   other sizes are made-up cases.
   The far-arc technique is linked through OI² = R² − 2Rr. No link: the bound technique (R ≥ 2r and its kin give a least or most, and
   R ≥ 2r is the same OI² line); the mirror technique (its cut c² : b² of a side
   seldom comes out in twelfths, and its meeting points are points, not amounts). */
//@nl
const W3_r21math6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKn_r21math6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* corner-line: a line from A to D on BC, BD = m, DC = n, has d² = (b²m + c²n)/a − mn */
const ST_r21math6=(a,p)=>{ const n=a-p.m; return qsub(Q(p.b*p.b*p.m+p.c*p.c*n,a),Q(p.m*n)); };
nl('21·math6.stewart',{cite:'the corner-line technique',mk:()=>{ const [b,c]=pick([[7,5],[6,4],[5,5],[8,6],[9,7],[6,5]]); return {b,c,m:pick([1,2,3])}; },
  say:(p,x,nm)=>'a triangle has sides CA = '+p.b+' and AB = '+p.c+', and its side BC is '+nm+' long; a line from A meets BC at D, '+p.m+' from B; give the square of that line’s length',
  f:(x,p)=>{ const a=wh(x); if(!a||a<=p.m||a>12||!(Math.abs(p.b-p.c)<a&&a<p.b+p.c)) return null; const r=ST_r21math6(a,p); return OKn_r21math6(r)?r:null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const n=a-p.m; return W3_r21math6(ST_r21math6(a,p),[['the m·n term is left out',Q(p.b*p.b*p.m+p.c*p.c*n,a)],['BD and DC are swapped',qsub(Q(p.b*p.b*n+p.c*p.c*p.m,a),Q(p.m*n))],['m·n is added, not taken away',qa(Q(p.b*p.b*p.m+p.c*p.c*n,a),Q(p.m*n))],['the middle rule is used, as if D halved BC',p.m===n?null:Q(2*p.b*p.b+2*p.c*p.c-a*a,4)]]); },
  ln:(x,p,r)=>{ const a=wh(x), n=a-p.m; return 'b²m + c²n = a(d² + mn): d² = ('+p.b+'² · '+p.m+' + '+p.c+'² · '+n+') ÷ '+a+' − '+p.m+' · '+n+' = '+r; }});
/* bound: OI² = R² − 2Rr, the distance between the centres of the circle inside and the circle through the corners */
nl('21·math6.euler',{cite:'the far-arc technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a triangle’s circle inside has radius '+p.k+' and its circle through the corners has radius '+nm+'; give the square of the distance between their centres',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(2*p.k),x)) return null; const r=qsub(qm(x,x),qm(Q(2*p.k),x)); return OKn_r21math6(r)?r:null; },
  w:(x,p)=>W3_r21math6(qsub(qm(x,x),qm(Q(2*p.k),x)),[['the 2 is left off 2Rr',qsub(qm(x,x),qm(Q(p.k),x))],['2Rr is added, not taken away',qa(qm(x,x),qm(Q(2*p.k),x))],['the difference of the radii is squared',qm(qsub(x,Q(p.k)),qsub(x,Q(p.k)))]]),
  ln:(x,p,r)=>'OI² = R² − 2Rr = '+qs(x)+'² − 2 · '+qs(x)+' · '+p.k+' = '+r});
/* practice: in a parallelogram the middles of the diagonals coincide, so e² + f² = 2a² + 2b² */
nl('21·math6.para',{cite:'the practice technique',mk:()=>{ const [a,b]=pick([[3,4],[5,7],[4,6],[2,3],[5,5],[6,8],[4,7]]); return {a,b}; },
  say:(p,x,nm)=>'a parallelogram has sides '+p.a+' and '+p.b+' and one diagonal '+nm+' long; its four sides’ squares add to its diagonals’ squares plus four times the square of the gap between the diagonals’ middles, which is 0 here: give the square of the other diagonal',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(Math.abs(p.a-p.b)),x)||!qlt(x,Q(p.a+p.b))) return null; const r=qsub(Q(2*p.a*p.a+2*p.b*p.b),qm(x,x)); return OKn_r21math6(r)?r:null; },
  w:(x,p)=>W3_r21math6(qsub(Q(2*p.a*p.a+2*p.b*p.b),qm(x,x)),[['each side is counted once, not twice',qsub(Q(p.a*p.a+p.b*p.b),qm(x,x))],['the known diagonal’s square is added',qa(Q(2*p.a*p.a+2*p.b*p.b),qm(x,x))],['the known diagonal is forgotten',Q(2*p.a*p.a+2*p.b*p.b)],['the known diagonal is not squared',qsub(Q(2*p.a*p.a+2*p.b*p.b),x)],['the sides are counted once and the diagonal left out',Q(p.a*p.a+p.b*p.b)]]),
  ln:(x,p,r)=>'f² = 2 · '+p.a+'² + 2 · '+p.b+'² − '+qs(x)+'² = '+r});
sd('21·math6.sides','21·math6','sides and radii',()=>pick([3,4,5,6,7,8,9,10,Q(5,2),Q(7,2),Q(9,2)]));
//@st
const OK_r21math6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r21math6=(a,b)=>qa(a,qm(b,Q(-1)));
/* four-sides: a frame holding a touching circle has AB + CD = BC + DA, so DA = AB + CD − BC */
T('21·math6.pitot','21·math6','centimetres','centimetres','the four-sides technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const o=[[50,60],[40,30],[20,25],[35,50],[60,45],[30,40],[45,30]].filter(([b,d])=>{ const a=qf(q.v), e=a+d-b, m=Math.max(a,b,d,e); return e>0&&2*m<a+b+d+e&&OK_r21math6(SUB_r21math6(qa(q.v,Q(d)),Q(b)),'centimetres'); }); const k=pk(o); return k?{b:k[0],d:k[1]}:null; },
  p=>'that is one side AB of a four-sided wooden frame that holds a round mirror touching all four sides; going round, the next sides are BC = '+p.b+' cm and CD = '+p.d+' cm, and the equal touching lengths from each corner make the two pairs of opposite sides add to the same: find the last side DA in centimetres',
  (p,x)=>SUB_r21math6(qa(x,Q(p.d)),Q(p.b)),
  (p,x)=>V_r21math6(SUB_r21math6(qa(x,Q(p.d)),Q(p.b)),'centimetres',[[SUB_r21math6(qa(x,Q(p.b)),Q(p.d)),'the sides are paired as neighbours, AB with BC'],[SUB_r21math6(Q(p.b+p.d),x),'AB is paired with DA, not with CD'],[qa(x,Q(p.d)),'BC is forgotten']]),{par:1});
/* four-point: a point on the arc BC of the circle through an equal-sided triangle's corners has PA = PB + PC */
T('21·math6.equi','21·math6','metres','metres','the four-point technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const k=pk([1,2,3,4,5,6,8,10].filter(k=>OK_r21math6(qa(q.v,Q(k)),'metres'))); return k?{k}:null; },
  p=>'that is how far a lamp post on a round path stands from corner B of an equal-sided triangle whose three corners are also on the path, the post on the arc between B and C and '+p.k+' m from C; with the three sides equal, the four-point technique makes the post’s distance from A the sum of the other two: find it in metres',
  (p,x)=>qa(x,Q(p.k)),
  (p,x)=>V_r21math6(qa(x,Q(p.k)),'metres',[[qf(x)>p.k?SUB_r21math6(x,Q(p.k)):SUB_r21math6(Q(p.k),x),'the two distances are taken away, not added'],[qd(qa(x,Q(p.k)),Q(2)),'the two distances are averaged'],[qm(x,Q(p.k)),'the two distances are multiplied, as the products in the rule are']]),{par:1});
/* foot-triangle: the feet of the square lines from P to the two sides at A are AP sin A apart */
T('21·math6.foot','21·math6','metres','metres','the foot-triangle technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const k=pk([[3,4],[4,3]].filter(([s,c])=>OK_r21math6(qm(q.v,Q(s,5)),'metres'))); return k?{s:k[0],c:k[1]}:null; },
  p=>'that is a point’s distance from corner A of a triangle whose angle at A has sine '+p.s+'/5 and cosine '+p.c+'/5, as in a 3-4-5 triangle; the feet of the square lines from the point to the two sides at A lie on the circle with that distance as diameter, so they are the distance times the sine of A apart: find that gap in metres',
  (p,x)=>qm(x,Q(p.s,5)),
  (p,x)=>V_r21math6(qm(x,Q(p.s,5)),'metres',[[qm(x,Q(p.c,5)),'the cosine is used, not the sine'],[x,'the distance itself is taken as the chord'],[qm(x,Q(5,p.s)),'the distance is divided by the sine']]));
/* the median triangle: a triangle with sides as long as the medians has 3/4 of the area */
T('21·math6.median','21·math6','square metres','square metres','the foot-triangle technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; return OK_r21math6(qm(q.v,Q(3,4)),'square metres')?{}:null; },
  ()=>'that is the area of a triangular plot; a triangle whose sides are as long as the plot’s three lines from a corner to the middle of the opposite side has three quarters of its area, since those lines, as displacements, close up and their cross product is 3/4 of the sides’: find that triangle’s area in square metres',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r21math6(qm(x,Q(3,4)),'square metres',[[qm(x,Q(1,4)),'the triangle joining the middles of the sides is taken'],[qm(x,Q(1,2)),'half the area is taken'],[qm(x,Q(4,3)),'the three quarters is turned over']]));
//@src
S('21·math6.s_frame','21·math6','centimetres','a frame for a round mirror',()=>{ const n=pk([30,40,45,50,60]), w=pk(WHO); return {v:Q(n),story:w+' cuts the first side of a four-sided wooden frame for a round mirror at '+AT()+': it is '+n+' cm long.'}; });
S('21·math6.s_plot','21·math6','square metres','a triangular plot',()=>{ const n=pk([24,36,48,60,120,240]), w=pk(WHO); return {v:Q(n),story:w+' reads the deed of a triangular plot at '+AT()+': its area is '+n+' square metres.'}; });
S('21·math6.s_post','21·math6','metres','a lamp post on a round path',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' paces from a lamp post on a round path to a corner post at '+AT()+': '+n+' metres.'}; });
