/* 28·nav6 How Do You Chase Something That Moves? (navigation, rung 28). Techniques: pointing-chase, sight-line,
   velocity-still-needed, neighbour.
   Numbers from the page: a pointing chase from a square start catches after u r₀/(u² − v²) (5 × 300 over 25 − 4, about 71 s);
   the sight-line rule shrinks the coasting miss as z₀(t/T)^N and asks at the start for N z₀/T² (3 × 30 over 400 = 0.225);
   a push of 10 m/s² tilted against a drift of 0.5 across leaves √(100 − 0.25) along v_g; three drones in a row matching with weight
   ε step by I − εL, whose stretches are 1, 1 − ε and 1 − 3ε. Speeds, gaps and weights beyond the page's are made-up cases, the
   push and drift kept to whole-number right triangles (5, 3 and 4) so the speed along v_g comes out exact. */
//@nl
const W_r28nav6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const A_r28nav6=v=>v.p<0?qn(v):v;
/* neighbour: three drones in a row, weight ε: the differences shrink by the larger of |1 − ε| and |1 − 3ε| each step */
nl('28·nav6.flock',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'three drones in a row each match headings with their neighbours at weight '+nm+', one step multiplying the headings by I − εL, whose stretches are 1, 1 − ε and 1 − 3ε; the all-equal heading is kept: give the largest size, among the other two stretches, by which the differences shrink each step',
  f:x=>{ if(!(x.p>0)||!qlt(x,Q(2,3))) return null; const a=A_r28nav6(qsub(Q(1),x)), b=A_r28nav6(qsub(Q(1),qm(Q(3),x))); return qlt(a,b)?b:a; },
  w:x=>{ const a=A_r28nav6(qsub(Q(1),x)), b=A_r28nav6(qsub(Q(1),qm(Q(3),x))), r=qlt(a,b)?b:a; return W_r28nav6(r,[['only the stretch 1 − ε is read',a],['only the stretch 1 − 3ε is read',b],['the weight itself is taken as the shrink',x],['the smaller of the two sizes is taken',qlt(a,b)?a:b],['the all-equal stretch 1 is taken',Q(1)]]); },
  ln:(x,p,r)=>'1 − '+qs(x)+' = '+qs(qsub(Q(1),x))+', 1 − 3 × '+qs(x)+' = '+qs(qsub(Q(1),qm(Q(3),x)))+': the larger size is '+r});
sd('28·nav6.weights','28·nav6','matching weights',()=>pick([Q(1,4),Q(1,5),Q(1,3),Q(1,2),Q(3,5),Q(1,6),Q(1,10)]));
//@st
const S4_r28nav6=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28nav6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28nav6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pointing-chase: metres of square-on gap to seconds of a chase that always points at the quarry, u r₀/(u² − v²) */
T('28·nav6.point','28·nav6','metres','seconds','the pointing-chase technique',
  q=>{ const k=pk([[5,3],[5,4],[3,1],[4,2],[2,1],[6,3],[4,1],[5,2]].filter(([u,v])=>{ const t=qm(q.v,Q(u,u*u-v*v)); return nice(t)&&S4_r28nav6(t)&&qf(q.v)<=5000; })); return k?{u:k[0],v:k[1]}:null; },
  p=>'that is the gap between a chaser and a quarry that moves straight at '+p.v+' m/s, square to the gap at the start; the chaser makes '+p.u+' m/s and always points straight at it, so it closes by u r′ + v ξ′ = v² − u² and catches it after u r₀/(u² − v²): find that time in seconds',
  (p,x)=>qm(x,Q(p.u,p.u*p.u-p.v*p.v)),
  (p,x)=>V_r28nav6(qm(x,Q(p.u,p.u*p.u-p.v*p.v)),[[qd(x,Q(p.u-p.v)),'the gap is taken to close at the difference of the speeds'],[qd(x,Q(p.u)),'the quarry is taken to stand still'],[qm(x,Q(p.u,p.u*p.u+p.v*p.v)),'the squares are added, not taken away'],[qd(x,Q(p.u+p.v)),'the gap is taken to close at the sum of the speeds, as head on']]));
