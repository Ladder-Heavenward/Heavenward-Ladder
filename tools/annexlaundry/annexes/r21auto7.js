/* 21·auto7 Why Does a Bicycle Stay Upright? (road vehicles, rung 21). Techniques: trail, fall-catching, bicycle countersteer,
   weave, wobble. Numbers only from the page: steering line at 73° from level, wheel radius 0.34 m, fork offset 45 mm, trail
   (r cos α − d)/sin α ≈ 57 mm; 300 N on the front wheel, lean 5°, the patch's reach trail × sin α ≈ 54 mm, turning effect push ×
   reach; the patch's sideways rate v sin δ (0.1 m/s at 2 m/s and 8 m/s); a wobble six times a second, 15 m/s, 2.5 m a shake.
   The steering line is taken as a 7-24-25 slope (sin α = 24/25, cos α = 7/25, about 73.7°) so the trail comes out exact;
   other radii, offsets, loads, lean sines, steers, speeds and shake rates are cases.
   No link: the weave technique (the weave and topple speeds are measured, not worked out, and the window between them is read,
   not computed); the angles themselves (arcsin is never exact here, so the links work with sines). */
//@nl
const W3_r21auto7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fall-catching: the trail to the patch's reach from the steering line, trail × sin α with sin α = 24/25 */
nl('21·auto7.reach',{cite:'the fall-catching technique',mk:()=>({}),
  say:(p,x,nm)=>'a bicycle’s trail is '+nm+' mm and its steering line stands at an angle α from level with sin α = 24/25; give how far the patch sits from the steering line, measured square to it, in mm',
  f:x=>qpos(x)&&qlt(x,Q(1000))?qm(x,Q(24,25)):null,
  w:x=>W3_r21auto7(qm(x,Q(24,25)),[['the trail is divided by sin α',qd(x,Q(24,25))],['the cosine, 7/25, is used',qm(x,Q(7,25))],['the trail is taken as the reach itself',x]]),
  ln:(x,p,r)=>qs(x)+' × 24/25 = '+r});
/* wobble: the time of one shake, one over the shakes a second */
nl('21·auto7.period',{cite:'the wobble technique',mk:()=>({}),
  say:(p,x,nm)=>'a bicycle’s front wheel shakes from side to side '+nm+' times a second in a wobble; give the time of one shake, in seconds',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return n?W3_r21auto7(Q(1,n),[['the shakes a second are given as the time',x],['a shake is taken as half a swing, so the time is halved',Q(1,2*n)],['the time is taken as a shake each way, so doubled',Q(2,n)]]):[]; },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
sd('21·auto7.counts','21·auto7','trails in mm and shakes a second',()=>pick([pick([50,75,100,25,125]),pick([4,5,6,8,10])]));
//@st
const OK_r21auto7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21auto7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21auto7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21auto7=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ const r=F(p,q.v); return r&&r.p>0&&OK_r21auto7(r,u)&&W(p,q.v).length>=3; }); return ok.length?pk(ok):null; };
const SUB_r21auto7=(a,b)=>qa(a,qn(b));
/* trail: the fork offset d to the trail, (r cos α − d)/sin α with cos α = 7/25, sin α = 24/25, so (7r − 25d)/24 */
const F_r21auto7_trail=(p,x)=>qd(SUB_r21auto7(qm(Q(p.r),Q(7,25)),x),Q(24,25)),
  W_r21auto7_trail=(p,x)=>V_r21auto7(F_r21auto7_trail(p,x),'millimetres',[[qd(qa(qm(Q(p.r),Q(7,25)),x),Q(24,25)),'the offset is added, not taken away'],[SUB_r21auto7(qd(qm(Q(p.r),Q(7,25)),Q(24,25)),x),'the offset is taken off without being laid on the road, over sin α'],[qd(qm(Q(p.r),Q(7,25)),Q(24,25)),'the offset is left out'],[SUB_r21auto7(qm(Q(p.r),Q(7,25)),x),'the whole is not divided by sin α']]);
T('21·auto7.trail','21·auto7','millimetres','millimetres','the trail technique',
  (q,c)=>q&&q.v&&qf(q.v)>=10&&qf(q.v)<=80?P_r21auto7(q,[300,312,336,348,360,384].map(r=>({r})),F_r21auto7_trail,W_r21auto7_trail,'millimetres'):null,
  p=>'that is the fork offset of a bicycle, the axle’s distance ahead of the steering line measured square to it; the wheel’s radius is '+p.r+' mm and the steering line stands at α from level with cos α = 7/25 and sin α = 24/25: find the trail in millimetres',
  F_r21auto7_trail,W_r21auto7_trail,{par:1});
