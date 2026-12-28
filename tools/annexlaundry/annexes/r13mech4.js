/* 13·mech4 How Do You Stop Something Moving Fast? (mechanical engineering, rung 13). Techniques: lever, anti-lock, fade, descent, ramp, landing.
   Numbers only from the page: 50 N on a lever 80 mm over 20 mm, arms doubling, grip share 0.6, two pads (480 N at the rim);
   a steady slowing a stops from v in v²/(2a) (25 m/s); energy of motion ½mv² (1,500 kg from 25 m/s); discs of 32 kg at 0.45 J a gram a degree;
   a 36 t lorry on a 6 in 100 grade; ramp L = v²/(2g(r + c)) (r 0.10 and c 0.25 from the page; g is taken as 10 there, as the live web does elsewhere, since 9.8 leaves an exact length only for speeds in sevens; other rises and beds are cases); landing at 70 m/s with brakes 3.0, drag 0.5,
   turned blast 1.2 m/s², brakes halved on a wet runway. Other ratios, slowings, masses, speeds, grades, rolling shares and beds are cases.
   Masses are in tonnes: kilograms from 1,000 up cannot be written with a front part. All techniques linked. */
//@st
const B_r13mech4=BigInt, PR_r13mech4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13mech4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13mech4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13mech4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13mech4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13mech4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13mech4(Math.round(v.p)), d=B_r13mech4(v.q); if(k>=0) n*=B_r13mech4(10)**B_r13mech4(k); else d*=B_r13mech4(10)**B_r13mech4(-k); if(n%d!==B_r13mech4(0)) continue; const t=n/d; if(t>=B_r13mech4(10)&&t<B_r13mech4(10000)) return true; } return false; };
const V_r13mech4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13mech4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13mech4=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13mech4(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* lever: the hand's squeeze to the pads' grip on the rim, × each lever ratio × grip share × pads */
const F_r13mech4_lever=(p,x)=>qm(x,qm(Q(p.r*p.a*p.n),p.g)),
  W_r13mech4_lever=(p,x)=>V_r13mech4(F_r13mech4_lever(p,x),[[qm(x,qm(Q(p.r*p.a),p.g)),'only one pad is counted'],[qm(x,Q(p.r*p.a*p.n)),'the grip share is left out, so the press is taken for the grip'],[qm(x,qm(Q(p.a*p.n),p.g)),'the hand lever is left out'],[qm(x,qm(Q(p.a*p.n),qm(p.g,Q(1,p.r)))),'the hand lever’s ratio is turned over']],'newtons');
T('13·mech4.lever','13·mech4','newtons','newtons','the lever technique',
  (q,c)=>qf(q.v)>=10&&qf(q.v)<=200?PK_r13mech4([{r:4,rs:'80 mm from the pivot, the cable 20 mm',a:2,g:Q(3,5),gs:'0.6',n:2},{r:4,rs:'80 mm from the pivot, the cable 20 mm',a:2,g:Q(1,2),gs:'0.5',n:2},{r:3,rs:'60 mm from the pivot, the cable 20 mm',a:2,g:Q(3,5),gs:'0.6',n:2},{r:5,rs:'100 mm from the pivot, the cable 20 mm',a:2,g:Q(2,5),gs:'0.4',n:2}],F_r13mech4_lever,W_r13mech4_lever,'newtons',q):null,
  p=>'that is the squeeze of a hand on a bicycle’s brake lever, the fingers '+p.rs+'; the cable closes two arms, each pressing its pad on the rim with twice the cable’s pull, and the pads grip with a share of '+p.gs+': find the two pads’ grip on the rim, in newtons',
  F_r13mech4_lever,W_r13mech4_lever);
/* anti-lock: a speed to the stopping distance at a steady slowing a, v² ÷ 2a */
const F_r13mech4_stop=(p,x)=>qd(qm(x,x),Q(2*p.a)),
  W_r13mech4_stop=(p,x)=>V_r13mech4(F_r13mech4_stop(p,x),[[qd(qm(x,x),Q(p.a)),'the 2 is forgotten'],[qd(x,Q(2*p.a)),'the speed is not squared: twice the speed, twice the distance'],[qd(qm(x,x),Q(p.a2*2)),'the slowing of a locked wheel is used, not the peak grip'],[qd(qm(x,x),qm(Q(2),Q(49,5))),'g is used for the slowing']],'metres');
T('13·mech4.stop','13·mech4','metres a second','metres','the anti-lock technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=50?PK_r13mech4([{a:8,a2:7},{a:5,a2:4},{a:6,a2:5},{a:4,a2:3}],F_r13mech4_stop,W_r13mech4_stop,'metres',q):null,
  p=>'that is a car’s speed as it brakes, its wheels held near the peak of their grip so it slows at a steady '+p.a+' metres a second each second (locked, it would slow at only '+p.a2+'); it stops in v² ÷ 2a: find the stopping distance, in metres',
  F_r13mech4_stop,W_r13mech4_stop);
/* fade: a vehicle's mass to the energy of motion its brakes take, ½ m v² */
const F_r13mech4_motion=(p,x)=>qm(x,Q(p.v*p.v,2)),
  W_r13mech4_motion=(p,x)=>V_r13mech4(F_r13mech4_motion(p,x),[[qm(x,Q(p.v*p.v)),'the half is forgotten'],[qm(x,Q(p.v,2)),'the speed is not squared'],[qm(x,Q(p.v*p.v,2000)),'the tonnes are not turned into kilograms'],[qm(x,Q(98*p.v,10)),'the energy of height, m g h, is taken with the speed for the height']],'kilojoules');
T('13·mech4.motion','13·mech4','tonnes','kilojoules','the fade technique',
  q=>qf(q.v)<=60?PK_r13mech4([10,15,20,25,30].map(v=>({v})),F_r13mech4_motion,W_r13mech4_motion,'kilojoules',q):null,
  p=>'that is the mass of a vehicle braking to a stop from '+p.v+' metres a second, and the heat the stop puts in its brakes is the fall of its energy of motion, half the mass times the speed squared: find it in kilojoules',
  F_r13mech4_motion,W_r13mech4_motion);
/* fade: the heat a stop puts in the discs to their temperature rise, ÷ (disc mass × 0.45 J a gram a degree) */
const F_r13mech4_fade=(p,x)=>qd(x,qm(Q(p.M),Q(9,20))),
  W_r13mech4_fade=(p,x)=>V_r13mech4(F_r13mech4_fade(p,x),[[qd(x,Q(p.M)),'the heat per gram per degree is left out'],[qm(qd(x,Q(p.M)),Q(9,20)),'the heat per gram per degree multiplies instead of divides'],[qd(x,qm(Q(p.M*1000),Q(9,20))),'the kilojoules are not matched to the grams'],[qd(x,qm(Q(p.M*2),Q(9,20))),'the heat is shared over twice the iron'],[qd(x,qm(Q(p.M),Q(9,40))),'the heat is put into half the iron, one disc of two'],[qd(qm(x,Q(2)),qm(Q(p.M),Q(9,20))),'the heat is doubled for the two discs']],'degrees risen');
T('13·mech4.fade','13·mech4','kilojoules','degrees risen','the fade technique',
  q=>PK_r13mech4([10,20,30,40,32].map(M=>({M})),F_r13mech4_fade,W_r13mech4_fade,'degrees risen',q),
  p=>'that is the heat a stop puts into a car’s brake discs, '+p.M+' kg of iron that warms by 0.45 joules a gram for each degree: find how far the discs warm, in degrees',
  F_r13mech4_fade,W_r13mech4_fade);
/* descent: a lorry's steady speed down a grade to the power to shed, m g (r − c) v */
const F_r13mech4_down=(p,x)=>qm(x,qm(Q(p.m*98,10),qa(p.r,qn(p.c)))),
  W_r13mech4_down=(p,x)=>V_r13mech4(F_r13mech4_down(p,x),[[qm(x,qm(Q(p.m*98,10),p.r)),'the rolling drag is not taken off'],[qm(x,qm(Q(p.m*98,10),qa(p.r,p.c))),'the rolling drag is added, as on a climb'],[qm(x,qm(Q(p.m),qa(p.r,qn(p.c)))),'the mass is used, not the weight'],[qm(qm(Q(p.m*98,10),qa(p.r,qn(p.c))),Q(1)),'the speed is left out']],'kilowatts');
T('13·mech4.down','13·mech4','metres a second','kilowatts','the descent technique',
  q=>qf(q.v)>=2&&qf(q.v)<=40?PK_r13mech4([{m:30,r:Q(3,50),rs:'6',c:Q(1,100),cs:'0.01'},{m:20,r:Q(1,20),rs:'5',c:Q(1,100),cs:'0.01'},{m:40,r:Q(7,100),rs:'7',c:Q(1,50),cs:'0.02'},{m:36,r:Q(3,50),rs:'6',c:Q(1,100),cs:'0.01'}],F_r13mech4_down,W_r13mech4_down,'kilowatts',q):null,
  p=>'that is the steady speed of a '+p.m+' tonne lorry down a grade that drops '+p.rs+' m for every 100 m of road; its tyres pull back with a share of '+p.cs+' of its weight, and the air is left aside: find the power to shed, m g (r − c) v with g about 9.8, in kilowatts',
  F_r13mech4_down,W_r13mech4_down);
/* ramp: a runaway's speed to the length of an escape ramp, v² ÷ (2 g (r + c)) */
const F_r13mech4_ramp=(p,x)=>qd(qm(x,x),qm(Q(20),qa(p.r,p.c))),
  W_r13mech4_ramp=(p,x)=>V_r13mech4(F_r13mech4_ramp(p,x),[[p.r.p>0?qd(qm(x,x),qm(Q(20),p.r)):null,'the gravel’s drag is left out'],[qd(qm(x,x),qm(Q(20),p.c)),'the climb is left out'],[qd(qm(x,x),qm(Q(10),qa(p.r,p.c))),'the 2 is forgotten'],[qd(x,qm(Q(20),qa(p.r,p.c))),'the speed is not squared'],[qd(qm(x,x),qm(Q(20),qa(p.c,qn(p.r)))),'the rise is taken off, as if the ramp ran downhill']],'metres');
T('13·mech4.ramp','13·mech4','metres a second','metres','the ramp technique',
  (q,c)=>qf(q.v)>=5&&qf(q.v)<=50?PK_r13mech4([[Q(1,10),'0.10',Q(1,4),'0.25'],[Q(0),'0, a level bed',Q(1,4),'0.25'],[Q(1,20),'0.05',Q(1,5),'0.20'],[Q(3,20),'0.15',Q(1,10),'0.10'],[Q(1,5),'0.20',Q(3,10),'0.30']].map(([r,rs,c,cs])=>({r,rs,c,cs})),F_r13mech4_ramp,W_r13mech4_ramp,'metres',q):null,
  p=>'that is the speed of a runaway lorry entering an escape ramp that rises '+p.rs+' m for each metre, through a bed of loose gravel that drags with a share of '+p.cs+' of the weight; with g taken as 10 it stops in v² ÷ (2g(r + c)): find the ramp’s length, in metres',
  F_r13mech4_ramp,W_r13mech4_ramp);
/* landing: touchdown speed to the ground roll, v² ÷ (2 × the decelerations added) */
const F_r13mech4_land=(p,x)=>qd(qm(x,x),qm(Q(2),qa(qa(p.b,p.d),p.t))),
  W_r13mech4_land=(p,x)=>V_r13mech4(F_r13mech4_land(p,x),[[qd(qm(x,x),qm(Q(2),p.b)),'only the brakes are counted'],[qd(qm(x,x),qa(qa(p.b,p.d),p.t)),'the 2 is forgotten'],[qd(qm(x,x),qm(Q(2),qa(p.b,p.d))),'the turned blast is left out'],[qd(qm(x,x),qm(Q(2,3),qa(qa(p.b,p.d),p.t))),'the decelerations are averaged, not added']],'metres');
T('13·mech4.land','13·mech4','metres a second','metres','the landing technique',
  (q,c)=>qf(q.v)>=20&&qf(q.v)<=100?PK_r13mech4([[Q(3),'3.0',Q(1,2),'0.5',Q(6,5),'1.2'],[Q(3),'3.0',Q(1,2),'0.5',Q(3,2),'1.5'],[Q(3,2),'1.5',Q(1,2),'0.5',Q(6,5),'1.2'],[Q(3),'3.0',Q(1,2),'0.5',Q(1),'1.0']].map(([b,bs,d,ds,t,ts])=>({b,bs,d,ds,t,ts})),F_r13mech4_land,W_r13mech4_land,'metres',q):null,
  p=>'that is an airliner’s speed at touchdown; its wheel brakes slow it by '+p.bs+', the drag by '+p.ds+' and the turned blast by '+p.ts+' metres a second each second, taken as steady: find the ground roll, in metres',
  F_r13mech4_land,W_r13mech4_land);
//@src
S('13·mech4.s_run','13·mech4','metres a second','a vehicle on a mountain road',()=>{ const n=pk([10,14,15,20,21,25,28,30,35]), w=pk(WHO); return {v:Q(n),story:w+' drives down the mountain road from '+AT()+' at '+n+' metres a second.'}; });
S('13·mech4.s_brake','13·mech4','kilojoules','a car braking to a stop',()=>{ const n=pk([90,180,270,360,450,540]), w=pk(WHO); return {v:Q(n),story:w+' brakes to a stop outside '+AT()+', and the stop puts '+n+' kilojoules of heat into the car’s brakes.'}; });
