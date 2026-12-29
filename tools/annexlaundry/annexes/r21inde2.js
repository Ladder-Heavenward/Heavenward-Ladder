/* 21·inde2 How Hard May Someone Push a Cart or Squeeze a Tool? (industrial engineering, rung 21). Techniques: cart-arrow,
   starting-push, push-limit, kick-back, in-line, lift-table, handling-aid. Numbers only from the page: a 300 kg cart, 2940 N, rolling
   share 0.02 (new wheels 0.01), push along a ramp mg sin θ + rolling share × mg cos θ; starting push m v²/(2d) to walking speed 1 m/s
   in 1 m; a 40 N·m nut driver held at 0.025, 0.15 or 0.4 m; across part F sin φ; springs one layer's weight over its depth, 60 N over
   0.05 m; a scissor needs W/tan θ; a vacuum tube of 0.02 m² floats 245 N at about 12 kPa, a foot of 0.03 m² grips. Exact trig only at
   3-4-5, 5-12-13 and 7-24-25 triangles, said as cases.
   No link: the push-limit technique compares a push with a table's limit, a judgement, not an amount. No number links: every step has a unit. */
//@st
const D4_r21inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D4_r21inde2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cart-arrow: a loaded cart's weight to the push along a ramp rising 7 in 25 of its slope (sin 7/25, cos 24/25) */
T('21·inde2.ramp','21·inde2','newtons','newtons','the cart-arrow technique',
  q=>{ const c=pk([[Q(1,50),'0.02'],[Q(1,100),'0.01'],[Q(1,25),'0.04'],[Q(1,48),'1/48, about 0.02'],[Q(1,48),'1/48, about 0.02'],[Q(1,96),'1/96, about 0.01']].filter(([m])=>qf(q.v)<=50000&&D4_r21inde2(qm(q.v,qa(qm(m,Q(24,25)),Q(7,25)))))); return c?{m:c[0],s:c[1]}:null; },
  p=>'that is the weight of a loaded cart pushed up a steep ramp that rises 7 for every 25 along its slope, so sin θ = 7/25 and cos θ = 24/25, on wheels whose rolling share is '+p.s+'; the push must match the weight’s part along the ramp plus the rolling share of its part across: find that push in newtons',
  (p,x)=>qm(x,qa(qm(p.m,Q(24,25)),Q(7,25))),
  (p,x)=>V_r21inde2(qm(x,qa(qm(p.m,Q(24,25)),Q(7,25))),[[qm(x,p.m),'the slope part is left out, as on the level'],[qm(x,qa(qm(p.m,Q(7,25)),Q(24,25))),'the sine and the cosine are swapped'],[qm(x,Q(7,25)),'the rolling is left out'],[qm(x,qa(p.m,Q(7,25))),'the rolling share is taken of the whole weight, not its part across'],[qm(x,Q(24,25)),'the part across is taken as the part along'],[qm(x,Q(31,25)),'both parts of the weight are added and the rolling share left out']]));
/* starting-push: a cart's mass to the push that brings it steadily to speed v in d metres, m v²/(2d) */
T('21·inde2.start','21·inde2','kilograms','newtons','the starting-push technique',
  q=>{ const c=pk([[Q(1),Q(1),'1','1'],[Q(1),Q(2),'1','2'],[Q(3,2),Q(1),'1.5','1'],[Q(1),Q(1,2),'1','0.5']].filter(([v,d])=>qf(q.v)<=5000&&D4_r21inde2(qd(qm(q.v,qm(v,v)),qm(Q(2),d))))); return c?{v:c[0],d:c[1],vs:c[2],ds:c[3]}:null; },
  p=>'that is the mass of a loaded cart brought steadily from rest to '+p.vs+' m/s over '+p.ds+' metre'+(p.ds==='1'?'':'s')+', so its acceleration is v²/(2d), and the push that speeds it up is its mass times that: find this push in newtons',
  (p,x)=>qd(qm(x,qm(p.v,p.v)),qm(Q(2),p.d)),
  (p,x)=>V_r21inde2(qd(qm(x,qm(p.v,p.v)),qm(Q(2),p.d)),[[qd(qm(x,p.v),qm(Q(2),p.d)),'the speed is not squared'],[qd(qm(x,qm(p.v,p.v)),p.d),'the 2 under the distance is forgotten'],[qd(qm(x,qm(Q(2),p.d)),qm(p.v,p.v)),'the acceleration is turned upside down']]));
/* kick-back: a tool's twist to the push the hand must give at its handle, twist over distance */
T('21·inde2.kick','21·inde2','newton metres of turning push','newtons','the kick-back technique',
  q=>{ const c=pk([[Q(1,40),'0.025 m from the spindle, on a straight body'],[Q(3,20),'0.15 m from the spindle, on a pistol grip'],[Q(2,5),'0.4 m from the spindle, on an angle head'],[Q(1,4),'0.25 m from the spindle']].filter(([r])=>qf(q.v)<=500&&D4_r21inde2(qd(q.v,r)))); return c?{r:c[0],s:c[1]}:null; },
  p=>'that is the twist a powered nut driver puts on each nut, and an equal twist comes back on its body, held by the hand at a handle '+p.s+': find the push the hand must give, in newtons',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r21inde2(qd(x,p.r),[[qm(x,p.r),'the twist is multiplied by the distance'],[x,'the twist is taken as the push'],[qd(x,qm(Q(2),p.r)),'the handle is taken as twice as far from the spindle']]));
