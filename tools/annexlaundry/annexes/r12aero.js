/* 12·aero How Does a Helicopter Stop Itself Spinning? (aircraft, rung 12). Techniques: turning-back, tail-push, tail-cost, opposite-pair,
   two-lift. Numbers only from the page: 300 kW at 6 turns each second, 50,000 J a turn; tail arm 6 m (7.5 m longer); disc 2 m² in air of
   1.2 kg a cubic metre, the far air twice the disc's speed, blade drag about half again; two rotors each half the engine, one given a tenth
   more and one a tenth less; cargo helicopter 100 kN, rotors 12 m apart, balance point 4 m behind the front rotor.
   The turning effect itself is the work in one turn over 2π, never an exact rational, so the turning-back link stops at the work in one
   turn; the other links take a turning effect handed in by the web. Air speed through the disc from the push needs a root, so the
   tail-cost link goes from the speed to the push. */
//@nl
const W_r12aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tail-cost: the power a tail rotor spends throwing air, plus about half again for its blades' drag */
nl('12·aero.drag',{cite:'the tail-cost technique',mk:()=>({}),
  say:(p,x,nm)=>'a tail rotor spends '+nm+' kW throwing air in a hover, and its blades’ drag on the air adds about half again; give the power it takes in all, in kW',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(3,2)):null,
  w:x=>W_r12aero(qm(x,Q(3,2)),[['only the half added for blade drag is given',qm(x,Q(1,2))],['half again is read as twice',qm(x,Q(2))],['the drag is taken as a tenth of the engine and added as a tenth',qm(x,Q(11,10))]]),
  ln:(x,p,r)=>qs(x)+' × 3/2 = '+r});
