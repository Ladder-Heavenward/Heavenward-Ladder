/* 13·inde5 How Long Does a Machine Tool Take to Cut a Part? (industrial engineering, rung 13). Techniques: spindle-speed, cycle-time,
   removal, drilling, milling. Numbers only from the page: 200 m a minute on a 50 mm shaft, 1273 turns, 3183 at 20 mm; feed 0.25 mm a
   turn, 318 mm a minute, a 200 mm pass, finishing at 0.1 mm; a 2 mm depth, 100 000 mm³ a minute, 2.5 J a mm³ for steel, a fifth lost
   in the drive; a 10 mm drill at 25 m a minute and 0.2 mm a turn, torque = cutting energy × width² × feed ÷ 8, four times for twice
   the width; a cutter of 6 inserts at 0.15 mm a tooth and 796 turns, 716 mm a minute, a 380 mm pass. Other feeds, depths, widths and
   cutters are cases. Units: turns a minute, metres a minute, seconds, watts, millimetres, newton metres of turning push, all of the live
   web, and one new unit: cubic centimetres a minute (no unit of the web is a volume removed each minute; the power station and the
   walk back lead out of it).
   Spindle-speed: N = v ÷ (πD) has π in it, so it is linked only as the ratio of turns for two widths, where π cancels. */
//@nl
/* spindle-speed: at a held cutting speed the turns go as one over the width under the edge */
nl('13·inde5.turns',{cite:'the spindle-speed technique',mk:()=>pick([{a:50,b:20},{a:50,b:25},{a:80,b:40},{a:40,b:10},{a:30,b:20},{a:60,b:40}]),
  say:(p,x,nm)=>'a lathe holds the cutting speed steady while facing a bar; at '+p.a+' mm across the part turns '+nm+' times a minute: give its turns a minute at '+p.b+' mm across',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>[['the widths are put the wrong way up, so the narrower part turns slower',qm(x,Q(p.b,p.a))],['the turns are kept the same for every width',x],['the widths are squared',qm(x,Q(p.a*p.a,p.b*p.b))]],
  ln:(x,p,r)=>qs(x)+' × '+p.a+' ÷ '+p.b+' = '+r});
/* drilling: the torque goes as the width squared and does not change with the turns */
nl('13·inde5.drill',{cite:'the drilling technique',mk:()=>pick([{k:Q(2),t:'twice'},{k:Q(3),t:'three times'},{k:Q(3,2),t:'one and a half times'}]),
  say:(p,x,nm)=>'a drill needs '+nm+' N m of torque in a steel; a drill '+p.t+' as wide, at the same feed a turn, runs at fewer turns to keep its rim speed: give the torque it needs, in N m',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>[['the torque is taken to grow as the width',qm(x,p.k)],['the fewer turns are taken to cut the torque back to what it was',x],['the width is cubed',qm(x,qm(p.k,qm(p.k,p.k)))]],
  ln:(x,p,r)=>'torque goes as width²: '+qs(x)+' × '+qs(qm(p.k,p.k))+' = '+r});
