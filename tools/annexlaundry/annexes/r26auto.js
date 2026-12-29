/* 26·auto How Does a Car Ride Over Bumps? (road vehicles, rung 26). Techniques: two-pace, damping share, leaf-stack, twisted-bar,
   gas-pocket, link-line. Numbers only from the page: the size |1 + 2iζr|/|1 − r² + 2iζr| (cases with exact sizes: r = 1 with ζ = 3/8
   or 2/3, and a spring with no damper at r = 1/2, 2, 3); leaf stack stress 3FL/(2nbt²) (1200 mm, 5 leaves 60 mm wide, 8 mm thick on
   the page; other stacks are made-up cases), rate as t³ over L³; twisted bar rate GJ/(Lr²), thickness to the fourth, arm squared;
   gas pocket k = npA/h (n 1 slow or 1.4 quick, 30 cm² and 200 mm on the page; others made-up); squat share = slope from the
   footprint to the swing point over the balance point's height over the wheelbase (balance heights here are made-up cases).
   No link: the two-pace technique's quadratic gives roots with square roots in them, and its product of roots is far past the
   number-link limits for any real corner. */
//@nl
const W_r26auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26auto=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* twisted-bar: a bar k times as thick gives k⁴ times the rate at the wheel */
nl('26·auto.bar',{cite:'the twisted-bar technique',mk:()=>pick([{k:2,w:'twice as thick'},{k:Q(1,2),w:'half as thick'}]),
  say:(p,x,nm)=>'a steel bar twisted by an arm gives a wheel rate of '+nm+' kilonewtons a metre; give the rate, in kilonewtons a metre, of a bar '+p.w+', of the same length and with the same arm',
  f:(x,p)=>{ if(!(x.p>0)) return null; const k=Q(p.k), r=qm(x,qm(qm(k,k),qm(k,k))); return OK_r26auto(r)?r:null; },
  w:(x,p)=>{ const k=Q(p.k); return W_r26auto(qm(x,qm(qm(k,k),qm(k,k))),[['the rate is taken to grow as the thickness itself',qm(x,k)],['the thickness is squared, as for the arm',qm(x,qm(k,k))],['the thickness is cubed, as for a leaf',qm(x,qm(k,qm(k,k)))]]); },
  ln:(x,p,r)=>'rate ∝ d⁴: '+qs(x)+' × ('+qs(Q(p.k))+')⁴ = '+r});
/* twisted-bar: an arm k times as long gives the wheel a rate over k² */
nl('26·auto.arm',{cite:'the twisted-bar technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a steel bar twisted by an arm gives a wheel rate of '+nm+' kilonewtons a metre; give the rate, in kilonewtons a metre, when the arm is made '+p.k+' times as long, the bar unchanged',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.k*p.k)); return OK_r26auto(r)?r:null; },
  w:(x,p)=>W_r26auto(qd(x,Q(p.k*p.k)),[['the arm is counted once, not twice',qd(x,Q(p.k))],['a longer arm is taken to stiffen the wheel',qm(x,Q(p.k*p.k))],['the arm is taken to the fourth power, like the thickness',qd(x,Q(Math.pow(p.k,4)))]]),
  ln:(x,p,r)=>'rate ∝ 1/r²: '+qs(x)+' ÷ '+p.k+'² = '+r});
/* leaf-stack: the rate 8Enbt³/(3L³) goes as the thickness cubed and the length cubed against */
nl('26·auto.leaf',{cite:'the leaf-stack technique',mk:()=>pick([{t:1,w:'with leaves twice as thick',k:8},{t:0,w:'twice as long',k:Q(1,8)},{t:0,w:'half as long',k:8}]),
  say:(p,x,nm)=>'a graded stack of steel leaves held at its ends has a rate of '+nm+' kilonewtons a metre; give the rate, in kilonewtons a metre, of a stack like it '+p.w+', all else the same',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r26auto(r)?r:null; },
  w:(x,p)=>{ const k=Q(p.k), s=qe(k,Q(8))?Q(2):Q(1,2); return W_r26auto(qm(x,k),[['the rate is taken to change in step with the '+(p.t?'thickness':'length'),p.t?qm(x,s):qd(x,s)],['the change is squared, not cubed',qm(x,qm(s,s))],['the change is taken the wrong way round',qd(x,k)]]); },
  ln:(x,p,r)=>'rate ∝ t³/L³: '+qs(x)+' × '+qs(Q(p.k))+' = '+r});
