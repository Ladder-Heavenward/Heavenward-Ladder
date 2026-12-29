/* 24·math4 Which Curve Touches a Whole Family? (mathematics, rung 24). Techniques: touching-curve, crowding-curve, bright-curve,
   cut-off, square-crossing. Numbers only from the page: the ladder touches its edge a share cos²t of the way from its top; the
   square lines of y = x²/2 crowd at (−a³, 1 + 3a²/2); parallel light in a ring gathers on a curve whose point is halfway from the wall
   to the centre, the ray from turn θ touching it at height sin³θ; a tangent cuts off y/y′ (the cooling time scale), a square line y y′;
   contours x² + 2y² = c are crossed square by y = kx². Ladder angles 30°, 45° and 60° keep cos² exact; lengths, radii, gaps and slopes
   are made-up cases said in the sentence.
   Every technique has a link. */
//@nl
const P_r24math4=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* crowding-curve: the square lines of y = x²/2 crowd at height 1 + 3a²/2 above the foot a */
nl('24·math4.crowd',{cite:'the crowding-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'the square line of y = x²/2 at the point with x = a is x + ay − a − a³/2 = 0, and its knob slope in a is y − 1 − 3a²/2 = 0; give the height of the crowding point for a = '+nm,
  f:x=>x&&x.p>0?qa(Q(1),qm(Q(3,2),qm(x,x))):null,
  w:x=>W_r24math4(qa(Q(1),qm(Q(3,2),qm(x,x))),[['the path’s own height plus 1 is taken',qa(Q(1),qd(qm(x,x),Q(2)))],['the 1 is dropped from the knob slope',qm(Q(3,2),qm(x,x))],['the ½ is lost from a³/2 when its slope in a is taken',qa(Q(1),qm(Q(3),qm(x,x)))]]),
  ln:(x,p,r)=>'y = 1 + 3 · '+P_r24math4(x)+'²/2 = '+r});
/* square-crossing: contours x² + ny² = c are crossed square by y = kxⁿ; the path through (1, h) at x */
nl('24·math4.rain',{cite:'the square-crossing technique',mk:()=>({n:pick([2,3]),h:pick([1,2])}),
  say:(p,x,nm)=>'the contours of a hill are x² + '+p.n+'y² = c, so their slope rule is y′ = −x/('+p.n+'y) and rain runs on paths with y′ = '+p.n+'y/x; give the height of the path through (1, '+p.h+') at x = '+nm,
  f:(x,p)=>x&&x.p>0?qm(Q(p.h),qpow(x,p.n)):null,
  w:(x,p)=>W_r24math4(qm(Q(p.h),qpow(x,p.n)),[['the power is always taken as 2',qm(Q(p.h),qm(x,x))],['the number in front of y² is taken as the slope of a straight path',qm(Q(p.h*p.n),x)],['the power is taken one lower',qm(Q(p.h),qpow(x,p.n-1))]]),
  ln:(x,p,r)=>'y = '+p.h+' · '+P_r24math4(x)+'^'+p.n+' = '+r});
/* cut-off: the square line cuts off y y′ on the axis beyond the foot */
nl('24·math4.cutoff',{cite:'the cut-off technique',mk:()=>({m:pick([Q(1,2),Q(2),Q(3),Q(1,3),Q(3,2)])}),
  say:(p,x,nm)=>'a curve passes a point at height '+nm+' with slope '+qs(p.m)+'; give how far beyond the foot of the point its square line meets the axis, the square cut-off',
  f:(x,p)=>x&&x.p>0?qm(x,p.m):null,
  w:(x,p)=>W_r24math4(qm(x,p.m),[['the tangent cut-off, height over slope, is given',qd(x,p.m)],['the slope over the height is taken',qd(p.m,x)],['the height and slope are added',qa(x,p.m)]]),
  ln:(x,p,r)=>'y y′ = '+P_r24math4(x)+' × '+P_r24math4(p.m)+' = '+r});