/* fall-catching: the front wheel's load to the turning effect about the steering line, load × sin(lean) × reach */
const F_r21auto7_catch=(p,x)=>qm(qm(x,p.s),p.k),
  W_r21auto7_catch=(p,x)=>V_r21auto7(F_r21auto7_catch(p,x),'newton metres of turning push',[[qm(x,p.k),'the whole load is used, not its part square to the frame'],[qd(qm(x,p.s),p.k),'the push is divided by the reach'],[qm(qm(x,p.s),qd(p.k,Q(24,25))),'the trail is used, not its reach square to the steering line'],[qm(x,p.s),'the reach is left out']]);
T('21·auto7.catch','21·auto7','newtons','newton metres of turning push','the fall-catching technique',
  q=>q&&q.v&&qf(q.v)>=50&&qf(q.v)<=3000?P_r21auto7(q,[[Q(1,10),Q(3,50)],[Q(1,10),Q(1,20)],[Q(1,20),Q(3,50)],[Q(1,12),Q(6,125)],[Q(1,10),Q(6,125)],[Q(1,20),Q(1,20)],[Q(1,5),Q(1,25)]].map(([s,k])=>({s,k})),F_r21auto7_catch,W_r21auto7_catch,'newton metres of turning push'):null,
  p=>'that is the load on a moving bicycle’s front wheel as it leans by an angle whose sine is '+qs(p.s)+'; that share of the road’s push acts square to the frame, at the patch '+qs(qm(p.k,Q(1000)))+' mm from the steering line measured square to it: find its turning effect about the steering line in newton metres',
  F_r21auto7_catch,W_r21auto7_catch);
SING['newton metres of turning push']=SING['newton metres of turning push']||'newton metre of turning push';
/* bicycle countersteer: the speed to the patch's sideways rate, the speed times the sine of the steer, in cm/s */
const F_r21auto7_lat=(p,x)=>qm(qm(x,p.s),Q(100)),
  W_r21auto7_lat=(p,x)=>V_r21auto7(F_r21auto7_lat(p,x),'centimetres a second',[[qm(qd(x,p.s),Q(100)),'the speed is divided by the sine'],[qm(x,p.s),'the metres are not turned into centimetres'],[qm(x,Q(100)),'the patch is taken to move sideways at the full speed'],[qm(qm(x,qm(p.s,p.s)),Q(100)),'the sine is squared']]);
T('21·auto7.lat','21·auto7','metres a second','centimetres a second','the bicycle countersteer technique',
  q=>q&&q.v&&qf(q.v)>=1&&qf(q.v)<=20?P_r21auto7(q,[Q(1,20),Q(1,50),Q(1,10),Q(1,25),Q(1,40),Q(1,80)].map(s=>({s})),F_r21auto7_lat,W_r21auto7_lat,'centimetres a second'):null,
  p=>'that is a bicycle’s speed as its rider steers briefly away from a turn by an angle whose sine is '+qs(p.s)+'; the front patch runs out sideways at the speed times that sine: find that sideways rate in centimetres a second',
  F_r21auto7_lat,W_r21auto7_lat);
/* wobble: the speed to the road covered in one shake, the speed over the shakes a second */
const F_r21auto7_shake=(p,x)=>qd(x,Q(p.f)),
  W_r21auto7_shake=(p,x)=>V_r21auto7(F_r21auto7_shake(p,x),'metres',[[qm(x,Q(p.f)),'the speed is multiplied by the shakes a second'],[qd(Q(p.f),x),'the shakes a second are divided by the speed'],[qd(x,Q(2*p.f)),'one swing to one side is taken as the whole shake']]);
T('21·auto7.shake','21·auto7','metres a second','metres','the wobble technique',
  q=>q&&q.v&&qf(q.v)>=5&&qf(q.v)<=40?P_r21auto7(q,[4,5,6,8,10].map(f=>({f})),F_r21auto7_shake,W_r21auto7_shake,'metres'):null,
  p=>'that is a bicycle’s speed down a long hill as its front wheel begins a wobble, shaking from side to side '+p.f+' times a second: find the road covered in one shake, in metres',
  F_r21auto7_shake,W_r21auto7_shake);
//@src
S('21·auto7.s_fork','21·auto7','millimetres','a bicycle’s fork',()=>{ const n=pk([24,36,48,48,36,60]), w=pk(WHO); return {v:Q(n),story:w+' measures a bicycle’s fork offset at '+AT()+': '+n+' millimetres.'}; });
S('21·auto7.s_load','21·auto7','newtons','a bicycle’s front wheel',()=>{ const n=pk([250,300,320,360,400]), w=pk(WHO); return {v:Q(n),story:w+' sets a loaded bicycle’s front wheel on scales at '+AT()+': it carries '+n+' newtons.'}; });
