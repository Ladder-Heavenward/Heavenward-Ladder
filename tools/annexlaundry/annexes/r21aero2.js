/* 21·aero2 How Does a Helicopter Steer Its Rotor? (rotary wing, rung 21). Techniques: collective, cyclic, phase, dissymmetry,
   retreating-stall, tail-drive, blown-boom. Numbers only from the page: plate raised 10 mm on horns 0.1 m (about 0.1 radian);
   θ₀ 8°, A 3°, B 4°, C 5°; greatest flap a quarter turn (90°) after greatest pitch; rotor 5 m, 40 radians a second, tips 200 m/s,
   forward 60 m/s, tip air Ωr + V sin ψ (260 and 140 m/s), backward patch V/Ω = 1.5 m across, speed share 0.3; tail rotor 0.8 m,
   ratio 200 ÷ 0.8 ÷ 40 = 6.25; tone = blades × turns a second; blown boom push = air each second × w sin χ. Other horns, speeds, rates,
   radii, blade counts and flows are made-up cases. Trig only at exact values: sin 30° = 1/2, sin 90° = 1, and angles given by a
   3-4-5 tangent (sine 3/5 or 4/5). Every technique linked. */
//@nl
const F_r21aero2=a=>a.p/a.q;
/* cyclic: A cos ψ + B sin ψ folds into one wave of size √(A² + B²), on 3-4-5 and 5-12-13 triangles */
nl('21·aero2.wave',{cite:'the cyclic technique',mk:()=>{ const t=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]); return {a:t[0],b:t[1],c:t[2]}; },
  say:(p,x,nm)=>'a blade’s pitch is the collective setting plus A cos ψ + B sin ψ, with A = '+nm+' degrees and B = '+qs(qm(x,Q(p.b,p.a)))+' degrees; give the size of the one wave they fold into, the swing above the collective setting, in degrees',
  f:(x,p)=>{ const k=qd(x,Q(p.a)); return qpos(x)&&k.q===1&&F_r21aero2(x)<=24?qm(k,Q(p.c)):null; },
  w:(x,p)=>{ const B=qm(x,Q(p.b,p.a)); return [['the two parts are added as they stand',qa(x,B)],['only the sine part is kept',B],['the wave is taken to peak at A, its part over the tail',x]]; },
  ln:(x,p,r)=>'C = √(A² + B²) = √('+qs(x)+'² + '+qs(qm(x,Q(p.b,p.a)))+'²) = '+r});
/* phase: the blade flaps highest a quarter turn after its greatest pitch */
nl('21·aero2.lag',{cite:'the phase technique',mk:()=>({}),
  say:(p,x,nm)=>'a blade hinged at the mast takes its greatest pitch '+nm+' degrees past the tail, counted the way the rotor turns; give where in the turn it flaps highest, in degrees past the tail',
  f:x=>{ const n=wh(x); return n&&n>0&&n<360&&n!==270?Q(n<270?n+90:n-270):null; },
  w:x=>{ const n=x.p, m=v=>Q(((v%360)+360)%360||360); return [['the flap is taken to answer at once',x],['the flap is taken to come a quarter turn early',m(n-90)],['the flap is taken to come half a turn on',m(n+180)]]; },
  ln:(x,p,r)=>'a quarter turn later: '+qs(x)+' + 90'+(x.p+90>=360?' = '+(x.p+90)+', less a whole turn of 360, = ':' = ')+r});
/* dissymmetry: lift goes as the speed squared, so the advancing tip's lift over the retreating tip's is the speed ratio squared */
const W3_r21aero2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
nl('21·aero2.lift',{cite:'the dissymmetry technique',mk:()=>({}),
  say:(p,x,nm)=>'in forward flight a rotor’s advancing tip meets air '+nm+' times as fast as its retreating tip; with the same pitch all round, give how many times the retreating tip’s lift the advancing tip gets, lift going as the speed squared',
  f:x=>qpos(x)&&qlt(Q(1),x)&&F_r21aero2(x)<=30?qpow(x,2):null,
  w:x=>W3_r21aero2(qpow(x,2),[['the speed ratio is not squared',x],['the ratio is doubled instead of squared',qm(x,Q(2))],['the ratio is cubed, as for power',qpow(x,3)],['the squared ratio is turned over',qi(qpow(x,2))]]),
  ln:(x,p,r)=>'lift ratio = (speed ratio)² = '+qs(x)+'² = '+r});
