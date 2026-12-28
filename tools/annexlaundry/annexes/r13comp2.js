/* 13·comp2 How Do You Draw a Smooth Curve Through a Few Points? (computing, rung 13). Techniques: blend-again, joint, through-the-points,
   bent-strip, corner-cutting, easing, skinning, spray, flocking. Numbers only from the page: P₀ (0, 0), P₁ (2, 4), P₂ (4, 0) blended at a
   quarter; a joint Q₁ = 2P₃ − P₂ ((5, 6), (6, 5) to (7, 4)); places (0, 0), (2, 2), (4, 2), (6, 0), slope half the neighbours' difference,
   steering points a third of the slope off each end; the strip y = 3/2 x − 1/2 x³ through (0, 0), (1, 1), (2, 0); a square cut at its
   quarter points to eight; the ease 3t² − 2t³, slope 1.5 at midway, 120 cm in a second to 180 cm a second; skin weights 1/2 and 1/2,
   (10, 2) and (12, 6) to (11, 4); a drop born at velocity (2, 5), steps of 0.1 s, pull 10, to (0.2, 0.5) and (0.4, 0.9).
   Other coordinates, shares, weights, distances and times are cases.
   No link: flocking's three nudges are rules of direction with no amounts on the page. */
//@nl
const W3_r13comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r13comp2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* blend-again: three steering points' coordinates a, b, c at a share t: (1 − t)²a + 2t(1 − t)b + t²c */
const BL_r13comp2=(a,b,c,t)=>{ const u=qsub(Q(1),t); return qa(qa(qm(qm(u,u),a),qm(Q(2),qm(qm(t,u),b))),qm(qm(t,t),c)); };
nl('13·comp2.blend',{cite:'the blend-again technique',mk:()=>({a:pick([0,1,2,3,4,6]),c:pick([0,2,3,4,5,8]),t:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'three steering points have one coordinate '+p.a+', '+nm+' and '+p.c+' in turn; blend each neighbouring pair at the share '+qs(p.t)+', then blend the two blends at the same share: give that coordinate of the point on the curve',
  f:(x,p)=>{ if(!qpos(x)||x.q>4||!qlt(x,Q(61))) return null; const r=BL_r13comp2(Q(p.a),x,Q(p.c),p.t); return OK_r13comp2(r)?r:null; },
  w:(x,p)=>{ const a=Q(p.a), c=Q(p.c), t=p.t, u=qsub(Q(1),t); return W3_r13comp2(BL_r13comp2(a,x,c,t),[['only the first pair is blended, and that blend taken as the curve',qa(qm(u,a),qm(t,x))],['the middle steering point is taken to lie on the curve',x],['the three coordinates are simply averaged',qd(qa(qa(a,x),c),Q(3))],['the middle weight is taken as t(1 − t), not twice it',qa(qa(qm(qm(u,u),a),qm(qm(t,u),x)),qm(qm(t,t),c))],['the shares are swapped, t taken from the far end',BL_r13comp2(a,x,c,u)]]); },
  ln:(x,p,r)=>{ const u=qsub(Q(1),p.t); return '('+qs(u)+')²·'+p.a+' + 2·'+qs(p.t)+'·'+qs(u)+'·'+qs(x)+' + ('+qs(p.t)+')²·'+p.c+' = '+r; }});
/* joint: the first steering point after a joint mirrors the one before it through the joint, Q₁ = 2P₃ − P₂ */
nl('13·comp2.joint',{cite:'the joint technique',mk:()=>({b:pick([1,2,3,4,5,6,7,8,9])}),
  say:(p,x,nm)=>'one blended piece ends at a joint with coordinate '+nm+', and its last steering point before the joint has coordinate '+p.b+'; give that coordinate of the next piece’s first steering point after the joint, so the two pieces meet with one slope',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(400))) return null; const r=qsub(qm(Q(2),x),Q(p.b)); return qpos(r)?r:null; },
  w:(x,p)=>{ const b=Q(p.b); return W3_r13comp2(qsub(qm(Q(2),x),b),[['the point before is copied, not mirrored through the joint',b],['the joint and the point before are added',qa(x,b)],['the joint is mirrored through the point before instead',qsub(qm(Q(2),b),x)],['the point is set midway, not mirrored',qd(qa(x,b),Q(2))]]); },
  ln:(x,p,r)=>'Q₁ = 2P₃ − P₂ = 2·'+qs(x)+' − '+p.b+' = '+r});