/* link-line: the share of the squat held is the slope to the swing point over the balance point's height over the wheelbase */
nl('26·auto.squat',{cite:'the link-line technique',mk:()=>pick([{h:Q(1,4),s:'1/4'},{h:Q(1,5),s:'1/5'},{h:Q(1,6),s:'1/6'}]),
  say:(p,x,nm)=>'the line from a back tyre’s footprint to the side swing point of its links has slope '+nm+', and the balance point’s height over the wheelbase is '+p.s+'; give the share of the squat the links hold',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,p.h); return OK_r26auto(r)&&r.p<=2*r.q?r:null; },
  w:(x,p)=>W_r26auto(qd(x,p.h),[['the slope is multiplied by the height over the wheelbase',qm(x,p.h)],['the slope is taken as the share',x],['the ratio is turned over',qd(p.h,x)]]),
  ln:(x,p,r)=>'share held = '+qs(x)+' ÷ '+qs(p.h)+' = '+r});
sd('26·auto.amounts','26·auto','spring rates and slopes',()=>pick([pick([8,12,16,20,24,30,32,40,48]),pick([Q(1,8),Q(1,10),Q(1,12),Q(1,6),Q(1,9),Q(1,20),Q(1,24),Q(1,5)])]));
//@st
const SI_r26auto=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26auto=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26auto(v);
const V_r26auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26auto(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26auto=v=>v.p/v.q;
/* damping share: millimetres of road ripple to millimetres of body motion, by the size of the ratio at cases with exact sizes */
const TR_r26auto=[
  {d:'a body on spring and damper with damping share ζ = 3/8, over ripples at its own pace, r = 1',T:Q(5,3),w:[[Q(4,3),'the damper’s term on top, 2iζr, is left out'],[Q(3,5),'the ratio is turned over'],[Q(7,3),'the parts are added as plain numbers, not as sizes']]},
  {d:'a body on spring and damper with damping share ζ = 2/3, over ripples at its own pace, r = 1',T:Q(5,4),w:[[Q(3,4),'the damper’s term on top, 2iζr, is left out'],[Q(4,5),'the ratio is turned over'],[Q(7,4),'the parts are added as plain numbers, not as sizes']]},
  {d:'a body on a spring with no damper, over ripples at twice its own pace, r = 2',T:Q(1,3),w:[[Q(3),'the ratio is turned over'],[Q(1),'r is used where r² belongs'],[Q(1,4),'the 1 below is left out, giving 1/r²']]},
  {d:'a body on a spring with no damper, over ripples at three times its own pace, r = 3',T:Q(1,8),w:[[Q(8),'the ratio is turned over'],[Q(1,2),'r is used where r² belongs'],[Q(1,9),'the 1 below is left out, giving 1/r²']]},
  {d:'a body on a spring with no damper, over slow swells at half its own pace, r = 1/2',T:Q(4,3),w:[[Q(3,4),'the ratio is turned over'],[Q(2),'r is used where r² belongs'],[Q(4),'the 1 below is left out, giving 1/r²']]}];
T('26·auto.ride','26·auto','millimetres','millimetres','the damping share technique',
  q=>{ if(F_r26auto(q.v)>300) return null; const c=pk(TR_r26auto.filter(c=>OKS_r26auto(qm(q.v,c.T))&&V_r26auto(qm(q.v,c.T),c.w.map(([k,why])=>[qm(q.v,k),why])).length===3)); return c?{c}:null; },
  p=>'that is the height of a road’s ripples under '+p.c.d+'; the body moves |1 + 2iζr| over |1 − r² + 2iζr| times the ripple: find how high the body moves, in millimetres',
  (p,x)=>qm(x,p.c.T),
  (p,x)=>V_r26auto(qm(x,p.c.T),p.c.w.map(([k,why])=>[qm(x,k),why])));
/* gas-pocket: kilopascals of gas to the rate n p A/h in kilonewtons a metre */
const GP_r26auto=[];
[[1,'slowly, so n is 1'],[Q(7,5),'quickly, as over a bump, so n is 1.4']].forEach(([n,s])=>[[30,Q(3,1000)],[20,Q(1,500)],[40,Q(1,250)]].forEach(([a,A])=>[[100,Q(1,10)],[150,Q(3,20)],[200,Q(1,5)],[250,Q(1,4)]].forEach(([hm,h])=>GP_r26auto.push({n:Q(n),s,a,A,hm,h}))));
const GW_r26auto=(x,c)=>V_r26auto(qd(qm(qm(c.n,x),c.A),c.h),[[qd(qm(x,c.A),c.h),qe(c.n,Q(1))?'the quick squeeze’s 1.4 is left out, though here it is 1':'n is left out, as if the squeeze were slow'],[qm(qm(c.n,x),c.A),'the push nAp is given, not divided by the height'],[qm(qm(qm(c.n,x),c.A),c.h),'the height is multiplied, not divided'],[qm(qd(qm(Q(7,5),x),c.h),c.A),'1.4 is used though the squeeze is slow']].filter(z=>!(qe(c.n,Q(7,5))&&z[1].startsWith('1.4'))));
T('26·auto.gas','26·auto','kilopascals','kilonewtons a metre','the gas-pocket technique',
  q=>{ if(F_r26auto(q.v)>5000) return null; const c=pk(GP_r26auto.filter(c=>{ const v=qd(qm(qm(c.n,q.v),c.A),c.h); return OKS_r26auto(v)&&F_r26auto(v)<=200&&GW_r26auto(q.v,c).length===3; })); return c?{c}:null; },
  p=>'that is the pressure of a gas spring whose piston has an area of '+p.c.a+' cm² and whose gas stands '+p.c.hm+' mm high over it; it is squeezed '+p.c.s+', and its rate is npA/h: find the rate in kilonewtons a metre',
  (p,x)=>qd(qm(qm(p.c.n,x),p.c.A),p.c.h),
  (p,x)=>GW_r26auto(x,p.c));
/* leaf-stack: newtons on the stack to megapascals of stress, 3FL/(2nbt²), the same at every section */
const LS_r26auto=[[1200,5,60,8],[1000,6,50,10],[1500,4,60,10],[1200,6,60,10],[900,5,50,6]];
const LW_r26auto=(x,c)=>{ const [L,n,b,t]=c, k=Q(3*L,2*n*b*t*t); return V_r26auto(qm(x,k),[[qm(x,Q(3*L,2*n*b*t)),'the thickness is not squared'],[qm(x,qm(k,Q(2))),'the 2 below is left out'],[qm(x,qm(k,Q(n))),'the whole load is put on one leaf'],[qm(x,qd(k,Q(2))),'the load is shared between the two halves twice']]); };
T('26·auto.stress','26·auto','newtons','megapascals','the leaf-stack technique',
  q=>{ if(F_r26auto(q.v)>30000) return null; const c=pk(LS_r26auto.filter(c=>{ const [L,n,b,t]=c, v=qm(q.v,Q(3*L,2*n*b*t*t)); return OKS_r26auto(v)&&F_r26auto(v)<=1500&&LW_r26auto(q.v,c).length===3; })); return c?{c}:null; },
  p=>'that is the load an axle puts on the middle of a graded stack of steel leaves held at its ends; the stack is '+p.c[0]+' mm long, of '+p.c[1]+' leaves '+p.c[2]+' mm wide and '+p.c[3]+' mm thick, and its stress is 3FL/(2nbt²) at every section: find that stress in megapascals',
  (p,x)=>qm(x,Q(3*p.c[0],2*p.c[1]*p.c[2]*p.c[3]*p.c[3])),
  (p,x)=>LW_r26auto(x,p.c));
//@src
S('26·auto.s_gas','26·auto','kilopascals','a gas spring’s charge',()=>{ const n=pk([500,600,800,1000,1100,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' reads the charge of a car’s gas spring at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('26·auto.s_road','26·auto','millimetres','a rippled road',()=>{ const n=pk([10,12,15,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' measures the ripples of a rough road at '+AT()+': they rise '+n+' mm.'}; });