/* retreating-stall: the speed share, forward speed over tip speed */
nl('21·aero2.share',{cite:'the retreating-stall technique',mk:()=>({t:pick([150,180,200,210,240])}),
  say:(p,x,nm)=>'a helicopter flies forward at '+nm+' m/s, and its rotor’s tips turn at '+p.t+' m/s; give its speed share, the forward speed over the tip speed',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.t,2))?qd(x,Q(p.t)):null,
  w:(x,p)=>[['the share is turned over',qd(Q(p.t),x)],['the retreating tip’s speed is used, not the tip speed',qd(x,qsub(Q(p.t),x))],['the advancing tip’s speed is used',qd(x,qa(Q(p.t),x))]],
  ln:(x,p,r)=>'μ = V ÷ ΩR = '+qs(x)+' ÷ '+p.t+' = '+r});
sd('21·aero2.speeds','21·aero2','rotor tip speeds, forward speeds and pitch angles',()=>pick([3,4,5,6,9,12,30,40,45,50,60,75,90,120,150,180,200,240]));
//@st
const V3_r21aero2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21aero2=(a,b)=>qa(a,qm(b,Q(-1)));
/* collective: millimetres the swashplate rises to radians each blade turns, rise over horn for a small arc */
T('21·aero2.coll','21·aero2','millimetres','radians','the collective technique',
  q=>{ const h=pk([50,80,100,120].filter(h=>{ const v=qd(q.v,Q(h)); return nice(v)&&qf(v)>=0.01&&qf(v)<=0.15; })); return h?{h}:null; },
  p=>'that is how far a swashplate is raised by the collective lever, lifting every pitch link alike, and each link works a pitch horn '+p.h+' mm long; for a small arc the sine is close to the arc (21f3), so every blade turns by about the rise over the horn’s length: find the turn in radians',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V3_r21aero2(qd(x,Q(p.h)),[[qd(Q(p.h),x),'the horn is divided by the rise, turned over'],[qd(qm(x,Q(1000)),Q(p.h)),'the rise is taken in millimetres and the horn in metres'],[qd(x,Q(2*p.h)),'the horn is taken as the diameter of the blade’s turn'],[qm(x,Q(p.h)),'the rise is multiplied by the horn']]));
/* dissymmetry: metres a second of forward speed to metres a second of air met by a tip at place ψ, Ωr + V sin ψ */
T('21·aero2.tip','21·aero2','metres a second','metres a second','the dissymmetry technique',
  q=>{ const x=qf(q.v); const c=pk([[90,Q(1),'1'],[30,Q(1,2),'1/2'],[150,Q(1,2),'1/2'],[270,Q(-1),'−1'],[210,Q(-1,2),'−1/2'],[330,Q(-1,2),'−1/2']].map(a=>[pk([150,180,200,210,240]),...a]).filter(([t])=>x>0&&x<t/2&&nice(q.v)));
    return c?{t:c[0],psi:c[1],s:c[2],ss:c[3]}:null; },
  p=>'that is a helicopter’s forward speed; its rotor’s tips turn at '+p.t+' m/s, and the tip at '+p.psi+'° past the tail, where the sine of the place is '+p.ss+', meets air at the tip speed plus the forward speed times that sine (21b5): find the air speed that tip meets, in metres a second',
  (p,x)=>qa(Q(p.t),qm(x,p.s)),
  (p,x)=>V3_r21aero2(qa(Q(p.t),qm(x,p.s)),[[qa(Q(p.t),x),'the sine is left out, as if the tip were on the advancing side'],[sub_r21aero2(Q(p.t),qm(x,p.s)),'the sine’s sign is turned round'],[Q(p.t),'the forward speed is left out'],[sub_r21aero2(Q(p.t),x),'the tip is taken to be on the retreating side']]),{par:1});
/* retreating-stall: metres a second forward to the width in metres of the patch where the air meets the blade from behind, V/Ω */
T('21·aero2.patch','21·aero2','metres a second','metres','the retreating-stall technique',
  q=>{ const w=pk([20,25,30,40,50,60].filter(w=>{ const v=qd(q.v,Q(w)); return nice(v)&&qf(v)>=0.1&&qf(v)<=4; })); return w?{w}:null; },
  p=>'that is a helicopter’s forward speed, and its rotor turns at '+p.w+' radians a second; near the mast on the retreating side the air meets the blade from its back edge, in a circle through the mast whose width across is the forward speed over the turning rate (21r2): find that width in metres',
  (p,x)=>qd(x,Q(p.w)),
  (p,x)=>V3_r21aero2(qd(x,Q(p.w)),[[qd(x,Q(2*p.w)),'the circle’s radius is given, not its width'],[qm(x,Q(p.w)),'the speed is multiplied by the turning rate'],[qd(Q(p.w),x),'the rate is divided by the speed']]));
