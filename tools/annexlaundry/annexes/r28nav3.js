/* 28·nav3 How Does a Spacecraft Turn Without Pushing on Anything? (navigation, rung 28). Techniques: wheel-angle, one-axis,
   stuck-pose, field-brake, cord, swung-engine.
   Numbers from the page: the craft turns −J/I times the wheel's angle (50 over 0.02 gives 625 wheel turns for a quarter turn);
   a one-axis turn takes θ/ω + ω/α when θ is more than ω²/α; the gyro grid's determinant is H² sin(δ₂ − δ₁); cords of
   √((I + mR²)/m) stop a spin; a swung engine turns the craft by Tℓa, loses about Tδ²/2 along the axis, and is held at e/ℓ.
   Inertia ratios, rates, cord cases, arms and swing angles beyond the page's own are made-up cases.
   No link: the field brake is a proof that the twist only takes energy (its sizes, 3 × 10⁻⁴ N m, would show as tiny amounts with
   nothing to do); the axis of a turn grid is a vector, not an amount. */
//@nl
const qf_r28nav3=a=>a.p/a.q;
const W_r28nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* wheel-angle: a craft must turn a share of a turn; its inertia about the wheel's axis is x times the wheel's, so the wheel turns x times as far */
nl('28·nav3.wheelturns',{cite:'the wheel-angle technique',mk:()=>pick([{s:Q(1,4),t:'a quarter of a turn'},{s:Q(1,2),t:'half a turn'},{s:Q(1,8),t:'an eighth of a turn'}]),
  say:(p,x,nm)=>'a craft with no outside twist has a wheel along a principal axis, and the craft’s whole inertia about that axis is '+nm+' times the wheel’s; the craft turns −J/I times the wheel’s angle, so to turn the craft through '+p.t+' give how many turns the wheel makes against it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=4000?qm(x,p.s):null; },
  w:(x,p)=>W_r28nav3(qm(x,p.s),[['the ratio is turned upside down, as if the wheel turned less than the craft',qd(p.s,x)],['the craft’s share of a turn is left out, as if it turned once round',x],['the wheel’s turns are taken as the same as the craft’s',p.s],['the share of a turn is doubled, as if the craft had to turn there and back',qm(x,qm(p.s,Q(2)))]]),
  ln:(x,p,r)=>'wheel turns = (I/J) × craft turns = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* stuck-pose: two gyros tipping about one axis, spins H each, δ apart: the grid's determinant is H² sin(δ₂ − δ₁) */
nl('28·nav3.stuck',{cite:'the stuck-pose technique',mk:()=>pick([{d:30,s:Q(1,2)},{d:90,s:Q(1)},{d:150,s:Q(1,2)}]),
  say:(p,x,nm)=>'two gyros tip about the same axis, each with spin store '+nm+', and their spins lie '+p.d+'° apart in the plane square to that axis; the twist grid’s determinant is H² sin(δ₂ − δ₁), zero only at a stuck pose: give it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=30?qm(qm(x,x),p.s):null; },
  w:(x,p)=>W_r28nav3(qm(qm(x,x),p.s),[['the spin store is not squared',qm(x,p.s)],['the sine is left out, as if any pose not stuck were full',qm(x,x)],['the two spins are added, as if the determinant were the total spin',qm(x,Q(2))],['the spin store is squared twice over, once for each gyro and once more for the pair',qm(qm(x,x),Q(2))]]),
  ln:(x,p,r)=>'det = H² sin(δ₂ − δ₁) = '+qs(x)+'² × sin '+p.d+'° = '+qs(qm(x,x))+' × '+qs(p.s)+' = '+r});
/* swung-engine: a thrust line e centimetres off the balance point, pivot ℓ metres behind it: hold angle e/ℓ, in thousandths of a radian */
nl('28·nav3.hold',{cite:'the swung-engine technique',mk:()=>({l:pick([4,5,8,20])}),
  say:(p,x,nm)=>'a rocket’s balance point has drifted '+nm+' centimetres off its axis, and the engine’s pivot is '+p.l+' metres behind the balance point; the engine is held swung by about e/ℓ to keep the thrust line through it: give that hold angle in thousandths of a radian',
  f:(x,p)=>x.p>0&&qf_r28nav3(x)<=20?qm(x,Q(10,p.l)):null,
  w:(x,p)=>W_r28nav3(qm(x,Q(10,p.l)),[['the centimetres are not turned into metres',qd(x,Q(p.l))],['the ratio is turned over, ℓ/e',qd(Q(p.l*10),x)],['the offset is taken as the angle',x],['the arm is doubled, as if measured from the nose',qm(x,Q(5,p.l))]]),
  ln:(x,p,r)=>'δ = e/ℓ = '+qs(x)+' cm ÷ '+p.l+' m = '+r+' thousandths of a radian'});
sd('28·nav3.ratios','28·nav3','inertia ratios, spin stores and offsets',()=>pick([pick([100,250,500,1000,2500,40,80]),pick([1,2,3,4,5,6]),pick([2,4,5,8,10,15])]));
//@st
const S4_r28nav3=v=>{ const f=v.p/v.q; return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const R_r28nav3=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* wheel-angle: degrees the craft must turn to turns the wheel makes against it, I/J times as far */
T('28·nav3.wheel','28·nav3','degrees of angle','turns','the wheel-angle technique',
  q=>{ const k=pk([40,60,90,100,120,180,250,360,500,1000].filter(k=>{ const v=qm(q.v,Q(k,360)); return nice(v)&&S4_r28nav3(v)&&qf(q.v)<=360&&qf(v)<=5000; })); return k?{k}:null; },
  p=>'that is the angle a craft with no outside twist must turn through, using a wheel along a principal axis; the craft’s whole inertia about that axis is '+p.k+' times the wheel’s, and the craft turns −J/I times the angle the wheel turns against it, however fast: find how many turns the wheel makes',
  (p,x)=>qm(x,Q(p.k,360)),
  (p,x)=>V_r28nav3(qm(x,Q(p.k,360)),[[qm(x,Q(p.k)),'the degrees are not turned into turns'],[qd(x,Q(360)),'the inertia ratio is left out, as if the wheel turned as far as the craft'],[qd(x,Q(360*p.k)),'the ratio is turned upside down'],[qm(x,Q(p.k,180)),'a turn is taken as 180°']]));
/* one-axis: degrees of a one-axis turn to the seconds of a speed-up, coast and brake, θ/ω + ω/α when θ is more than ω²/α */
T('28·nav3.slew','28·nav3','degrees of angle','seconds','the one-axis technique',
  (q,c)=>{ const k=pk([[1,Q(1,10)],[2,Q(1,5)],[1,Q(1,5)],[2,Q(1,2)],[3,Q(1,2)],[1,Q(1,4)],[2,Q(1,4)]].filter(([w,a])=>{ const v=qa(qd(q.v,Q(w)),qd(Q(w),a)); return qf(q.v)>w*w/qf(a)&&qf(q.v)<=360&&nice(v)&&S4_r28nav3(v); })); return k?{w:k[0],a:k[1]}:null; },
  p=>'that is the angle between two attitudes, turned about the one axis that the turn between them keeps; the craft speeds up at '+qs(p.a)+' degrees a second each second, coasts at a top rate of '+p.w+' degrees a second and brakes the same way, which takes θ/ω + ω/α since the angle is more than ω²/α: find the time of the turn in seconds',
  (p,x)=>qa(qd(x,Q(p.w)),qd(Q(p.w),p.a)),
  (p,x)=>V_r28nav3(qa(qd(x,Q(p.w)),qd(Q(p.w),p.a)),[[qd(x,Q(p.w)),'the speed-up and the brake are left out, as if the top rate were reached at once'],[qa(qd(x,Q(p.w)),qd(Q(2*p.w),p.a)),'the speed-up and the brake are each added in full on top of the coast'],[qa(qd(x,Q(p.w)),qd(Q(p.w),qm(p.a,Q(2)))),'the speed-up time is halved, as if it covered no angle'],[qd(Q(p.w),p.a),'only the speed-up and brake are counted']]),{par:1});
/* cord: kilograms of the two weights to the cord length that leaves the craft still, √((I + mR²)/m), the same at any spin */
T('28·nav3.cord','28·nav3','kilograms','metres','the cord technique',
  (q,c)=>{ if(!(qf(q.v)>=0.5&&qf(q.v)<=20)) return null; const k=pk([[3,Q(1)],[8,Q(1)],[15,Q(1)],[24,Q(1)],[2,Q(1,2)],[6,Q(1,2)],[12,Q(1,2)],[5,Q(2)],[12,Q(2)]].filter(([r,R])=>nice(qm(q.v,Q(r)))&&qf(q.v)*r<=2000&&!!R_r28nav3(qa(Q(r),qm(R,R))))); if(!k) return null; return {I:qm(q.v,Q(k[0])),r:k[0],R:k[1],l:R_r28nav3(qa(Q(k[0]),qm(k[1],k[1])))}; },
  p=>'that is the mass of two weights together, sitting on a spinning probe’s rim at radius '+qs(p.R)+' m, each on a cord wound round the rim, and the probe’s own inertia about its axis is '+qs(p.I)+' kg m²; kept spin and kept energy leave it still when the cords are √((I + mR²)/m) long, whatever the starting spin: find that cord length in metres',
  (p,x)=>p.l,
  (p,x)=>V_r28nav3(p.l,[[qa(Q(p.r),qm(p.R,p.R)),'the square root is not taken'],[qm(p.l,Q(2)),'the two cords are added as one length'],[qa(p.l,p.R),'the rim radius is added to the cord'],[qd(p.l,Q(2)),'the length is shared between the two weights']]));
/* swung-engine: kilonewtons of thrust to the turning push of a small swing a, Tℓa about a cross axis */
T('28·nav3.swing','28·nav3','kilonewtons','kilonewton metres of turning','the swung-engine technique',
  q=>{ const k=pk([[5,Q(1,50)],[8,Q(1,40)],[10,Q(1,50)],[10,Q(1,20)],[12,Q(1,40)],[6,Q(1,30)]].filter(([l,a])=>{ const v=qm(q.v,qm(Q(l),a)); return nice(v)&&S4_r28nav3(v); })); return k?{l:k[0],a:k[1]}:null; },
  p=>'that is the thrust of an engine whose pivot sits '+p.l+' m behind the balance point, swung sideways by a small angle of '+qs(p.a)+' of a radian; its turning push is the arrow to the pivot crossed with the thrust, about Tℓa about a cross axis and none about the long axis: find it in kilonewton metres',
  (p,x)=>qm(x,qm(Q(p.l),p.a)),
  (p,x)=>V_r28nav3(qm(x,qm(Q(p.l),p.a)),[[qm(x,Q(p.l)),'the swing angle is left out, as if the engine pushed square to the axis'],[qm(x,p.a),'the arm to the pivot is left out'],[qm(x,qm(Q(p.l),qm(p.a,p.a))),'the angle is squared, as for the push lost along the axis'],[qd(qm(x,Q(p.l)),p.a),'the thrust times the arm is divided by the angle']]));
/* swung-engine: kilonewtons of thrust to newtons lost along the axis, about Tδ²/2 */
T('28·nav3.loss','28·nav3','kilonewtons','newtons','the swung-engine technique',
  q=>{ const d=pk([[Q(1,10),'a tenth'],[Q(1,20),'a twentieth'],[Q(1,25),'a twenty-fifth'],[Q(1,50),'a fiftieth']].filter(([d])=>{ const v=qm(q.v,Q(1000*d.p*d.p,2*d.q*d.q)); return nice(v)&&S4_r28nav3(v); })); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the thrust of an engine swung off the rocket’s axis by '+p.t+' of a radian; the push lost along the axis is T(1 − cos δ), about Tδ²/2 by the hug of degree 2: find the push lost in newtons',
  (p,x)=>qm(x,Q(1000*p.d.p*p.d.p,2*p.d.q*p.d.q)),
  (p,x)=>V_r28nav3(qm(x,Q(1000*p.d.p*p.d.p,2*p.d.q*p.d.q)),[[qm(x,Q(1000*p.d.p,p.d.q)),'the loss is taken as first order, Tδ, which is the sideways push'],[qm(x,Q(1000*p.d.p*p.d.p,p.d.q*p.d.q)),'the half is left off'],[qm(x,Q(p.d.p*p.d.p,2*p.d.q*p.d.q)),'the kilonewtons are not turned into newtons'],[qm(x,Q(1000*p.d.p,2*p.d.q)),'the angle is not squared']]));
//@src
S('28·nav3.s_turn','28·nav3','degrees of angle','a telescope craft to repoint',()=>{ const n=pk([45,60,90,120,180]), w=pk(WHO); return {v:Q(n),story:w+' must swing a telescope craft to a new target, planned at '+AT()+': the one-axis turn between the two attitudes is '+n+'°.'}; });
S('28·nav3.s_thrust','28·nav3','kilonewtons','an engine on a test stand',()=>{ const n=pk([50,100,200,250,400]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine’s thrust on a test stand at '+AT()+': '+n+' kilonewtons.'}; });
S('28·nav3.s_yoyo','28·nav3','kilograms','despin weights for a probe',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' weighs the pair of despin weights for a small probe at '+AT()+': '+n+' kilograms together.'}; });