sd('13·inde5.counts','13·inde5','turns a minute and torques',()=>pick([pick([300,400,500,600,800]),pick([2,4,6,8,10])]));
//@st
const SI_r13inde5=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13inde5=(v,u)=>u?SI_r13inde5(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13inde5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13inde5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r13inde5=[0,-9,3], W_r13inde5=[0,-9,9], S_r13inde5=[0,-9,0];
SING['cubic centimetres a minute']='cubic centimetre a minute';
/* cycle-time: the spindle's turns to the feed rate, feed a turn × turns, millimetres to metres */
T('13·inde5.feed','13·inde5','turns a minute','metres a minute','the cycle-time technique',
  q=>{ const f=pk([Q(1,4),Q(1,10),Q(1,5),Q(3,20)].filter(f=>qf(q.v)<=5000&&OK_r13inde5(qd(qm(q.v,f),Q(1000)),M_r13inde5))); return f?{f}:null; },
  p=>'that is how fast a lathe’s spindle turns, and its tip moves along the part '+qf(p.f)+' mm each turn; the feed rate is the feed times the turns: find it, in metres a minute',
  (p,x)=>qd(qm(x,p.f),Q(1000)),
  (p,x)=>V3_r13inde5(qd(qm(x,p.f),Q(1000)),[[qm(x,p.f),'the millimetres are read as metres'],[qd(qm(x,p.f),Q(60000)),'the feed rate is given a second'],[qd(x,qm(p.f,Q(1000))),'the turns are divided by the feed']],M_r13inde5));
/* cycle-time: a pass's length to its seconds at a feed rate of F mm a minute */
T('13·inde5.pass','13·inde5','millimetres','seconds','the cycle-time technique',
  q=>{ const F=pk([150,300,600,720].filter(F=>qf(q.v)>=20&&qf(q.v)<=1000&&OK_r13inde5(qm(q.v,Q(60,F)),S_r13inde5))); return F?{F}:null; },
  p=>'that is the length of one pass of a cutting tool along a part, at a feed rate of '+p.F+' mm a minute; a pass takes its length over the feed rate: find its time, in seconds',
  (p,x)=>qm(x,Q(60,p.F)),
  (p,x)=>V3_r13inde5(qm(x,Q(60,p.F)),[[qd(x,Q(p.F)),'the minutes are given as seconds'],[qd(Q(60*p.F),x),'the feed rate is put over the length'],[qm(x,Q(30,p.F)),'the length is halved, as if one pass took off both sides']],S_r13inde5));
/* removal: the cutting speed to the volume removed each minute, speed × feed × depth */
T('13·inde5.removal','13·inde5','metres a minute','cubic centimetres a minute','the removal technique',
  q=>{ const c=pk([[Q(1,4),2],[Q(1,5),3],[Q(1,10),1],[Q(1,4),3]].filter(([f,d])=>qf(q.v)<=2000&&OK_r13inde5(qm(q.v,qm(f,Q(d)))))); return c?{f:c[0],d:c[1]}:null; },
  p=>'that is the cutting speed, the speed of the metal past a lathe’s edge, which takes a feed of '+qf(p.f)+' mm a turn and a depth of '+p.d+' mm; the uncut metal ahead of the edge is the feed by the depth, and it meets the edge at the cutting speed: find the volume removed each minute, in cubic centimetres',
  (p,x)=>qm(x,qm(p.f,Q(p.d))),
  (p,x)=>V3_r13inde5(qm(x,qm(p.f,Q(p.d))),[[qm(x,p.f),'the depth is forgotten'],[qm(x,qm(p.f,Q(p.d,60))),'the volume is given a second'],[qm(x,qm(p.f,Q(2*p.d))),'the depth is taken off the width, so counted twice']]));
/* removal: the volume removed each minute to the power at the edge, 2.5 J a cubic millimetre of steel */
T('13·inde5.power','13·inde5','cubic centimetres a minute','watts','the removal technique',
  q=>OK_r13inde5(qm(q.v,Q(125,3)),W_r13inde5)&&qf(q.v)<=2000?{}:null,
  ()=>'that is the steel a cut removes each minute; shearing steel into chips takes about 2.5 joules for each cubic millimetre, and the power is that energy each second: find the power at the edge, in watts',
  (p,x)=>qm(x,Q(125,3)),
  (p,x)=>V3_r13inde5(qm(x,Q(125,3)),[[qm(x,Q(2500)),'the minute is not turned to seconds'],[qm(x,Q(1,24)),'the cubic centimetres are not turned to cubic millimetres'],[qm(x,Q(100,3)),'a fifth is taken off for the drive, though that is the motor’s loss, not the edge’s']],W_r13inde5));
/* drilling: a drill's width to its torque, 2.5 J a mm³ × width² × feed ÷ 8, whatever the turns */
T('13·inde5.torque','13·inde5','millimetres','newton metres of turning push','the drilling technique',
  (q,c)=>{ const f=pk([Q(1,5),Q(1,10),Q(1,4),Q(2,5),Q(1,2)].filter(f=>qf(q.v)<=60&&qf(q.v)>=2&&OK_r13inde5(qm(qm(q.v,q.v),qm(f,Q(5,16)))))); return f?{f}:null; },
  p=>'that is the width of a twist drill cutting steel at a feed of '+qf(p.f)+' mm a turn; with about 2.5 joules for each cubic millimetre, its torque is the cutting energy times the width squared times the feed, over eight, whatever the turns: find it, in newton metres',
  (p,x)=>qm(qm(x,x),qm(p.f,Q(5,16))),
  (p,x)=>V3_r13inde5(qm(qm(x,x),qm(p.f,Q(5,16))),[[qm(x,qm(p.f,Q(5,16))),'the width is not squared'],[qm(qm(x,x),qm(p.f,Q(5,64))),'the radius is squared, not the width'],[qm(qm(x,x),qm(p.f,Q(5,2))),'the eight is forgotten']]));
/* milling: the cutter's turns to the table feed, feed a tooth × teeth × turns */
T('13·inde5.table','13·inde5','turns a minute','metres a minute','the milling technique',
  q=>{ const c=pk([[Q(3,20),6],[Q(1,10),4],[Q(1,5),6],[Q(1,10),8]].filter(([f,z])=>qf(q.v)<=5000&&OK_r13inde5(qd(qm(q.v,qm(f,Q(z))),Q(1000)),M_r13inde5))); return c?{f:c[0],z:c[1]}:null; },
  p=>'that is how fast a face-milling cutter turns; it has '+p.z+' inserts round its edge and the table advances '+qf(p.f)+' mm while each one passes: find the table feed, in metres a minute',
  (p,x)=>qd(qm(x,qm(p.f,Q(p.z))),Q(1000)),
  (p,x)=>V3_r13inde5(qd(qm(x,qm(p.f,Q(p.z))),Q(1000)),[[qd(qm(x,p.f),Q(1000)),'the teeth are forgotten, as if the cutter had one'],[qm(x,qm(p.f,Q(p.z))),'the millimetres are read as metres'],[qd(qm(x,qm(p.f,Q(p.z))),Q(60000)),'the table feed is given a second']],M_r13inde5));
//@src
S('13·inde5.s_speed','13·inde5','metres a minute','a cutting speed off a sheet',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' reads from a tool maker’s sheet at '+AT()+' that a carbide tip may meet steel at '+n+' metres a minute.'}; });
S('13·inde5.s_chips','13·inde5','cubic centimetres a minute','chips off a roughing cut',()=>{ const n=pk([24,48,60,96,120]), w=pk(WHO); return {v:Q(n),story:w+' measures the chips off a roughing cut in steel at '+AT()+' and finds the cut removes '+n+' cubic centimetres a minute.'}; });
S('13·inde5.s_drill','13·inde5','millimetres','a twist drill',()=>{ const n=pk([4,6,8,10,12,16]), w=pk(WHO); return {v:Q(n),story:w+' picks a twist drill for steel brackets at '+AT()+': it is '+n+' millimetres across.'}; });
