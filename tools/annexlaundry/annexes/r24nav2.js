/* 24·nav2 How Do You Steady a Jumpy Sensor or a Wandering Course? (navigation, rung 24). Techniques: two-sensor blend, two-share,
   lag-and-smooth, vane-steering. Numbers only from the page: a steady rate bias b leaves an offset b/k, the blend time 1/k (0.05° a
   second with 10 s gives 0.5°); a swing on the compass moves the estimate at most k times its size times how long it lasts; the error
   rule p(n+1) = (2 − α − β)p(n) − (1 − α)p(n−1), dying away when 2α + β is below 4; the steady miss aT²/β (0.1, 1 s, 0.1 gives 1 m);
   the vane's droop w/KG. Other biases, blend times, shares and gains are made-up cases.
   No link: the dying of an old error as e^(−kt) or e^(−KGt) is exact only at whole logs; the trial roots of the error rule need a
   square root. */
//@nl
const W_r24nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-share: the next prediction error from the last two, clean fixes and a steady speed */
nl('24·nav2.err',{cite:'the two-share technique',mk:()=>{ const c=pick([[Q(3,4),Q(1,4)],[Q(1,2),Q(1,4)],[Q(1,2),Q(1,2)],[Q(2,3),Q(1,3)]]); return {a:c[0],b:c[1],c:pick([1,2,4])}; },
  say:(p,x,nm)=>'a two-share tracker with place share α = '+qs(p.a)+' and speed share β = '+qs(p.b)+' follows a boat at a steady speed with fixes that have no jitter; its prediction was '+p.c+' m off the step before last and '+nm+' m off last step: give the next prediction’s error in metres',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(60),x)) return null; const r=qsub(qm(qsub(Q(2),qa(p.a,p.b)),x),qm(qsub(Q(1),p.a),Q(p.c))); return qpos(r)?r:null; },
  w:(x,p)=>{ const A=qsub(Q(2),qa(p.a,p.b)), B=qsub(Q(1),p.a), r=qsub(qm(A,x),qm(B,Q(p.c))); return W_r24nav2(r,[['the error of the step before last is left out',qm(A,x)],['the older error is added, not taken off',qa(qm(A,x),qm(B,Q(p.c)))],['only the place share is taken off, the speed share forgotten',qsub(qm(qsub(Q(2),p.a),x),qm(B,Q(p.c)))],['the two errors are swapped',qsub(qm(A,Q(p.c)),qm(B,x))]]); },
  ln:(x,p,r)=>'(2 − '+qs(p.a)+' − '+qs(p.b)+') × '+qs(x)+' − (1 − '+qs(p.a)+') × '+p.c+' = '+r});
/* two-share: the largest speed share that still lets errors die, 4 − 2α */
nl('24·nav2.bound',{cite:'the two-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-share tracker has place share α = '+nm+'; its errors die away when α and β are above 0 and 2α + β is below 4: give the speed share β at that bound',
  f:x=>qpos(x)&&qlt(x,Q(2))&&x.q<=12?qsub(Q(4),qm(x,Q(2))):null,
  w:x=>W_r24nav2(qsub(Q(4),qm(x,Q(2))),[['the 2 is left off α',qsub(Q(4),x)],['α is added, not taken off',qa(Q(4),qm(x,Q(2)))],['the bound is taken as 2, not 4',qlt(x,Q(1))?qsub(Q(2),qm(x,Q(2))):null],['α is halved, not doubled',qsub(Q(4),qm(x,Q(1,2)))]]),
  ln:(x,p,r)=>'β = 4 − 2 × '+qs(x)+' = '+r});
/* two-sensor blend: a compass swing moves the estimate by at most k times its size times how long it lasts */
nl('24·nav2.jitter',{cite:'the two-sensor blend technique',mk:()=>({T:pick([5,10,20]),d:pick([1,2])}),
  say:(p,x,nm)=>'a heading blend has a blend time of '+p.T+' s, and the compass swings '+nm+' degrees for '+p.d+' second'+(p.d===1?'':'s')+'; give the most the shown heading moves, in degrees',
  f:(x,p)=>qpos(x)&&x.p<=600?qm(x,Q(p.d,p.T)):null,
  w:(x,p)=>W_r24nav2(qm(x,Q(p.d,p.T)),[['the whole swing is taken to pass',x],['the blend time is multiplied, not divided',qm(x,Q(p.d*p.T))],['how long the swing lasts is left out',qd(x,Q(p.T))],['the blend time is taken as the share',qm(x,Q(p.T*p.d,100))]]),
  ln:(x,p,r)=>'k × swing × time = (1/'+p.T+') × '+qs(x)+' × '+p.d+' = '+r});
