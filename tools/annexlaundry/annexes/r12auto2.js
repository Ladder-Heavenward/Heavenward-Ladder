/* 12·auto2 How Can One Gearset Give Several Ratios? (road vehicles, rung 12). Techniques: three-shaft, shared-sun, shift, speed-setter,
   power-split. Numbers only from the page: sun 30, ring 72 (Randy's set: ring held 3.4, sun held 1.42); two sets of sun 30 and ring 60:
   first 2.5, second 1.5, third 1, reverse 2; a clutch of 5,000 mm² at 1.2 N/mm², grip share 0.12, eight faces, middle radius 6 cm, about
   346 N m; sun 30 and ring 78, engine 2000 and ring 2500 give the sun 700, turning effects 30 : 78 : 108. Other tooth counts, faces and
   radii are cases.
   No link: the shift schedule (up and down road speeds) is read from a table of settings, not worked from an amount. */
//@st
const OK_r12auto2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r12auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12auto2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* three-shaft: the carrier's speed to the free shaft's when one shaft is held, S·s + R·r = (S + R)·c */
const F_r12auto2_held=(p,x)=>qm(x,p.ring?Q(p.S+p.R,p.S):Q(p.S+p.R,p.R)),
  W_r12auto2_held=(p,x)=>V_r12auto2(F_r12auto2_held(p,x),[[qm(x,p.ring?Q(p.R,p.S):Q(p.S,p.R)),'the held shaft’s teeth are used over the free one’s, as in a fixed pair of gears'],[qm(x,p.ring?Q(p.S+p.R,p.R):Q(p.S+p.R,p.S)),'the teeth on the wrong side are put under the sum'],[qm(x,Q(2)),'the carrier is taken as the mean of the sun and the ring, as if their teeth were equal'],[qm(x,p.ring?Q(p.S,p.S+p.R):Q(p.R,p.S+p.R)),'the ratio is turned over']]);
