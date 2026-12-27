/* 8·auto2 How Does Oil Pressure Lift a Bucket? (road vehicles, rung 8). Techniques: cylinder-force, flow, power-cap, valve, sharing.
   Numbers only from the page: a bar is 10 newtons a square centimetre, 100 kilopascals; up to 300 bar; face 113 cm², rod 50, ring 63;
   pump 100 cm³ a turn at 1,800 turns a minute, 180 litres a minute; 75 kW engine; boom and bucket ask 120 and 100 L a minute.
   Other cylinder sizes and engines are made-up cases, said as cases. Pressures walk as kilopascals (a bar is 100 of them).
   No link: the valve technique traces paths through a spool, not amounts. */
//@st
const V3_r08auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cylinder-force: kilopascals of oil pressure to kilonewtons, pressure times the area the oil presses on */
T('8·auto2.force','8·auto2','kilopascals','kilonewtons','the cylinder-force technique',
  q=>{ const c=pk([[113,63,1],[63,113,0],[100,60,1],[60,100,0],[200,150,1],[150,200,0]].filter(([a])=>{ const v=qm(q.v,Q(a,10000)); return qf(q.v)>=100&&qf(q.v)<=40000&&nice(v); })); return c?{a:c[0],b:c[1],push:c[2],rod:Math.abs(c[0]-c[1])}:null; },
  p=>'that is the oil pressure in a double-acting cylinder, a kilopascal being a tenth of a newton on each square centimetre; its piston face is '+Math.max(p.a,p.b)+' cm² and its rod takes '+p.rod+' cm² of it'+', and the oil is pumped in '+(p.push?'behind the piston, pushing the rod out':'at the rod end, pulling the rod back')+': find the '+(p.push?'push':'pull')+' in kilonewtons',
  (p,x)=>qm(x,Q(p.a,10000)),
  (p,x)=>V3_r08auto2(qm(x,Q(p.a,10000)),[[qm(x,Q(p.b,10000)),p.push?'the ring round the rod is used, though the oil presses on the whole face':'the whole face is used, though the rod takes part of it'],[qm(x,Q(p.a,1000)),'a kilopascal is taken as a whole newton on each square centimetre'],[qm(x,Q(p.rod,10000)),'the rod’s area is used']]));
/* flow: litres a minute into a cylinder to metres a minute of rod speed, flow over the area it fills */
T('8·auto2.speed','8·auto2','litres a minute','metres a minute','the flow technique',
  q=>{ const a=pk([60,63,80,100,113,120,150,200].filter(a=>{ const v=qm(q.v,Q(10,a)); return nice(v)&&qf(v)>=1&&qf(v)<=200; })); return a?{a}:null; },
  p=>'that is the flow into one side of a cylinder, where the oil fills '+p.a+' cm² of the piston; oil hardly squeezes, so the rod moves the flow over that area, a litre being 1,000 cubic centimetres: find its speed in metres a minute',
  (p,x)=>qm(x,Q(10,p.a)),
  (p,x)=>V3_r08auto2(qm(x,Q(10,p.a)),[[qm(x,Q(1000,p.a)),'the speed in centimetres a minute is given as metres'],[qd(x,Q(p.a)),'the litres are divided by the area without turning them into cubic centimetres'],[qm(x,Q(p.a,100)),'the flow is multiplied by the area']]));
/* flow: metres a minute of rod coming back to litres a minute pushed out of the face side */
T('8·auto2.outflow','8·auto2','metres a minute','litres a minute','the flow technique',
  q=>{ const c=pk([[113,63],[100,60],[200,150]].filter(([a])=>{ const v=qm(q.v,Q(a,10)); return nice(v)&&qf(v)<=2000&&qf(q.v)<=60; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the speed of a rod coming back into its cylinder; the oil goes in on the ring side, '+p.b+' cm², and is pushed out of the face side, '+p.a+' cm², a litre being 1,000 cubic centimetres: find the flow out of the face side in litres a minute',
  (p,x)=>qm(x,Q(p.a,10)),
  (p,x)=>V3_r08auto2(qm(x,Q(p.a,10)),[[qm(x,Q(p.b,10)),'the ring’s area is used, the side the oil goes in'],[qm(x,Q(p.a,1000)),'the metres are not turned into centimetres'],[qm(x,Q(p.a-p.b,10)),'the rod’s area is used']]));
/* power-cap: kilowatts an engine can give a pump to the flow it allows above the corner pressure, power over pressure */
T('8·auto2.cap','8·auto2','kilowatts','litres a minute','the power-cap technique',
  q=>{ const b=pk([150,200,250,300].filter(b=>{ const v=qd(qm(q.v,Q(600)),Q(b)); return qf(q.v)>0&&qf(v)<180&&nice(v); })); return b?{b}:null; },
  p=>'that is the power an engine can give a pump whose full flow is 180 litres a minute and whose regulator holds pressure times flow to that power above the corner pressure; the oil is at '+p.b+' bar, '+(p.b*100).toLocaleString('en-US')+' kilopascals, past that corner, and a kilopascal times a cubic metre a second is a kilowatt: find the flow the pump allows, in litres a minute',
  (p,x)=>qd(qm(x,Q(600)),Q(p.b)),
  (p,x)=>V3_r08auto2(qd(qm(x,Q(600)),Q(p.b)),[[qd(qm(x,Q(10)),Q(p.b)),'the flow in litres a second is given as litres a minute'],[qd(qm(x,Q(60000)),Q(p.b)),'the bar are used as kilopascals'],[Q(180),'the full flow is kept above the corner pressure']]));
/* sharing: litres a minute one lever asks to the flow it gets when the pump gives less than all the levers ask */
T('8·auto2.share','8·auto2','litres a minute','litres a minute','the sharing technique',
  q=>{ const c=pk([[180,220],[180,240],[150,200],[120,160],[180,200]].filter(([F,T])=>qf(q.v)<T&&nice(qm(q.v,Q(F,T))))); return c?{F:c[0],T:c[1]}:null; },
  p=>'that is the flow one lever asks for, while all the levers together ask '+p.T+' litres a minute of a pump that gives '+p.F+'; each section’s compensator cuts its flow by the same share: find the flow this section gets in litres a minute',
  (p,x)=>qm(x,Q(p.F,p.T)),
  (p,x)=>V3_r08auto2(qm(x,Q(p.F,p.T)),[[qm(x,Q(p.T,p.F)),'the share is turned upside down'],[x,'the section is taken to get all it asks'],[qa(x,Q(p.F-p.T)),'the whole shortfall is taken from this one section'],[Q(p.F/2),'the pump’s flow is split equally between two sections']]));
//@src
S('8·auto2.s_gauge','8·auto2','kilopascals','a gauge on a digger',()=>{ const b=pk([100,120,150,200,250,300]), w=pk(WHO); return {v:Q(b*100),story:w+' reads the gauge on a digger’s arm circuit at '+AT()+': '+b+' bar, which is '+(b*100).toLocaleString('en-US')+' kilopascals.'}; });
S('8·auto2.s_pump','8·auto2','litres a minute','a pump’s flow',()=>{ const n=pk([60,90,100,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' reads the full flow of a digger’s pump off its plate at '+AT()+': '+n+' litres a minute.'}; });
