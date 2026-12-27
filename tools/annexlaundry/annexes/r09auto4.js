/* 9·auto4 How Does a Bus Kneel at the Kerb? (road vehicles, rung 9). Techniques: low-floor, height-valve, kneeling, ramp, door-drive,
   soft-edge. Numbers only from the page: floor 340 mm, kneel 80 mm; air bags 700 cm² all told, 35,000 N empty (50 N on each cm²;
   1 N on each cm² is 10 kilopascals); the ramp rule: up to 3 inches 1 in 4, 3 to 6 inches 1 in 6, 6 to 9 inches 1 in 8, over 9
   inches 1 in 12; door arms 10 cm and 60 cm; switch and valves act in 0.1 s. Bags of 800 cm², arms of 10 and 50 cm and of 12 and
   60 cm, and a 0.2 s switch are made-up cases, said as such.
   No link: the low-floor technique moves parts from under the aisle, no amount to work on beyond the page's counted steps (900 mm
   over 300 mm steps, a division with nothing of the technique in it); the kneel's two conditions are contacts in a row, an and. */
//@st
const V3_r09auto4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* kneeling: millimetres of kerb height to millimetres of step, floor 340 less the 80 mm kneel less the kerb */
T('9·auto4.step','9·auto4','millimetres','millimetres','the kneeling technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=50&&qf(q.v)<250&&q.v.q<=2?{}:null,
  ()=>'that is the height of a kerb above the road where a bus stops; its floor stands 340 mm above the road, and kneeling lets the door side down 80 mm: find the step left from the kerb to the knelt floor in millimetres',
  (p,x)=>qa(Q(260),qn(x)),
  (p,x)=>V3_r09auto4(qa(Q(260),qn(x)),[[qa(Q(340),qn(x)),'the bus is taken as not knelt'],[Q(260),'the kerb is forgotten, the knelt floor given'],[qa(Q(420),qn(x)),'the kneel is added to the floor, not taken off']]));
/* height-valve: newtons carried by the air springs to kilopascals in the bags, the load over the area */
T('9·auto4.press','9·auto4','newtons','kilopascals','the height-valve technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1000||qf(q.v)>100000) return null; const c=pk([[700,''],[800,' (a made-up bus)']].filter(([A])=>nice(qd(q.v,Q(A,10))))); return c?{A:c[0],m:c[1]}:null; },
  p=>'that is the load the air springs of a bus carry, on bags of '+p.A+' square centimetres all told'+p.m+'; the height valve fills them until their pressure times their area holds the load, and 1 newton on each square centimetre is 10 kilopascals: find the pressure in the bags in kilopascals',
  (p,x)=>qd(x,Q(p.A,10)),
  (p,x)=>V3_r09auto4(qd(x,Q(p.A,10)),[[qd(x,Q(p.A)),'the pressure is left in newtons on each square centimetre'],[qd(x,Q(p.A*10)),'the 10 is divided by, not multiplied'],[qd(x,Q(p.A,100)),'a newton on each square centimetre is taken as 100 kilopascals']]));
/* ramp: inches of rise to inches of least run, by the rule given by cases */
T('9·auto4.ramp','9·auto4','inches','inches','the ramp technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const r=qf(q.v), k=r<=3?4:r<=6?6:r<=9?8:12; return {k}; },
  p=>'that is a ramp’s rise above the kerb; the rule allows 1 in 4 up to 3 inches of rise, 1 in 6 from 3 to 6, 1 in 8 from 6 to 9 and 1 in 12 over 9: find the least run of the ramp in inches',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r09auto4(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the slope is read as the run over the rise'],[qm(x,Q(p.k===12?4:12)),p.k===12?'the steepest slope is used for every rise':'the gentlest slope is used for every rise'],[qm(x,Q(p.k===4?6:p.k===6?8:p.k===8?6:8)),'the row next to the right one is read']]));
/* door-drive: newtons of rod push to newtons at the leaf's edge, the short arm over the long */
T('9·auto4.edge','9·auto4','newtons','newtons','the door-drive technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const c=pk([[10,60,''],[10,50,' (a made-up door)'],[12,60,' (a made-up door)']].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1],m:c[2]}:null; },
  p=>'that is the push of an air cylinder’s rod on a door’s short arm of '+p.a+' cm, and the leaf hangs on a long arm of '+p.b+' cm on the same shaft'+p.m+': find the force at the leaf’s edge in newtons',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r09auto4(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the arms are turned over, as for the travel'],[x,'the edge is taken to push as hard as the rod'],[qd(x,Q(p.b)),'the push is divided by the long arm alone']]));
/* soft-edge: centimetres a second of closing speed to centimetres travelled while the switch and valves act */
T('9·auto4.soft','9·auto4','centimetres a second','centimetres','the soft-edge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const t=pk([[Q(1,10),'0.1',''],[Q(1,5),'0.2',' (a made-up switch)']].filter(t=>nice(qm(q.v,t[0])))); return t?{t:t[0],s:t[1],m:t[2]}:null; },
  p=>'that is how fast a bus door’s edge closes; its switch and valves take '+p.s+' s to act'+p.m+', and the edge keeps moving at that speed meanwhile: find how far it travels in centimetres, the depth the soft rubber must give',
  (p,x)=>qm(x,p.t),
  (p,x)=>V3_r09auto4(qm(x,p.t),[[qd(x,p.t),'the speed is divided by the time'],[x,'the speed is taken as the travel'],[qm(x,qm(p.t,Q(1,10))),'the time is taken in tenths of what it is']]));
//@src
S('9·auto4.s_kerb','9·auto4','millimetres','a kerb at a bus stop',()=>{ const n=pk([100,125,150,160,180,200]), w=pk(WHO); return {v:Q(n),story:w+' measures the kerb at a bus stop near '+AT()+': '+n+' mm above the road.'}; });
S('9·auto4.s_load','9·auto4','newtons','a bus’s load on its springs',()=>{ const n=pk([28000,35000,40000,42000,49000]), w=pk(WHO); return {v:Q(n),story:w+' reads a bus’s load on its back air springs at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('9·auto4.s_rise','9·auto4','inches','a ramp’s rise',()=>{ const n=pk([2,3,4,5,6,7,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures the height of a bus floor above the kerb at '+AT()+': '+n+' inches.'}; });