T('12·auto2.held','12·auto2','turns a minute','turns a minute','the three-shaft technique',
  q=>{ const cs=[]; [[30,72],[30,60],[24,60],[30,78],[20,70]].forEach(([S,R])=>[true,false].forEach(ring=>{ const p={S,R,ring}; if(OK_r12auto2(F_r12auto2_held(p,q.v))&&W_r12auto2_held(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is how fast the carrier of a gearset turns, with a sun of '+p.S+' teeth and a ring of '+p.R+'; the '+(p.ring?'ring':'sun')+' is held, and the sun’s teeth times its speed plus the ring’s teeth times its speed equals their sum times the carrier’s speed: find how fast the '+(p.ring?'sun':'ring')+' turns, in turns a minute',
  F_r12auto2_held,W_r12auto2_held);
/* shared-sun: an engine speed to the output speed in one gear of two sets sharing a sun, each with ring = k × sun */
const G_r12auto2=(k,g)=>g==='first'?qd(qa(Q(1),qm(Q(2),k)),k):g==='second'?qd(qa(Q(1),k),k):k;
const F_r12auto2_gear=(p,x)=>qd(x,G_r12auto2(p.k,p.g)),
  W_r12auto2_gear=(p,x)=>V_r12auto2(F_r12auto2_gear(p,x),[[qm(x,G_r12auto2(p.k,p.g)),'the gear’s ratio, input over output, is multiplied, not divided'],[qd(x,G_r12auto2(p.k,p.g==='first'?'second':'first')),'the rule of the other forward gear is used'],[x,'the output is taken to turn with the engine, as in third gear'],[qd(x,p.k),'only one set’s rule is used, the ring over the sun']]);
T('12·auto2.gear','12·auto2','turns a minute','turns a minute','the shared-sun technique',
  q=>{ const cs=[]; [[30,60],[30,60],[30,75],[20,60]].forEach(([S,R])=>['first','second','reverse'].forEach(g=>{ const p={S,R,k:Q(R,S),g}; if(OK_r12auto2(F_r12auto2_gear(p,q.v))&&W_r12auto2_gear(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the engine’s speed into a gearbox of two gearsets alike, each a sun of '+p.S+' teeth and a ring of '+p.R+', the two suns one gear; '+(p.g==='first'?'in first gear the engine drives the front ring, the front carrier and the back ring are the output, and the back carrier is held'
    :p.g==='second'?'in second gear the engine drives the front ring, the front carrier is the output, and the shared sun is held'
    :'in reverse the engine drives the shared sun, the back ring is the output, and the back carrier is held')+'; each set obeys sun’s speed plus '+qs(p.k)+' times the ring’s equals '+qs(qa(Q(1),p.k))+' times the carrier’s: find how fast the output turns, '+(p.g==='reverse'?'backwards, ':'')+'in turns a minute',
  F_r12auto2_gear,W_r12auto2_gear);
/* shift: a clutch's clamp to the turning effect it holds, clamp × grip share × faces × middle radius */
const F_r12auto2_clutch=(p,x)=>qm(x,qm(p.mu,qm(Q(p.n),p.r))),
  W_r12auto2_clutch=(p,x)=>V_r12auto2(F_r12auto2_clutch(p,x),[[qm(x,qm(p.mu,p.r)),'one rubbing face is counted, not '+p.n],[qm(x,qm(p.mu,Q(p.n))),'the middle radius is left out, so a push is given, not a turning effect'],[qm(x,qm(p.mu,qm(Q(p.n),qm(p.r,Q(100))))),'the radius is taken in centimetres, not metres'],[qm(x,qm(Q(p.n),p.r)),'the grip share is left out']]);
T('12·auto2.clutch','12·auto2','newtons','newton metres of turning push','the shift technique',
  q=>{ const cs=[]; [Q(3,25),Q(1,10)].forEach(mu=>[6,8,10].forEach(n=>[Q(3,50),Q(1,20),Q(2,25)].forEach(r=>{ const p={mu,n,r}; if(OK_r12auto2(F_r12auto2_clutch(p,q.v))&&W_r12auto2_clutch(p,q.v).length>=2) cs.push(p); }))); return cs.length?pk(cs):null; },
  p=>'that is the clamp oil pressure puts on a stack of clutch plates in an automatic gearbox; the stack has '+p.n+' rubbing faces in oil with a grip share of '+qs(p.mu)+' and a middle radius of '+qs(qm(p.r,Q(100)))+' cm, and it passes the clamp times the grip share times the faces times the middle radius: find the turning effect it holds in newton metres',
  F_r12auto2_clutch,W_r12auto2_clutch);
/* speed-setter: the ring's speed to the sun's, with the engine on the carrier, from S·s + R·r = (S + R)·c */
const F_r12auto2_set=(p,x)=>qd(qa(Q((p.S+p.R)*p.e),qn(qm(x,Q(p.R)))),Q(p.S)),
  W_r12auto2_set=(p,x)=>V_r12auto2(F_r12auto2_set(p,x),[[qd(qa(Q((p.S+p.R)*p.e),qn(qm(x,Q(p.R)))),Q(p.R)),'the whole is divided by the ring’s teeth, not the sun’s'],[qa(Q((p.S+p.R)*p.e/p.S),qn(x)),'the ring’s teeth are left off its speed'],[qa(Q(2*p.e),qn(x)),'the carrier is taken as the mean of the sun and the ring, as if their teeth were equal'],[qd(qa(Q(p.S*p.e),qn(qm(x,Q(p.R)))),Q(p.S)),'only the sun’s teeth are put on the carrier’s side, not the sum']]);
T('12·auto2.set','12·auto2','turns a minute','turns a minute','the speed-setter technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<300||qf(q.v)>6000) return null; const cs=[]; [[30,78],[30,72],[30,60]].forEach(([S,R])=>[1000,1500,2000,2500].forEach(e=>{ const p={S,R,e}; if(OK_r12auto2(F_r12auto2_set(p,q.v))&&W_r12auto2_set(p,q.v).length>=2) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is how fast the ring of a hybrid car’s gearset turns, with the wheels on it, a sun of '+p.S+' teeth and a ring of '+p.R+'; the engine turns the carrier at '+p.e.toLocaleString('en-US')+' turns a minute, and '+p.S+' times the sun’s speed plus '+p.R+' times the ring’s equals '+(p.S+p.R)+' times the carrier’s: find how fast the speed setter on the sun turns, forwards, in turns a minute',
  F_r12auto2_set,W_r12auto2_set);
/* power-split: the engine's turning effect on the carrier to the ring's (or the sun's), shared in the ratio of the teeth */
T('12·auto2.share','12·auto2','newton metres of turning push','newton metres of turning push','the power-split technique',
  q=>{ const cs=[]; [[30,78],[30,72],[30,60],[24,60]].forEach(([S,R])=>[true,false].forEach(ring=>{ const p={S,R,ring}; if(OK_r12auto2(qm(q.v,Q(ring?R:S,S+R)))) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the turning effect an engine puts on the carrier of a gearset with a sun of '+p.S+' teeth and a ring of '+p.R+'; each planet balances on its pin, so the sun, the ring and the carrier carry turning effects in the ratio '+p.S+' to '+p.R+' to '+(p.S+p.R)+': find the '+(p.ring?'ring’s':'sun’s')+' turning effect in newton metres',
  (p,x)=>qm(x,Q(p.ring?p.R:p.S,p.S+p.R)),
  (p,x)=>V_r12auto2(qm(x,Q(p.ring?p.R:p.S,p.S+p.R)),[[qm(x,Q(p.ring?p.S:p.R,p.S+p.R)),'the other shaft’s share is given'],[qm(x,Q(p.ring?p.R:p.S,p.ring?p.S:p.R)),'the teeth are set over each other, not over their sum'],[qd(x,Q(2)),'the turning effect is shared equally'],[x,'the whole turning effect is taken to pass']]));
//@src
S('12·auto2.s_engine','12·auto2','turns a minute','an engine’s speed',()=>{ const n=pk([1200,1500,1800,2000,2400,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads the dial of a car at '+AT()+': its engine turns at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('12·auto2.s_torque','12·auto2','newton metres of turning push','an engine’s turning effect',()=>{ const n=pk([108,120,150,180,216,240]), w=pk(WHO); return {v:Q(n),story:w+' reads a hybrid car’s sheet at '+AT()+': its engine gives '+n+' newton metres at 2,000 turns a minute.'}; });
