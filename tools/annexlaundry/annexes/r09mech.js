/* 9·mech How Does a Small Force Lift a Car? (mechanical engineering, rung 9). Techniques: shared-pressure, brake-chain, bubble,
   fixed-volume, cylinder, drawdown.
   Numbers only from the page: a 2 cm² piston and a 40 cm² ram, 1 N/cm² = 10 kPa; a pedal 28 cm and 7 cm from its pivot, a servo
   adding twice as much again, master 4 cm² and wheel piston 20 cm², grip share 0.4 on two faces, 0.12 m from the axle; open air 101
   kPa; a gear pump of 4 cm³ a turn, 5% slip; a cylinder of 50 cm² with a 35 cm² ring; 1500 N/cm²; a 100 L tank, pressures counted in
   full. Other pistons, pedals, shares, radii, pumps, cylinders and tank pressures are made-up cases.
   No new units. All techniques linked. */
//@st
const F_r09mech=a=>a.p/a.q, qsub_r09mech=(a,b)=>qa(a,qn(b));
const V_r09mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09mech(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shared-pressure: newtons on a small piston of a cm² to the pressure in the oil, in kilopascals (1 N/cm² = 10 kPa) */
T('9·mech.press','9·mech','newtons','kilopascals','the shared-pressure technique',
  q=>{ const a=pk([1,2,4,5].filter(a=>{ const v=qm(q.v,Q(10,a)); return nice(v)&&F_r09mech(v)<=50000; })); return a?{a}:null; },
  p=>'that is the push on a small piston '+p.a+' square centimetre'+(p.a===1?'':'s')+' across, shut in with oil; the pressure is the push over the area, and one newton on each square centimetre is 10 kilopascals: find the pressure in the oil in kilopascals',
  (p,x)=>qm(x,Q(10,p.a)),
  (p,x)=>V_r09mech(qm(x,Q(10,p.a)),[[qd(x,Q(p.a)),'the pressure is left in newtons a square centimetre'],[qm(x,Q(10*p.a)),'the push is multiplied by the area'],[qm(x,Q(10)),'the area is left out'],[qm(x,Q(100,p.a)),'a newton on a square centimetre is taken as 100 kilopascals']]));
/* shared-pressure: the pressure in the oil to the force on a ram of A cm² */
T('9·mech.ram','9·mech','kilopascals','newtons','the shared-pressure technique',
  q=>{ const A=pk([20,35,40,50,100].filter(A=>{ const v=qm(q.v,Q(A,10)); return nice(v)&&F_r09mech(v)<=90000; })); return A?{A}:null; },
  p=>'that is the pressure in oil shut in against a ram '+p.A+' square centimetres across; 10 kilopascals is one newton on each square centimetre, and the force is the pressure times the area: find the force on the ram in newtons',
  (p,x)=>qm(x,Q(p.A,10)),
  (p,x)=>V_r09mech(qm(x,Q(p.A,10)),[[qm(x,Q(p.A)),'kilopascals are taken as newtons a square centimetre'],[qd(x,Q(10*p.A)),'the pressure is divided by the area'],[qd(x,Q(10)),'the area is left out'],[qm(x,Q(p.A,100)),'10 kilopascals are taken as a tenth of a newton a square centimetre']]));
/* shared-pressure: the small piston's stroke to the ram's lift, the volume shared, a ÷ A */
T('9·mech.stroke','9·mech','centimetres','centimetres','the shared-pressure technique',
  q=>{ const c=pk([[2,40],[4,20],[5,50],[2,50],[1,20],[3,30]].filter(([a,A])=>nice(qm(q.v,Q(a,A)))&&F_r09mech(q.v)<=200)); return c?{a:c[0],A:c[1]}:null; },
  p=>'that is the stroke of a small piston '+p.a+' square centimetre'+(p.a===1?'':'s')+' across pushing oil, which does not shrink, under a ram of '+p.A+' square centimetres; the volume it pushes out is the volume added under the ram: find the ram’s lift in centimetres',
  (p,x)=>qm(x,Q(p.a,p.A)),
  (p,x)=>V_r09mech(qm(x,Q(p.a,p.A)),[[qm(x,Q(p.A,p.a)),'the stroke grows by the area ratio, as the force does'],[x,'the ram is taken to move as far as the piston'],[qm(x,Q(p.a)),'the volume pushed out is given, not the lift'],[qd(x,Q(p.A)),'the small piston’s area is left out']]));
/* brake-chain: the foot's newtons to the push rod's, lever ratio times the servo's gain */
T('9·mech.pedal','9·mech','newtons','newtons','the brake-chain technique',
  q=>{ const cs=[]; for(const [L,l] of [[28,7],[30,6],[24,8],[25,5],[30,10]]) for(const g of [1,3]){ const v=qm(q.v,Q(L*g,l)); if(nice(v)&&F_r09mech(v)<=20000) cs.push({L,l,g}); } return pk(cs)||null; },
  p=>'that is a foot’s push on a brake pedal '+p.L+' cm from its pivot, with the push rod '+p.l+' cm from it'+(p.g===3?', and a servo adds twice as much again':' and no servo')+': find the rod’s push in newtons',
  (p,x)=>qm(x,Q(p.L*p.g,p.l)),
  (p,x)=>V_r09mech(qm(x,Q(p.L*p.g,p.l)),[[qm(x,Q(p.l*p.g,p.L)),'the lever’s distances are turned upside down'],[qm(x,Q(p.L,p.l)),p.g===3?'the servo is left out':'a servo is added that is not there'],[qm(x,Q(p.L*2,p.l)),p.g===3?'twice as much again is taken as doubling':'the push is doubled for a servo that is not there'],[qm(x,Q(p.L*3,p.l)),'a servo is added that is not there']]));
/* brake-chain: the push rod's newtons to the clamp at the wheel, over the master's area and times the wheel piston's */
T('9·mech.wheel','9·mech','newtons','newtons','the brake-chain technique',
  q=>{ const c=pk([[4,20],[5,20],[4,30],[3,24],[2,10]].filter(([m,w])=>{ const v=qm(q.v,Q(w,m)); return nice(v)&&F_r09mech(v)<=50000; })); return c?{m:c[0],w:c[1]}:null; },
  p=>'that is the push on a brake’s master piston of '+p.m+' square centimetres; the pressure it makes reaches a wheel piston of '+p.w+' square centimetres: find the clamp at the wheel in newtons',
  (p,x)=>qm(x,Q(p.w,p.m)),
  (p,x)=>V_r09mech(qm(x,Q(p.w,p.m)),[[qm(x,Q(p.m,p.w)),'the areas are turned upside down'],[qd(x,Q(p.m)),'the pressure is given, not the clamp'],[qm(x,Q(p.w)),'the master piston’s area is left out'],[qm(x,Q(p.w*p.m)),'the push is multiplied by both areas']]));
/* brake-chain: the clamp to the drag on a disc, two pad faces times the grip share */
T('9·mech.drag','9·mech','newtons','newtons','the brake-chain technique',
  q=>{ const c=pk([['0.4',Q(2,5)],['0.3',Q(3,10)],['0.5',Q(1,2)],['0.35',Q(7,20)]].filter(([t,s])=>nice(qm(q.v,qm(s,Q(2))))&&F_r09mech(q.v)<=50000)); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the clamp that squeezes brake pads onto both faces of a disc; each face drags with the clamp times the pads’ grip share, '+p.t+': find the whole drag in newtons',
  (p,x)=>qm(x,qm(p.s,Q(2))),
  (p,x)=>V_r09mech(qm(x,qm(p.s,Q(2))),[[qm(x,p.s),'only one face is counted'],[qm(x,Q(2)),'the grip share is left out'],[qd(qm(x,p.s),Q(2)),'the share is halved between the faces, not doubled'],[qd(x,p.s),'the clamp is divided by the grip share']]));
/* brake-chain: the drag to its turning effect, drag times its distance from the axle in metres */
T('9·mech.turn','9·mech','newtons','newton metres of turning push','the brake-chain technique',
  q=>{ const c=pk([['0.12',Q(3,25),12],['0.1',Q(1,10),10],['0.15',Q(3,20),15],['0.2',Q(1,5),20],['0.25',Q(1,4),25]].filter(([t,r])=>nice(qm(q.v,r))&&F_r09mech(q.v)<=60000)); return c?{t:c[0],r:c[1],cm:c[2]}:null; },
  p=>'that is the drag of brake pads on a disc, acting '+p.t+' m from the axle; the turning effect is the drag times that distance: find it in newton metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r09mech(qm(x,p.r),[[qm(x,Q(p.cm)),'the distance is used in centimetres'],[qd(x,p.r),'the drag is divided by the distance'],[qm(x,qd(p.r,Q(2))),'the distance is halved, as if to the middle of the pads'],[qm(x,qm(p.r,Q(2))),'the two faces are counted again']]));
/* bubble: a gauge pressure to the full pressure, counted from zero, adding the open air's 101 kPa */
T('9·mech.full','9·mech','kilopascals','kilopascals','the bubble technique',
  q=>F_r09mech(q.v)<=50000&&nice(qa(q.v,Q(101)))?{}:null,
  p=>'that is a pressure read on a gauge, counted above the open air; squeeze-and-push needs it counted from zero, and the open air is 101 kilopascals: find the full pressure in kilopascals',
  (p,x)=>qa(x,Q(101)),
  (p,x)=>V_r09mech(qa(x,Q(101)),[[x,'the gauge reading is used as it stands'],[qsub_r09mech(x,Q(101)),'the open air is taken off, not added'],[qa(x,Q(1)),'one bar of open air is added as 1 kilopascal'],[qa(x,Q(202)),'the open air is added twice']]),{par:1});
/* bubble: a bubble's millilitres at the open air squeezed at a full pressure P, times 101 ÷ P */
T('9·mech.bubble','9·mech','millilitres','millilitres','the bubble technique',
  q=>{ const P=pk([202,303,404,505,606,707,808,909,1010,1111,1212].filter(P=>nice(qm(q.v,Q(101,P)))&&F_r09mech(q.v)<=5000)); return P?{P}:null; },
  p=>'that is a bubble of air in a brake line at the open air’s 101 kilopascals, counted from zero; at a fixed temperature its pressure times volume stays the same, and the line is pushed to a full '+p.P.toLocaleString('en-US')+' kilopascals: find the squeezed bubble in millilitres',
  (p,x)=>qm(x,Q(101,p.P)),
  (p,x)=>V_r09mech(qm(x,Q(101,p.P)),[[qm(x,Q(p.P,101)),'the bubble is taken to grow, the pressures turned upside down'],[qm(x,Q(101,p.P-101)),'the gauge pressure is used, not the full'],[qsub_r09mech(x,qm(x,Q(101,p.P))),'the volume squeezed away is given, not what is left'],[x,'the air is taken not to shrink, like the oil']]));
/* fixed-volume: a pump's turns a minute to litres a minute, volume a turn times speed, less the slip */
T('9·mech.pump','9·mech','turns a minute','litres a minute','the fixed-volume technique',
  q=>{ const cs=[]; for(const d of [2,4,5,8,10]) for(const s of [0,5,10]){ const v=qm(q.v,Q(d*(100-s),100000)); if(nice(v)&&F_r09mech(v)>=1/2&&F_r09mech(v)<=2000) cs.push({d,s}); } return pk(cs)||null; },
  p=>'that is the speed of a gear pump that carries '+p.d+' cubic centimetres of oil round each turn'+(p.s?', with '+p.s+'% slipping back past its teeth':', with no slip worth counting')+'; a litre is 1,000 cubic centimetres: find what it delivers in litres a minute',
  (p,x)=>qm(x,Q(p.d*(100-p.s),100000)),
  (p,x)=>V_r09mech(qm(x,Q(p.d*(100-p.s),100000)),[[qm(x,Q(p.d,1000)),'the slip is left out'],[qm(x,Q(p.d*(100-p.s),100)),'the cubic centimetres are not turned into litres'],[qm(x,Q(p.d*p.s,100000)),'the slip is given, not what is delivered'],[qm(x,Q(p.d*(100+p.s),100000)),'the slip is added'],[qd(x,Q(p.d*1000)),'the speed is divided by the volume a turn']]));
/* cylinder: litres a minute into a cylinder to its speed, flow over the area it fills */
T('9·mech.speed','9·mech','litres a minute','centimetres a minute','the cylinder technique',
  q=>{ const c=pk([[50,'the full face of a 50 square centimetre piston'],[35,'the ring of 35 square centimetres left beside a rod on a 50 square centimetre piston'],[40,'the full face of a 40 square centimetre piston'],[25,'the ring of 25 square centimetres left beside a rod on a 40 square centimetre piston'],[20,'the full face of a 20 square centimetre piston']].filter(([A])=>{ const v=qm(q.v,Q(1000,A)); return nice(v)&&F_r09mech(v)<=50000; })); return c?{A:c[0],t:c[1]}:null; },
  p=>'that is the flow of oil filling a cylinder on '+p.t+'; a litre is 1,000 cubic centimetres, and the piston moves as fast as that volume fills the length behind it: find its speed in centimetres a minute',
  (p,x)=>qm(x,Q(1000,p.A)),
  (p,x)=>V_r09mech(qm(x,Q(1000,p.A)),[[qd(x,Q(p.A)),'the litres are not turned into cubic centimetres'],[qm(x,Q(p.A,1000)),'the area is put over the flow'],[qm(x,Q(1000,p.A===35?50:p.A===25?40:p.A===50?35:p.A===40?25:30)),'the other side’s area is used'],[qm(x,Q(1000*p.A)),'the flow is multiplied by the area']]));
/* cylinder: litres a minute at a pressure P N/cm² to the power, pressure times flow in watts (P × 10,000 × L ÷ 60,000) */
T('9·mech.power','9·mech','litres a minute','watts','the cylinder technique',
  (q,c)=>{ const P=pk([300,500,600,1000,1200,1500,2000].filter(P=>{ const v=qm(q.v,Q(P,6)); return nice(v)&&F_r09mech(v)<=60000; })); return P?{P}:null; },
  p=>'that is the flow a pump sends at '+p.P.toLocaleString('en-US')+' newtons a square centimetre; a square metre is 10,000 square centimetres, a cubic metre is 1,000 litres and a minute is 60 seconds, and the power is pressure times flow: find it in watts',
  (p,x)=>qm(x,Q(p.P,6)),
  (p,x)=>V_r09mech(qm(x,Q(p.P,6)),[[qm(x,Q(10*p.P)),'the flow is taken per second, not per minute'],[qm(x,Q(p.P,60000)),'the pressure is left in newtons a square centimetre'],[qm(x,Q(p.P)),'the units are left as they are'],[qm(x,Q(p.P,600)),'a square metre is taken as 1,000 square centimetres']]));
/* drawdown: a cushioned tank's litres to the water it gives between pump stops, V · set/start · (1 − start/stop), full pressures */
T('9·mech.draw','9·mech','litres','litres','the drawdown technique',
  q=>{ const c=pk([[240,300,400],[200,250,500],[300,400,600],[360,400,500],[280,350,700],[150,200,300]].filter(([s,a,b])=>nice(qm(q.v,qm(Q(s,a),qsub_r09mech(Q(1),Q(a,b)))))&&F_r09mech(q.v)<=20000)); return c?{s:c[0],a:c[1],b:c[2]}:null; },
  p=>'that is the volume of a tank whose top holds air behind a rubber bag; with pressures counted in full, the air is set to '+p.s+' kPa with the tank empty of water, the pump starts at '+p.a+' and stops at '+p.b+': find the water it gives between pump stops, in litres',
  (p,x)=>qm(x,qm(Q(p.s,p.a),qsub_r09mech(Q(1),Q(p.a,p.b)))),
  (p,x)=>V_r09mech(qm(x,qm(Q(p.s,p.a),qsub_r09mech(Q(1),Q(p.a,p.b)))),[[x,'the whole tank is taken as stored water'],[qm(x,qsub_r09mech(Q(1),Q(p.a,p.b))),'the set pressure is left out'],[qm(x,Q(p.s,p.a)),'the air when the pump starts is given'],[qm(x,qsub_r09mech(Q(p.s,p.a),Q(p.s,p.b))),'the air when the pump stops is given, not the difference'],[qm(x,Q(p.s,p.b)),'the air when the pump stops is given']]));
//@src
S('9·mech.s_flow','9·mech','litres a minute','a pump’s flow',()=>{ const n=pk([6,9,12,15,18,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' sets a pump at '+AT()+' to deliver '+n+' litres a minute of oil.'}; });
S('9·mech.s_engine','9·mech','turns a minute','an engine driving a pump',()=>{ const n=pk([1000,1500,2000,2500,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' runs the engine of a log splitter at '+AT()+': it turns its pump '+n.toLocaleString('en-US')+' times a minute.'}; });
S('9·mech.s_tank','9·mech','litres','a pressure tank',()=>{ const n=pk([50,60,80,100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' fits a gas-cushioned tank to a well pump at '+AT()+': it holds '+n+' litres.'}; });
