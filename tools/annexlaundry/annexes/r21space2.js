/* 21·space2 How Does a Rocket Fly to Orbit? (spaceflight, rung 21). Techniques: swing, roll, gravity-turn, climb-cost, Max Q, throttle,
   heading, window. Numbers only from the page: a swung engine's sideways part is close to its push times the swing in radians; rams of
   3° and 4° lean it √(3² + 4²) = 5° (the yaw swing a set share of the pitch swing, 3/4, 4/3, 5/12 or 12/5, keeps it exact); a pair of engines 1.3 m out, each 29.5 kN sideways, twists by 2 × 29.5 × 1.3; gravity turns the path
   at g cos γ over v; the gravity loss is g sin γ times the time; the air push is half ρv², peaking where 2a/v = w/H (a about 8.5 m/s each
   second, H = 7500 m); the slant to a crosswind is about w_c/v; cos i = cos φ sin β and the earth's help is 465 m/s × cos i; the window is
   the spare change of speed over the cost of each minute (21 m/s). g = 9.8 m/s². Angles are given by exact sines and cosines (3-4-5,
   5-12-13, 30°), and other swings, densities, speeds and costs are cases.
   All techniques linked. */
//@nl
const W_r21space2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21space2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* swing: pitch and yaw swings p and y lean the engine by √(p² + y²) */
const LN_r21space2=[[Q(4,3),'four thirds of',Q(5,3)],[Q(3,4),'three quarters of',Q(5,4)],[Q(12,5),'twelve fifths of',Q(13,5)],[Q(5,12),'five twelfths of',Q(13,12)]];
nl('21·space2.lean',{cite:'the swing technique',mk:()=>{ const c=pick(LN_r21space2); return {r:c[0],rs:c[1],h:c[2]}; },
  say:(p,x,nm)=>'an engine’s pitch ram swings it by '+nm+' degrees and its yaw ram by '+p.rs+' that; for small swings the lean is the square root of the sum of their squares: give the lean in degrees',
  f:(x,p)=>qpos(x)&&qlt(x,Q(13))?R_r21space2(qm(x,p.h)):null,
  w:(x,p)=>W_r21space2(qm(x,p.h),[['the two swings are added',qm(x,qa(Q(1),p.r))],['the smaller swing is taken off the larger',qm(x,qlt(p.r,Q(1))?qa(Q(1),qn(p.r)):qa(p.r,Q(-1)))],['the larger swing alone is taken',qlt(p.r,Q(1))?x:qm(x,p.r)],['the yaw swing alone is taken',qm(x,p.r)]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(p.r)+' × '+qs(x)+')²) = '+qs(x)+' × '+qs(p.h)+' = '+r});
/* roll: two engines swung opposite ways twist the stage by twice the push times the arm */
nl('21·space2.twist',{cite:'the roll technique',mk:()=>({d:pick([Q(13,10),Q(3,2),Q(2),Q(5,4)])}),
  say:(p,x,nm)=>'two engines on opposite sides of a stage’s axis, each '+qs(p.d)+' m from it, are swung opposite ways across it, each giving a sideways push of '+nm+' kN; give the twist about the axis in kilonewton metres',
  f:(x,p)=>qpos(x)?R_r21space2(qm(qm(x,p.d),Q(2))):null,
  w:(x,p)=>W_r21space2(qm(qm(x,p.d),Q(2)),[['one engine alone is counted',qm(x,p.d)],['the distance between the engines is used as each one’s arm',qm(qm(x,p.d),Q(4))],['the arm is halved',qm(x,qd(p.d,Q(2)))],['the two pushes are added and the arm forgotten',qm(x,Q(2))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × '+qs(p.d)+' = '+r});
/* gravity-turn: gravity turns the path at g cos γ over v, in thousandths of a radian a second */
const GC_r21space2=[[Q(3,5),'3/5',Q(4,5)],[Q(4,5),'4/5',Q(3,5)],[Q(12,13),'12/13',Q(5,13)],[Q(5,13),'5/13',Q(12,13)],[Q(1,2),'1/2, a path 60° above level',null]];
nl('21·space2.turn',{cite:'the gravity-turn technique',mk:()=>{ const c=pick(GC_r21space2); return {c:c[0],cs:c[1],s:c[2]}; },
  say:(p,x,nm)=>'a rocket climbs at '+nm+' m/s on a path whose angle above level has cosine '+p.cs+'; with g = 9.8 m/s², give the rate at which gravity turns its path, in thousandths of a radian a second',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(10))?R_r21space2(qd(qm(Q(9800),p.c),x)):null,
  w:(x,p)=>W_r21space2(qd(qm(Q(9800),p.c),x),[['the cosine is left out',qd(Q(9800),x)],['the sine is used in place of the cosine',p.s?qd(qm(Q(9800),p.s),x):null],['g is multiplied by the speed, not divided',qm(qm(Q(98,10),p.c),x)],['the speed is squared, as for a pull on a circle',qd(qm(Q(9800),p.c),qm(x,x))]]),
  ln:(x,p,r)=>'1000 × g cos γ / v = 1000 × 9.8 × '+qs(p.c)+' ÷ '+qs(x)+' = '+r});
/* Max Q: the air push peaks where 2a/v = w/H, so the climb rate there is 2aH/v */
nl('21·space2.maxq',{cite:'the Max Q technique',mk:()=>({a:pick([8,10,12]),H:pick([7000,7500,8000])}),
  say:(p,x,nm)=>'a rocket at '+nm+' m/s gains speed at '+p.a+' m/s each second in air whose density falls by a factor e for every '+p.H.toLocaleString('en-US')+' m of height; give the climb rate, in m/s, at which the air push stops growing',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(50))?R_r21space2(qd(Q(2*p.a*p.H),x)):null,
  w:(x,p)=>W_r21space2(qd(Q(2*p.a*p.H),x),[['the 2 from the squared speed is forgotten',qd(Q(p.a*p.H),x)],['the speed is put on top',qd(qm(x,Q(2*p.a)),Q(p.H))],['the e-fold height is left out',qd(Q(2*p.a),x)],['the speed is squared again',qd(Q(2*p.a*p.H),qm(x,x))]]),
  ln:(x,p,r)=>'w = 2aH/v = 2 × '+p.a+' × '+p.H+' ÷ '+qs(x)+' = '+r});
/* Max Q: the air push is half the density times the speed squared, in kilopascals */
const RH_r21space2=[[Q(6,5),'1.2'],[Q(3,10),'0.3'],[Q(1,2),'0.5'],[Q(1,10),'0.1'],[Q(2,5),'0.4'],[Q(1,5),'0.2'],[Q(4,5),'0.8'],[Q(1),'1']];
nl('21·space2.push',{cite:'the Max Q technique',mk:()=>{ const r=pick(RH_r21space2); return {r:r[0],rs:r[1]}; },
  say:(p,x,nm)=>'a rocket just clearing its tower climbs at '+nm+' m/s through air of density '+p.rs+' kg a cubic metre; give the air push, half the density times the speed squared, in pascals',
  f:(x,p)=>qpos(x)?R_r21space2(qd(qm(p.r,qm(x,x)),Q(2))):null,
  w:(x,p)=>W_r21space2(qd(qm(p.r,qm(x,x)),Q(2)),[['the half is left out',qm(p.r,qm(x,x))],['the speed is not squared',qd(qm(p.r,x),Q(2))],['the half is taken of the speed before squaring',qd(qm(p.r,qm(x,x)),Q(4))],['the density is left out',qd(qm(x,x),Q(2))]]),
  ln:(x,p,r)=>'½ × '+p.rs+' × '+qs(x)+'² = '+r});
/* throttle: a crosswind w_c makes a slant of about w_c/v radians */
nl('21·space2.slant',{cite:'the throttle technique',mk:()=>({v:pick([200,250,300,400,500])}),
  say:(p,x,nm)=>'a crosswind of '+nm+' m/s blows high above the pad while a rocket climbs through it at '+p.v+' m/s with its nose along its path; give the slant to the air, in thousandths of a radian',
  f:(x,p)=>qpos(x)&&qlt(x,Q(101))?R_r21space2(qd(qm(x,Q(1000)),Q(p.v))):null,
  w:(x,p)=>W_r21space2(qd(qm(x,Q(1000)),Q(p.v)),[['the speed is put over the wind',qd(Q(1000*p.v),x)],['the wind is added to the speed below the line',qd(qm(x,Q(1000)),qa(x,Q(p.v)))],['hundredths are given for thousandths',qd(qm(x,Q(100)),Q(p.v))],['the wind is taken off the speed below the line',qlt(x,Q(p.v))?qd(qm(x,Q(1000)),qa(Q(p.v),qn(x))):null]]),
  ln:(x,p,r)=>'1000 × '+qs(x)+' ÷ '+p.v+' = '+r});
/* heading: sin β = cos i ÷ cos φ */
const LT_r21space2=[[Q(4,5),'4/5'],[Q(12,13),'12/13'],[Q(1,2),'1/2, latitude 60°'],[Q(3,5),'3/5']];
nl('21·space2.bearing',{cite:'the heading technique',mk:()=>{ const l=pick(LT_r21space2); return {c:l[0],cs:l[1]}; },
  say:(p,x,nm)=>'a launch site lies at a latitude whose cosine is '+p.cs+', and the wanted orbit’s tilt to the equator has cosine '+nm+'; by cos i = cos φ sin β, give the sine of the launch heading from north',
  f:(x,p)=>qpos(x)&&qlt(x,p.c)?R_r21space2(qd(x,p.c)):null,
  w:(x,p)=>W_r21space2(qd(x,p.c),[['the two cosines are multiplied',qm(x,p.c)],['the latitude’s cosine is put on top',qd(p.c,x)],['the tilt’s cosine is taken as the heading’s sine',x],['the cosines are taken away',qa(p.c,qn(x))]]),
  ln:(x,p,r)=>'sin β = cos i ÷ cos φ = '+qs(x)+' ÷ '+qs(p.c)+' = '+r});
/* window: minutes either side of the plane's passing = spare change of speed ÷ cost of each minute */
nl('21·space2.window',{cite:'the window technique',mk:()=>({c:pick([15,20,25,30])}),
  say:(p,x,nm)=>'a launcher has '+nm+' m/s of spare change of speed, and each minute away from the moment its site passes through the orbit’s plane costs '+p.c+' m/s to turn the plane back; give how many minutes either side of that moment it may still lift off',
  f:(x,p)=>qpos(x)?R_r21space2(qd(x,Q(p.c))):null,
  w:(x,p)=>W_r21space2(qd(x,Q(p.c)),[['the spare is shared over both sides of the moment',qd(x,Q(2*p.c))],['the spare is multiplied by the cost',qm(x,Q(p.c))],['the cost is divided by the spare',qd(Q(p.c),x)],['the window is given in seconds',qd(qm(x,Q(60)),Q(p.c))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+r});
sd('21·space2.counts','21·space2','swings, pushes, speeds and cosines',()=>pick([pick([3,4,6,8,Q(3,2),Q(5,2),9,16,2]),pick([10,20,25,30,40,50]),pick([98,196,245,392,490,980,100,200,300]),pick([Q(3,5),Q(2,5),Q(1,2),Q(5,13),Q(3,13)]),pick([100,150,200,300,400])]));
sd('21·space2.tilts','21·space2','cosines of orbit tilts',()=>pick([Q(3,5),Q(2,5),Q(1,2),Q(5,13),Q(3,13),Q(1,3),Q(1,4),Q(3,10)]));
//@st
const F_r21space2=a=>a.p/a.q, sub_r21space2=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21space2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21space2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* swing: kilonewtons of an engine's push to kilonewtons sideways, the push times the swing in radians */
const SW_r21space2=[[Q(1,20),'1/20'],[Q(1,25),'1/25'],[Q(1,10),'1/10'],[Q(3,50),'3/50']];
T('21·space2.side','21·space2','kilonewtons','kilonewtons','the swing technique',
  q=>{ if(F_r21space2(q.v)>10000) return null; const s=pk(SW_r21space2.filter(a=>OK_r21space2(qm(q.v,a[0])))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the push of an engine swung on its gimbal by '+p.ss+' of a radian; for a small swing the sideways part is close to the push times the swing in radians: find the sideways push in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21space2(qm(x,p.s),[[x,'the whole push is taken as sideways'],[qm(x,qd(qm(p.s,p.s),Q(2))),'the push lost along the axis, about half the swing squared, is given'],[qm(x,qd(p.s,Q(2))),'the swing is halved'],[qd(x,p.s),'the push is divided by the swing']]));
/* climb-cost: seconds of climbing to metres a second lost to gravity, g sin γ times the time */
const SN_r21space2=[[Q(1),'straight up',null],[Q(1,2),'30° above level',null],[Q(4,5),'at an angle whose sine is 4/5',Q(3,5)],[Q(3,5),'at an angle whose sine is 3/5',Q(4,5)],[Q(5,13),'at an angle whose sine is 5/13',Q(12,13)]];
T('21·space2.loss','21·space2','seconds','metres a second','the climb-cost technique',
  q=>{ if(F_r21space2(q.v)>600) return null; const s=pk(SN_r21space2.filter(a=>OK_r21space2(qm(q.v,qm(Q(49,5),a[0]))))); return s?{s:s[0],ss:s[1],c:s[2]}:null; },
  p=>'that is how long a rocket climbs on a path '+p.ss+'; the gravity loss is g sin γ times the time, with g = 9.8 m/s²: find the speed lost to gravity in metres a second',
  (p,x)=>qm(x,qm(Q(49,5),p.s)),
  (p,x)=>V_r21space2(qm(x,qm(Q(49,5),p.s)),[[qm(x,Q(49,5)),'the sine is left out, as if the climb were straight up'],[p.c?qm(x,qm(Q(49,5),p.c)):null,'the cosine is used in place of the sine'],[qm(x,qm(Q(49,10),p.s)),'half of g is taken'],[qm(x,qm(Q(98),p.s)),'g is taken as 98']]));
/* heading: metres a second of the ground at the equator to metres a second of the earth's help, times cos i */
const CI_r21space2=[[Q(4,5),'4/5',Q(3,5)],[Q(3,5),'3/5',Q(4,5)],[Q(1,2),'1/2, a tilt of 60°',null],[Q(12,13),'12/13',Q(5,13)],[Q(5,13),'5/13',Q(12,13)]];
T('21·space2.help','21·space2','metres a second','metres a second','the heading technique',
  q=>{ if(F_r21space2(q.v)>2000) return null; const k=pk(CI_r21space2.filter(a=>OK_r21space2(qm(q.v,a[0])))); return k?{c:k[0],cs:k[1],s:k[2]}:null; },
  p=>'that is how fast the ground moves east at the equator as the earth turns; an orbit whose tilt to the equator has cosine '+p.cs+' gets the earth’s help of that speed times cos i, from any site: find the help in metres a second',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r21space2(qm(x,p.c),[[x,'the full speed is taken whatever the tilt, as if due east'],[p.s?qm(x,p.s):null,'the sine of the tilt is used'],[qd(x,p.c),'the speed is divided by the cosine'],[qm(x,qm(p.c,p.c)),'the cosine is used twice']]));
//@src
S('21·space2.s_engine','21·space2','kilonewtons','an engine’s push',()=>{ const n=pk([500,600,800,845,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine’s push off a test stand at '+AT()+': '+n+' kN.'}; });
S('21·space2.s_climb','21·space2','seconds','a stretch of the climb',()=>{ const n=pk([10,20,25,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' marks a stretch of a launcher’s climb on a planning run at '+AT()+': '+n+' seconds.'}; });
S('21·space2.s_speed','21·space2','metres a second','a rocket’s speed',()=>{ const n=pk([100,200,300,400,465,500]), w=pk(WHO); return {v:Q(n),story:w+' reads a speed off a planning run at '+AT()+': '+n+' m/s.'}; });
