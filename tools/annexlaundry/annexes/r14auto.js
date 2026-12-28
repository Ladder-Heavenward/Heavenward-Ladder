/* 14·auto How Does Oil Pass Torque in a Torque Converter? (road vehicles, rung 14). Techniques: coupling, multiplication, stall,
   lock-up, pulley, ratio. Numbers only from the page: 3 percent slip (2000 rpm to 1940), 150 N m; torque ratio about 2 at stall;
   the converter takes 50 N m at 1000 rpm, growing as the speed squared; 30 kW at 0.97, 0.9 kW heating the oil; pulley radii 0.03 and
   0.07 m, their sum fixed; turning effect 200 N m less 20 for each thousand rpm, most power at 5000 rpm.
   Other slips, ratios, capacities and radii are cases.
   No link: the multiplication technique's share of power passed, s(2.2 − 1.4s), is exact at the page's speed ratios only rarely, so the
   stator's link carries the torque ratio alone. */
//@nl
const W_r14auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lock-up: the power through an open converter running as a coupling to the heat a lock-up clutch saves, power × the slip */
nl('14·auto.heat',{cite:'the lock-up technique',mk:()=>({e:pick([95,96,97,98])}),
  say:(p,x,nm)=>'a torque converter running as a coupling takes '+nm+' kilowatts in at its pump, its turbine turning at '+p.e+' percent of the pump’s speed; give the kilowatts a lock-up clutch saves from heating the oil',
  f:(x,p)=>qpos(x)?qm(x,Q(100-p.e,100)):null,
  w:(x,p)=>W_r14auto(qm(x,Q(100-p.e,100)),[['the power passed is given, not the heat',qm(x,Q(p.e,100))],['all the power is taken to heat the oil, as at a start',x],['the slip in percent is read as kilowatts',Q(100-p.e)],['the slip is counted twice, once at each fan',qm(x,Q(2*(100-p.e),100))]]),
  ln:(x,p,r)=>'heat = power × (1 − speed ratio) = '+qs(x)+' × (1 − '+qs(Q(p.e,100))+') = '+r});
/* ratio: a turning effect falling in a straight line, a − b·x, gives most power a·x − b·x² where its slope is 0, at x = a ÷ 2b */
nl('14·auto.target',{cite:'the ratio technique',mk:()=>({b:pick([10,20,25,40,50])}),
  say:(p,x,nm)=>'an engine’s turning effect at full throttle is '+nm+' N m less '+p.b+' for each thousand rpm, and its power is the turning effect times the speed; give the speed of most power, in thousands of rpm, where the power’s slope is 0',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(1,2*p.b)); return qlt(Q(2),r)&&qlt(r,Q(9))?r:null; },
  w:(x,p)=>W_r14auto(qm(x,Q(1,2*p.b)),[['the speed where the turning effect falls to nothing is given',qm(x,Q(1,p.b))],['the slope of the turning effect is set to 0, not the power’s, and the 2 is put on twice',qm(x,Q(1,4*p.b))],['the 2 thousand rpm where the straight line starts is added on',qa(qm(x,Q(1,2*p.b)),Q(2))]]),
  ln:(x,p,r)=>'P ∝ x('+qs(x)+' − '+p.b+'x), P′ = '+qs(x)+' − '+(2*p.b)+'x = 0, x = '+qs(x)+' ÷ '+(2*p.b)+' = '+r});
sd('14·auto.figs','14·auto','power and turning-effect figures',()=>pick([20,30,40,50,60,100,150,160,200,240,300]));
//@st
const OK_r14auto=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||v.p>1e15) return false;
  const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=(/^([a-z-]+)/.exec(String(u||''))||['',''])[1], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; }
    let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d>1&&v.q<=12&&v.p<=60000; }
  return v.q<=12&&v.p<=60000; };
const V_r14auto=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r14auto=(cases,F,W,u,x)=>{ const cs=cases.filter(p=>OK_r14auto(F(p,x),u)&&W(p,x).length>=2); return cs.length?pk(cs):null; };
/* coupling: the pump's speed to the turbine's, a few percent of slip */
const F_r14auto_cpl=(p,x)=>qm(x,Q(100-p.s,100)),
  X_r14auto_cpl=(p,x)=>V_r14auto(F_r14auto_cpl(p,x),'turns a minute',[[qm(x,Q(p.s,100)),'the slip is given, not the turbine’s speed'],[qm(x,Q(100+p.s,100)),'the turbine is taken to turn faster than the pump'],[qa(x,Q(-p.s)),'the slip in percent is taken off as turns a minute'],[qd(x,Q(100-p.s,100)),'the share is divided, not multiplied']]);