/* tail-drive: radians a second of the main rotor to radians a second of the tail rotor, geared so the tips match */
T('21·aero2.gear','21·aero2','radians a second','radians a second','the tail-drive technique',
  q=>{ const c=pk([[Q(5),'5',Q(4,5),'0.8'],[Q(4),'4',Q(4,5),'0.8'],[Q(6),'6',Q(1),'1'],[Q(5),'5',Q(1),'1'],[Q(9,2),'4.5',Q(3,4),'0.75']].filter(c=>{ const v=qm(q.v,qd(c[0],c[2])); return nice(v)&&qf(v)<=600; }));
    return c?{R:c[0],Rs:c[1],r:c[2],rs:c[3]}:null; },
  p=>'that is the turning rate of a helicopter’s main rotor, whose blades reach '+p.Rs+' m from the mast; its tail rotor’s blades reach '+p.rs+' m, and it is geared to run its tips at the main tips’ speed, the rate times the reach (21j3): find the tail rotor’s rate in radians a second',
  (p,x)=>qm(x,qd(p.R,p.r)),
  (p,x)=>V3_r21aero2(qm(x,qd(p.R,p.r)),[[qm(x,qd(p.r,p.R)),'the ratio of the reaches is turned over'],[qm(x,p.R),'the main tips’ speed is given, not the tail rotor’s rate'],[x,'the tail rotor is taken to turn with the main rotor'],[qd(qm(x,p.R),qa(p.R,p.r)),'the two reaches are added']]));
/* tail-drive: turns a minute of a ducted fan to the hertz of its tone, blades times turns each second */
T('21·aero2.tone','21·aero2','turns a minute','hertz','the tail-drive technique',
  q=>{ const n=pk([2,3,4,5,8,10,12].filter(n=>{ const v=qd(qm(q.v,Q(n)),Q(60)); return nice(v)&&qf(v)>=5&&qf(v)<=9999; })); return n?{n}:null; },
  p=>'that is how fast a tail rotor or fan with '+p.n+' evenly spaced blades turns; it sounds a tone of blades times turns each second (21i2): find the tone in hertz',
  (p,x)=>qd(qm(x,Q(p.n)),Q(60)),
  (p,x)=>V3_r21aero2(qd(qm(x,Q(p.n)),Q(60)),[[qm(x,Q(p.n)),'the turns a minute are taken as turns a second'],[qd(x,Q(60)),'the blades are left out'],[qd(x,Q(60*p.n)),'the turns are divided by the blades']]));
/* blown-boom: metres a second of downwash to newtons of push, air each second times w sin χ */
T('21·aero2.boom','21·aero2','metres a second','newtons','the blown-boom technique',
  q=>{ const c=pk([20,30,40,60,80].map(m=>[m,pk([[3,4],[4,3]])]).filter(([m,[a]])=>{ const v=qm(q.v,Q(m*a,5)); return nice(v)&&qf(v)>=10&&qf(v)<=20000; }));
    return c?{m:c[0],a:c[1][0],b:c[1][1]}:null; },
  p=>'that is the speed of the downwash pouring past a blown tailboom; the sheets of air from its slots turn '+p.m+' kg of it each second through an angle that rises '+p.a+' for every '+p.b+' across, so the angle’s sine is '+p.a+'/5 (18a4), and the push is the air each second times the sideways speed given it, the speed times that sine (21b5): find the push in newtons',
  (p,x)=>qm(x,Q(p.m*p.a,5)),
  (p,x)=>V3_r21aero2(qm(x,Q(p.m*p.a,5)),[[qm(x,Q(p.m)),'the sine is left out, as if the air were turned square'],[qm(x,Q(p.m*p.b,5)),'the cosine is used where the sine belongs'],[qm(x,Q(p.a,5)),'the air each second is left out']]));
//@src
S('21·aero2.s_fly','21·aero2','metres a second','a helicopter’s forward speed',()=>{ const n=pk([20,30,40,50,60,70]), w=pk(WHO); return {v:Q(n),story:w+' flies a light helicopter level over '+AT()+' at '+n+' metres a second.'}; });
S('21·aero2.s_plate','21·aero2','millimetres','a swashplate raised',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' raises the collective lever on a helicopter at '+AT()+', and the swashplate rises '+n+' millimetres.'}; });
