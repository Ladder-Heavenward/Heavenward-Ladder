/* 23·comp How Does a Machine Take Slopes and Areas? (algorithms, rung 23). Techniques: step-forward, best-step, both-ways, both-ways
   formula, halving, reused-heights, crowded-ends, wiggle, sphere-points. Numbers only from the page or said as cases: the step-forward
   error at most Kh/2 (for t² the chord slope is 2w + h); the both-ways quotient of t³ is 3w² + h² (error K₃h²/6 with K₃ = 6); the blend
   (4D(h/2) − D(h))/3; S₂'s error about (S₂ − S₁)/15, a piece halved k times allowed 1/2ᵏ of the error and accepted within fifteen times
   that; halving the step in t takes 13 heights to 25; six directions average x² to 1/3, so (c + x)² averages to c² + 1/3 (the heart
   pattern ((1 + x)/2)² gives 1/3); a ball falling at 4 m/s and rising at 4 m/s has both-ways slope 0 at the bounce.
   No link: the best-step technique needs the root of 2⁻⁵³; the reused-heights weights (28/45, 27/55, 98/495) and the wiggle weights
   work on heights of curves at irrational points, not on an amount in hand. */
//@nl
const W3_r23comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* step-forward: the chord slope of t² from w to w + h is 2w + h */
nl('23·comp.chord',{cite:'the step-forward technique',mk:()=>({h:pick([Q(1,2),Q(1,4),Q(1,10),Q(1,3)])}),
  say:(p,x,nm)=>'a program gives only heights of f(t) = t²; give its step-forward slope at t = '+nm+' with a step of '+qs(p.h),
  f:(x,p)=>qpos(x)?qa(qm(Q(2),x),p.h):null,
  w:(x,p)=>W3_r23comp(qa(qm(Q(2),x),p.h),[['the true slope is given, not the chord’s',qm(Q(2),x)],['the step is taken backward',qsub(qm(Q(2),x),p.h)],['the height is given, not a slope',qm(x,x)],['the step is counted twice',qa(qm(Q(2),x),qm(Q(2),p.h))]]),
  ln:(x,p,r)=>'((w + h)² − w²) ÷ h = 2 × '+qs(x)+' + '+qs(p.h)+' = '+r});
/* step-forward: the error bound Kh/2 */
nl('23·comp.bound',{cite:'the step-forward technique',mk:()=>({h:pick([Q(1,2),Q(1,4),Q(1,5),Q(1,10)])}),
  say:(p,x,nm)=>'near a point a curve’s bend |f″| is at most '+nm+', and its slope there is taken by a step forward of '+qs(p.h)+'; give the most the error can be',
  f:(x,p)=>qpos(x)?qm(x,qd(p.h,Q(2))):null,
  w:(x,p)=>W3_r23comp(qm(x,qd(p.h,Q(2))),[['the half is left off',qm(x,p.h)],['the step is squared, as for the both-ways quotient',qm(x,qd(qm(p.h,p.h),Q(2)))],['the bend is divided by the step',qd(x,qm(Q(2),p.h))]]),
  ln:(x,p,r)=>'Kh/2 = '+qs(x)+' × '+qs(p.h)+' ÷ 2 = '+r});
/* both-ways formula: the both-ways quotient of t³ at w is 3w² + h² */
nl('23·comp.both',{cite:'the both-ways formula technique',mk:()=>({h:pick([Q(1,2),Q(1,3),Q(1),Q(1,4)])}),
  say:(p,x,nm)=>'a program gives only heights of f(t) = t³; give the both-ways quotient (f(w + h) − f(w − h)) ÷ 2h at w = '+nm+' with h = '+qs(p.h),
  f:(x,p)=>qpos(x)&&x.q<=3?qa(qm(Q(3),qm(x,x)),qm(p.h,p.h)):null,
  w:(x,p)=>W3_r23comp(qa(qm(Q(3),qm(x,x)),qm(p.h,p.h)),[['the true slope 3w² is given',qm(Q(3),qm(x,x))],['the step-forward chord is used instead',qa(qa(qm(Q(3),qm(x,x)),qm(Q(3),qm(x,p.h))),qm(p.h,p.h))],['the h² is taken off, not added',qsub(qm(Q(3),qm(x,x)),qm(p.h,p.h))]]),
  ln:(x,p,r)=>'3w² + h² = 3 × '+qs(x)+'² + '+qs(p.h)+'² = '+r});
/* both-ways formula: the blend (4D(h/2) − D(h))/3, with D(h) = D(h/2) + d */
nl('23·comp.blend',{cite:'the both-ways formula technique',mk:()=>({d:pick([Q(1,4),Q(1,2),Q(3,4),Q(1),Q(3,2)])}),
  say:(p,x,nm)=>'a both-ways quotient with step h/2 is '+nm+', and with step h it is '+qs(p.d)+' more; blend them as (4D(h/2) − D(h)) ÷ 3 to cancel the h² part, and give the result',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(x,qd(p.d,Q(3))); return qpos(r)?r:null; },
  w:(x,p)=>W3_r23comp(qsub(x,qd(p.d,Q(3))),[['the whole difference is taken off',qsub(x,p.d)],['the blend is taken the wrong way, adding a third',qa(x,qd(p.d,Q(3)))],['a quarter of the difference is taken off',qsub(x,qd(p.d,Q(4)))]]),
  ln:(x,p,r)=>'(4 × '+qs(x)+' − '+qs(qa(x,p.d))+') ÷ 3 = '+r});
