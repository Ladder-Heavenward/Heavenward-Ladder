/* 13·mech How Much Power Does a Car Need to Climb? (mechanical engineering, rung 13). Techniques: force-times-speed, climbing-power,
   steady-climb (the rolling law and the air law), wheel-force. Force-times-speed and climbing-power already have live links
   (13·mech.push, .drive, .fv, .up, .pump, .tow); these add the two laws, the whole steady-climb sum and the wheel force.
   Numbers only from the page: g ≈ 9.8; rolling share c 0.010 to 0.015 for a car (0.012 used), about 0.006 for a loaded truck; air
   k 0.3 to 0.4 kg/m for a car (0.36 used), 3 to 4 for a truck (3.6 used); shares down the chain 0.97 × 0.98 × 0.97 ≈ 0.92 (100 kW gives
   92 kW, 18,400 N at 5 m/s); first gear 5 m/s, top gear 30 m/s. The steady-climb cases (a 1 tonne car on a grade of 1 in 20 with c = 0.01,
   k = 0.4) and other speeds and masses are cases. Masses are in tonnes: kilograms from 1,000 up cannot be written with a front part.
   No link: the horse (745.7 W) gives no exact amounts worth walking, and the tangent steps for the truck's top speed belong to 13m. */
//@st
const B_r13mech=BigInt, PR_r13mech=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13mech={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13mech){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13mech[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13mech[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13mech(Math.round(v.p)), d=B_r13mech(v.q); if(k>=0) n*=B_r13mech(10)**B_r13mech(k); else d*=B_r13mech(10)**B_r13mech(-k); if(n%d!==B_r13mech(0)) continue; const t=n/d; if(t>=B_r13mech(10)&&t<B_r13mech(10000)) return true; } return false; };
const V_r13mech=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13mech(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13mech=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13mech(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* rolling law: a vehicle's mass in tonnes to the tyres' pull back, c × m × g */
const F_r13mech_roll=(p,x)=>qm(x,qm(Q(9800),p.c)),
  W_r13mech_roll=(p,x)=>V_r13mech(F_r13mech_roll(p,x),[[qm(x,qm(Q(1000),p.c)),'the mass is used, not the weight: g is left out'],[qm(x,qm(Q(98),p.c)),'the tonnes are not turned into kilograms'],[qm(x,Q(9800)),'the whole weight is taken as the pull back'],[qm(x,qm(Q(980000),p.c)),'the share is read as a percent and multiplied by 100']],'newtons');
T('13·mech.roll','13·mech','tonnes','newtons','the steady-climb technique',
  q=>qf(q.v)<=60?PK_r13mech([[Q(1,100),'0.010','a car'],[Q(3,250),'0.012','a car'],[Q(3,200),'0.015','a car'],[Q(3,500),'0.006','a loaded truck']].map(([c,cs,who])=>({c,cs,who})),F_r13mech_roll,W_r13mech_roll,'newtons',q):null,
  p=>'that is the mass of '+p.who+' on good pavement, and by the rolling law its tyres pull back with a fixed share of its weight, here '+p.cs+', with g about 9.8 newtons a kilogram: find that pull, in newtons',
  F_r13mech_roll,W_r13mech_roll);
/* air law: speed to the air's pull back, k v² */
const F_r13mech_air=(p,x)=>qm(p.k,qm(x,x)),
  W_r13mech_air=(p,x)=>V_r13mech(F_r13mech_air(p,x),[[qm(p.k,x),'the speed is not squared'],[qm(p.k,qm(x,qm(x,x))),'the speed is cubed, as for the air’s power'],[qm(Q(2),qm(p.k,x)),'the slope 2kv is taken for the force'],[qm(x,x),'k is left out']],'newtons');
T('13·mech.air','13·mech','metres a second','newtons','the steady-climb technique',
  (q,c)=>qf(q.v)>=3&&qf(q.v)<=60?PK_r13mech([[Q(3,10),'0.3','a family car'],[Q(9,25),'0.36','a family car'],[Q(2,5),'0.4','a family car'],[Q(18,5),'3.6','a big truck']].map(([k,ks,who])=>({k,ks,who})),F_r13mech_air,W_r13mech_air,'newtons',q):null,
  p=>'that is the speed of '+p.who+', and by the air law the air pulls back on it with k times the speed squared, here k = '+p.ks+' kg/m: find the air’s pull, in newtons',
  F_r13mech_air,W_r13mech_air);
/* steady-climb: speed to the power at the wheels, (mg(r + c) + kv²)v */
const F_r13mech_steady=(p,x)=>qm(qa(qm(Q(p.m*98,10),p.rc),qm(p.k,qm(x,x))),x),
  W_r13mech_steady=(p,x)=>V_r13mech(F_r13mech_steady(p,x),[[qm(qa(qm(Q(p.m*98,10),p.r),qm(p.k,qm(x,x))),x),'the rolling law is left out'],[qm(qm(Q(p.m*98,10),p.rc),x),'the air law is left out'],[qa(qm(qm(Q(p.m*98,10),p.rc),x),qm(p.k,qm(x,x))),'the air’s pull is added as if it were a power, not times the speed'],[qm(qa(qm(Q(p.m*98,10),p.rc),qm(Q(3),qm(p.k,qm(x,x)))),Q(1)),'the slope P′(v) is given, not the power']],'watts');
T('13·mech.steady','13·mech','metres a second','watts','the steady-climb technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=40?PK_r13mech([{m:1000,r:Q(1,20),rs:'1 in 20',c:Q(1,100),cs:'0.010',rc:Q(3,50),k:Q(2,5),ks:'0.4'},{m:1500,r:Q(1,20),rs:'1 in 20',c:Q(1,100),cs:'0.010',rc:Q(3,50),k:Q(2,5),ks:'0.4'},{m:1000,r:Q(1,10),rs:'1 in 10',c:Q(1,100),cs:'0.010',rc:Q(11,100),k:Q(3,10),ks:'0.3'},{m:1500,r:Q(0),rs:'level',c:Q(1,100),cs:'0.010',rc:Q(1,100),k:Q(2,5),ks:'0.4'}],F_r13mech_steady,W_r13mech_steady,'watts',q):null,
  p=>'that is the steady speed of a car of '+p.m.toLocaleString('en-US')+' kg on a road '+(p.rs==='level'?'that is level':'that rises '+p.rs)+', with a rolling share of '+p.cs+', an air constant k of '+p.ks+' kg/m and g about 9.8; at a steady speed it needs (mg(r + c) + kv²)v at its wheels: find that power, in watts',
  F_r13mech_steady,W_r13mech_steady);
/* wheel-force: an engine's power to the push at the wheels, power × shares passed on ÷ speed */
const F_r13mech_wheel=(p,x)=>qd(qm(qm(x,Q(1000)),p.s),Q(p.v)),
  W_r13mech_wheel=(p,x)=>V_r13mech(F_r13mech_wheel(p,x),[[qd(qm(x,Q(1000)),Q(p.v)),'the losses down the chain are left out'],[qm(qm(qm(x,Q(1000)),p.s),Q(p.v)),'the power is multiplied by the speed'],[qd(qm(x,p.s),Q(p.v)),'the kilowatts are not turned into watts'],[qd(qm(qm(x,Q(1000)),qa(Q(1),qn(p.s))),Q(p.v)),'the share lost is used, not the share passed on']],'newtons');
T('13·mech.wheel','13·mech','kilowatts','newtons','the wheel-force technique',
  q=>qf(q.v)>=5&&qf(q.v)<=500?PK_r13mech([Q(23,25),Q(9,10)].flatMap(s=>[5,10,20,30].map(v=>({s,v,ss:s.q===25?'0.92':'0.9'}))),F_r13mech_wheel,W_r13mech_wheel,'newtons',q):null,
  p=>'that is an engine’s power, and its gearbox, final gears and tyres pass on '+p.ss+' of it between them; at '+p.v+' metres a second the push at the wheels is the power that arrives over the speed: find that push, in newtons',
  F_r13mech_wheel,W_r13mech_wheel);
//@src
S('13·mech.s_car','13·mech','tonnes','a car and its load',()=>{ const n=pk([Q(1),Q(6,5),Q(3,2),Q(2),Q(5,2)]), w=pk(WHO); return {v:n,story:w+'’s car, with its load, weighs '+qf(n)+' tonne'+(qe(n,Q(1))?'':'s')+' as it sets off from '+AT()+'.'}; });
