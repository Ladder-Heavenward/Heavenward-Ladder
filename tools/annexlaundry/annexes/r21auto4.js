/* 21·auto4 How Does a Tyre Grip While It Slips? (road vehicles, rung 21). Techniques: slip-ratio, slip-angle, sideways-stiffness,
   grip-oval, tyre-curve. Numbers only from the page: 75 rad/s × 0.30 m = 22.5 m/s against 25 m/s, slip (ΩR − v) ÷ v; 0.35 m/s
   sideways at 20 m/s, slip angle ≈ 0.0175 rad; stiffness 70,000 N a radian at 4000 N load (17.5 a radian for each newton);
   oval (Fx/4400)² + (Fy/4000)² ≤ 1; tyre curve D sin(C arctan(Bα)), slope BCD, B = 70,000 ÷ (1.5 × 4000), sliding force
   D sin(Cπ/2). Other radii, speeds, loads, stiffnesses and shares are made-up cases. Trig only at exact values: the oval is worked on
   3-4-5 and 5-12-13 shares; the sliding force at C = 5/3, where sin 150° = 1/2. Slip angles are taken in radians as their tangents, as the page
   does for small angles (21f2). Every technique linked. */
//@nl
/* slip-ratio: a driven wheel's slip along the road, (tread speed − road speed) ÷ road speed */
nl('21·auto4.slip',{cite:'the slip-ratio technique',mk:()=>({v:pick([5,6,8,9,10,12,15,20,24,25,30])}),
  say:(p,x,nm)=>'a driven wheel’s tread moves at '+nm+' m/s while the road passes under it at '+p.v+' m/s; give its slip along the road, tread speed less road speed over road speed',
  f:(x,p)=>qpos(x)&&qlt(Q(p.v),x)&&qlt(x,Q(2*p.v))?qd(qsub(x,Q(p.v)),Q(p.v)):null,
  w:(x,p)=>[['the shortfall is divided by the tread speed, not the road speed',qd(qsub(x,Q(p.v)),x)],['the speeds are divided without taking one from the other',qd(x,Q(p.v))],['the difference is not divided by anything',qsub(x,Q(p.v))]],
  ln:(x,p,r)=>'κ = ('+qs(x)+' − '+p.v+') ÷ '+p.v+' = '+r});
/* tyre-curve: B from the start's stiffness, B = stiffness ÷ (C × D) */
nl('21·auto4.B',{cite:'the tyre-curve technique',mk:()=>pick([{C:Q(3,2),Cs:'1.5',D:4000},{C:Q(3,2),Cs:'1.5',D:3000},{C:Q(3,2),Cs:'1.5',D:5000},{C:Q(5,3),Cs:'5/3',D:3000},{C:Q(5,4),Cs:'1.25',D:4000}]),
  say:(p,x,nm)=>'a tyre’s sideways stiffness at the start is '+nm+' thousand newtons a radian, and it is fitted by the tyre curve D sin(C arctan(Bα)) with peak force D = '+p.D.toLocaleString('en-US')+' newtons and shape number C = '+p.Cs+'; the slope at the start is B times C times D: give B',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p>=10&&x.p<=200?qd(qm(x,Q(1000)),qm(p.C,Q(p.D))):null,
  w:(x,p)=>[['C is left out of the slope',qd(qm(x,Q(1000)),Q(p.D))],['the slope is taken to be D alone, so the stiffness is divided by C only',qd(qm(x,Q(1000)),p.C)],['C multiplies the stiffness instead of dividing it',qd(qm(qm(x,Q(1000)),p.C),Q(p.D))]],
  ln:(x,p,r)=>'B = '+qs(x)+' × 1000 ÷ ('+p.Cs+' × '+p.D+') = '+r});
sd('21·auto4.speeds','21·auto4','tread speeds and stiffnesses',()=>pick([12,15,16,18,21,22,25,27,30,35,40,45,50,60,70,80]));
//@st
const V3_r21auto4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21auto4=(a,b)=>qa(a,qm(b,Q(-1)));
/* slip-ratio: radians a second of a wheel to metres a second of its tread, rate × rolling radius */
T('21·auto4.tread','21·auto4','radians a second','metres a second','the slip-ratio technique',
  q=>{ const c=pk([[Q(3,10),'0.30'],[Q(1,4),'0.25'],[Q(8,25),'0.32'],[Q(7,25),'0.28'],[Q(7,20),'0.35']].filter(([R])=>{ const v=qm(q.v,R); return nice(v)&&qf(v)>=1&&qf(v)<=80; })); return c?{R:c[0],Rs:c[1]}:null; },
  p=>'that is a wheel’s turning rate, read by its brake computer from the teeth of a toothed ring, and its rolling radius, the radius that makes the tread’s speed match the road’s when it rolls freely, is '+p.Rs+' m: find the tread’s speed, the rate times the rolling radius (21j3), in metres a second',
  (p,x)=>qm(x,p.R),
  (p,x)=>V3_r21auto4(qm(x,p.R),[[qm(x,qm(p.R,Q(2))),'the diameter is used, not the radius'],[qd(x,p.R),'the rate is divided by the radius'],[qm(x,qm(p.R,Q(100))),'the radius is taken in centimetres']]));
