/* 24·math2 How Do You Solve a Linear Rate Equation by Hand? (mathematics, rung 24). Techniques: second-from-first, cross-decay,
   moving-constants, power-trial, pinning, step-by-delay, next-time slope. Numbers only from the page: the cross of the planets' pair,
   W = C/(1 − x²); x²y″ + bxy′ + cy = 0 tried with xˢ, s(s − 1) + bs + c = 0, a double root giving xˢ ln x; the pipe T = A + B ln r
   (60 and 20 at 1 and 3 cm; here radii in powers of one base, made-up cases, so the logs cancel to a fraction); y′ = −y(t − 1) with
   the whole last interval given, y = 1 − t on [0, 1]; savings at 12% a year added each month, 1.01 a gap, y^Δ = ry so 1 + rμ.
   No link: second-from-first gives logs and areas of 1/(x²(1 − x²)), no number to carry; moving-constants grows by a share of π a
   swing; pinning's floors t − t³/3 and the next come out in twenty-fourths and smaller at any fraction below 1. */
//@nl
const P_r24math2=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cross-decay: W′ = −PW with P = −2x/(1 − x²) gives W = C/(1 − x²) */
nl('24·math2.cross',{cite:'the cross-decay technique',mk:()=>({C:pick([1,2,3])}),
  say:(p,x,nm)=>'two solutions of (1 − x²)y″ − 2xy′ + 2y = 0 have cross '+p.C+' at x = 0; the cross obeys W′ = −PW with P = −2x/(1 − x²), so W = C/(1 − x²): give the cross at x = '+nm,
  f:(x,p)=>x&&x.p>0&&x.p<x.q?qd(Q(p.C),qa(Q(1),qn(qm(x,x)))):null,
  w:(x,p)=>W_r24math2(qd(Q(p.C),qa(Q(1),qn(qm(x,x)))),[['the factor is put on top',qm(Q(p.C),qa(Q(1),qn(qm(x,x))))],['the x is not squared',qd(Q(p.C),qa(Q(1),qn(x)))],['the cross is taken to stay at its value at 0',Q(p.C)]]),
  ln:(x,p,r)=>'W = '+p.C+'/(1 − '+P_r24math2(x)+'²) = '+r});
/* power-trial: s(s − 1) + bs + c = 0 has a double root when (b − 1)² = 4c */
nl('24·math2.double',{cite:'the power-trial technique',mk:()=>({}),
  say:(p,x,nm)=>'a statement x²y″ + bxy′ + cy = 0 has b = '+nm+'; trying y = xˢ gives s(s − 1) + bs + c = 0: give the c for which this has a double root, so that xˢ ln x is the second solution',
  f:x=>x&&x.p>0&&!qe(x,Q(1))?qd(qm(qa(x,Q(-1)),qa(x,Q(-1))),Q(4)):null,
  w:x=>W_r24math2(qd(qm(qa(x,Q(-1)),qa(x,Q(-1))),Q(4)),[['the −1 from s(s − 1) is forgotten',qd(qm(x,x),Q(4))],['the double root is given, not c',qd(qa(x,Q(-1)),Q(2))],['1 is added to b, not taken off',qd(qm(qa(x,Q(1)),qa(x,Q(1))),Q(4))]]),
  ln:(x,p,r)=>'(b − 1)² = 4c: c = ('+qs(x)+' − 1)² ÷ 4 = '+r});
/* step-by-delay: y′ = −k y(t − 1) with y = y₀ through the last second gives y = y₀(1 − kt) on the first */
nl('24·math2.lag',{cite:'the step-by-delay technique',mk:()=>pick([{k:Q(1,2),t:Q(1)},{k:Q(1,2),t:Q(1,2)},{k:Q(1,4),t:Q(1)},{k:Q(1,3),t:Q(1)},{k:Q(1),t:Q(1,2)},{k:Q(1,3),t:Q(1,2)}]),
  say:(p,x,nm)=>'a gap obeys y′(t) = −'+qs(p.k)+' y(t − 1), and it stood at '+nm+' through the whole last second; on the first second the delayed term is known, so the statement is a plain area: give the gap at t = '+qs(p.t),
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,qa(Q(1),qn(qm(p.k,p.t)))); return r.p>0?r:null; },
  w:(x,p)=>W_r24math2(qm(x,qa(Q(1),qn(qm(p.k,p.t)))),[['k times t is taken off the gap, not as a share of it',qa(x,qn(qm(p.k,p.t)))],['the sign is lost, so the gap grows',qm(x,qa(Q(1),qm(p.k,p.t)))],['the whole second is used, not the time asked',qm(x,qa(Q(1),qn(p.k)))]]),
  ln:(x,p,r)=>'y = '+qs(x)+'(1 − '+qs(p.k)+' · '+qs(p.t)+') = '+r});
