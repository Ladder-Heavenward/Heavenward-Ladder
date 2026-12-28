/* 13·inde How Do Machines Drive Screws, Weld Plastic and Lay Glue? (industrial engineering, rung 13). Techniques: seating, clamp,
   rivet-curve, shake-weld, bead, fill. Numbers only from the page: torque 0.21 to 0.22 N m over 20 degrees, 2.2 to 6.2 over 8; a joint of
   150 000 N a millimetre, pitch 1 mm, 24 degrees for 10 000 N; torque 0.2 × width × clamp, a 6 mm screw; rivet pull 1500 N at 1 mm,
   2300 at 3, 4000 at 3.5; a full swing of 0.03 mm at 20 000 a second, 1.2 m/s, 1200 W, 1000 N, 480 J in 0.4 s; a bead 6 by 10 mm,
   30 mm², 150 and 50 mm/s; filler with c = 64 at a 0.05 mm gap, in step with the gap, an 8 mm socket in 0.5 s. Other stiffnesses,
   widths, swings, beads and gaps are cases. Units: degrees of angle, newtons, newton metres of turning push, watts, joules, metres a
   second, cubic centimetres a second, millimetres, seconds, all of the live web; no new unit.
   The rivet window (is the break inside it?) gives yes or no, not an amount: the rivet-curve link reads the slope of a stretch only. */
//@nl
/* seating: the chord slope of torque against turn over the last few degrees */
nl('13·inde.slope',{cite:'the seating technique',mk:()=>({d:pick([4,5,8,10,20])}),
  say:(p,x,nm)=>'a fastening station logs a screw’s torque rising by '+nm+' N m over its last '+p.d+' degrees of turn; give the chord slope of torque against turn, in N m a degree',
  f:(x,p)=>qpos(x)?qd(x,Q(p.d)):null,
  w:(x,p)=>[['the slope is taken as run over rise',qd(Q(p.d),x)],['the rise is multiplied by the run',qm(x,Q(p.d))],['the rise alone is given as the slope',x]],
  ln:(x,p,r)=>'chord slope = rise ÷ run = '+qs(x)+' ÷ '+p.d+' = '+r});
/* rivet-curve: the slope of one stretch of a rivet tool's pull against stroke, in kN a millimetre */
nl('13·inde.rivet',{cite:'the rivet-curve technique',mk:()=>pick([{a:Q(3,2),s1:Q(1),s2:Q(3),t:'the sleeve swelling'},{a:Q(23,10),s1:Q(3),s2:Q(7,2),t:'the sheets drawn tight'}]),
  say:(p,x,nm)=>'a blind-rivet tool’s pull is '+(p.a.p/p.a.q)+' kN at '+(p.s1.p/p.s1.q)+' mm of stroke and '+nm+' kN at '+(p.s2.p/p.s2.q)+' mm, one stretch of its curve ('+p.t+'); give that stretch’s slope, in kN a millimetre',
  f:(x,p)=>qpos(x)&&qlt(p.a,x)&&qlt(x,Q(9))?qd(qsub(x,p.a),qsub(p.s2,p.s1)):null,
  w:(x,p)=>[['the pull at the end is put over the stroke at the end, as if the curve started at nothing',qd(x,p.s2)],['the stroke is forgotten: the rise alone is given',qsub(x,p.a)],['the slope is taken as run over rise',qd(qsub(p.s2,p.s1),qsub(x,p.a))]],
  ln:(x,p,r)=>'('+qs(x)+' − '+(p.a.p/p.a.q)+') ÷ ('+(p.s2.p/p.s2.q)+' − '+(p.s1.p/p.s1.q)+') = '+r});
