/* 21·eng15 How Does a Linkage Turn One Motion Into Another? (engineering, rung 21). Techniques: freedom-count, quick-return, path,
   still-part, error-growth. Numbers only from the page: a strip free in a plane has 3 freedoms, a pin takes 2, a pin in a slot 1;
   a loop of n strips, one pinned down, keeps 3(n − 1) − 2n; a slotted lever d from a crank r reverses where cos α = r/d, its strokes
   taking 2π − 2α and 2α (d = 2r: α = π/3, ratio 2); steering tan δ = L ÷ (R ∓ w/2) (L 2, R 5, w 1.2); a swashplate link r on a ring
   tilted τ rises r sin τ cos ψ (0.12 m, sin τ about 0.05); belts give x = r(θ₁ + θ₂)/2 (θ₁ 3, θ₂ 1); a joint bent by β runs between
   cos β and 1/cos β of the input's speed; an angle error δ moves the tip δ times the reach (1.2 m, 0.002). Other sizes are made-up
   cases chosen so the sines and cosines are exact (a 3-4-5 triangle, or 60°).
   All techniques linked. */
//@nl
const W3_r21eng15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* freedom-count: a closed loop of n strips joined by n pins, one strip pinned down, keeps 3(n − 1) − 2n = n − 3 freedoms */
nl('21·eng15.free',{cite:'the freedom-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop of '+nm+' flat strips is joined end to end by as many pins, with one strip pinned down to the table; each moving strip has 3 freedoms and each pin takes 2: give the freedoms the loop keeps',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=40?Q(n-3):null; },
  w:x=>{ const n=wh(x); return W3_r21eng15(Q(n-3),[['the pinned strip is counted as moving too',n],['the pins are forgotten',3*(n-1)],['each pin is taken to take away only one freedom',2*n-3]]); },
  ln:(x,p,r)=>'3 × ('+qs(x)+' − 1) − 2 × '+qs(x)+' = '+r});
/* path: on a turn about a centre R from the middle of the back axle, the inner wheel's tan δ is L ÷ (R − w/2) */
nl('21·eng15.steer',{cite:'the path technique',mk:()=>pick([{L:2,w:1},{L:3,w:1},{L:2,w:2},{L:4,w:2},{L:3,w:2}]),
  say:(p,x,nm)=>'a cart’s axles are '+p.L+' m apart and its front wheels '+p.w+' m apart, and it turns about a centre on the line of the back axle, '+nm+' m from its middle; give the tangent of the inner front wheel’s steering angle',
  f:(x,p)=>qpos(x)&&qlt(Q(p.w),x)?qd(Q(p.L),qa(x,Q(-p.w,2))):null,
  w:(x,p)=>W3_r21eng15(qd(Q(p.L),qa(x,Q(-p.w,2))),[['the half track is added: that is the outer wheel',qd(Q(p.L),qa(x,Q(p.w,2)))],['the wheel is steered as if it sat on the middle line',qd(Q(p.L),x)],['the triangle is read upside down, the run over the rise',qd(qa(x,Q(-p.w,2)),Q(p.L))],['the whole track is taken off, not half of it',qlt(Q(p.w),x)&&!qe(x,Q(p.w))?qd(Q(p.L),qa(x,Q(-p.w))):null]]),
  ln:(x,p,r)=>'tan δ = '+p.L+' ÷ ('+qs(x)+' − '+qs(Q(p.w,2))+') = '+r});
