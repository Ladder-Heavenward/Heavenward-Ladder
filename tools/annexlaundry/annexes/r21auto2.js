/* 21·auto2 Why Does a Bent Shaft Wobble Its Speed? (road vehicles, rung 21). Techniques: cross-joint, paired-joint, halving-plane,
   whirl. Numbers only from the page: output rate between cos β and 1/cos β times the input; bend 10° (0.985 to 1.015), 45° (0.71 to
   1.41); ball speed r times each shaft's rate (21j3); bow r = e ω² ÷ (ωw² − ω²), a third of e at half the whirl rate; whirl rate
   π²/L² × R√(E/2ρ), so it goes as 1/L² (2.0 m tube 329, 1.0 m tube 1318 a second, four times). Other cosines, ball reaches, shares
   of the whirl rate and lengths are made-up cases. Trig only at exact values: a bend is given by its cosine (0.8, 0.9, 0.96).
   No link: paired-joint (two equal bends cancel, so the axle turns at the input's own rate: the link would hand its input back) and
   halving-plane's equal rates (the same); the halving-plane technique is linked through the ball's speed. */
//@st
const V3_r21auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21auto2=(a,b)=>qa(a,qm(b,Q(-1)));
/* cross-joint: turns a minute in to the output's greatest or least turns a minute, ÷ cos β or × cos β */
T('21·auto2.cross','21·auto2','turns a minute','turns a minute','the cross-joint technique',
  q=>{ const c=pk([[Q(4,5),'0.8','about 37°'],[Q(9,10),'0.9','about 26°'],[Q(24,25),'0.96','about 16°']].map(a=>[...a,pk(['greatest','least'])]).filter(([k,,,j])=>{ const v=j==='greatest'?qd(q.v,k):qm(q.v,k); return nice(v)&&qf(q.v)>=60&&qf(q.v)<=9000; }));
    return c?{k:c[0],ks:c[1],deg:c[2],j:c[3]}:null; },
  p=>'that is the steady rate of a shaft driving through a cross joint bent '+p.deg+', the bend’s cosine being '+p.ks+'; the tangent of the output’s turn is the input’s over the cosine of the bend, so twice a turn the output runs as fast as 1 over the cosine times the input, and twice as slow as the cosine times it: find the output’s '+p.j+' rate in turns a minute',
  (p,x)=>p.j==='greatest'?qd(x,p.k):qm(x,p.k),
  (p,x)=>{ const r=p.j==='greatest'?qd(x,p.k):qm(x,p.k); return V3_r21auto2(r,[[p.j==='greatest'?qm(x,p.k):qd(x,p.k),'the '+(p.j==='greatest'?'least':'greatest')+' rate is given instead'],[x,'the output is taken to turn evenly with the input'],[p.j==='greatest'?qd(x,qm(p.k,p.k)):qm(x,qm(p.k,p.k)),'the cosine is squared']]); });
/* halving-plane: radians a second of either shaft to metres a second of a ball r mm from both shafts' lines */
T('21·auto2.ball','21·auto2','radians a second','metres a second','the halving-plane technique',
  q=>{ const r=pk([20,24,25,30,40].filter(r=>{ const v=qm(q.v,Q(r,1000)); return nice(v)&&qf(v)>=0.5&&qf(v)<=200; })); return r?{r}:null; },
  p=>'that is the turning rate of a front wheel’s drive shaft; the balls of its joint lie on the plane that halves the bend, each '+p.r+' mm from both shafts’ lines, and each passes the drive like a tooth between two equal gears, moving at its reach times the rate (21j3): find a ball’s speed in metres a second',
  (p,x)=>qm(x,Q(p.r,1000)),
  (p,x)=>V3_r21auto2(qm(x,Q(p.r,1000)),[[qm(x,Q(p.r)),'the millimetres are not turned into metres'],[qm(x,Q(2*p.r,1000)),'the reach is taken as a diameter'],[qd(Q(p.r,1000),x),'the reach is divided by the rate']]));
/* whirl: millimetres off-centre to millimetres of bow at a share s of the whirl rate, e s² ÷ (1 − s²) */
T('21·auto2.bow','21·auto2','millimetres','millimetres','the whirl technique',
  q=>{ const c=pk([[Q(1,2),'half'],[Q(1,3),'a third'],[Q(2,3),'two thirds'],[Q(3,4),'three quarters']].filter(([s])=>{ const v=qd(qm(q.v,qm(s,s)),sub_r21auto2(Q(1),qm(s,s))); return nice(v)&&qf(q.v)<=50; })); return c?{s:c[0],ss:c[1]}:null; },
  p=>'that is how far a drive shaft’s mass centre sits off the line of its bearings, and it spins at '+p.ss+' of its whirl rate; the shaft’s stiffness must supply the pull round the circle, so it bows out by the off-centre distance times ω² over the whirl rate squared less ω²: find the bow at its middle in millimetres',
  (p,x)=>qd(qm(x,qm(p.s,p.s)),sub_r21auto2(Q(1),qm(p.s,p.s))),
  (p,x)=>{ const s2=qm(p.s,p.s); return V3_r21auto2(qd(qm(x,s2),sub_r21auto2(Q(1),s2)),[[qm(x,s2),'the bottom line is left out'],[qd(qm(x,p.s),sub_r21auto2(Q(1),p.s)),'the rates are not squared'],[qd(x,sub_r21auto2(Q(1),s2)),'the top’s ω² is left out'],[qd(qm(x,s2),qa(Q(1),s2)),'the two squares are added below, not taken one from the other']]); });
/* whirl: turns a minute of whirl for a tube to turns a minute for one k times shorter, × k² */
T('21·auto2.whirl','21·auto2','turns a minute','turns a minute','the whirl technique',
  q=>{ const k=pk([2,3].filter(k=>nice(qm(q.v,Q(k*k)))&&qf(q.v)*k*k<=60000&&qf(q.v)>=100)); return k?{k}:null; },
  p=>'that is the whirl rate of a thin steel drive tube; cut into '+(p.k===2?'two halves':'three thirds')+' with bearings between, each piece has the same radius and material and '+(p.k===2?'half':'a third of')+' the length, and the whirl rate goes as π² over the length squared: find a piece’s whirl rate in turns a minute',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V3_r21auto2(qm(x,Q(p.k*p.k)),[[qm(x,Q(p.k)),'the whirl rate is taken to go as one over the length, not its square'],[qd(x,Q(p.k*p.k)),'a shorter tube is taken to whirl sooner'],[x,'the length is taken not to matter, like the wall']]));
//@src
S('21·auto2.s_shaft','21·auto2','turns a minute','a drive shaft’s rate',()=>{ const n=pk([1200,1500,2400,3000,3600,4000]), w=pk(WHO); return {v:Q(n),story:w+' drives a pickup steadily at '+AT()+', and its drive shaft turns '+n.toLocaleString('en-US')+' times a minute.'}; });
S('21·auto2.s_tube','21·auto2','millimetres','a tube off balance',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' spins a drive tube on a balancing machine at '+AT()+' and finds its mass centre '+n+' millimetre'+(n===1?'':'s')+' off the line of its bearings.'}; });