sd('24·math4.points','24·math4','feet, heights and places on a curve',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1),Q(2),Q(3),Q(4),Q(3,2),Q(5)]));
//@st
const SI_r24math4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24math4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24math4(v);
const V_r24math4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24math4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* touching-curve: a ladder of length L at angle t to the floor touches its edge cos²t of the way from its top */
T('24·math4.ladder','24·math4','metres','metres','the touching-curve technique',
  q=>{ const c=pk([[30,Q(3,4),null],[45,Q(1,2),null],[60,Q(1,4),Q(1,2)]].filter(c=>qf(q.v)<=50&&OK_r24math4(qm(q.v,c[1])))); return c?{t:c[0],s:c[1],c:c[2]}:null; },
  p=>'that is the length of a ladder sliding down a wall, standing at '+p.t+' degrees to the floor; solving its line together with the line’s slope in the angle puts the point where it touches the curved edge it sweeps a share cos²t of the way from its top: find how far down the ladder from its top that point is, in metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r24math4(qm(x,p.s),[[qm(x,qa(Q(1),qn(p.s))),'the share is measured from the foot'],[p.c?qm(x,p.c):null,'the cosine is not squared'],[qd(x,Q(2)),'the touch is taken at the ladder’s middle'],[qm(x,qm(p.s,p.s)),'the share is squared again']]));
/* bright-curve: a ring of radius R in parallel light: the bright point halfway in, or the touch of the ray from 30° at height R sin³θ */
T('24·math4.mug','24·math4','centimetres','centimetres','the bright-curve technique',
  q=>{ const c=pk([['pt',Q(1,2)],['ray',Q(1,8)]].filter(c=>qf(q.v)<=100&&OK_r24math4(qm(q.v,c[1])))); return c?{w:c[0],s:c[1]}:null; },
  p=>p.w==='pt'?'that is the radius of the inside wall of a mug lit by low parallel sunlight; the reflected rays crowd on a bright curve whose point lies on the middle ray: find how far that point is from the wall, in centimetres'
    :'that is the radius of the inside wall of a mug lit by low parallel sunlight; the ray reflected from the wall at turn 30 degrees touches the bright curve at height R sin³θ above the middle ray: find that height in centimetres',
  (p,x)=>qm(x,p.s),
  (p,x)=>p.w==='pt'?V_r24math4(qm(x,p.s),[[x,'the light is taken to gather at the centre'],[qm(x,Q(1,4)),'the point is taken a quarter of the way in'],[qm(x,Q(3,4)),'the point is taken three quarters of the way in']])
    :V_r24math4(qm(x,p.s),[[qm(x,Q(1,2)),'the height of the wall point, R sin θ, is given'],[qm(x,Q(1,4)),'the sine is squared, not cubed'],[qm(x,Q(3,4)),'the factor ½ + sin²θ of the across place is used for the height']]));
/* cut-off: the gap to the room's warmth over the rate of cooling is the time scale, the tangent cut-off y/y′ */
T('24·math4.tea','24·math4','kelvin','minutes','the cut-off technique',
  q=>{ const s=pk([Q(1,2),Q(1),Q(2),Q(3),Q(4),Q(5)].filter(s=>qf(q.v)<=100&&OK_r24math4(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is how far a cooling cup of tea stands above the room’s warmth, and at that moment it cools at '+qs(p.s)+' kelvin a minute; the tangent there, run on to the room’s line, cuts off the height over the slope, the time scale of the cooling: find it in minutes',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r24math4(qd(x,p.s),[[qm(x,p.s),'the square cut-off, height times slope, is taken'],[qd(x,qm(p.s,Q(60))),'the slope is read as kelvin a second'],[qd(x,qm(p.s,Q(2))),'the cooling is taken to halve in that time']]));
//@src
S('24·math4.s_ladder','24·math4','metres','a ladder',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' leans a ladder on a wall at '+AT()+': it is '+n+' metres long.'}; });
S('24·math4.s_mug','24·math4','centimetres','a mug',()=>{ const n=pk([4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' sets a mug of milk in low sunlight at '+AT()+': its inside wall has a radius of '+n+' cm.'}; });
S('24·math4.s_tea','24·math4','kelvin','a cup of tea',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' pours a cup of tea at '+AT()+': it stands '+n+' kelvin above the room.'}; });
