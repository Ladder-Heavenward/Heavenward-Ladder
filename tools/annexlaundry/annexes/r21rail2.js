/* 21·rail2 How Does a Train Float on Magnets? (trains, rung 21). Techniques: pull-from-below, push-from-speed, flat-stator,
   guideway-stator, one-beam. Numbers only from the page: pull ∝ (I/g)², hold gap about 10 mm (10 to 9 mm, 10 to 11 mm), current kept in
   step with the gap; pattern speed 2τf (τ = 0.25 m, 30 cycles: 15 m/s; car 13.5 m/s, slip a tenth); guideway stator τ = 258 mm, f = v/(2τ);
   a hanging car leans to the angle whose tangent is v²/(gR), g = 9.8 m/s² as a textbook constant. Other gaps, steps, slips, speeds
   and radii are cases.
   No link: the push-from-speed technique has only lift-off near 150 km/h and a ride height of 100 mm, nothing to work out. */
//@nl
const W_r21rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21rail2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* pull-from-below: at a steady current the pull goes as one over the gap squared */
nl('21·rail2.pull',{cite:'the pull-from-below technique',mk:()=>({}),
  say:(p,x,nm)=>'the gap between a lifting magnet and its steel rail is made '+nm+' times as wide, the current held steady; give the factor by which the pull changes',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.p<=12&&x.q<=12?R_r21rail2(qd(Q(1),qm(x,x))):null,
  w:x=>W_r21rail2(qd(Q(1),qm(x,x)),[['the pull is taken to go as the current over the gap, not its square',qd(Q(1),x)],['the pull is taken to grow with the gap',qm(x,x)],['the gap is taken to make no difference',Q(1)],['the pull is taken to fall as the cube of the gap',qd(Q(1),qm(qm(x,x),x))]]),
  ln:(x,p,r)=>'pull ∝ 1/g²: 1 ÷ '+qs(x)+'² = '+r});
/* flat-stator: the slip is the shortfall over the pattern's speed */
nl('21·rail2.slip',{cite:'the flat-stator technique',mk:()=>({vs:pick([10,12,15,20,24,30])}),
  say:(p,x,nm)=>'the walking pattern of a flat motor under a car runs at '+p.vs+' m/s, and the car runs at '+nm+' m/s; give the slip, the car’s shortfall over the pattern’s speed',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.vs))?R_r21rail2(qd(qa(Q(p.vs),qn(x)),Q(p.vs))):null,
  w:(x,p)=>W_r21rail2(qd(qa(Q(p.vs),qn(x)),Q(p.vs)),[['the shortfall is taken over the car’s speed',qd(qa(Q(p.vs),qn(x)),x)],['the car’s speed over the pattern’s is given',qd(x,Q(p.vs))],['the shortfall itself, in m/s, is given',qa(Q(p.vs),qn(x))],['the shortfall is added to 1',qa(Q(1),qd(qa(Q(p.vs),qn(x)),Q(p.vs)))]]),
  ln:(x,p,r)=>'(v_s − v)/v_s = ('+p.vs+' − '+qs(x)+') ÷ '+p.vs+' = '+r});
/* one-beam: a hanging car leans to the angle whose tangent is v²/(gR) */
nl('21·rail2.lean',{cite:'the one-beam technique',mk:()=>({v:pick([7,14,21,28])}),
  say:(p,x,nm)=>'a car hung from an overhead rail runs at '+p.v+' m/s round a curve of radius '+nm+' m; with g = 9.8 m/s², give the tangent of the angle it swings out to',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(5))?R_r21rail2(qd(Q(5*p.v*p.v,49),x)):null,
  w:(x,p)=>W_r21rail2(qd(Q(5*p.v*p.v,49),x),[['the speed is not squared',qd(Q(5*p.v,49),x)],['the ratio is turned upside down',qd(x,Q(5*p.v*p.v,49))],['g is taken as 1, left out',qd(Q(p.v*p.v),x)],['the diameter is used in place of the radius',qd(Q(5*p.v*p.v,98),x)]]),
  ln:(x,p,r)=>'tan θ = v²/(gR) = '+p.v+'² ÷ (9.8 × '+qs(x)+') = '+r});