sd('24·math2.points','24·math2','points, levels and numbers in front',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(2),Q(3),Q(4),Q(5),Q(6),Q(8)]));
//@st
const SI_r24math2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24math2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24math2(v);
const V_r24math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24math2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* power-trial: the drop across a thick pipe's wall to the drop from the inner face to radius r, T = A + B ln r */
T('24·math2.pipe','24·math2','kelvin','kelvin','the power-trial technique',
  q=>{ const c=pk([[1,2,4,Q(1,2)],[1,2,8,Q(1,3)],[1,4,8,Q(2,3)],[1,3,9,Q(1,2)],[1,3,27,Q(1,3)],[1,9,27,Q(2,3)]].filter(c=>qf(q.v)<=500&&OK_r24math2(qm(q.v,c[3])))); return c?{a:c[0],r:c[1],b:c[2],s:c[3]}:null; },
  p=>'that is the temperature drop across the wall of a thick pipe from its inner face at radius '+p.a+' cm to its outer face at '+p.b+' cm; in steady state (rT′)′ = 0, a double root of the power trial, so T = A + B ln r and the drop to radius r is the whole drop times ln(r/'+p.a+') over ln('+p.b+'/'+p.a+'): find the drop from the inner face to radius '+p.r+' cm, in kelvin',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r24math2(qm(x,p.s),[[qm(x,Q(p.r-p.a,p.b-p.a)),'the temperature is taken to fall in a straight line across the wall'],[qm(x,qa(Q(1),qn(p.s))),'the drop is measured from the outer face'],[qm(x,Q(p.r,p.b)),'the share of the radius is taken'],[qm(x,Q(p.r-p.a,p.b)),'the radii are taken from the axis to the inner face']]));
/* next-time slope: a saving across one gap of the clock, y^Δ = ry, so it is multiplied by 1 + rμ */
T('24·math2.gap','24·math2','dollars','dollars','the next-time slope technique',
  q=>{ const c=pk([[12,'each month',12],[12,'each quarter year',4],[6,'twice a year',2],[10,'once a year',1],[24,'each month',12],[20,'each quarter year',4]].filter(c=>qf(q.v)<=60000&&OK_r24math2(qm(q.v,Q(100*c[2]+c[0],100*c[2]))))); return c?{r:c[0],w:c[1],n:c[2]}:null; },
  p=>'that is a saving that earns '+p.r+'% a year, added '+p.w+', a clock whose gaps are '+(p.n===1?'a year':'1/'+p.n+' of a year')+'; on that clock the next-time slope obeys y^Δ = ry, so across one gap the saving is multiplied by 1 + rμ: find it after one gap, in dollars',
  (p,x)=>qm(x,Q(100*p.n+p.r,100*p.n)),
  (p,x)=>V_r24math2(qm(x,Q(100*p.n+p.r,100*p.n)),[[qm(x,Q(p.r,100*p.n)),'only the gain is given, not the saving'],[qm(x,Q(100+p.r,100)),'the whole year’s rate is added in one gap'],[qm(x,Q(100*p.n+2*p.r,100*p.n)),'the gain is counted at both ends of the gap'],[qm(x,Q(100*p.n-p.r,100*p.n)),'the gain is taken off']]));
//@src
S('24·math2.s_pipe','24·math2','kelvin','a steam pipe’s wall',()=>{ const n=pk([20,30,40,60,80,90]), w=pk(WHO); return {v:Q(n),story:w+' measures a thick steam pipe at '+AT()+': its inner face is '+n+' kelvin warmer than its outer.'}; });
S('24·math2.s_save','24·math2','dollars','a saving',()=>{ const n=pk([100,200,400,500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' puts '+n.toLocaleString('en-US')+' dollars into a saving at '+AT()+'.'}; });
