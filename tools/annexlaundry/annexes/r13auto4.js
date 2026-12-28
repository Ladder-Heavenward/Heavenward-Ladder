/* 13·auto4 How Does a Macerating Pump Grind and Push? (road vehicles, rung 13). Techniques: macerator, oil-drive, head, duty-point,
   small-bore. Numbers only from the page: 4 blades, 24 holes, 3000 turns a minute; oil at 20 MPa, 0.0001 m³ (100 cm³) a turn, 2000 J a
   turn; a pump adding 300 kPa, load 1000 kg a cubic metre, 10 N/kg; pump 33 m shut, 6 m less for each litre a second; line climbs 6 m,
   rubbing 8 m at 1 L/s as the square of the flow; a quarter of the area gives four times the speed, rubbing as one over the bore to the
   fifth. Other volumes, flows, densities and narrowings are cases.
   Turning effect from work each turn needs 2π, so the oil-drive links stop at the work and the speed; the macerator's shear force needs
   a strength the page does not give, so its link counts cuts. */
//@nl
const W_r13auto4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* macerator: cuts each second through one hole, blades × turns a second */
nl('13·auto4.cuts',{cite:'the macerator technique',mk:()=>({b:pick([3,4,6])}),
  say:(p,x,nm)=>'a macerating cutter has '+p.b+' blades sweeping a plate of holes and turns '+nm+' times a minute; give the cuts each second through each hole',
  f:(x,p)=>{ const n=wh(x); return n&&n>=60&&n%60===0&&n*p.b/60<=999?Q(n*p.b/60):null; },
  w:(x,p)=>{ const n=wh(x); return W_r13auto4(Q(n*p.b/60),[['the turns a minute are not changed to turns a second',n*p.b],['the blades are left out',n/60],['the cuts in one turn are given',p.b],['the blades are counted twice, once for each edge of a hole',n*p.b/30]]); },
  ln:(x,p,r)=>p.b+' × '+qs(x)+' ÷ 60 = '+r});
/* macerator: cuts each turn, blades × holes */
nl('13·auto4.perturn',{cite:'the macerator technique',mk:()=>({b:pick([3,4,6])}),
  say:(p,x,nm)=>'a macerating cutter has '+p.b+' blades spinning against a plate drilled with '+nm+' holes, each blade shearing at each hole it sweeps; give the cuts each turn',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.b<=999?Q(n*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r13auto4(Q(n*p.b),[['the blades and holes are added, not multiplied',n+p.b],['the blades are left out',n],['each cut is counted at both edges of the hole',2*n*p.b],['only one blade is counted',n]]); },
  ln:(x,p,r)=>p.b+' × '+qs(x)+' = '+r});
/* duty-point: the head a line needs at a flow, climb 6 m + 8 m × flow² */
nl('13·auto4.line',{cite:'the duty-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a discharge line climbs 6 m, and its rubbing spends 8 m at 1 L/s, growing as the square of the flow; give the head in metres the line needs at '+nm+' L/s',
  f:x=>qpos(x)&&qlt(x,Q(5))?qa(Q(6),qm(Q(8),qm(x,x))):null,
  w:x=>W_r13auto4(qa(Q(6),qm(Q(8),qm(x,x))),[['the rubbing is taken in straight proportion to the flow',qa(Q(6),qm(Q(8),x))],['the climb is left out',qm(Q(8),qm(x,x))],['the flow is doubled instead of squared',qa(Q(6),qm(Q(16),x))],['the 8 m is squared with the flow',qa(Q(6),qm(Q(64),qm(x,x)))]]),
  ln:(x,p,r)=>'6 + 8 × '+qs(x)+'² = '+r});