/* through-the-points: the steering point just after an inner place is the place plus a third of its slope, half its neighbours' difference */
nl('13·comp2.steer',{cite:'the through-the-points technique',mk:()=>({a:pick([0,1,2,3,4]),w:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a path must pass through three places in a row whose coordinates are '+p.a+', '+p.w+' and '+nm+'; the middle one gets the slope of half the difference of its neighbours, and the steering point just after it is the place moved by a third of that slope: give that steering point’s coordinate',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.a),x)||!qlt(x,Q(200))) return null; return qa(Q(p.w),qd(qsub(x,Q(p.a)),Q(6))); },
  w:(x,p)=>{ const a=Q(p.a), w=Q(p.w), d=qsub(x,a); return W3_r13comp2(qa(w,qd(d,Q(6))),[['the slope is not cut to a third',qa(w,qd(d,Q(2)))],['the difference is not halved',qa(w,qd(d,Q(3)))],['the place is moved the wrong way',qsub(w,qd(d,Q(6)))],['the slope is taken from the next place alone, not both neighbours',qa(w,qd(qsub(x,w),Q(3)))]]); },
  ln:(x,p,r)=>p.w+' + (('+qs(x)+' − '+p.a+') ÷ 2) ÷ 3 = '+r});
/* bent-strip: through (0, 0), (1, h), (2, 0) with free ends, the left piece is y = ax + bx³ with a + b = h and a + 3b = 0 */
nl('13·comp2.strip',{cite:'the bent-strip technique',mk:()=>({}),
  say:(p,x,nm)=>'a bent strip passes through (0, 0), (1, '+nm+') and (2, 0) with both ends free, so by the mirror its slope at the middle is 0 and its left piece is y = ax + bx³; give a',
  f:x=>qpos(x)&&x.q<=4&&qlt(x,Q(300))?qm(x,Q(3,2)):null,
  w:x=>W3_r13comp2(qm(x,Q(3,2)),[['the strip is taken as the straight line to the middle',x],['the slope of slope at the middle, 3 times the height, is given',qm(x,Q(3))],['the size of b is given, not a',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'a + b = '+qs(x)+', a + 3b = 0, so a = 3/2 · '+qs(x)+' = '+r});
/* corner-cutting: each round replaces every side by two points, so the corners double each round */
nl('13·comp2.corners',{cite:'the corner-cutting technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a closed outline has '+nm+' corners, and each round of corner cutting replaces every side by its quarter and three-quarter points; give the points after '+p.k+' round'+(p.k===1?'':'s'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(n*Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r13comp2(Q(n*Math.pow(2,p.k)),[['two points are added each round, not each side doubled',n+2*p.k],['the corners are taken to stay as they were',n],['the rounds multiply by 2 once only',2*n],['the rounds are doubled, not the corners',n*2*p.k],['each side is taken to give three points',n*Math.pow(3,p.k)]]); },
  ln:(x,p,r)=>qs(x)+' × 2'+(p.k===1?'':(p.k===2?'²':'³'))+' = '+r});
/* skinning: a skin point goes to the weighted average of where its two bones would carry it, the weights adding to 1 */
nl('13·comp2.skin',{cite:'the skinning technique',mk:()=>pick([{w:Q(1,2),b:pick([4,6,8,12])},{w:Q(1,3),b:pick([3,6,9])},{w:Q(2,3),b:pick([3,6,12])},{w:Q(1,4),b:pick([4,8,12])},{w:Q(3,4),b:pick([4,8])}]),
  say:(p,x,nm)=>'a skin point near a joint carries weight '+qs(p.w)+' on one bone, which alone would carry one of its coordinates to '+nm+', and the rest on the other bone, which would carry it to '+p.b+'; give that coordinate of the skin point',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(200))?qa(qm(p.w,x),qm(qsub(Q(1),p.w),Q(p.b))):null,
  w:(x,p)=>{ const u=qsub(Q(1),p.w), b=Q(p.b); return W3_r13comp2(qa(qm(p.w,x),qm(u,b)),[['the weights are swapped between the bones',qa(qm(u,x),qm(p.w,b))],['the two positions are simply averaged',qd(qa(x,b),Q(2))],['the second bone’s weight is left as 1, so the weights do not add to 1',qa(qm(p.w,x),b)],['the point follows the first bone alone',x]]); },
  ln:(x,p,r)=>qs(p.w)+'·'+qs(x)+' + '+qs(qsub(Q(1),p.w))+'·'+p.b+' = '+r});
sd('13·comp2.coords','13·comp2','steering-point coordinates and corner counts',()=>pick([pick([1,2,3,4,5,6,7,8,9,10,12]),pick([Q(1,2),Q(3,2),Q(5,2),Q(7,2)]),pick([3,4,5,6,8])]));
//@st
const DZ_r13comp2=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const SI_r13comp2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13comp2s=(v,u)=>u?SI_r13comp2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13comp2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13comp2s(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r13comp2=[0,-9,3], sub_r13comp2=(a,b)=>qa(a,qn(b));
/* easing: the distance between two key poses to the speed at midway, the distance times the ease's slope 1.5 over the move's time */
const F_r13comp2_ease=(p,x)=>qm(x,qd(Q(3,2),p.T));
T('13·comp2.ease','13·comp2','centimetres','centimetres a second','the easing technique',
  q=>{ const T0=pk([Q(1),Q(2),Q(3),Q(1,2),Q(3,2)].filter(T=>OK_r13comp2s(F_r13comp2_ease({T},q.v))&&qf(q.v)<=2000)); return T0?{T:T0}:null; },
  p=>'that is the distance between two key poses of a figure, and the frames between are filled by blending at the ease s = 3t² − 2t³ over a move of '+DZ_r13comp2(p.T)+' second'+(qe(p.T,Q(1))?'':'s')+'; its slope is 1.5 at midway, so the figure is fastest there, at the distance times 1.5 over the time: find that top speed, in centimetres a second',
  F_r13comp2_ease,
  (p,x)=>V3_r13comp2(F_r13comp2_ease(p,x),[[qd(x,p.T),'a steady share is used, which gives only the mean speed'],[qm(x,qd(Q(3),p.T)),'the slope at midway is taken as 3, not 1.5'],[qm(x,qd(Q(9,8),p.T)),'the slope is read a quarter of the way along, not midway'],[qm(x,qm(Q(3,2),p.T)),'the time is multiplied, not divided']]));
/* spray: a drop launched upward, stepped along its tangent line in steps of 0.1 s with the pull taking 1 m/s off each step */
const F_r13comp2_spray=(p,x)=>qm(Q(1,10),sub_r13comp2(qm(Q(p.n),x),Q(p.n*(p.n-1)/2)));
T('13·comp2.spray','13·comp2','metres a second','metres','the spray technique',
  (q,c)=>{ if(qf(q.v)>50) return null; const n=pk([2,3,4].filter(n=>qf(q.v)>n&&OK_r13comp2s(F_r13comp2_spray({n},q.v),M_r13comp2))); return n?{n}:null; },
  p=>'that is the upward speed a drop of a fountain has when it is born at the nozzle; each frame it steps 0.1 s along its tangent line, its height growing by its speed times 0.1, and then the pull of 10 metres a second each second takes 1 metre a second off its speed: find its height after '+p.n+' steps, in metres',
  F_r13comp2_spray,
  (p,x)=>V3_r13comp2(F_r13comp2_spray(p,x),[[qm(Q(p.n,10),x),'the pull is left out, so the speed stays at its birth value'],[qm(Q(1,10),sub_r13comp2(qm(Q(p.n),x),Q(p.n*(p.n+1)/2))),'the pull is taken off before the first step'],[qm(Q(p.n),x),'the step’s 0.1 s is left out'],[qm(Q(1,10),sub_r13comp2(x,Q(p.n-1))),'only the last step is counted']],M_r13comp2));
/* spray: the speed a drop is born with to its speed after n steps of 0.1 s, the pull taking 1 m/s off each */
T('13·comp2.slow','13·comp2','metres a second','metres a second','the spray technique',
  (q,c)=>{ if(qf(q.v)>60) return null; const n=pk([1,2,3,4,5].filter(n=>qf(q.v)>n+0.5&&OK_r13comp2s(sub_r13comp2(q.v,Q(n)),M_r13comp2))); return n?{n}:null; },
  p=>'that is the upward speed of a drop born at a fountain’s nozzle; each frame of 0.1 s the downward pull of 10 metres a second each second changes its speed by the pull times the step: find its upward speed after '+p.n+' step'+(p.n===1?'':'s')+', in metres a second',
  (p,x)=>sub_r13comp2(x,Q(p.n)),
  (p,x)=>V3_r13comp2(sub_r13comp2(x,Q(p.n)),[[sub_r13comp2(x,Q(10*p.n)),'the whole pull of 10 is taken off each step, not the pull times 0.1 s'],[qa(x,Q(p.n)),'the pull is added, as if it lifted'],[sub_r13comp2(x,Q(p.n,10)),'the pull times the step is taken as a tenth of a metre a second'],[x,'the speed is taken to stay as born']],M_r13comp2),{par:1});
//@src
S('13·comp2.s_pose','13·comp2','centimetres','a move between two key poses',()=>{ const n=pk([60,90,120,150,180,240]), w=pk(WHO); return {v:Q(n),story:w+' animates a figure jumping from a stool to a table at '+AT()+': '+n+' cm between the two key poses.'}; });
S('13·comp2.s_drop','13·comp2','metres a second','drops from a fountain in a game',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' builds a fountain for a game at '+AT()+': its drops leave the nozzle upward at '+n+' metres a second.'}; });