/* in-line: a push along a screw's line to the part across the forearm, F sin φ */
T('21·inde2.across','21·inde2','newtons','newtons','the in-line technique',
  q=>{ const c=pk([[Q(3,5),Q(4,5),'3/5','4/5'],[Q(5,13),Q(12,13),'5/13','12/13'],[Q(4,5),Q(3,5),'4/5','3/5']].filter(([s])=>qf(q.v)<=2000&&D4_r21inde2(qm(q.v,s)))); return c?{s:c[0],c:c[1],ss:c[2],cs:c[3]}:null; },
  p=>'that is the push a driver needs along a screw, while the forearm meets that line at an angle φ with sin φ = '+p.ss+' and cos φ = '+p.cs+'; the part of the push across the forearm must be held by bending the wrist: find it in newtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21inde2(qm(x,p.s),[[qm(x,p.c),'the cosine is used, giving the part along the forearm'],[x,'the whole push is taken to bend the wrist'],[qm(x,qd(p.s,p.c)),'the tangent is used']]));
/* lift-table: a scissor table's load to the push at its feet, W/tan θ */
T('21·inde2.scissor','21·inde2','newtons','newtons','the lift-table technique',
  q=>{ const c=pk([[Q(3,4),'3/4'],[Q(4,3),'4/3'],[Q(5,12),'5/12'],[Q(12,5),'12/5']].filter(([t])=>qf(q.v)<=50000&&D4_r21inde2(qd(q.v,t)))); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the load on a scissor lift table whose arms stand at an angle θ to the floor with tan θ = '+p.s+'; the work in at the sliding feet equals the work out at the top, so the push at the feet is the load over tan θ: find the push in newtons',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r21inde2(qd(x,p.t),[[qm(x,p.t),'the load is multiplied by tan θ'],[x,'the push is taken to equal the load, as in a straight lift'],[qd(x,qm(Q(2),p.t)),'the load is shared between the two arms of the pair']]));
/* lift-table: a level keeper's springs give way one layer's depth for one layer's weight */
T('21·inde2.spring','21·inde2','newtons','newtons a metre','the lift-table technique',
  q=>{ const c=pk([[Q(1,20),'0.05'],[Q(1,25),'0.04'],[Q(1,10),'0.1'],[Q(3,40),'0.075']].filter(([d])=>qf(q.v)<=2000&&D4_r21inde2(qd(q.v,d)))); return c?{d:c[0],s:c[1]}:null; },
  p=>'that is the weight of one layer of packs laid in a carton on a table that sinks on springs, each layer '+p.s+' m deep, so the top stays at bench height: find the springs’ stiffness in newtons a metre',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r21inde2(qd(x,p.d),[[qm(x,p.d),'the weight is multiplied by the depth'],[qd(x,qm(Q(2),p.d)),'the springs are made to give way two layers for each layer'],[qd(x,qm(p.d,Q(1,100))),'the depth is taken in centimetres']]));
/* handling-aid: a sack's weight to the pressure difference that floats it on a vacuum tube of area A */
T('21·inde2.float','21·inde2','newtons','kilopascals','the handling-aid technique',
  q=>{ const c=pk([[Q(1,50),'0.02'],[Q(1,100),'0.01'],[Q(1,40),'0.025']].filter(([a])=>qf(q.v)<=2000&&D4_r21inde2(qd(q.v,qm(a,Q(1000)))))); return c?{a:c[0],s:c[1]}:null; },
  p=>'that is the weight of a sack lifted by a vacuum tube of cross-section '+p.s+' m², which pulls with the pressure difference times its cross-section: find the difference that floats the sack, in kilopascals',
  (p,x)=>qd(x,qm(p.a,Q(1000))),
  (p,x)=>V_r21inde2(qd(x,qm(p.a,Q(1000))),[[qd(x,p.a),'the pascals are not turned into kilopascals'],[qd(x,qm(p.a,Q(1500))),'the wider foot’s area, half as much again, is used'],[qd(qm(x,p.a),Q(1000)),'the weight is multiplied by the area']]));
/* handling-aid: a pressure difference to the grip of a suction foot of area A */
T('21·inde2.grip','21·inde2','kilopascals','newtons','the handling-aid technique',
  q=>{ const c=pk([[Q(3,100),'0.03',Q(1,50),'0.02'],[Q(1,25),'0.04',Q(1,50),'0.02'],[Q(3,200),'0.015',Q(1,100),'0.01']].filter(([a])=>qf(q.v)<=100&&D4_r21inde2(qm(q.v,qm(a,Q(1000)))))); return c?{a:c[0],s:c[1],t:c[2],ts:c[3]}:null; },
  p=>'that is the pressure difference inside a vacuum lifter whose tube has a cross-section of '+p.ts+' m² and whose suction foot covers '+p.s+' m²; the outside air presses the foot onto the load with that difference times the foot’s area: find the grip in newtons',
  (p,x)=>qm(x,qm(p.a,Q(1000))),
  (p,x)=>V_r21inde2(qm(x,qm(p.a,Q(1000))),[[qm(x,qm(p.t,Q(1000))),'the tube’s cross-section is used, which gives the lift, not the grip'],[qm(x,p.a),'the kilopascals are not turned into pascals'],[qd(qm(x,Q(1000)),p.a),'the difference is divided by the area']]));
//@src
S('21·inde2.s_cart','21·inde2','newtons','a loaded cart’s weight',()=>{ const n=pk([1250,2500,3750,5000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded parts cart at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('21·inde2.s_tool','21·inde2','newton metres of turning push','a nut driver’s setting',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' sets a powered nut driver at '+AT()+' to tighten each nut to '+n+' newton metres.'}; });