/* slip-angle: radians of small slip angle to metres a second of sideways drift, the tangent (near the angle) times the speed along */
T('21·auto4.angle','21·auto4','radians','metres a second','the slip-angle technique',
  q=>{ const v=pk([10,12,15,20,24,25,30,40,50].filter(v=>{ const a=qm(q.v,Q(v)); return nice(a)&&qf(q.v)>0&&qf(q.v)<=0.1; })); return v?{v}:null; },
  p=>'that is a front wheel’s slip angle in a bend, the angle between where the wheel points and where its centre travels, while it runs '+p.v+' m/s along its heading; the angle’s tangent is the sideways speed over the speed along (21c3), and a small angle is nearly its tangent (21f2): find how fast its centre is carried sideways, in metres a second',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V3_r21auto4(qm(x,Q(p.v)),[[qd(Q(p.v),x),'the speed along is divided by the angle'],[qd(x,Q(p.v)),'the angle is divided by the speed along'],[qm(x,Q(2*p.v)),'the angle is doubled, as if it were measured to both sides'],[x,'the speed along is left out'],[Q(p.v),'the speed along is given for the sideways speed']]));
/* sideways-stiffness: radians of small slip angle to newtons of sideways force, stiffness × angle */
T('21·auto4.stiff','21·auto4','radians','newtons','the sideways-stiffness technique',
  q=>{ const c=pk([[Q(35,2),'17.5',4000],[Q(15),'15',4000],[Q(20),'20',3000],[Q(16),'16',5000],[Q(18),'18',2500]].filter(([k,,L])=>{ const v=qm(q.v,qm(k,Q(L))); return nice(v)&&qf(q.v)<=0.1&&qf(v)>=10; })); return c?{k:c[0],ks:c[1],L:c[2]}:null; },
  p=>'that is a tyre’s slip angle, small enough for the straight start of its force curve; it carries '+p.L.toLocaleString('en-US')+' newtons of load, and its sideways stiffness is '+p.ks+' newtons a radian for each newton of load: find its sideways force in newtons',
  (p,x)=>qm(x,qm(p.k,Q(p.L))),
  (p,x)=>V3_r21auto4(qm(x,qm(p.k,Q(p.L))),[[qm(x,p.k),'the load is left out, as if the stiffness were for the whole tyre'],[qm(x,Q(p.L)),'the stiffness number is left out'],[qm(x,qm(p.k,Q(2*p.L))),'the load of the whole axle is used']]));
/* grip-oval: newtons of braking force to the newtons of turning force the oval leaves, on 3-4-5 and 5-12-13 shares */
T('21·auto4.oval','21·auto4','newtons','newtons','the grip-oval technique',
  (q,c)=>{ const o=[]; [[Q(3,5),Q(4,5)],[Q(4,5),Q(3,5)],[Q(5,13),Q(12,13)],[Q(12,13),Q(5,13)]].forEach(([s,t])=>[Q(1),Q(10,11),Q(9,10)].forEach(j=>{ const X=qd(q.v,s), Y=qm(X,j), r=qm(Y,t); if(X.q===1&&Y.q===1&&qf(X)>=200&&qf(X)<=12000&&nice(r)) o.push({s,t,X,Y,r}); }));
    return o.length?pk(o):null; },
  p=>'that is the braking force a tyre gives in a bend; its greatest braking force is '+qs(p.X)+' newtons and its greatest turning force '+qs(p.Y)+' newtons, and its grip is bounded by the oval (braking ÷ '+qs(p.X)+')² + (turning ÷ '+qs(p.Y)+')² ≤ 1: find the most turning force left, in newtons',
  (p,x)=>p.r,
  (p,x)=>V3_r21auto4(p.r,[[sub_r21auto4(p.Y,x),'the braking force is taken off the turning grip plainly, not on the oval'],[qm(p.Y,sub_r21auto4(Q(1),p.s)),'the braking share is taken off without squaring'],[qm(p.Y,sub_r21auto4(Q(1),qm(p.s,p.s))),'the root is not taken'],[p.Y,'braking is taken to leave all the turning grip']]));
/* tyre-curve: newtons of peak force to the newtons it settles at when sliding, D sin(Cπ/2) with C = 5/3 */
T('21·auto4.slide','21·auto4','newtons','newtons','the tyre-curve technique',
  q=>nice(q.v)&&qf(q.v)>=100&&qf(q.v)<=20000&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is a tyre’s peak sideways force D, fitted by the tyre curve D sin(C arctan(Bα)) with shape number C = 5/3; at large angles the arctangent nears a right angle, π/2, so the force settles at D sin(5π/6), and 5π/6 is 150°: find the sliding force in newtons',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r21auto4(qd(x,Q(2)),[[x,'the force is taken to stay at its peak'],[qm(x,Q(5,6)),'the angle’s share of a half turn, five sixths, is used as its sine'],[qm(x,Q(3,5)),'the peak is divided by C']]));
//@src
S('21·auto4.s_wheel','21·auto4','radians a second','a wheel’s turning rate',()=>{ const n=pk([40,60,75,80,90,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a wheel’s turning rate from its sensor ring at '+AT()+': '+n+' radians a second.'}; });
S('21·auto4.s_angle','21·auto4','radians','a tyre’s slip angle',()=>{ const n=pk([[Q(1,50),'0.02'],[Q(1,40),'0.025'],[Q(3,100),'0.03'],[Q(1,25),'0.04'],[Q(1,20),'0.05']]), w=pk(WHO); return {v:n[0],story:w+' runs a tyre on a belt-testing machine at '+AT()+' at a slip angle of '+n[1]+' radians.'}; });
S('21·auto4.s_side','21·auto4','metres a second','a wheel carried sideways',()=>{ const n=pk([[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(1,2),'0.5'],[Q(3,5),'0.6']]), w=pk(WHO); return {v:n[0],story:w+' steers into a long bend at '+AT()+', and a front wheel’s centre is carried '+n[1]+' metres a second sideways across its heading.'}; });