/* sight-line: metres of coasting miss now to the miss left when a share s of the time to go remains, z₀ s^N */
T('28·nav6.miss','28·nav6','metres','metres','the sight-line technique',
  q=>{ const k=pk([[3,Q(1,2),'half'],[4,Q(1,2),'half'],[5,Q(1,2),'half'],[3,Q(1,3),'a third'],[2,Q(1,3),'a third'],[2,Q(1,4),'a quarter'],[3,Q(1,4),'a quarter']].filter(([N,s])=>{ const v=qm(q.v,Q(Math.pow(s.p,N),Math.pow(s.q,N))); return nice(v)&&S4_r28nav6(v); })); return k?{N:k[0],s:k[1],t:k[2]}:null; },
  p=>'that is the miss a chaser would make if both it and its quarry coasted from now; it steers by a sideways push N times the closing speed times the turn rate of the sight line, with N = '+p.N+', which shrinks that miss as the time to go to the power N: find the miss left when '+p.t+' of the time to go remains, in metres',
  (p,x)=>qm(x,Q(Math.pow(p.s.p,p.N),Math.pow(p.s.q,p.N))),
  (p,x)=>V_r28nav6(qm(x,Q(Math.pow(p.s.p,p.N),Math.pow(p.s.q,p.N))),[[qm(x,p.s),'the power N is left out'],[qm(x,Q(Math.pow(p.s.p,p.N-1),Math.pow(p.s.q,p.N-1))),'the power is taken as N − 1, as for the push asked for'],[qd(qm(x,p.s),Q(p.N)),'the share is divided by N, not raised to it'],[qm(x,Q(p.N*p.s.p,p.s.q)),'the share is multiplied by N']]));
/* sight-line: metres of coasting miss to the sideways push the rule asks for at the start, N z₀/T² */
T('28·nav6.push','28·nav6','metres','metres a second each second','the sight-line technique',
  q=>{ const k=pk([[3,20],[3,10],[4,20],[5,10],[3,5],[4,10],[5,20]].filter(([N,T])=>{ const v=qm(q.v,Q(N,T*T)); return nice(v)&&S4_r28nav6(v); })); return k?{N:k[0],T:k[1]}:null; },
  p=>'that is the miss a chaser would make if both coasted from now, with '+p.T+' s to go; it steers by the sight-line rule with N = '+p.N+', which at the start asks for a sideways push of N z₀/T²: find that push in metres a second each second',
  (p,x)=>qm(x,Q(p.N,p.T*p.T)),
  (p,x)=>V_r28nav6(qm(x,Q(p.N,p.T*p.T)),[[qm(x,Q(p.N,p.T)),'the time to go is not squared'],[qd(x,Q(p.T*p.T)),'N is left out'],[qm(x,Q(p.N,2*p.T*p.T)),'a half is put in, as for a distance fallen'],[qm(x,Q(p.N*p.N,p.T*p.T)),'N is squared']]));
/* velocity-still-needed: metres a second still needed to the seconds of the burn, with the push tilted to cancel the drift across */
T('28·nav6.vgo','28·nav6','metres a second','seconds','the velocity-still-needed technique',
  q=>{ const k=pk([[5,3,4],[5,4,3],[10,6,8],[10,8,6],[13,5,12],[13,12,5],[20,12,16]].filter(([a,d,g])=>{ const v=qd(q.v,Q(g)); return nice(v)&&S4_r28nav6(v)&&qf(q.v)<=20000; })); return k?{a:k[0],d:k[1],g:k[2]}:null; },
  p=>'that is the velocity still needed, v_g, by a craft whose engine pushes at '+p.a+' m/s²; the drift −Qv_g swings it sideways at '+p.d+' m/s², so the push is tilted to cancel that part across v_g, leaving the rest along it: find how long the burn lasts until v_g reaches zero, in seconds',
  (p,x)=>qd(x,Q(p.g)),
  (p,x)=>V_r28nav6(qd(x,Q(p.g)),[[qd(x,Q(p.a)),'the whole push is taken to act along v_g'],[qd(x,Q(p.a-p.d)),'the drift is taken off the push, not squared and taken away'],[qd(x,Q(p.d)),'the drift is taken as the rate'],[qd(x,Q(p.a+p.d)),'the drift is added to the push']]));
//@src
S('28·nav6.s_gap','28·nav6','metres','a dinghy adrift',()=>{ const n=pk([100,150,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' sees a drifting dinghy from a rescue boat at '+AT()+': it is '+n+' metres off, square to its drift.'}; });
S('28·nav6.s_vg','28·nav6','metres a second','a burn to leave orbit',()=>{ const n=pk([120,240,360,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the guidance screen in a simulator at '+AT()+': the velocity still needed is '+n.toLocaleString('en-US')+' metres a second.'}; });
