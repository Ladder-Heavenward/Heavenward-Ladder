/* 41·phys4 How Do Physicists Compute With Strange Numbers? (physics, quantum). Techniques: two-spring, place-push, zigzag,
   square-root, turned-time, square-trading, swap-sign. No amount with a real unit on the page (it works in the spring's own units,
   c = ħ = 1), so number links only: n quanta shared between two springs make the turning j = n/2 with n + 1 members (three photons:
   3/2, four members); a path weighs iεm at each corner, so its size is (εm)^c; stretches ±√(p² + m²) of the square-root grid;
   in turned time a shape k rungs up fades as the k-th power of the first rung's factor; a small magnet in a field s totals
   2 cosh s, which at s = ln k is k + 1/k; the swap-sign bell integral is det A where ordinary numbers give πⁿ/det A.
   No link: the place-push technique, whose one worked number, −1/π at the centre of the first rung, carries π. */
//@nl
const K3_r41phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r41phys4=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* two-spring: n quanta shared between two springs make one turning j = n/2 */
nl('41·phys4.turn',{cite:'the two-spring technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse of light of one colour holds '+nm+' photons, shared between the level and the upright spring; give the turning j those shares make',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(n,2):null; },
  w:x=>{ const n=wh(x); return K3_r41phys4(Q(n,2),[['the photons are taken as the turning',Q(n)],['the members, n + 1, are counted instead',Q(n+1)],['the turning is taken as twice the photons',Q(2*n)]]); },
  ln:(x,p,r)=>'j = n/2 = '+qs(x)+'/2 = '+r});
/* two-spring: the ways to share n quanta between two springs are the 2j + 1 = n + 1 members of the turning */
nl('41·phys4.members',{cite:'the two-spring technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulse of light of one colour holds '+nm+' photons, each shaking level or upright; give how many members its turning has, one for each way to share the photons between the two springs',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(n+1):null; },
  w:x=>{ const n=wh(x); return K3_r41phys4(Q(n+1),[['the sharing with none in one spring is forgotten',Q(n)],['the turning j = n/2 is given instead',Q(n,2)],['2j + 1 is worked with j taken as n',Q(2*n+1)]]); },
  ln:(x,p,r)=>'2j + 1 = '+qs(x)+' + 1 = '+r});
/* zigzag: a path weighs iεm at every corner, so its weight's size is (εm)^c */
nl('41·phys4.corners',{cite:'the zigzag technique',mk:()=>({k:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'on a board where a tick times the mass, εm, is 1/'+p.k+', a path turns back at '+nm+' corners, each weighing iεm; give how many times smaller the size of its weight is than a straight path’s weight of 1',
  f:(x,p)=>{ const c=wh(x); if(!c||c<1) return null; const r=Math.pow(p.k,c); return r<=999?Q(r):null; },
  w:(x,p)=>{ const c=wh(x); return K3_r41phys4(Q(Math.pow(p.k,c)),[['the corner factors are added, not multiplied',Q(p.k*c)],['only one corner is counted',Q(p.k)],['one corner too many is counted',Q(Math.pow(p.k,c+1))],['the corners are counted, not weighed',Q(c)]]); },
  ln:(x,p,r)=>p.k+'^'+qs(x)+' = '+r});
nl('41·phys4.energy',{cite:'the square-root technique',mk:()=>({m:pick([3,4,5,8,12])}),
  say:(p,x,nm)=>'a particle of mass '+p.m+' moves with push '+nm+', in units where c = 1; give the upper stretch of its energy grid α · p + βm',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1) return null; const s=k*k+p.m*p.m, e=Math.round(Math.sqrt(s)); return e*e===s&&e<=999?Q(e):null; },
  w:(x,p)=>{ const k=wh(x), s=k*k+p.m*p.m, e=Math.round(Math.sqrt(s)); return K3_r41phys4(Q(e),[['push and mass are added, not by their squares',Q(k+p.m)],['the root is left off',Q(s)],['the mass is taken off the push',Q(Math.abs(k-p.m))],['the mass alone is given, as for a particle at rest',Q(p.m)]]); },
  ln:(x,p,r)=>'√('+qs(x)+'² + '+p.m+'²) = '+r});
/* turned-time: each shape fades as e^(−Eτ/ħ), so a shape k rungs up fades as the k-th power of the first rung's factor */
nl('41·phys4.fade',{cite:'the turned-time technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a spring is started with its lowest shape and others; after some turned time its first rung’s part has fallen '+nm+' times further than the lowest; give how many times further the part '+p.k+' rungs up has fallen, its energy '+p.k+'ħω above the lowest',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=Math.pow(n,p.k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return K3_r41phys4(Q(Math.pow(n,p.k)),[['the factor is multiplied by the rungs, not raised to them',Q(n*p.k)],['every part is taken to fade alike',Q(n)],['one rung too many is counted',Q(Math.pow(n,p.k+1))],['the rungs are added to the factor',Q(n+p.k)]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.k+' = '+r});
nl('41·phys4.cosh',{cite:'the square-trading technique',mk:()=>({}),
  say:(p,x,nm)=>'after the square is traded, each small magnet, up or down, sits alone in a field s = ln '+nm+'; give the total of its two settings’ weights, e^s + e^(−s) = 2 cosh s',
  f:x=>x&&x.p>0&&qlt(Q(1),x)?OK_r41phys4(qa(x,qi(x))):null,
  w:x=>K3_r41phys4(qa(x,qi(x)),[['only the up setting is counted',x],['the 2 of 2 cosh s is dropped',qm(qa(x,qi(x)),Q(1,2))],['the down setting is taken away, not added',qsub(x,qi(x))],['both settings are given the up weight',qm(Q(2),x)]]),
  ln:(x,p,r)=>'2 cosh(ln k) = k + 1/k = '+qs(x)+' + 1 ÷ '+qs(x)+' = '+r});
/* swap-sign: the bell integral of e^(−θ̄Aθ) over swap-sign symbols is det A; for a grid with only its diagonal, the product */
nl('41·phys4.det',{cite:'the swap-sign technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'two pairs of swap-sign symbols are weighted by a grid A with '+nm+' and '+p.b+' on its diagonal and nothing off it; give the bell integral of e^(−θ̄Aθ) over them',
  f:(x,p)=>x&&x.p>0?OK_r41phys4(qm(x,Q(p.b))):null,
  w:(x,p)=>K3_r41phys4(qm(x,Q(p.b)),[['the two pairs’ integrals are added, not multiplied',qa(x,Q(p.b))],['the ordinary pair’s shape 1/a is used, π aside',qi(qm(x,Q(p.b)))],['only the first pair is counted',x],['only the second pair is counted',Q(p.b)]]),
  ln:(x,p,r)=>'det A = '+qs(x)+' · '+p.b+' = '+r});
sd('41·phys4.counts','41·phys4','photons, corners, pushes and fading factors',()=>pick([pick([1,2,3,4,5,6]),pick([3,4,5,6,9,12,15,16]),pick([Q(1,2),Q(1,3),Q(2,3),2,3,4])]));
