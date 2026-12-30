/* 33·comp2 How Else Can a Field Be Computed Than on a Grid? (computing, rung 33). Techniques: lines, whole-shape, ladder, front,
   circle-jump, edge-source, particle-and-grid, mesh-plus-pairs, box-tree.
   Numbers from the page: cut space only, the zigzag's rate 4κ/h², so the forward step needs Δt · 4κ/h² ≤ 2, and a finer grid is
   stiffer as 1/h²; a ladder cycle costs N + N/2 + N/4 + …; a front time from one neighbour when |a − b| ≥ h/s, T = min + h/s; the
   circle-jump error falls as one over the root of the walks; a ball held at V gives VR/r outside; a charge d/h of the way along a
   gap gives d/h of itself to the far point; N(N − 1)/2 pairs. Diffusivities, gaps and counts other than the page's are cases.
   No link: the whole-shape error falls faster than every power of 1/N, with no one number to compute; the front's two-neighbour time
   is the larger root of a quadratic, a root that is not exact; the box tree's cost N log N needs a log. */
//@nl
const W_r33comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33comp2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* lines: a finer grid is stiffer, so the forward step's longest tick falls as the gap squared */
nl('33·comp2.finer',{cite:'the lines technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'heat on a rod is cut in space only and handed to the forward stepper, whose longest safe tick is '+nm+' seconds; the grid gap is cut to 1/'+p.m+' of itself: give the new longest tick in seconds',
  f:(x,p)=>qpos(x)?G_r33comp2(qd(x,Q(p.m*p.m))):null,
  w:(x,p)=>W_r33comp2(qd(x,Q(p.m*p.m)),[['the tick is taken to fall in step with the gap',qd(x,Q(p.m))],['a finer grid is taken to allow a longer tick',qm(x,Q(p.m*p.m))],['the tick is taken to be set by the stepper alone, not the grid',x]]),
  ln:(x,p,r)=>'Δt ∝ h²: '+qs(x)+' ÷ '+p.m+'² = '+r});