/* duty-point: the head a pump gives at a flow, 33 m shut less 6 m for each litre a second */
nl('13·auto4.pump',{cite:'the duty-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a pump holds up 33 m with its outlet shut and gives 6 m less for each litre a second it delivers; give the head in metres it gives at '+nm+' L/s',
  f:x=>qpos(x)&&qlt(x,Q(5))?qsub(Q(33),qm(Q(6),x)):null,
  w:x=>W_r13auto4(qsub(Q(33),qm(Q(6),x)),[['the shut-off head is taken at every flow',33],['the fall is added instead of taken off',qa(Q(33),qm(Q(6),x))],['only the fall is given',qm(Q(6),x)],['the fall is taken once whatever the flow',27]]),
  ln:(x,p,r)=>'33 − 6 × '+qs(x)+' = '+r});
/* small-bore: a bore n times narrower at the same flow, rubbing per metre as one over the bore to the fifth */
nl('13·auto4.fifth',{cite:'the small-bore technique',mk:()=>({}),
  say:(p,x,nm)=>'a discharge line is swapped for one whose bore is '+nm+' times narrower, carrying the same flow; the speed grows as one over the bore squared and the rubbing per metre as the speed squared over the bore: give how many times the rubbing per metre grows',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=3?Q(Math.pow(n,5)):null; },
  w:x=>{ const n=wh(x); return W_r13auto4(Q(Math.pow(n,5)),[['the rubbing is taken in step with the bore',n],['only the speed’s growth is counted',n*n],['the speed’s growth is squared but the bore is left out',Math.pow(n,4)],['the rubbing is taken to double when the bore halves, as if straight',2*n]]); },
  ln:(x,p,r)=>'speed × '+qs(x)+'², rubbing × ('+qs(x)+'²)² × '+qs(x)+' = '+qs(x)+'⁵ = '+r});