/* halving: the estimated error of the halves' sum, (S₂ − S₁)/15 */
nl('23·comp.halve',{cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>'a parabola sum on a strip and the same rule on its two halves differ by '+nm+' millionths, on a smooth curve; give the estimated error of the halves’ sum, in millionths',
  f:x=>qpos(x)?qd(x,Q(15)):null,
  w:x=>W3_r23comp(qd(x,Q(15)),[['the whole difference is taken as the error',x],['the difference is divided by sixteen, the factor the error falls by',qd(x,Q(16))],['the difference is multiplied by fifteen',qm(x,Q(15))]]),
  ln:(x,p,r)=>'(S₂ − S₁) ÷ 15 = '+qs(x)+' ÷ 15 = '+r});
/* halving: a piece halved k times is allowed 1/2ᵏ of the error and accepted within fifteen times that */
nl('23·comp.accept',{cite:'the halving technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a halving program allows an error of '+nm+' millionths on the whole interval; a piece halved '+(p.k===1?'once':p.k===2?'twice':'three times')+' is allowed its share, and is accepted when its two sums differ by at most fifteen times that share: give the largest difference it accepts, in millionths',
  f:(x,p)=>qpos(x)?qm(x,Q(15,Math.pow(2,p.k))):null,
  w:(x,p)=>W3_r23comp(qm(x,Q(15,Math.pow(2,p.k))),[['the share is not halved for the piece',qm(x,Q(15))],['the fifteen is left off',qm(x,Q(1,Math.pow(2,p.k)))],['the share is halved once too often',qm(x,Q(15,Math.pow(2,p.k+1)))]]),
  ln:(x,p,r)=>'15 × '+qs(x)+' ÷ '+Math.pow(2,p.k)+' = '+r});
/* crowded-ends: trapezoids in t over a fixed span, the step halved: N heights become 2N − 1 */
nl('23·comp.tstep',{cite:'the crowded-ends technique',mk:()=>({}),
  say:(p,x,nm)=>'trapezoids in t over a fixed span use '+nm+' heights at one step; give the heights at half that step over the same span, every old height kept',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=300?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W3_r23comp(Q(2*n-1),[['the heights are simply doubled',2*n],['the heights are doubled and one more added',2*n+1],['only the new heights are counted',n-1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − 1 = '+r});
/* sphere-points: the six directions are exact to degree 3, so (c + x)² averages to c² + 1/3 */
nl('23·comp.avg',{cite:'the sphere-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a microphone picks up power (c + u)² from a direction whose front-back part is u, with c = '+nm+'; the six directions along the axes give its average over every direction exactly: give that average',
  f:x=>qpos(x)?qa(qm(x,x),Q(1,3)):null,
  w:x=>W3_r23comp(qa(qm(x,x),Q(1,3)),[['the u² term is dropped',qm(x,x)],['u² is taken as 1, its value straight ahead',qa(qm(x,x),Q(1))],['the odd term 2cu is kept as if straight ahead',qa(qa(qm(x,x),qm(Q(2),x)),Q(1,3))],['u² is averaged as u⁴ would be, 1/5',qa(qm(x,x),Q(1,5))]]),
  ln:(x,p,r)=>qs(x)+'² + 1/3 = '+r});
sd('23·comp.values','23·comp','points, bounds, differences and heights',()=>pick([pick([1,2,3,Q(1,2),Q(3,2)]),pick([15,30,45,60,6,10,12]),pick([13,25,7,9,5,17])]));
//@st
const F4_r23comp=v=>{ if(!v||!(v.p>0)) return false; for(let E=-9;E<=9;E+=3){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r23comp=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!F4_r23comp(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* both-ways: metres a second falling before a bounce to the size of the both-ways slope there, (1 − r)v/2 */
T('23·comp.bounce','23·comp','metres a second','metres a second','the both-ways technique',
  q=>{ if(qf(q.v)>50) return null; const r=pk([Q(1,2),Q(3,4),Q(4,5),Q(3,5),Q(1,4)].filter(r=>F4_r23comp(qd(qm(q.v,qa(Q(1),qn(r))),Q(2))))); return r?{r}:null; },
  p=>'that is how fast a ball falls just before it hits a hard floor; just after, it rises at '+qs(p.r)+' of that speed, and the both-ways slope of its height at the bounce averages the falling and the rising chords: find the size of that slope, in metres a second',
  (p,x)=>qd(qm(x,qa(Q(1),qn(p.r))),Q(2)),
  (p,x)=>V3_r23comp(qd(qm(x,qa(Q(1),qn(p.r))),Q(2)),[[x,'the backward chord alone, the falling speed, is taken'],[qm(x,p.r),'the forward chord alone, the rising speed, is taken'],[qd(qm(x,qa(Q(1),p.r)),Q(2)),'the signs are dropped and the two speeds averaged'],[qm(x,qa(Q(1),qn(p.r))),'the difference is not halved']]));
//@src
S('23·comp.s_ball','23·comp','metres a second','a ball filmed falling',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' films a ball dropped onto a hard floor at '+AT()+' and reads that it falls at '+n+' metres a second just before it lands.'}; });