/* ladder: the work of a full ladder of grids from 2ⁿ points down to one, 2ⁿ + 2ⁿ⁻¹ + … + 1 = 2ⁿ⁺¹ − 1 */
nl('33·comp2.ladder',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a ladder of grids starts from a finest grid of 2 to the power '+nm+' points and halves the points at each level down to a single point, one sweep a point at each level; give the sweeps in one trip down the ladder',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=8?Q(Math.pow(2,n+1)-1):null; },
  w:x=>{ const n=wh(x), N=Math.pow(2,n); return W_r33comp2(Q(2*N-1),[['only the finest grid is counted',Q(N)],['the halving sum is run on past the last point, as if endless',Q(2*N)],['the single point at the bottom is left out',Q(2*N-2)],['every level is counted as the finest',Q(N*(n+1))]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' + 2^'+qs(x)+'/2 + … + 1 = 2 · 2^'+qs(x)+' − 1 = '+r});
/* front: a point's arrival time from one neighbour when the two neighbours' times differ by at least h/s */
nl('33·comp2.front',{cite:'the front technique',mk:()=>pick([{b:2,g:1},{b:5,g:2},{b:6,g:3},{b:10,g:4},{b:3,g:1},{b:8,g:2}]),
  say:(p,x,nm)=>'on a grid of arrival times one neighbour of a point has time '+nm+' and the other, up or down, '+p.b+', and the gap over the local speed, h/s, is '+p.g+'; give the point’s arrival time',
  f:(x,p)=>{ if(!qpos(x)||x.p>900) return null; const d=qsub(x,Q(p.b)), ad=d.p<0?Q(-d.p,d.q):d; if(qlt(ad,Q(p.g))) return null; return G_r33comp2(qa(qlt(x,Q(p.b))?x:Q(p.b),Q(p.g))); },
  w:(x,p)=>{ const lo=qlt(x,Q(p.b))?x:Q(p.b), hi=qlt(x,Q(p.b))?Q(p.b):x; return W_r33comp2(qa(lo,Q(p.g)),[['the later neighbour is used',qa(hi,Q(p.g))],['the two neighbours are averaged',qa(qd(qa(x,Q(p.b)),Q(2)),Q(p.g))],['the smaller time is kept with no step added',lo],['half the step is added',qa(lo,Q(p.g,2))]]); },
  ln:(x,p,r)=>'|'+qs(x)+' − '+p.b+'| ≥ '+p.g+', so one neighbour: min('+qs(x)+', '+p.b+') + '+p.g+' = '+r});
/* circle-jump: the error falls as one over the root of the number of walks */
nl('33·comp2.walks',{cite:'the circle-jump technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a still temperature at one point is found by averaging circle-jump walks, with an error of about '+nm+' degrees; the number of walks is made '+(p.m*p.m)+' times as large: give the new error in degrees',
  f:(x,p)=>qpos(x)?G_r33comp2(qd(x,Q(p.m))):null,
  w:(x,p)=>W_r33comp2(qd(x,Q(p.m)),[['the error is divided by the number of walks itself',qd(x,Q(p.m*p.m))],['more walks are taken to add more error',qm(x,Q(p.m))],['the error is taken to be set by the edge, not the walks',x]]),
  ln:(x,p,r)=>'error ∝ 1/√walks: '+qs(x)+' ÷ √'+(p.m*p.m)+' = '+r});
/* particle-and-grid: a sample charge shared to the two nearest grid points, d/h of it to the far one */
nl('33·comp2.share',{cite:'the particle-and-grid technique',mk:()=>pick([{a:1,b:4},{a:1,b:3},{a:1,b:2},{a:2,b:3},{a:3,b:4},{a:1,b:5}]),
  say:(p,x,nm)=>'a sample particle carries '+nm+' units of charge and sits '+p.a+'/'+p.b+' of the way from grid point j to point j + 1; give the charge point j gets',
  f:(x,p)=>qpos(x)?G_r33comp2(qm(x,Q(p.b-p.a,p.b))):null,
  w:(x,p)=>W_r33comp2(qm(x,Q(p.b-p.a,p.b)),[['the shares are swapped, the nearer point given less',qm(x,Q(p.a,p.b))],['the charge is split evenly',qd(x,Q(2))],['the whole charge goes to the nearest point',x]]),
  ln:(x,p,r)=>'point j gets 1 − d/h = 1 − '+p.a+'/'+p.b+' of '+qs(x)+': '+r});
/* mesh-plus-pairs: the pairs a direct sum must count, N(N − 1)/2 */
nl('33·comp2.pairs',{cite:'the mesh-plus-pairs technique',mk:()=>({}),
  say:(p,x,nm)=>'a model has '+nm+' stars, and every pair pulls; give how many pairs a direct sum must count in one tick',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r33comp2(Q(n*(n-1)/2),[['every star is paired with every star, itself included',Q(n*n)],['each pair is counted twice',Q(n*(n-1))],['each star is paired with itself too, then halved',Q(n*(n+1)/2)]]); },
  ln:(x,p,r)=>'N(N − 1)/2 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
sd('33·comp2.counts','33·comp2','points, stars, times and charges',()=>pick([pick([8,16,32,64,128]),pick([4,5,6,10,12,20,30]),pick([1,2,3,4,6,9]),pick([Q(1,2),Q(3,2),Q(5,2)])]));
//@st
const D_r33comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33comp2=(r,ws)=>nice(r)&&D_r33comp2(r)&&ws.every(w=>nice(w)&&D_r33comp2(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* lines: a grid gap in millimetres to the forward stepper's longest tick, Δt ≤ h²/(2κ) */
const F_r33comp2_tick=(p,x)=>qd(qm(x,x),Q(2*p.k)), W_r33comp2_tick=(p,x)=>[[qd(x,Q(2*p.k)),'the gap is not squared'],[qd(qm(x,x),Q(4*p.k)),'the zigzag’s rate is taken to be held below 1, not 2'],[qd(qm(x,x),Q(p.k)),'the 2 of the forward stepper’s limit is put on top']];
T('33·comp2.tick','33·comp2','millimetres','seconds','the lines technique',
  (q,c)=>{ const k=pk([1,2,4,5,10,20,25,50,100].filter(k=>qf(q.v)>=0.5&&qf(q.v)<=100&&OK_r33comp2(F_r33comp2_tick({k},q.v),W_r33comp2_tick({k},q.v).map(a=>a[0])))); return k?{k}:null; },
  p=>'that is the gap between the points of a rod cut in space only, its heat spreading at κ = '+p.k+' square millimetre'+(p.k===1?'':'s')+' a second; the zigzag fades at 4κ/h², and the forward stepper needs the tick times that rate to stay at most 2: find the longest tick in seconds',
  F_r33comp2_tick, W_r33comp2_tick);
/* edge-source: a ball held at V volts, the voltage at r outside it, VR/r */
const W_r33comp2_ball=(p,x)=>[[qm(x,Q(p.r,p.R)),'the ratio of distances is turned over'],[qm(x,Q(p.R*p.R,p.r*p.r)),'the voltage is taken to fall as the square of the distance, as the pull does'],[qm(x,Q(p.R,p.r-p.R)),'the distance is counted from the ball’s face, not its centre']];
T('33·comp2.ball','33·comp2','volts','volts','the edge-source technique',
  q=>{ const c=pk([[1,2],[1,3],[1,4],[2,3],[2,5],[3,4],[1,5]].filter(([R,r])=>qf(q.v)<=5000&&OK_r33comp2(qm(q.v,Q(R,r)),W_r33comp2_ball({R,r},q.v).map(a=>a[0])))); return c?{R:c[0],r:c[1]}:null; },
  p=>'that is the voltage a metal ball is held at, with 0 far away and no charge in the air round it; one source at its centre matches it exactly, so outside the voltage is VR/r: find it in volts at '+(p.R===1?p.r:p.r+'/'+p.R)+' radii from the centre',
  (p,x)=>qm(x,Q(p.R,p.r)), W_r33comp2_ball);
//@src
S('33·comp2.s_ball','33·comp2','volts','a charged ball',()=>{ const n=pk([60,120,240,300,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' holds a metal ball on a stand at '+AT()+' at '+n.toLocaleString('en-US')+' volts.'}; });
