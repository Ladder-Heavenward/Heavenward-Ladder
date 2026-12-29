/* 24·phys9 Does a Truck Get Lighter When the Birds Inside Fly? (physics, rung 24). Techniques: closed-box, glider-trim, fair-test,
   power-check, carrier, rule-check. Numbers only from the page: 20 kg of birds to 2 m/s up in 0.5 s, 80 N over the weight; a 5 g dart
   balanced 11 cm from the nose, a 1 g clip at the nose, a glide ratio of 6 (1.2 m over 7.2 m); about 200 N of drag at 10 m/s,
   power = drag × speed; the chalk's bracket 1 + 3cos²θ − 3μ sinθ cosθ, least at tan θ = 2 and zero once μ passes 4/3.
   Other masses, speeds, times, clips and ratios are made-up cases.
   No link: fair-test gives times as logs of ratios (28 min from ln 2.58) and is a rule for tests, not a count; carrier's least wave
   speed is a fourth root. */
//@nl
const W_r24phys9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rule-check: the bracket of the floor's push, with tan θ = t, is (4 + t² − 3μt)/(1 + t²) */
nl('24·phys9.bracket',{cite:'the rule-check technique',mk:()=>({t:pick([1,2,3])}),
  say:(p,x,nm)=>'a stiff rod slides with its tip on a rough floor at an angle whose tangent is '+p.t+', with grip share '+nm+'; the floor’s push is multiplied by the bracket 1 + 3cos²θ − 3μ sinθ cosθ: give the bracket',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qa(Q(4+p.t*p.t),qn(qm(x,Q(3*p.t)))),Q(1+p.t*p.t)); return r.p>0&&r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r24phys9(qd(qa(Q(4+p.t*p.t),qn(qm(x,Q(3*p.t)))),Q(1+p.t*p.t)),[['the grip term is added, not taken away',qd(qa(Q(4+p.t*p.t),qm(x,Q(3*p.t))),Q(1+p.t*p.t))],['the leading 1 is left off',qd(qa(Q(3),qn(qm(x,Q(3*p.t)))),Q(1+p.t*p.t))],['sine and cosine are swapped',qd(qa(Q(4*p.t*p.t+1),qn(qm(x,Q(3*p.t)))),Q(1+p.t*p.t))],['the 3s are left off both terms',qd(qa(Q(2+p.t*p.t),qn(qm(x,Q(p.t)))),Q(1+p.t*p.t))]]),
  ln:(x,p,r)=>'cos²θ = 1/'+(1+p.t*p.t)+', sinθ cosθ = '+p.t+'/'+(1+p.t*p.t)+': 1 + 3/'+(1+p.t*p.t)+' − 3 · '+qs(x)+' · '+p.t+'/'+(1+p.t*p.t)+' = '+r});
sd('24·phys9.grips','24·phys9','grip shares',()=>pick([Q(1,4),Q(1,2),Q(1,3),Q(2,3),Q(1,6),Q(3,4),1]));
//@st
const SI_r24phys9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys9=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys9(v);
const V_r24phys9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* closed-box: kilograms of birds rising together to the extra push on the weighbridge, m v / t */
T('24·phys9.rise','24·phys9','kilograms','newtons','the closed-box technique',
  q=>{ const c=pk([[2,Q(1,2),'half a second'],[1,Q(1,2),'half a second'],[2,Q(1),'one second'],[3,Q(1),'one second'],[1,Q(1,4),'a quarter of a second']].filter(([v,t])=>qf(q.v)<=200&&OK_r24phys9(qd(qm(q.v,Q(v)),t)))); return c?{v:c[0],t:c[1],tw:c[2]}:null; },
  p=>'that is the mass of birds perched in a closed van on a weighbridge; they take off together and reach '+p.v+' m/s upward in '+p.tw+', and the push less the whole weight, added over time, is the change of upward drive inside: find how much more than the whole weight the weighbridge reads while they rise, in newtons',
  (p,x)=>qd(qm(x,Q(p.v)),p.t),
  (p,x)=>V_r24phys9(qd(qm(x,Q(p.v)),p.t),[[qm(x,Q(p.v)),'the time is left out'],[qm(qm(x,Q(p.v)),p.t),'the drive is multiplied by the time, not divided'],[qm(x,Q(49,5)),'the birds’ weight is taken as the change'],[qd(x,p.t),'the speed is left out']]));
