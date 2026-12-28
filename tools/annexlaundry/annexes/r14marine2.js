/* 14·marine2 How Does a Propeller Push Water? (boats and ships, rung 14). Techniques: pitch, slip, open-water, working-point,
   boiling-figure, blade-area. Numbers only from the page: pitch 5 m, 7 m across, 1.5 turns a second, 7.5 m/s; 6.69 m/s made; wake share
   0.35 on a full bulk carrier, 0.15 to 0.25 on a slim ship; speed of advance 4.35 m/s, real slip 0.42; J = V_A/(nD) = 0.414; thrust
   deduction about 0.2, 908 kN against 726 kN; stopped-water push half of 1025 times the speed squared; blade area share
   (1.3 + 0.3Z)T/((p₀ − p_v)D²) + 0.2. Other pitches, turns, shares, pushes and diameters are made-up cases.
   No link: the stopped-water push, half of 1025 times the speed squared, leaves too many figures for nearly every speed (the push
   that keeps water from boiling is linked); the open-water thrust and turning figures carry ρn²D⁴ and D⁵ and the useful share 2π, never an exact amount here (the
   advance ratio is linked); the working point is read where two curves cross on a chart (its thrust deduction is linked). */
//@nl
const W_r14marine2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slip: one less the speed the water arrives at over the thread's advance a second */
nl('14·marine2.slip',{cite:'the slip technique',mk:()=>({a:pick([Q(15,2),Q(6),Q(8),Q(10),Q(9),Q(12)])}),
  say:(p,x,nm)=>'a propeller’s thread would advance '+qs(p.a)+' metres a second through a solid nut, and the water reaches it at '+nm+' metres a second; give the slip, the share of the thread’s advance it does not make',
  f:(x,p)=>qpos(x)&&qlt(x,p.a)?qsub(Q(1),qd(x,p.a)):null,
  w:(x,p)=>W_r14marine2(qsub(Q(1),qd(x,p.a)),[['the share made is given, not the share lost',qd(x,p.a)],['the speeds’ difference is left in metres a second',qsub(p.a,x)],['the difference is divided by the water’s speed, not the thread’s',qd(qsub(p.a,x),x)]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' ÷ '+qs(p.a)+' = '+r});
/* open-water: the advance ratio, the speed of advance over the turns a second times the diameter */
nl('14·marine2.adv',{cite:'the open-water technique',mk:()=>pick([{n:Q(3,2),D:4},{n:Q(2),D:5},{n:Q(2),D:4},{n:Q(1),D:5},{n:Q(3,2),D:6},{n:Q(1),D:6}]),
  say:(p,x,nm)=>'water reaches a propeller '+p.D+' m across at '+nm+' metres a second, and it turns '+(qe(p.n,Q(1))?'once':qs(p.n)+' times')+' a second; give its advance ratio J, the speed of advance over the turns a second times the diameter',
  f:(x,p)=>qpos(x)&&qlt(x,Q(30))?qd(x,qm(p.n,Q(p.D))):null,
  w:(x,p)=>W_r14marine2(qd(x,qm(p.n,Q(p.D))),[['the diameter is left out',qd(x,p.n)],['the turns are left out',qd(x,Q(p.D))],['the ratio is turned over',qd(qm(p.n,Q(p.D)),x)],['the turns are taken a minute',qd(x,qm(qm(p.n,Q(60)),Q(p.D)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(p.n)+' × '+p.D+') = '+r});
/* blade-area: the least blade area share, (1.3 + 0.3Z)T over (p₀ − p_v)D², plus 0.2 behind one screw */
const DZ_r14marine2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
nl('14·marine2.area',{cite:'the blade-area technique',mk:()=>pick([{Z:4,P:125,D:Q(4)},{Z:4,P:150,D:Q(5)},{Z:5,P:140,D:Q(4)},{Z:4,P:100,D:Q(2)},{Z:4,P:100,D:Q(1,2)},{Z:5,P:112,D:Q(1,2)},{Z:3,P:110,D:Q(1,2)},{Z:4,P:125,D:Q(1)}]),
  say:(p,x,nm)=>'a propeller of '+p.Z+' blades, '+DZ_r14marine2(p.D)+' m across, gives '+nm+' kN of thrust, and the air plus depth push less the vapour push at its shaft is '+p.P+' kPa; give the least blade area share the tank rule allows behind one screw',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(3000),x)) return null; const c=Q(13+3*p.Z,10), r=qa(qd(qm(c,x),qm(Q(p.P),qm(p.D,p.D))),Q(1,5)); return qlt(r,Q(2))?r:null; },
  w:(x,p)=>{ const c=Q(13+3*p.Z,10), PD=qm(Q(p.P),qm(p.D,p.D)), t=qd(qm(c,x),PD); return W_r14marine2(qa(t,Q(1,5)),[['the 0.2 behind one screw is left off',t],['the blade count is left out of the factor',qa(qd(qm(Q(13,10),x),PD),Q(1,5))],['the diameter is not squared',qa(qd(qm(c,x),qm(Q(p.P),p.D)),Q(1,5))],['each blade is given its own 0.2',qa(t,Q(p.Z,5))]]); },
  ln:(x,p,r)=>'(1.3 + 0.3 × '+p.Z+') × '+qs(x)+' ÷ ('+p.P+' × '+DZ_r14marine2(p.D)+'²) + 0.2 = '+r});
sd('14·marine2.figures','14·marine2','thrusts and speeds',()=>pick([pick([400,600,750,800,1200,80,100,4,6,8,13]),pick([3,4,5,6,8,9])]));
//@st
const F_r14marine2=a=>a.p/a.q;
const qsubS_r14marine2=(a,b)=>qa(a,qn(b));
const D_r14marine2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const SI_r14marine2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14marine2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14marine2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pitch: metres of pitch to the thread's advance each second, the pitch times the turns a second */
T('14·marine2.thread','14·marine2','metres','metres a second','the pitch technique',
  q=>{ if(!(q.v.p>0)||F_r14marine2(q.v)>15) return null; const n=pk([Q(3,2),Q(2),Q(1),Q(5,2),Q(3),Q(5,4)].filter(n=>nice(qm(q.v,n)))); return n?{n}:null; },
  p=>'that is a ship propeller’s pitch, how far its thread would advance in one turn through a solid nut, and it turns '+(qe(p.n,Q(1))?'once':D_r14marine2(p.n)+' times')+' a second, '+D_r14marine2(qm(p.n,Q(60)))+' a minute: find the thread’s advance each second, in metres a second',
  (p,x)=>qm(x,p.n),
  (p,x)=>V_r14marine2(qm(x,p.n),[[qd(x,p.n),'the pitch is divided by the turns'],[qm(x,qm(p.n,Q(60))),'the turns a minute are used'],[x,'one turn a second is taken'],[qd(x,qm(p.n,Q(60))),'the pitch is divided by the turns a minute']]));
/* slip: metres a second of ship to the speed of advance, the ship's speed times one less the wake share */
T('14·marine2.wake','14·marine2','metres a second','metres a second','the slip technique',
  q=>{ if(!(q.v.p>0)||F_r14marine2(q.v)>30) return null; const w=pk([Q(7,20),Q(1,5),Q(1,4),Q(3,20),Q(3,10)].filter(w=>nice(qm(q.v,qsubS_r14marine2(Q(1),w))))); return w?{w}:null; },
  p=>'that is a ship’s speed through the water; the hull drags a layer of water forward, thickest at the stern, and at the propeller the wake share, the share of the ship’s speed the water has lost, is '+D_r14marine2(p.w)+': find the speed of advance, the speed at which the water arrives at the propeller, in metres a second',
  (p,x)=>qm(x,qsubS_r14marine2(Q(1),p.w)),
  (p,x)=>V_r14marine2(qm(x,qsubS_r14marine2(Q(1),p.w)),[[qm(x,p.w),'the speed lost is given, not the speed left'],[qm(x,qa(Q(1),p.w)),'the wake share is added'],[x,'the ship’s own speed is used, hiding the wake'],[qd(x,qa(Q(1),p.w)),'the ship’s speed is divided by one more the wake share']]));
/* working-point: kilonewtons of propeller thrust to the hull drag it pushes against, thrust times one less the thrust deduction */
T('14·marine2.drag','14·marine2','kilonewtons','kilonewtons','the working-point technique',
  q=>{ if(!(q.v.p>0)||F_r14marine2(q.v)>5000) return null; const t=pk([Q(1,5),Q(3,20),Q(1,4),Q(1,10),Q(3,10)].filter(t=>nice(qm(q.v,qsubS_r14marine2(Q(1),t))))); return t?{t}:null; },
  p=>'that is a propeller’s thrust behind a hull; drawing water in, it sucks on the stern and raises the hull’s drag, and the thrust deduction, the share of the thrust spent on that, is '+D_r14marine2(p.t)+': find the calm-water drag the thrust overcomes, in kilonewtons',
  (p,x)=>qm(x,qsubS_r14marine2(Q(1),p.t)),
  (p,x)=>V_r14marine2(qm(x,qsubS_r14marine2(Q(1),p.t)),[[qm(x,p.t),'the share spent on the stern is given'],[qm(x,qa(Q(1),p.t)),'the thrust deduction is added'],[x,'all the thrust is taken to meet the drag'],[qd(x,qsubS_r14marine2(Q(1),p.t)),'the thrust is divided by one less the deduction']]));
/* boiling-figure: kilopascals of depth push at a blade section to the push that keeps the water from boiling, air plus depth less vapour */
T('14·marine2.keep','14·marine2','kilopascals','kilopascals','the boiling-figure technique',
  q=>{ if(!(q.v.p>0)||F_r14marine2(q.v)>800) return null; const v=qa(q.v,Q(993,10)); return nice(v)&&SI_r14marine2(v)?{}:null; },
  ()=>'that is the push of the sea water’s depth above a propeller blade section; the air above adds 101 kilopascals, and the water’s vapour push, 1.7 kilopascals at 15 °C, is what the water boils at, so it comes off: find the push that keeps the water there from boiling, in kilopascals',
  (p,x)=>qa(x,Q(993,10)),
  (p,x)=>V_r14marine2(qa(x,Q(993,10)),[[qa(x,Q(101)),'the vapour push is not taken off'],[qa(x,Q(1027,10)),'the vapour push is added, not taken off'],[Q(993,10),'the depth is left out'],[qsubS_r14marine2(x,Q(17,10)),'the air above is left out']]),{par:1});
//@src
S('14·marine2.s_pitch','14·marine2','metres','a propeller’s pitch',()=>{ const n=pk([4,5,6,8,Q(9,2)]), w=pk(WHO), v=typeof n==='number'?Q(n):n; return {v,story:w+' reads a ship propeller’s pitch from its maker’s plate at '+AT()+': '+D_r14marine2(v)+' metres.'}; });
S('14·marine2.s_thrust','14·marine2','kilonewtons','a propeller’s thrust',()=>{ const n=pk([400,600,800,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship propeller’s thrust off a thrust meter on its shaft at '+AT()+': '+n+' kilonewtons.'}; });
S('14·marine2.s_depth','14·marine2','kilopascals','the depth push at a blade',()=>{ const n=pk([26,51,76,40,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the push of the sea water’s depth above the top of a ship’s propeller at '+AT()+': '+n+' kilopascals.'}; });