/* still-part: two fixed motors' belts give the pen x = r(θ₁ + θ₂)/2 */
nl('21·eng15.belts',{cite:'the still-part technique',mk:()=>({r:pick([2,3,4]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'a drawing machine’s two fixed motors drive its pen by belts round pulleys of radius '+p.r+' cm; motor A turns '+nm+' radians and motor B '+p.k+', and the pen moves across by half the belt let out by the sum: give how far it moves across, in cm',
  f:(x,p)=>qpos(x)&&x.q<=4?qd(qm(Q(p.r),qa(x,Q(p.k))),Q(2)):null,
  w:(x,p)=>W3_r21eng15(qd(qm(Q(p.r),qa(x,Q(p.k))),Q(2)),[['the difference is used: that is the move up, not across',qlt(Q(p.k),x)?qd(qm(Q(p.r),qa(x,Q(-p.k))),Q(2)):null],['the sum is not halved',qm(Q(p.r),qa(x,Q(p.k)))],['the pulley’s radius is left out',qd(qa(x,Q(p.k)),Q(2))],['only motor A’s belt is counted',qd(qm(Q(p.r),x),Q(2))]]),
  ln:(x,p,r)=>'x = '+p.r+' × ('+qs(x)+' + '+p.k+') ÷ 2 = '+r});
sd('21·eng15.counts','21·eng15','strips in a loop, distances and turns',()=>pick([pick([4,5,6,7,8]),pick([3,4,5,6,8,10]),pick([1,2,3,4,6])]));
//@st
const OK_r21eng15=(v,raw)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  if(raw){ const n=BigInt(v.p)*T, d=BigInt(v.q); return n%d===BigInt(0)&&qf(v)<=9999; }
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng15=(r,raw,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng15(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* quick-return: a lever pivoted twice the crank's length from its centre: cos α = 1/2, α = π/3, cut 2/3 of the turn, return 1/3 */
T('21·eng15.quick','21·eng15','seconds','seconds','the quick-return technique',
  q=>{ const C=pk([{k:'cut',f:Q(2,3)},{k:'return',f:Q(1,3)}].filter(a=>qf(q.v)<=600&&OK_r21eng15(qm(q.v,a.f)))); return C?C:null; },
  p=>'that is the time a steadily turning crank takes for one turn, driving a slotted lever pivoted twice the crank’s length from its centre, so the stroke turns round where cos α = 1/2 and α = π/3; the '+p.k+' takes '+(p.k==='cut'?'2π − 2α':'2α')+' of the turn: find the seconds of the '+p.k,
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r21eng15(qm(x,p.f),false,[[qm(x,Q(1,2)),'the two strokes are taken to share the turn equally'],[qm(x,qa(Q(1),qn(p.f))),'the other stroke is given: the long arc is the slow cut, the short arc near the pivot the quick return'],[qm(x,p.k==='cut'?Q(5,6):Q(1,6)),'α alone is used where 2α belongs'],[qd(x,Q(3)),'the turn is shared into three']]));
/* path: a swashplate link r from the mast on a ring tilted τ rises r sin τ cos ψ at the blade's angle ψ round the mast */
T('21·eng15.swash','21·eng15','centimetres','millimetres','the path technique',
  q=>{ const C=pk([Q(1,20),Q(1,10)].flatMap(s=>[{c:Q(1),t:'right over the tilt'},{c:Q(4,5),t:'at an angle round the mast whose cosine is 4/5'},{c:Q(3,5),t:'at an angle round the mast whose cosine is 3/5'},{c:Q(1,2),t:'60° round the mast from the tilt, whose cosine is 1/2'}].map(a=>({s,c:a.c,t:a.t}))).filter(a=>qf(q.v)<=50&&OK_r21eng15(qm(q.v,qm(Q(10),qm(a.s,a.c))),false))); return C?C:null; },
  p=>'that is how far a blade’s pitch link sits from the mast on the turning ring of a swashplate tilted so that the sine of its tilt is '+qs(p.s)+'; the blade is '+p.t+', and the link rises r sin τ cos ψ: find the link’s rise, in millimetres',
  (p,x)=>qm(x,qm(Q(10),qm(p.s,p.c))),
  (p,x)=>V_r21eng15(qm(x,qm(Q(10),qm(p.s,p.c))),false,[[qe(p.c,Q(1))?null:qm(x,qm(Q(10),p.s)),'the largest rise is given, the blade’s place round the mast left out'],[qm(x,qm(p.s,p.c)),'the centimetres are not changed to millimetres'],[qm(x,qm(Q(20),qm(p.s,p.c))),'the rise is counted on both sides of the ring'],[qm(x,qm(Q(10),p.c)),'the sine of the tilt is left out'],[qd(qm(x,Q(10)),qm(p.s,p.c)),'the length is divided by the sine and cosine instead of multiplied']]));
/* still-part: a single joint bent by β makes the output run between cos β and 1/cos β of the input's speed */
T('21·eng15.joint','21·eng15','turns a minute','turns a minute','the still-part technique',
  q=>{ const C=pk([Q(4,5),Q(3,5),Q(1,2)].flatMap(c=>[{c,k:'fastest'},{c,k:'slowest'}]).filter(a=>qf(q.v)<=6000&&OK_r21eng15(a.k==='fastest'?qd(q.v,a.c):qm(q.v,a.c),true))); return C?C:null; },
  p=>'that is how fast a shaft turns into a single universal joint bent so that the cosine of the bend is '+qs(p.c)+'; the shaft beyond runs between cos β and 1/cos β of that speed twice each turn: find its '+p.k+' speed, in turns a minute',
  (p,x)=>p.k==='fastest'?qd(x,p.c):qm(x,p.c),
  (p,x)=>V_r21eng15(p.k==='fastest'?qd(x,p.c):qm(x,p.c),true,[[p.k==='fastest'?qm(x,p.c):qd(x,p.c),'the ends are swapped: cos β is the slowest, 1/cos β the fastest'],[qm(x,Q(2)),'the bend is taken to double the speed'],[qd(qm(x,Q(1)),Q(2)),'the bend is taken to halve the speed'],[qm(x,qa(Q(1),qn(p.c))),'the speed lost at the slowest is given, not the speed']]));
/* error-growth: an angle error of k thousandths of a radian moves the tip k thousandths of the reach */
T('21·eng15.error','21·eng15','metres','millimetres','the error-growth technique',
  q=>{ const k=pk([1,2,3,5].filter(k=>qf(q.v)<=20&&OK_r21eng15(qm(q.v,Q(k)),false))); return k?{k}:null; },
  p=>'that is the reach from a robot arm’s joint to its tip, and the joint is set '+p.k+' thousandth'+(p.k===1?'':'s')+' of a radian off; the tip moves along an arc of that radius by the angle times the reach: find how far the tip is off, in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21eng15(qm(x,Q(p.k)),false,[[qm(x,Q(p.k,1000)),'the answer is left in metres and read as millimetres'],[Q(p.k),'the reach is left out, as if the angle were the distance'],[qd(x,Q(p.k)),'the reach is divided by the angle'],[qm(x,Q(2*p.k)),'the error is counted both ways, as a spread']]));
//@src
S('21·eng15.s_arm','21·eng15','metres','a robot arm’s reach',()=>{ const n=pk([1,2,3,Q(3,2),Q(6,5)]), w=pk(WHO); return {v:Q(n.p||n,n.q||1),story:w+' measures a robot arm at '+AT()+': its tip reaches '+qs(Q(n.p||n,n.q||1)).replace('3/2','1.5').replace('6/5','1.2')+' metres from the base.'}; });
S('21·eng15.s_shaft','21·eng15','turns a minute','a drive shaft',()=>{ const n=pk([600,900,1200,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads a drive shaft’s speed at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('21·eng15.s_crank','21·eng15','seconds','a crank on a power saw',()=>{ const n=pk([3,6,9,12]), w=pk(WHO); return {v:Q(n),story:w+' times the crank of a power hacksaw at '+AT()+': it makes one turn every '+n+' seconds.'}; });
