/* 33·comp How Do You Step Heat and Waves on a Grid? (computing, rung 33). Techniques: average-step, nine-mark, tied-slope,
   half-whole-half, rows-then-columns, Taylor-match, second-order, offset-grid, open-edge.
   Numbers from the page: the zigzag factor (1 − 2r)/(1 + 2r), −1/3 at r = 1; each inside value four parts side neighbours to one part
   corners, over twenty; one-after-the-other off by order k over a fixed time, half-whole-half by k²; m⁴ steps for one banded solve
   against 2 × 8 × m² rows then columns; false smoothing uΔx(1 − s)/2 with s = uΔt/Δx (0.5, 10 m, 10 s give 1.25); the second-order
   step's new peak 0.375 + 0.75 = 1.125 at s = 1/2; σ = ck/h at most 1 along a line; a one-way edge throws back (1 − cos θ)/(1 + cos θ).
   Speeds, gaps and sums other than the page's are cases.
   No link: the tied-slope technique's errors h⁴f⁽⁵⁾/180 need a fifth slope and come out in millionths; the offset grid's limits in a
   plane and in space are 1/√2 and 1/√3. */
//@nl
const W_r33comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33comp=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const A_r33comp=v=>v.p<0?Q(-v.p,v.q):v;
/* average-step: the size of the factor a zigzag is multiplied by each tick, |1 − 2r|/(1 + 2r) */
nl('33·comp.zig',{cite:'the average-step technique',mk:()=>({}),
  say:(p,x,nm)=>'heat on a rod is stepped by averaging the three-point quotient at the old and the new tick, with r = κk/h² equal to '+nm+'; give the size of the factor the zigzag is multiplied by each tick',
  f:x=>qpos(x)&&!qe(x,Q(1,2))&&x.q<=12&&x.p<=60?G_r33comp(A_r33comp(qd(qsub(Q(1),qm(Q(2),x)),qa(Q(1),qm(Q(2),x))))):null,
  w:x=>W_r33comp(A_r33comp(qd(qsub(Q(1),qm(Q(2),x)),qa(Q(1),qm(Q(2),x)))),[['the forward step’s factor 1 − 4r is used',A_r33comp(qsub(Q(1),qm(Q(4),x)))],['the 1 + 2r below is left out',A_r33comp(qsub(Q(1),qm(Q(2),x)))],['the factor is turned over',A_r33comp(qd(qa(Q(1),qm(Q(2),x)),qsub(Q(1),qm(Q(2),x))))],['r is not doubled',A_r33comp(qd(qsub(Q(1),x),qa(Q(1),x)))]]),
  ln:(x,p,r)=>'|1 − 2r|/(1 + 2r) = |1 − 2 · '+qs(x)+'|/(1 + 2 · '+qs(x)+') = '+r});
/* nine-mark: an inside value from the sum of its four side neighbours and its four corners, (4·sides + corners)/20 */
nl('33·comp.nine',{cite:'the nine-mark technique',mk:()=>({c:pick([4,8,20,40,60,100,160,200])}),
  say:(p,x,nm)=>'on a still plate the four side neighbours of an inside mark add to '+nm+' and its four corner neighbours to '+p.c+'; give the mark’s value by the nine-mark rule',
  f:(x,p)=>qpos(x)&&x.p<=4000?G_r33comp(qd(qa(qm(Q(4),x),Q(p.c)),Q(20))):null,
  w:(x,p)=>W_r33comp(qd(qa(qm(Q(4),x),Q(p.c)),Q(20)),[['the four-neighbour average is used and the corners left out',qd(x,Q(4))],['all eight neighbours are weighted alike',qd(qa(x,Q(p.c)),Q(8))],['the weights are swapped, corners four parts to sides one',qd(qa(x,Q(4*p.c)),Q(20))]]),
  ln:(x,p,r)=>'(4 · '+qs(x)+' + '+p.c+') ÷ 20 = '+r});
/* half-whole-half: over a fixed time the error falls as the tick squared */
nl('33·comp.half',{cite:'the half-whole-half technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a rate law with two parts that do not commute is stepped half, whole, half over a fixed time, with an error of '+nm+' (any one unit); the tick is cut to 1/'+p.m+' of itself: give the new error over the same time',
  f:(x,p)=>qpos(x)?G_r33comp(qd(x,Q(p.m*p.m))):null,
  w:(x,p)=>W_r33comp(qd(x,Q(p.m*p.m)),[['the one-after-the-other rate, error in step with the tick, is used',qd(x,Q(p.m))],['the miss per tick, k³, is taken as the error over the whole time',qd(x,Q(p.m*p.m*p.m))],['more ticks are taken to pile up more error',qm(x,Q(p.m))]]),
  ln:(x,p,r)=>'error ∝ k²: '+qs(x)+' ÷ '+p.m+'² = '+r});
/* rows-then-columns: steps a tick on a plate of m marks a side, 2 × 8 × m² */
nl('33·comp.rows',{cite:'the rows-then-columns technique',mk:()=>({}),
  say:(p,x,nm)=>'a square plate has '+nm+' marks on a side and is stepped new along rows, then new along columns, each chain solved by one sweep at about eight steps a mark; give the steps a tick takes',
  f:x=>{ const m=wh(x); return m&&m>=3&&m<=7?Q(16*m*m):null; },
  w:x=>{ const m=wh(x); return W_r33comp(Q(16*m*m),[['one banded solve of the whole plate, m⁴, is counted',Q(m*m*m*m)],['only one half tick is counted',Q(8*m*m)],['one chain of m marks is counted for each half tick',Q(16*m)],['the eight steps a mark are left out',Q(2*m*m)]]); },
  ln:(x,p,r)=>'2 × 8 × '+qs(x)+'² = '+r});
