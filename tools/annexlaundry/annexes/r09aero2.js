/* 9·aero2 How Do the Controls Move the Plane? (aircraft, rung 9). Techniques: three-strip, arm, wrong-way-yaw, trim-tab, cable-loop,
   bellcrank. Numbers only from the page: tail 400 N more push at 4.5 m behind the balance point; extra drag 60 N at 4 m from the yaw
   line, answered by the yaw strip 4.5 m back; air's push 150 N at 0.12 m behind the hinge, tab 0.5 m behind it; cable line 250 N at
   minus 10 degrees and 330 N at 30 degrees (made up on the page), 2 N each degree; bellcrank arms 6 cm in and 9 cm out (the 4 and
   10 cm and 5 and 8 cm cranks are made-up cases, said as such).
   No link: the three-strip technique names which strip turns the aircraft about which line, with no amount to work on. The bellcrank's
   force (input force times input arm over output arm) is the same ratio turned over as its travel, so it rides as a slip of the
   travel link, not a second link. */
//@st
const V3_r09aero2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* arm: newtons of change of lift to newton metres of turning, times the strip's arm */
T('9·aero2.turn','9·aero2','newtons','newton metres of turning push','the arm technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(9,2),'the flat tail, whose strip sits 4.5 m behind the aircraft’s balance point'],[Q(4),'a wing, whose roll strip sits 4 m out from the roll line']].filter(c=>{ const v=qm(q.v,c[0]); return nice(v)&&qf(v)<=60000; })); return c?{a:c[0],d:c[1]}:null; },
  p=>'that is the change of lift a hinged strip makes on '+p.d+'; a strip turns the aircraft with its change of lift times its arm: find the turning in newton metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V3_r09aero2(qm(x,p.a),[[qd(x,p.a),'the change of lift is divided by the arm, not multiplied'],[qa(x,p.a),'the arm is added to the change of lift'],[x,'the change of lift is taken as the turning, the arm left out'],[qm(x,qm(p.a,p.a)),'the arm is counted twice']]));
/* wrong-way-yaw: newtons of extra drag 4 m out to newtons of push at the yaw strip 4.5 m back */
T('9·aero2.yaw','9·aero2','newtons','newtons','the wrong-way-yaw technique',
  q=>{ if(!(q.v.p>0)) return null; const v=qm(q.v,Q(8,9)); return nice(v)&&qf(v)<=60000?{}:null; },
  ()=>'that is how much more one wing drags than the other as the aircraft rolls, 4 m out from the yaw line; the yaw strip, 4.5 m behind the balance point, must turn the nose back as hard as that drag times its arm: find the push the yaw strip must make in newtons',
  (p,x)=>qm(x,Q(8,9)),
  (p,x)=>V3_r09aero2(qm(x,Q(8,9)),[[qm(x,Q(9,8)),'the two arms are set the wrong way up'],[x,'the drag is taken as the push needed, the arms left out'],[qm(x,Q(4)),'the drag times its arm is given, not shared over the yaw strip’s arm'],[qm(x,Q(9,2)),'the drag is multiplied by the yaw strip’s arm']]));
/* trim-tab: newton metres of the air turning a strip back about its hinge to newtons of push at the tab */
T('9·aero2.tab','9·aero2','newton metres of turning push','newtons','the trim-tab technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const v=qm(q.v,Q(2)); return nice(v)?{}:null; },
  ()=>'that is how hard the air turns a control strip back about its hinge; a trim tab hinged to the strip’s back, 0.5 m behind the hinge and tilted the other way, must turn it as hard: find the push the tab must make in newtons',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r09aero2(qm(x,Q(2)),[[qd(x,Q(2)),'the turning is multiplied by the tab’s arm, not divided'],[x,'the turning is taken as the push, the arm left out'],[qd(x,Q(3,25)),'the arm of the air’s push, 0.12 m, is used, not the tab’s']]));
/* cable-loop: degrees in the hangar to newtons of cable tension, on the maker's straight line */
T('9·aero2.cable','9·aero2','degrees','newtons','the cable-loop technique',
  (q,c)=>q.v.p>0&&q.v.q<=2&&qf(q.v)<=40?{}:null,
  ()=>'that is the hangar’s temperature in degrees Celsius when a control cable loop is set; the maker’s straight line gives 250 N at minus 10 degrees and 330 N at 30 degrees, so the tension climbs 2 N each degree: find the tension to set in newtons',
  (p,x)=>qa(Q(250),qm(Q(2),qa(x,Q(10)))),
  (p,x)=>V3_r09aero2(qa(Q(250),qm(Q(2),qa(x,Q(10)))),[[qa(Q(250),qm(Q(2),x)),'the step is counted from 0 degrees, not from minus 10'],[Q(250),'one tension is set all year, the one for minus 10 degrees'],[qa(Q(250),qm(Q(80),qa(x,Q(10)))),'the whole rise between the two points, 80 N, is taken as the step for each degree']]));
/* bellcrank: centimetres of travel in to centimetres of travel out, times the output arm over the input arm */
T('9·aero2.crank','9·aero2','centimetres','centimetres','the bellcrank technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const c=pk([[6,9,''],[4,10,' (a made-up crank)'],[5,8,' (a made-up crank)']].filter(([a,b])=>nice(qm(q.v,Q(b,a))))); return c?{a:c[0],b:c[1],m:c[2]}:null; },
  p=>'that is how far a push rod moves a bellcrank’s input arm, '+p.a+' cm from its pivot; the output arm is '+p.b+' cm'+p.m+', and each end moves in proportion to its arm: find how far the output end moves in centimetres',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V3_r09aero2(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the arms are turned over, as the force is'],[x,'the output end is taken to move as far as the input'],[qa(x,Q(p.b-p.a)),'the difference of the arms is added to the travel']]));
//@src
S('9·aero2.s_lift','9·aero2','newtons','a strip’s change of lift',()=>{ const n=pk([200,300,400,450,600,900]), w=pk(WHO); return {v:Q(n),story:w+' reads off a wind-tunnel test at '+AT()+' that a tilted strip changes its surface’s lift by '+n+' newtons.'}; });
S('9·aero2.s_hangar','9·aero2','degrees','a hangar’s temperature',()=>{ const n=pk([5,10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' rigs the control cables of a small aircraft in a hangar at '+AT()+', where the thermometer reads '+n+' degrees Celsius.'}; });