sd('13·auto4.counts','13·auto4','holes, flows, speeds and narrowings',()=>pick([pick([12,16,24,30]),pick([Q(1,2),Q(1),Q(3,2),Q(2),Q(5,4),Q(7,4)]),pick([1200,1500,3000]),pick([2,3])]));
//@st
const SI_r13auto4=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13auto4=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r13auto4(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r13auto4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13auto4(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const pick_r13auto4=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13auto4(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
const J_r13auto4=[0,-9,9], M_r13auto4=[0,-9,3], MS_r13auto4=[0,-9,3];
/* oil-drive: oil pressure to the work each turn, pressure × volume a turn (a megapascal times a cubic centimetre is a joule) */
const F_r13auto4_work=(p,x)=>qm(x,Q(p.v)),
  W_r13auto4_work=(p,x)=>V_r13auto4(F_r13auto4_work(p,x),[[qm(x,Q(p.v,1000)),'the megapascals are taken as kilopascals'],[qm(x,Q(p.v*1000)),'the cubic centimetres are taken as litres'],[qm(x,Q(p.v,2)),'only half the turn is taken to do work'],[qd(x,Q(p.v)),'the volume divides instead of multiplies']],J_r13auto4);
T('13·auto4.work','13·auto4','megapascals','joules','the oil-drive technique',
  q=>pick_r13auto4([100,50,80,125,40].map(v=>({v})),F_r13auto4_work,W_r13auto4_work,J_r13auto4,q),
  p=>'that is the oil pressure driving the small oil motor of a macerating pump, which takes in '+p.v+' cm³ of oil each turn; the oil does its pressure times its volume of work on each turn, and a megapascal times a cubic centimetre is a joule: find the work each turn, in joules',
  F_r13auto4_work,W_r13auto4_work);
/* oil-drive: oil flow to the motor's speed, flow ÷ volume a turn */
const F_r13auto4_spd=(p,x)=>qd(x,p.v),
  W_r13auto4_spd=(p,x)=>V_r13auto4(F_r13auto4_spd(p,x),[[qm(x,p.v),'the flow is multiplied by the volume a turn'],[qd(qd(x,p.v),Q(60)),'the minutes are changed to seconds though the speed is asked a minute'],[qd(x,qm(p.v,Q(2))),'each turn is taken to take in twice its volume'],[qm(qd(x,p.v),Q(1,1000)),'the litres are taken as cubic metres']]);
T('13·auto4.spd','13·auto4','litres a minute','turns a minute','the oil-drive technique',
  q=>pick_r13auto4([Q(1,10),Q(1,20),Q(2,25),Q(1,8)].map(v=>({v})).filter(p=>qf(F_r13auto4_spd(p,q.v))<=6000),F_r13auto4_spd,W_r13auto4_spd,null,q),
  p=>'that is the oil flow to the small oil motor of a macerating pump, which takes in '+qf(p.v)+' litres each turn; its speed is the flow over its volume a turn: find its speed, in turns a minute',
  F_r13auto4_spd,W_r13auto4_spd);
/* head: a pump's pressure rise to its head, pressure ÷ (density × 10 N/kg) */
const F_r13auto4_head=(p,x)=>qm(x,Q(100,p.d)),
  W_r13auto4_head=(p,x)=>V_r13auto4(F_r13auto4_head(p,x),[[qm(x,Q(10000,p.d)),'the 10 N/kg is put on top'],[qm(x,Q(1,10*p.d)),'the kilopascals are taken as pascals'],[qm(x,Q(1000,p.d)),'the 10 N/kg is left out'],[qm(x,Q(p.d,100000)),'the density is put on top']],M_r13auto4);
T('13·auto4.head','13·auto4','kilopascals','metres','the head technique',
  q=>pick_r13auto4([1000,1250,1100].map(d=>({d})).filter(()=>qf(q.v)<=2000),F_r13auto4_head,W_r13auto4_head,M_r13auto4,q),
  p=>'that is the rise in pressure a pump gives a load of '+p.d.toLocaleString('en-US')+' kg a cubic metre; its head is the pressure over the density times 10 N/kg, a kilopascal being 1000 pascals: find the head, in metres',
  F_r13auto4_head,W_r13auto4_head);
/* small-bore: speed in a line to the speed in one k times narrower, × k² */
const F_r13auto4_bore=(p,x)=>qm(x,qm(p.k,p.k)),
  W_r13auto4_bore=(p,x)=>V_r13auto4(F_r13auto4_bore(p,x),[[qm(x,p.k),'the speed is taken to grow as the bore, not its square'],[qd(x,qm(p.k,p.k)),'the narrower line is taken to run slower'],[qm(x,qm(qm(p.k,p.k),qm(qm(p.k,p.k),p.k))),'the rubbing’s fifth power is used for the speed']],MS_r13auto4);
T('13·auto4.bore','13·auto4','metres a second','metres a second','the small-bore technique',
  q=>qf(q.v)<=3?pick_r13auto4([Q(2),Q(3),Q(3,2)].map(k=>({k})),F_r13auto4_bore,W_r13auto4_bore,MS_r13auto4,q):null,
  p=>'that is the speed of a chopped load in a discharge line; at the same flow, a line whose bore is '+qs(p.k)+' times narrower has one over '+qs(p.k)+'² of the area, and the speed is the flow over the area: find the speed in the narrower line, in metres a second',
  F_r13auto4_bore,W_r13auto4_bore);
//@src
S('13·auto4.s_rise','13·auto4','kilopascals','a pump’s rise in pressure',()=>{ const n=pk([200,250,300,330,400]), w=pk(WHO); return {v:Q(n),story:w+' tests a macerating pump at '+AT()+': it adds '+n+' kilopascals to the load.'}; });
S('13·auto4.s_oil','13·auto4','megapascals','oil from a truck',()=>{ const n=pk([10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+'’s septic truck at '+AT()+' sends oil to its pump’s motor at '+n+' megapascals.'}; });
S('13·auto4.s_flow','13·auto4','litres a minute','oil flow to a motor',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+'’s septic truck at '+AT()+' sends '+n+' litres of oil a minute to its pump’s motor.'}; });