/* glider-trim: metres of height lost in the steady glide to metres of floor, by the glide ratio */
T('24·phys9.glide','24·phys9','metres','metres','the glider-trim technique',
  q=>{ const r=pk([5,6,8,10].filter(r=>qf(q.v)<=40&&OK_r24phys9(qm(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the height a trimmed glider loses in the steady part of its glide, and its glide ratio, distance over height lost, which is its lift over drag, is '+p.r+': find the distance it covers over the floor, in metres',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r24phys9(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the ratio is read as height over distance'],[qa(x,Q(p.r)),'the ratio is added to the height'],[qm(x,Q(p.r,2)),'half the ratio is used'],[qm(x,Q(p.r+1)),'the height lost is counted in with the distance']]));
/* glider-trim: centimetres from the nose to the balance point to where it moves with a clip at the nose */
T('24·phys9.clip','24·phys9','centimetres','centimetres','the glider-trim technique',
  (q,c)=>{ const o=pk([[4,1,1],[9,1,1],[8,2,1],[3,1,1],[6,2,1],[5,1,1],[18,2,1]].filter(([m,k,d])=>qf(q.v)>=2&&qf(q.v)<=40&&OK_r24phys9(qd(qa(qm(q.v,Q(m)),Q(k*d)),Q(m+k))))); return o?{m:o[0],k:o[1],d:o[2]}:null; },
  p=>'that is how far behind the nose a paper glider of '+p.m+' grams balances on a finger; a clip of '+p.k+' gram'+(p.k===1?'':'s')+' is put on '+p.d+' cm behind the nose, and the new balance point is the mean of the arms weighted by the masses: find it, in centimetres from the nose',
  (p,x)=>qd(qa(qm(x,Q(p.m)),Q(p.k*p.d)),Q(p.m+p.k)),
  (p,x)=>{ const r=qd(qa(qm(x,Q(p.m)),Q(p.k*p.d)),Q(p.m+p.k)); return V_r24phys9(r,[[qd(qa(qm(x,Q(p.m)),Q(p.k*p.d)),Q(p.m)),'the clip’s mass is left out of the whole'],[qd(qa(x,Q(p.d)),Q(2)),'the two arms are averaged without their masses'],[qa(x,qn(Q(p.k))),'the clip’s grams are taken off the arm'],[qd(qa(qm(x,Q(p.k)),Q(p.m*p.d)),Q(p.m+p.k)),'the masses are swapped on the arms']]); });
/* power-check: newtons of drag to watts needed, drag × speed */
T('24·phys9.power','24·phys9','newtons','watts','the power-check technique',
  q=>{ const v=pk([2,4,5,10].filter(v=>qf(q.v)<=5000&&OK_r24phys9(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the drag on a body swimming steadily at '+p.v+' m/s, and the power its muscle or engine must give is the drag times the speed: find the power in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r24phys9(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the drag is divided by the speed'],[qm(x,Q(p.v*p.v)),'the speed is squared again, though the drag already holds its square'],[qm(x,Q(p.v,2)),'half the speed is used, as in the drag rule']]));
//@src
S('24·phys9.s_birds','24·phys9','kilograms','birds in a closed van',()=>{ const n=pk([10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs a closed van at '+AT()+' with pigeons perched inside: '+n+' kilograms of birds.'}; });
S('24·phys9.s_drag','24·phys9','newtons','the drag on a swimmer',()=>{ const n=pk([50,100,150,200,400]), w=pk(WHO); return {v:Q(n),story:w+' estimates at '+AT()+' the drag on a fast swimmer in churning flow: '+n+' newtons.'}; });