/* Taylor-match: the false smoothing of the upwind step, uΔx(1 − s)/2 with s = uΔt/Δx */
nl('33·comp.smear',{cite:'the Taylor-match technique',mk:()=>pick([{u:Q(1,2),t:10},{u:Q(1),t:5},{u:Q(2),t:2},{u:Q(1,2),t:4},{u:Q(1),t:2}]),
  say:(p,x,nm)=>'dye is carried down a river at '+qs(p.u)+' metres a second on an upwind grid with a gap of '+nm+' metres and a tick of '+p.t+' seconds; give the false smoothing the grid adds, in square metres a second',
  f:(x,p)=>{ if(!qpos(x)||x.p>500) return null; const s=qd(qm(p.u,Q(p.t)),x); if(!qlt(s,Q(1))) return null; return G_r33comp(qd(qm(qm(p.u,x),qsub(Q(1),s)),Q(2))); },
  w:(x,p)=>{ const s=qd(qm(p.u,Q(p.t)),x); return W_r33comp(qd(qm(qm(p.u,x),qsub(Q(1),s)),Q(2)),[['the factor 1 − s is left out',qd(qm(p.u,x),Q(2))],['1 + s is used for 1 − s',qd(qm(qm(p.u,x),qa(Q(1),s)),Q(2))],['the half is left off',qm(qm(p.u,x),qsub(Q(1),s))]]); },
  ln:(x,p,r)=>'s = '+qs(p.u)+' · '+p.t+'/'+qs(x)+'; uΔx(1 − s)/2 = '+qs(p.u)+' · '+qs(x)+' · (1 − '+qs(qd(qm(p.u,Q(p.t)),x))+')/2 = '+r});
/* second-order: the new peak behind a jump from 0 to J, J(1 + s(1 − s)/2) */
nl('33·comp.peak',{cite:'the second-order technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a jump from 0 up to '+nm+' is carried by the second-order step with s = '+qs(p.s)+'; the mark just behind the jump gets the weights s(1 + s)/2 and 1 − s² on two marks at the jump’s height: give its new value, the new peak',
  f:(x,p)=>qpos(x)&&x.p<=400?G_r33comp(qm(x,qa(Q(1),qd(qm(p.s,qsub(Q(1),p.s)),Q(2))))):null,
  w:(x,p)=>W_r33comp(qm(x,qa(Q(1),qd(qm(p.s,qsub(Q(1),p.s)),Q(2)))),[['a peak-free step is assumed, so the value stays at the jump’s height',x],['the weight below 0 is added as if above it',qm(x,qa(Q(1),qd(qm(p.s,qa(Q(1),p.s)),Q(2))))],['the 1 − s² weight is left out',qm(x,qd(qm(p.s,qa(Q(1),p.s)),Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' · (s(1 + s)/2 + 1 − s²) = '+qs(x)+' · (1 + '+qs(p.s)+' · (1 − '+qs(p.s)+')/2) = '+r});
/* open-edge: the share a one-way edge throws back, (1 − cos θ)/(1 + cos θ), here with cos θ = 1/n */
nl('33·comp.edge',{cite:'the open-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a ripple meets a one-way edge, y_t + c y_x = 0, at an angle whose cosine is 1 over '+nm+'; give the share of it thrown back',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=11?Q(n-1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r33comp(Q(n-1,n+1),[['the share is turned over',Q(n+1,n-1)],['the 1 + cos θ below is left out',Q(n-1,n)],['the cosine is taken as the share thrown back',Q(1,n)],['the head-on share, 0, is taken to hold at every angle, so the part let out is given',Q(2,n+1)]]); },
  ln:(x,p,r)=>'(1 − 1/'+qs(x)+')/(1 + 1/'+qs(x)+') = ('+qs(x)+' − 1)/('+qs(x)+' + 1) = '+r});
sd('33·comp.counts','33·comp','grid counts, sums and steps',()=>pick([pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1)]),pick([3,4,5,6,7]),pick([10,20,40,100,150]),pick([1,2,3,4])]));
//@st
const D_r33comp=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33comp=(r,ws)=>nice(r)&&D_r33comp(r)&&ws.every(w=>nice(w)&&D_r33comp(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* offset-grid: a grid gap in metres to the longest safe tick along a line, k = h/c from σ = ck/h ≤ 1 */
const W_r33comp_tick=(p,x)=>[[qm(x,Q(p.c)),'the gap is multiplied by the speed'],[qd(Q(p.c),x),'the ratio is turned over'],[qd(x,Q(2*p.c)),'the zigzag limit of the heat step, a half, is used']];
T('33·comp.tick','33·comp','metres','seconds','the offset-grid technique',
  q=>{ const c=pk([2,4,5,10,20,25,50].filter(c=>OK_r33comp(qd(q.v,Q(c)),W_r33comp_tick({c},q.v).map(a=>a[0])))); return c?{c}:null; },
  p=>'that is the gap between marks on a grid for waves along a rope that run at '+p.c+' metres a second, speeds and slopes kept on two grids offset by half; the step is safe only while σ = ck/h is at most 1: find the longest tick in seconds',
  (p,x)=>qd(x,Q(p.c)), W_r33comp_tick);
//@src
S('33·comp.s_gap','33·comp','metres','a grid laid on a rope',()=>{ const n=pk([1,2,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' lays a grid of marks along a long rope for a wave model at '+AT()+': the marks are '+n+' metre'+(n===1?'':'s')+' apart.'}; });