sd('13·inde.reads','13·inde','torque rises and pulls, in N m and kN',()=>pick([Q(4),Q(2),Q(5),Q(3),Q(4),Q(26,5),Q(5,2),Q(6),Q(8)]));
//@st
const SI_r13inde=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13inde=(v,u)=>u?SI_r13inde(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13inde=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13inde(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r13inde=[0,-6,9], J_r13inde=[0,-9,9], S_r13inde=[0,-9,0];
/* clamp: degrees of angle past seating to newtons of clamp, stiffness × pitch ÷ 360 a degree */
T('13·inde.clamp','13·inde','degrees of angle','newtons','the clamp technique',
  q=>{ const c=pk([[150000,Q(1),'screw and cover together'],[150000,Q(3,2),'screw and cover together'],[60000,Q(1),'a soft gasket between']].filter(([k,t])=>qf(q.v)<=360&&OK_r13inde(qm(q.v,qd(qm(Q(k),t),Q(360))),N_r13inde))); return c?{k:c[0],t:c[1],g:c[2]}:null; },
  p=>'that is how far a screw is turned past seating; each degree moves it a 360th of its '+qf(p.t)+' mm pitch, and the joint, '+p.g+', gives '+p.k.toLocaleString('en-US')+' newtons for each millimetre: find the clamp, in newtons',
  (p,x)=>qm(x,qd(qm(Q(p.k),p.t),Q(360))),
  (p,x)=>V3_r13inde(qm(x,qd(qm(Q(p.k),p.t),Q(360))),[[qm(x,qm(Q(p.k),p.t)),'each degree is taken as a whole turn'],[qm(qa(x,Q(3600)),qd(qm(Q(p.k),p.t),Q(360))),'the ten turns of run-down are counted as well as the angle past seating'],[qm(x,qd(qm(Q(p.k),p.t),Q(360000))),'the pitch is put in metres against a stiffness a millimetre']],N_r13inde));
/* clamp: newtons of clamp to the torque the station checks, about 0.2 × the screw's width in metres × the clamp */
T('13·inde.torque','13·inde','newtons','newton metres of turning push','the clamp technique',
  q=>{ const w=pk([5,6,8,10].filter(w=>OK_r13inde(qm(q.v,Q(w,5000)))&&qf(q.v)*w/5000<=500)); return w?{w}:null; },
  p=>'that is the clamp a screw '+p.w+' mm across is to give, and the torque on it is about 0.2 times its width in metres times the clamp, a number that trusts the rubbing in the thread: find the torque the station checks it by, in newton metres',
  (p,x)=>qm(x,Q(p.w,5000)),
  (p,x)=>V3_r13inde(qm(x,Q(p.w,5000)),[[qm(x,Q(p.w,5)),'the width is left in millimetres'],[qm(x,Q(p.w,1000)),'the rubbing number 0.2 is left out'],[qm(x,Q(p.w,10000)),'the width is halved, as if it were the radius']]));
/* shake-weld: the welder's power to the joint's heat, held for the weld time */
T('13·inde.weld','13·inde','watts','joules','the shake-weld technique',
  q=>{ const t=pk([Q(2,5),Q(1,2),Q(1,5),Q(3,10),Q(1)].filter(t=>qf(q.v)<=6000&&OK_r13inde(qm(q.v,t),J_r13inde))); return t?{t}:null; },
  p=>'that is the power an ultrasonic welder puts into a joint, push times the face’s speed, and it is held for a weld time of '+qf(p.t)+' seconds: find the joint’s heat, in joules',
  (p,x)=>qm(x,p.t),
  (p,x)=>V3_r13inde(qm(x,p.t),[[qd(x,p.t),'the power is divided by the time'],[x,'the power is taken as the heat'],[qa(x,p.t),'the time is added to the power']],J_r13inde));
/* shake-weld: the power to the push between horn and part, power over the face's average speed, twice the full swing times the cycles */
T('13·inde.push','13·inde','watts','newtons','the shake-weld technique',
  q=>{ const c=pk([[Q(3,100),20000],[Q(1,50),20000],[Q(1,20),15000],[Q(1,25),20000]].filter(([s,f])=>qf(q.v)<=6000&&OK_r13inde(qd(q.v,qm(Q(2*f),qd(s,Q(1000)))),N_r13inde))); return c?{s:c[0],f:c[1]}:null; },
  p=>'that is the power of an ultrasonic welder whose horn face swings '+qf(p.s)+' mm across in full, '+p.f.toLocaleString('en-US')+' times a second; each cycle the face goes across and back, so its average speed is twice the full swing times the cycles: find the push between horn and part, power over speed, in newtons',
  (p,x)=>qd(x,qm(Q(2*p.f),qd(p.s,Q(1000)))),
  (p,x)=>{ const v=qm(Q(2*p.f),qd(p.s,Q(1000))); return V3_r13inde(qd(x,v),[[qd(x,qd(v,Q(2))),'the face is taken to go across once a cycle, not across and back'],[qm(x,v),'the power is multiplied by the speed'],[qd(x,qm(v,Q(1000))),'the speed is left in millimetres a second']],N_r13inde); });
/* bead: the travel speed to the flow a triangular bead needs, its section times the speed */
T('13·inde.bead','13·inde','metres a second','cubic centimetres a second','the bead technique',
  q=>{ const c=pk([[6,10],[4,6],[8,10],[5,8],[6,8]].filter(([b,h])=>qf(q.v)<=5&&OK_r13inde(qm(q.v,Q(b*h,2))))); return c?{b:c[0],h:c[1]}:null; },
  p=>'that is the speed at which a robot carries glass past a glue nozzle cut to lay a triangular bead '+p.b+' mm wide and '+p.h+' mm tall; the glue on each millimetre of edge is the flow over the speed, so the flow must be the section times the speed: find the flow, in cubic centimetres a second',
  (p,x)=>qm(x,Q(p.b*p.h,2)),
  (p,x)=>V3_r13inde(qm(x,Q(p.b*p.h,2)),[[qm(x,Q(p.b*p.h)),'the half is forgotten, as if the bead were a rectangle'],[qd(x,Q(p.b*p.h,2)),'the speed is divided by the section'],[qd(Q(p.b*p.h,2),x),'the section is divided by the speed, as if it were the flow']]));
/* fill: a socket's depth to the seconds filler takes to fill it, L² = 2ct, c = 64 at a 0.05 mm gap and in step with the gap */
T('13·inde.fill','13·inde','millimetres','seconds','the fill technique',
  (q,c)=>{ const g=pk([[Q(1,20),64],[Q(1,40),32],[Q(1,10),128]].filter(([g,k])=>qf(q.v)<=20&&OK_r13inde(qd(qm(q.v,q.v),Q(2*k)),S_r13inde))); return g?{g:g[0],k:g[1]}:null; },
  p=>'that is the depth of a socket that molten filler must run into, through a gap of '+qf(p.g)+' mm; the length filled squared grows as 2ct, with c = '+p.k+' square millimetres a second at this gap: find the time to fill it, in seconds',
  (p,x)=>qd(qm(x,x),Q(2*p.k)),
  (p,x)=>V3_r13inde(qd(qm(x,x),Q(2*p.k)),[[qd(x,Q(2*p.k)),'the length is not squared'],[qd(qm(x,x),Q(p.k)),'the 2 in 2ct is forgotten'],[qd(qm(x,x),Q(2*4096/p.k)),'a narrower gap is taken to fill faster'],[qm(qm(x,x),Q(2*p.k)),'the length squared is multiplied by 2c']],S_r13inde));
//@src
S('13·inde.s_angle','13·inde','degrees of angle','a screw past seating',()=>{ const n=pk([12,18,24,30,36,48]), w=pk(WHO); return {v:Q(n),story:w+' sets a fastening spindle at '+AT()+' to stop each screw '+n+' degrees past seating.'}; });
S('13·inde.s_weld','13·inde','watts','an ultrasonic welder',()=>{ const n=pk([600,800,1200,1500,2400]), w=pk(WHO); return {v:Q(n),story:w+' reads an ultrasonic welder’s display at '+AT()+': it is putting '+n.toLocaleString('en-US')+' watts into a lid.'}; });