sd('12·aero.kw','12·aero','tail-rotor powers in kW before blade drag',()=>pick([10,12,16,18,20,22,24,30]));
//@st
SING['kilonewtons']='kilonewton';
const SI_r12aero=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r12aero=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r12aero(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r12aero=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12aero(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* turning-back: kilowatts fed to a main rotor to the joules of work in one turn, power over turns each second */
const F_r12aero_turn=(p,x)=>qd(qm(x,Q(1000)),Q(p.n)), W_r12aero_turn=(p,x)=>V_r12aero(F_r12aero_turn(p,x),[[qm(qm(x,Q(1000)),Q(p.n)),'the power is multiplied by the turns each second instead of divided'],[qd(x,Q(p.n)),'the kilowatts are not turned into watts'],[qd(qm(x,Q(1000)),Q(60*p.n)),'the turns each second are taken as turns a minute'],[qm(x,Q(1000)),'the turns are left out, so a second’s work is taken for one turn']],[0]);
T('12·aero.turn','12·aero','kilowatts','joules','the turning-back technique',
  q=>{ const n=pk([4,5,6,8,10].filter(n=>{ const p={n}; return OK_r12aero(F_r12aero_turn(p,q.v),[0])&&W_r12aero_turn(p,q.v).length>=2; })); return n?{n}:null; },
  p=>'that is the power an engine feeds to a helicopter’s main rotor, which turns '+p.n+' times each second; power is work each second, so the work in one turn is the power over the turns each second, and the same turning effect pushes the body round the other way: find the work done in one turn in joules',
  F_r12aero_turn,W_r12aero_turn);
/* tail-push: a turning effect on the body to the tail rotor's push, the turning effect over the arm */
const F_r12aero_tail=(p,x)=>qd(x,p.a), W_r12aero_tail=(p,x)=>V_r12aero(F_r12aero_tail(p,x),[[qm(x,p.a),'the turning effect is multiplied by the arm, not divided'],[x,'the turning effect is taken as the push, the arm left out'],[qd(x,qm(p.a,Q(2))),'the arm is doubled, as if measured to the far tip of the tail rotor'],[qd(p.a,x),'the ratio is turned over']],[0,-6]);
T('12·aero.tail','12·aero','newton metres of turning push','newtons','the tail-push technique',
  q=>{ const a=pk([Q(5),Q(6),Q(15,2),Q(8),Q(10)].filter(a=>{ const p={a}; return OK_r12aero(F_r12aero_tail(p,q.v),[0,-6])&&W_r12aero_tail(p,q.v).length>=2; })); return a?{a}:null; },
  p=>'that is the turning effect a main rotor puts on a helicopter’s body; a small rotor on the tail, '+qs(p.a)+' m behind the main rotor’s shaft, must push sideways so that its push times that arm matches it: find the tail rotor’s push in newtons',
  F_r12aero_tail,W_r12aero_tail);
/* tail-cost: the air's speed through a tail rotor's disc to its push, twice the density times the area times the speed squared */
const F_r12aero_disc=(p,x)=>qm(qm(Q(12,5),Q(p.A)),qm(x,x)), W_r12aero_disc=(p,x)=>V_r12aero(F_r12aero_disc(p,x),[[qm(qm(Q(6,5),Q(p.A)),qm(x,x)),'the far air’s doubling is left out: the density times the area times the speed squared'],[qm(qm(Q(12,5),Q(p.A)),x),'the speed is not squared'],[qm(qm(Q(24,5),Q(p.A)),qm(x,x)),'the far speed, twice the disc’s, is squared in place of the disc’s and the 2 kept as well'],[qm(qm(Q(6,5),Q(p.A)),x),'the speed is not squared and the 2 is left out']],[0,-6]);
T('12·aero.disc','12·aero','metres a second','newtons','the tail-cost technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p>40*q.v.q) return null; const A=pk([1,2,3].filter(A=>{ const p={A}; return OK_r12aero(F_r12aero_disc(p,q.v),[0,-6])&&W_r12aero_disc(p,q.v).length>=2; })); return A?{A}:null; },
  p=>'that is the speed of the air through a tail rotor’s disc of '+p.A+' square metre'+(p.A===1?'':'s')+', in air of 1.2 kg a cubic metre; far behind, the air moves twice as fast, so the push is twice the density times the area times the speed squared: find the push in newtons',
  F_r12aero_disc,W_r12aero_disc);
/* opposite-pair: each of two opposite rotors' turning effect at an even split to the body's turning effect when one is given f more power and the other f less */
T('12·aero.opp','12·aero','newton metres of turning push','newton metres of turning push','the opposite-pair technique',
  q=>{ const f=pk([Q(1,10),Q(1,20),Q(1,5),Q(1,4)].filter(f=>OK_r12aero(qm(q.v,qm(f,Q(2)))))); return f?{f}:null; },
  p=>'that is the turning effect of each of two rotors on one shaft line, turning opposite ways, when each takes half the engine; to swing the body the top rotor is given '+qs(p.f)+' more of its power and the bottom one '+qs(p.f)+' less, at the same turns, and the body feels the difference of their turning effects: find that difference in newton metres',
  (p,x)=>qm(x,qm(p.f,Q(2))),
  (p,x)=>V_r12aero(qm(x,qm(p.f,Q(2))),[[qm(x,p.f),'only one rotor’s change is counted'],[qm(x,Q(2)),'the two turning effects are added, not taken one from the other'],[qm(x,qa(Q(1),p.f)),'the top rotor’s turning effect is taken alone']]));
/* two-lift: a cargo helicopter's weight to one rotor's share, the reverse ratio of the distances from the balance point */
T('12·aero.lift','12·aero','kilonewtons','kilonewtons','the two-lift technique',
  q=>{ const cs=[[12,4],[10,4],[12,3],[10,3],[8,2],[15,5],[12,5]].map(([L,a])=>({L,a,front:pk([true,false])})).filter(p=>{ const r=qm(q.v,Q(p.front?p.L-p.a:p.a,p.L)); return OK_r12aero(r,[3,-3])&&V_r12aero(r,[[qm(q.v,Q(p.front?p.a:p.L-p.a,p.L)),''],[qm(q.v,Q(1,2)),''],[qm(q.v,Q(p.front?p.L-p.a:p.a,p.front?p.a:p.L-p.a)),'']],[3,-3]).length>=2; }); return cs.length?pk(cs):null; },
  p=>'that is the weight of a long helicopter with one rotor near the nose and one near the tail, '+p.L+' m apart, its balance point '+p.a+' m behind the front rotor; the two lifts share the weight as two supports share a beam: find the '+(p.front?'front':'rear')+' rotor’s share in kilonewtons',
  (p,x)=>qm(x,Q(p.front?p.L-p.a:p.a,p.L)),
  (p,x)=>V_r12aero(qm(x,Q(p.front?p.L-p.a:p.a,p.L)),[[qm(x,Q(p.front?p.a:p.L-p.a,p.L)),'the ratio is not reversed: the rotor’s own distance from the balance point is put on top'],[qm(x,Q(1,2)),'the weight is shared equally, as if the balance point sat midway'],[qm(x,Q(p.front?p.L-p.a:p.a,p.front?p.a:p.L-p.a)),'the two distances are set over each other, not over the span']],[3,-3]));
//@src
S('12·aero.s_engine','12·aero','kilowatts','a helicopter engine’s power',()=>{ const n=pk([150,200,240,300,360,400,450,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a light helicopter at '+AT()+': its engine drives the main rotor with '+n+' kilowatts.'}; });
S('12·aero.s_cargo','12·aero','kilonewtons','a loaded cargo helicopter',()=>{ const n=pk([60,80,90,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' loads a long cargo helicopter with two rotors at '+AT()+': it weighs '+n+' kilonewtons.'}; });
S('12·aero.s_torque','12·aero','newton metres of turning push','a main rotor’s turning effect',()=>{ const n=pk([3600,4800,6000,7200,9000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a helicopter gearbox’s sheet at '+AT()+' that its main rotor is driven with a turning effect of '+n.toLocaleString('en-US')+' newton metres.'}; });