sd('21·rail2.counts','21·rail2','gap factors and speeds',()=>pick([pick([2,3,Q(1,2),Q(2,3),Q(3,2),Q(1,3)]),pick([20,40,50,60,80,100]),pick([9,12,Q(27,2),18,20])]));
//@st
const F_r21rail2=a=>a.p/a.q, sub_r21rail2=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21rail2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21rail2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21rail2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pull-from-below: amps at the hold gap to amps that keep the same pull at a new gap, current in step with the gap */
T('21·rail2.current','21·rail2','amps','amps','the pull-from-below technique',
  q=>{ if(F_r21rail2(q.v)>2000) return null; const g=pk([[10,12],[10,11],[10,8],[8,10],[12,10],[10,9],[10,15]].filter(([a,b])=>OK_r21rail2(qm(q.v,Q(b,a))))); return g?{a:g[0],b:g[1]}:null; },
  p=>'that is the current in a magnet holding a car up toward a steel rail at a gap of '+p.a+' mm; the gap moves to '+p.b+' mm, and the pull goes as the square of the current over the gap: find the current that keeps the same pull, in amps',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r21rail2(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.b*p.b,p.a*p.a)),'the gaps’ ratio is squared, as for the pull itself'],[qm(x,Q(p.a,p.b)),'the current is changed against the gap'],[x,'the current is left as it was'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the pull’s change is applied to the current']]));
/* flat-stator: hertz fed to a flat stator to metres a second of its walking pattern, 2τf */
const TA_r21rail2=[[Q(1,4),'0.25'],[Q(1,5),'0.2'],[Q(3,10),'0.3'],[Q(1,2),'0.5']];
T('21·rail2.pattern','21·rail2','hertz','metres a second','the flat-stator technique',
  (q,c)=>{ const f=F_r21rail2(q.v); if(f<1||f>400) return null; const t=pk(TA_r21rail2.filter(a=>OK_r21rail2(qm(q.v,qm(Q(2),a[0]))))); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the frequency fed to a flat stator under a car, with a pole step of '+p.ts+' m from one pole to the next of the other kind; its walking pattern moves two pole steps in every cycle: find the pattern’s speed in metres a second',
  (p,x)=>qm(x,qm(Q(2),p.t)),
  (p,x)=>V_r21rail2(qm(x,qm(Q(2),p.t)),[[qm(x,p.t),'one pole step a cycle is taken'],[qd(x,qm(Q(2),p.t)),'the frequency is divided by twice the pole step'],[qm(x,qm(Q(4),p.t)),'two pole steps are counted for each kind of pole']]));
/* flat-stator: metres a second of the pattern to metres a second of the car, at slip s */
T('21·rail2.lag','21·rail2','metres a second','metres a second','the flat-stator technique',
  q=>{ if(F_r21rail2(q.v)>500) return null; const s=pk([Q(1,10),Q(1,20),Q(1,12),Q(1,6),Q(1,5),Q(1,8)].filter(s=>OK_r21rail2(qm(q.v,qa(Q(1),qn(s)))))); return s?{s}:null; },
  p=>'that is the speed of the walking pattern of a flat motor under a car, and the car runs with a slip of '+qs(p.s)+', its shortfall as a share of the pattern’s speed: find the car’s speed in metres a second',
  (p,x)=>qm(x,qa(Q(1),qn(p.s))),
  (p,x)=>V_r21rail2(qm(x,qa(Q(1),qn(p.s))),[[qm(x,p.s),'the shortfall is given, not the car’s speed'],[qm(x,qa(Q(1),p.s)),'the slip is added, as if the car ran ahead of the pattern'],[x,'the car is taken to run at the pattern’s speed'],[qd(x,qa(Q(1),p.s)),'the slip is taken as a share of the car’s speed, the wrong way round']]));
/* guideway-stator: metres a second wanted of a car locked in step to hertz the substation feeds, f = v/(2τ) */
const TG_r21rail2=[[Q(1,4),'0.25'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(129,500),'0.258']];
T('21·rail2.feed','21·rail2','metres a second','hertz','the guideway-stator technique',
  (q,c)=>{ const v=F_r21rail2(q.v); if(v<1||v>150) return null; const t=pk(TG_r21rail2.filter(a=>OK_r21rail2(qd(q.v,qm(Q(2),a[0]))))); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is the speed wanted of a car whose field magnets are dragged along locked in step with a stator laid in the guideway, pole step '+p.ts+' m; the car runs at exactly two pole steps a cycle: find the frequency the substation must feed, in hertz',
  (p,x)=>qd(x,qm(Q(2),p.t)),
  (p,x)=>V_r21rail2(qd(x,qm(Q(2),p.t)),[[qd(x,p.t),'one pole step a cycle is taken, v = τf'],[qm(x,qm(Q(2),p.t)),'the speed is multiplied by twice the pole step'],[qd(x,qm(Q(4),p.t)),'two pole steps are counted for each kind of pole']]));
//@src
S('21·rail2.s_supply','21·rail2','hertz','a flat motor’s supply',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the inverter feeding a flat motor under a test car at '+AT()+': '+n+' cycles a second.'}; });
S('21·rail2.s_amps','21·rail2','amps','a lifting magnet',()=>{ const n=pk([20,30,40,50,60,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the current in a lifting magnet of a floating car at '+AT()+': '+n+' amps.'}; });
