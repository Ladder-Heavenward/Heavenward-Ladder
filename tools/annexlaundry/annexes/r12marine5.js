/* 12·marine5 How Does a Hovercraft Float on Air? (air-cushion craft, rung 12). Techniques: cushion, lift-power, skirt, compartment,
   ground-effect. Numbers only from the page: a 20 t craft, 196,000 N, on a cushion 20 m by 8 m, 160 m², about 1225 N a square metre;
   a gap of 3 cm, a hem 56 m round, 0.6 of the gap carrying flow, an escape speed near 45 m/s, a fan of 0.7; a rigid edge a metre up
   needs about 33 times the power; sides of 80 m² with their middles 2 m out, 150 N a square metre gained and lost; a wing of 20 m²
   whose lift share rises from 0.5 to 0.8, speed squared 1600 high up and 1000 near the water.
   Other craft, hems, gaps, fans and shares are made-up cases. The dish a cushion presses in the sea (pressure over 1025 × 9.8) is
   left without a link: its answers are not exact. */
//@nl
const W_r12marine5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* skirt: lift power goes as the gap under the hem, so a rigid edge at H cm needs H/g times the power of a g cm gap */
nl('12·marine5.skirt',{cite:'the skirt technique',mk:()=>pick([{g:3,H:30},{g:2,H:20},{g:5,H:50},{g:4,H:60},{g:3,H:45}]),
  say:(p,x,nm)=>'a hovercraft’s fan needs '+nm+' kW to keep it up with a gap of '+p.g+' cm under its skirt’s hem; give the power, in kW, if it had a rigid edge instead and hovered with a gap of '+p.H+' cm to clear the waves',
  f:(x,p)=>qpos(x)?qm(x,Q(p.H,p.g)):null,
  w:(x,p)=>W_r12marine5(qm(x,Q(p.H,p.g)),[['the power is taken to grow as the gap squared',qm(x,Q(p.H*p.H,p.g*p.g))],['the gaps are put the wrong way round',qm(x,Q(p.g,p.H))],['only the extra gap is counted',qm(x,Q(p.H-p.g,p.g))]]),
  ln:(x,p,r)=>'power goes as the gap: '+qs(x)+' × '+p.H+' ÷ '+p.g+' = '+r});