T('14·auto.coupling','14·auto','turns a minute','turns a minute','the coupling technique',
  q=>qf(q.v)>=50&&qf(q.v)<=30000?P_r14auto([2,3,4,5].map(s=>({s})),F_r14auto_cpl,X_r14auto_cpl,'turns a minute',q.v):null,
  p=>'that is the speed of the pump of a fluid coupling, which passes the turning effect it takes in; oil flows round its ring only while the turbine turns slower, here with '+p.s+' percent of slip: find the turbine’s speed, in turns a minute',
  F_r14auto_cpl,X_r14auto_cpl);
/* stall: engine speed to the turning effect the converter takes, K at 1000 rpm times the speed ratio squared */
const F_r14auto_stall=(p,x)=>qm(Q(p.K),qm(qm(x,x),Q(1,1000000))),
  X_r14auto_stall=(p,x)=>V_r14auto(F_r14auto_stall(p,x),'newton metres of turning push',[[qm(Q(p.K),qm(x,Q(1,1000))),'the take is taken to grow as the speed, not its square'],[qm(Q(p.K),qm(qm(x,qm(x,x)),Q(1,1000000000))),'the speed is cubed'],[qd(Q(p.K),qm(qm(x,x),Q(1,1000000))),'the speed ratio is turned over'],[Q(p.K),'the take at 1000 rpm is used at every speed']]);
T('14·auto.stall','14·auto','turns a minute','newton metres of turning push','the stall technique',
  (q,c)=>qf(q.v)>=200&&qf(q.v)<=7000?P_r14auto([40,50,60,80,100].map(K=>({K})),F_r14auto_stall,X_r14auto_stall,'newton metres of turning push',q.v):null,
  p=>'that is an engine’s speed against a torque converter whose turbine is held still; the converter takes '+p.K+' N m at 1000 rpm, and its take grows as the engine speed squared: find the turning effect it takes at that speed, in newton metres',
  F_r14auto_stall,X_r14auto_stall);
/* multiplication: the engine's turning effect at stall to the turbine's, times the torque ratio */
const F_r14auto_stat=(p,x)=>qm(x,p.R),
  X_r14auto_stat=(p,x)=>V_r14auto(F_r14auto_stat(p,x),'newton metres of turning push',[[x,'the converter is taken as a coupling, out equal to in'],[qd(x,p.R),'the torque ratio divides instead of multiplies'],[qa(x,p.R),'the torque ratio is added on'],[qm(x,qa(p.R,Q(-1))),'only the stator’s own push is given']]);
T('14·auto.stator','14·auto','newton metres of turning push','newton metres of turning push','the multiplication technique',
  q=>qf(q.v)<=2000?P_r14auto([Q(2),Q(11,5),Q(9,5),Q(12,5),Q(5,2)].map(R=>({R})),F_r14auto_stat,X_r14auto_stat,'newton metres of turning push',q.v):null,
  p=>'that is the turning effect an engine gives a torque converter at its stall speed; the stator, held by its one-way clutch, adds its push so that with the turbine still the torque ratio is '+qs(p.R)+': find the turning effect passed to the gearbox, in newton metres',
  F_r14auto_stat,X_r14auto_stat);
/* pulley: the engine pulley's speed to the output's, times the input radius over the output radius, the radii keeping a fixed sum */
const F_r14auto_pul=(p,x)=>qm(x,Q(p.a,p.b)),
  X_r14auto_pul=(p,x)=>V_r14auto(F_r14auto_pul(p,x),'turns a minute',[[qm(x,Q(p.b,p.a)),'the ratio is turned over'],[qm(x,Q(p.a,p.a+p.b)),'the radius is divided by the fixed sum'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the radii are squared, as for areas']]);
T('14·auto.pulley','14·auto','turns a minute','turns a minute','the pulley technique',
  q=>qf(q.v)>=50&&qf(q.v)<=30000?P_r14auto([[30,70],[70,30],[40,60],[60,40],[35,65],[65,35],[45,55]].map(([a,b])=>({a,b})),F_r14auto_pul,X_r14auto_pul,'turns a minute',q.v):null,
  p=>'that is the speed of the engine’s pulley of a belt gearbox; the steel belt rides at '+p.a+' mm on it and at '+p.b+' mm on the output pulley, and the ratio is the output radius over the input radius: find the output pulley’s speed, in turns a minute',
  F_r14auto_pul,X_r14auto_pul);
//@src
S('14·auto.s_eng','14·auto','turns a minute','an engine’s speed',()=>{ const n=pk([1000,1500,1800,2000,2200,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads an engine’s speed at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('14·auto.s_tq','14·auto','newton metres of turning push','an engine’s turning effect',()=>{ const n=pk([150,180,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' reads from an engine’s test sheet at '+AT()+' that at full throttle it gives '+n+' newton metres.'}; });