sd('24·nav2.sizes','24·nav2','prediction errors, place shares and compass swings',()=>pick([pick([2,3,4,6,8]),pick([Q(1,2),Q(3,5),Q(3,4),Q(1,3),Q(5,4)]),pick([10,20,30])]));
//@st
const SI_r24nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24nav2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24nav2(v);
const V_r24nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-sensor blend: a rate sensor's steady bias to the heading's offset, b/k = b times the blend time */
T('24·nav2.bias','24·nav2','degrees a second','degrees of angle','the two-sensor blend technique',
  q=>{ if(qf(q.v)>2) return null; const T=pk([5,10,20,30].filter(T=>OK_r24nav2(qm(q.v,Q(T))))); return T?{T}:null; },
  p=>'that is the steady bias of a rate sensor whose reading is blended with a compass, the estimate pulled toward the compass at k times the gap, with a blend time 1/k of '+p.T+' s: find the offset the bias leaves in the heading, in degrees',
  (p,x)=>qm(x,Q(p.T)),
  (p,x)=>V_r24nav2(qm(x,Q(p.T)),[[qd(x,Q(p.T)),'the bias is multiplied by k, not divided'],[x,'the bias is taken as the offset'],[qm(x,Q(p.T*p.T)),'the blend time is squared']]));
/* lag-and-smooth: a steady change of speed to the tracker's steady miss, aT²/β */
T('24·nav2.lag','24·nav2','metres a second each second','metres','the lag-and-smooth technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([[1,Q(1,10)],[1,Q(1,5)],[1,Q(1,20)],[1,Q(1,4)],[2,Q(1,10)],[2,Q(1,2)]].filter(([T,b])=>OK_r24nav2(qd(qm(q.v,Q(T*T)),b)))); return c?{T:c[0],b:c[1]}:null; },
  p=>'that is the steady rate at which a boat speeds up while a two-share tracker follows it with fixes '+p.T+' s apart and speed share β = '+qs(p.b)+'; the speed guess keeps pace only when β times the miss over T equals aT: find the steady miss in metres',
  (p,x)=>qd(qm(x,Q(p.T*p.T)),p.b),
  (p,x)=>V_r24nav2(qd(qm(x,Q(p.T*p.T)),p.b),[[qd(qm(x,Q(p.T)),p.b),'the step is not squared'],[qm(qm(x,Q(p.T*p.T)),p.b),'the share multiplies instead of divides'],[qd(qm(x,Q(p.T*p.T)),qm(p.b,Q(2))),'the miss is halved, as if place and speed shared it']]));
/* vane-steering: the sails' steady turning push to the droop, w/KG */
T('24·nav2.vane','24·nav2','degrees a second','degrees of angle','the vane-steering technique',
  q=>{ if(qf(q.v)>5) return null; const g=pk([Q(1,2),Q(1,4),Q(1,5),Q(1,10),Q(2,5)].filter(g=>OK_r24nav2(qd(q.v,g)))); return g?{g}:null; },
  p=>'that is how fast the sails alone would turn a yacht’s bow, and a vane gear turns her back at '+qs(p.g)+' degrees a second for each degree she wanders, so her wander settles where the two balance: find the droop off the set course in degrees',
  (p,x)=>qd(x,p.g),
  (p,x)=>V_r24nav2(qd(x,p.g),[[qm(x,p.g),'the gain multiplies instead of divides'],[x,'the push is taken as the droop'],[qd(x,qm(p.g,Q(2))),'the droop is halved, as if the vane met it from both sides']]));
//@src
S('24·nav2.s_bias','24·nav2','degrees a second','a rate sensor’s bias',()=>{ const n=pk([Q(1,20),Q(1,10),Q(1,50),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' leaves a boat’s rate sensor still on the bench at '+AT()+': it reads a steady turn of '+qs(qm(n,Q(1000)))+' thousandths of a degree a second.'}; });
S('24·nav2.s_sail','24·nav2','degrees a second','sails pushing the bow round',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2)]), w=pk(WHO); return {v:n,story:w+' lets go of the tiller of a small yacht at '+AT()+': her sails alone turn the bow at '+(n.q===1?String(n.p):n.p/n.q)+' degrees a second.'}; });