/* ground-effect: the same weight with a higher lift share needs a speed squared smaller in proportion */
nl('12·marine5.ground',{cite:'the ground-effect technique',mk:()=>pick([{a:Q(1,2),b:Q(4,5)},{a:Q(2,5),b:Q(1,2)},{a:Q(1,2),b:Q(3,5)},{a:Q(3,5),b:Q(4,5)}]),
  say:(p,x,nm)=>'a wing high up carries its load at a speed squared of '+nm+' with a lift share of '+qs(p.a)+'; flown close over flat water its lift share rises to '+qs(p.b)+'; give the speed squared it needs there for the same load',
  f:(x,p)=>qpos(x)?qd(qm(x,p.a),p.b):null,
  w:(x,p)=>W_r12marine5(qd(qm(x,p.a),p.b),[['the shares are put the wrong way round, so it must fly faster',qd(qm(x,p.b),p.a)],['the share ratio is squared, as if it set the speed itself',qm(x,qm(qd(p.a,p.b),qd(p.a,p.b)))],['the lift share is taken not to matter, so the speed squared stays',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' ÷ '+qs(p.b)+' = '+r});
sd('12·marine5.counts','12·marine5','fan powers and speeds squared',()=>pick([pick([40,55,60,80,100,120]),pick([400,500,800,900,960])]));
//@st
const D_r12marine5=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r12marine5=a=>a.p/a.q, qsub_r12marine5=(a,b)=>qa(a,qn(b));
const SI_r12marine5=v=>{ if(!v||!(v.p>0)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r12marine5=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12marine5(v)>99999||qe(v,r)||(si&&!SI_r12marine5(v))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cushion: the craft's weight to its cushion pressure, the weight over the area inside the skirt */
T('12·marine5.cush','12·marine5','kilonewtons','kilopascals','the cushion technique',
  q=>{ const W=F_r12marine5(q.v); if(W<10||W>2000) return null; const c=pk([[20,8],[10,10],[10,8],[20,5],[16,10],[25,8]].filter(([L,B])=>{ const v=qd(q.v,Q(L*B)); return SI_r12marine5(v)&&F_r12marine5(v)<=10; })); return c?{L:c[0],B:c[1]}:null; },
  p=>'that is the weight of a hovercraft whose cushion, the air held in by its skirt, is '+p.L+' m long and '+p.B+' m wide; the cushion presses up on the whole area inside the skirt: find the cushion pressure that floats it, in kilopascals',
  (p,x)=>qd(x,Q(p.L*p.B)),
  (p,x)=>V_r12marine5(qd(x,Q(p.L*p.B)),[[qd(x,Q(p.L+p.B)),'the length and width are added, not multiplied'],[qd(x,Q(2*(p.L+p.B))),'the weight is spread along the hem, not over the area'],[qd(x,Q(p.L)),'the width is left out'],[qd(x,Q(2*p.L*p.B)),'the area is counted twice, above and below']],1));
/* lift-power: the gap under the hem to the leak, hem × gap × 0.6 × escape speed */
T('12·marine5.leak','12·marine5','centimetres','cubic metres a second','the lift-power technique',
  q=>{ const g=F_r12marine5(q.v); if(g<1||g>100) return null; const c=pk([[50,40],[60,50],[40,25],[50,30],[56,45]].filter(([h,v])=>{ const r=qm(q.v,Q(h*v*3,500)); return nice(r)&&F_r12marine5(r)<=5000; })); return c?{h:c[0],v:c[1]}:null; },
  p=>'that is the gap under the hem of a hovercraft’s skirt, '+p.h+' m round, and the cushion’s air escapes through it at '+p.v+' m/s; the escaping air narrows as it leaves, so only 0.6 of the gap’s area carries the flow: find the leak, in cubic metres a second',
  (p,x)=>qm(x,Q(p.h*p.v*3,500)),
  (p,x)=>V_r12marine5(qm(x,Q(p.h*p.v*3,500)),[[qm(x,Q(p.h*p.v,100)),'the 0.6 is left out, as if the whole gap carried flow'],[qm(x,Q(p.h*p.v*3,5)),'the centimetres are not changed to metres'],[qm(x,Q(p.h*3,500)),'the escape speed is left out'],[qm(x,Q(p.h*p.v*3,1000)),'the gap is halved, as if measured to the hem’s middle']]));
/* lift-power: the leak to the fan's shaft power, cushion pressure times leak over the fan's efficiency */
T('12·marine5.power','12·marine5','cubic metres a second','kilowatts','the lift-power technique',
  q=>{ const L=F_r12marine5(q.v); if(L<1||L>2000) return null; const c=pk([[Q(49,40),Q(7,10)],[Q(1),Q(4,5)],[Q(3,2),Q(3,4)],[Q(2),Q(4,5)],[Q(6,5),Q(3,5)],[Q(5,4),Q(5,8)]].filter(([P,e])=>{ const v=qd(qm(q.v,P),e); return SI_r12marine5(v)&&nice(v); })); return c?{P:c[0],e:c[1]}:null; },
  p=>'that is the air leaking out under a hovercraft’s skirt from a cushion at '+D_r12marine5(p.P)+' kilopascals, which the fan must make up; the power into the air is the pressure times the flow, and the fan turns only '+D_r12marine5(p.e)+' of its shaft’s work into the air’s: find the power at the fan’s shaft, in kilowatts',
  (p,x)=>qd(qm(x,p.P),p.e),
  (p,x)=>V_r12marine5(qd(qm(x,p.P),p.e),[[qm(x,p.P),'the fan’s efficiency is left out'],[qm(qm(x,p.P),p.e),'the efficiency multiplies instead of divides'],[qd(qm(x,p.P),qm(p.e,Q(3,5))),'the 0.6 of the gap is counted a second time'],[qd(x,p.e),'the cushion pressure is left out'],[qd(qd(qm(x,p.P),p.e),Q(1000)),'the kilopascals are taken as pascals, a thousand times too small'],[qm(qm(x,p.P),qsub_r12marine5(Q(2),p.e)),'the fan’s loss is added on as a share, not divided out']],1));
/* compartment: the pressure gained on the low side to the turning effect back to level, both sides, area times arm */
T('12·marine5.comp','12·marine5','kilopascals','newton metres of turning push','the compartment technique',
  q=>{ const P=F_r12marine5(q.v); if(P<=0||P>5) return null; const c=pk([[80,Q(2)],[60,Q(3,2)],[8,Q(1)],[10,Q(1)],[6,Q(3,2)],[12,Q(1)],[5,Q(1,2)],[4,Q(1,2)],[2,Q(1,2)]].filter(([A,d])=>{ const v=qm(qm(q.v,Q(2000*A)),d); return nice(v)&&F_r12marine5(v)<=99999; })); return c?{A:c[0],d:c[1]}:null; },
  p=>'that is how much a split cushion’s low side gains in pressure when the craft leans, the high side losing as much; each side’s compartments are '+p.A+' m² with their middle '+D_r12marine5(p.d)+' m from the craft’s middle line: find the turning effect pushing it back level, in newton metres',
  (p,x)=>qm(qm(x,Q(2000*p.A)),p.d),
  (p,x)=>V_r12marine5(qm(qm(x,Q(2000*p.A)),p.d),[[qm(qm(x,Q(1000*p.A)),p.d),'only the low side’s gain is counted'],[qm(x,Q(2000*p.A)),'the distance from the middle line is left out'],[qm(qm(x,Q(2*p.A)),p.d),'the kilopascals are not changed to newtons a square metre'],[qm(qm(x,Q(4000*p.A)),p.d),'the distance between the two sides is used, not each side’s from the middle']]));
//@src
S('12·marine5.s_craft','12·marine5','kilonewtons','a hovercraft’s weight',()=>{ const n=pk([80,120,160,200,240,320,400]), w=pk(WHO); return {v:Q(n),story:w+' looks up a passenger hovercraft’s weight at '+AT()+': '+n+' kilonewtons.'}; });
S('12·marine5.s_gap','12·marine5','centimetres','a skirt’s gap',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' measures the gap under a hovercraft’s skirt as it hovers at '+AT()+': '+n+' cm.'}; });
S('12·marine5.s_gain','12·marine5','kilopascals','a cushion side’s gain in pressure',()=>{ const n=pk([Q(1,10),Q(3,20),Q(1,5),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' reads the pressure in a split hovercraft cushion as it leans at '+AT()+': the low side has gained '+D_r12marine5(n)+' kilopascals.'}; });
S('12·marine5.s_leak','12·marine5','cubic metres a second','a cushion’s leak',()=>{ const n=pk([20,30,40,45,60]), w=pk(WHO); return {v:Q(n),story:w+' works out how fast air leaks from under a hovercraft’s skirt at '+AT()+': '+n+' cubic metres a second.'}; });
