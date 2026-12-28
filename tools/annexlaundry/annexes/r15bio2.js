/* 15·bio2 How Much Work Does One Heartbeat Do? (animals, rung 15). Techniques: loop, filling, crossing, breath, capping, build,
   work-loop, speed. Numbers only from the page: a beat of about 0.94 J at 70 beats a minute, a little over 1 W; a squeeze line through
   100 mmHg at 50 mL rising 2.5 mmHg a mL (fill to 120 or 150 mL; against 125 mmHg it ends at 60); a lung stretching 0.2 L a cmH₂O,
   half a litre storing 0.625 L·cmH₂O; recoil 10 cmH₂O over an upstream resistance of 2.5, 4 L/s whatever the push (20 or 60); 300 cm³
   over fibres of 3 or 30 cm, 25 N a cm²; strips 1 mm wide summing 24 and 6, 18 mJ at 5 cycles a second, 90 mW; F₀ = 400 N, a = 100 N,
   b = 0.25 m/s. Other beats, fillings, lungs, pushes and strips are made-up cases.
   No link: the crossing technique reads which valve opens at which crossing of two traces, an order, not an amount. */
//@nl
const W_r15bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* work-loop (and loop): the area inside a loop by midpoint strips, the width times the shortening side's sum less the lengthening side's */
nl('15·bio2.net',{cite:'the work-loop technique',mk:()=>pick([{T:24,B:6},{T:30,B:10},{T:20,B:8},{T:28,B:12},{T:16,B:4},{T:18,B:3}]),
  say:(p,x,nm)=>'a muscle’s force against length is read at the middle of strips '+nm+' mm wide; the readings, in N, add to '+p.T+' on the shortening side and '+p.B+' on the lengthening side; give the net work of one cycle, in mJ',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qm(x,Q(p.T-p.B)):null,
  w:(x,p)=>W_r15bio2(qm(x,Q(p.T-p.B)),[['the lengthening side is not taken away',qm(x,Q(p.T))],['the two sides are added',qm(x,Q(p.T+p.B))],['the strip width is left out',p.T-p.B],['only the lengthening side is counted',qm(x,Q(p.B))]]),
  ln:(x,p,r)=>qs(x)+' × ('+p.T+' − '+p.B+') = '+r});
/* filling: the stroke volume from the filled volume, the throw ending on the squeeze line */
nl('15·bio2.stroke',{cite:'the filling technique',mk:()=>({P:pick([100,110,125,150,90,120])}),
  say:(p,x,nm)=>'a heart’s squeeze line passes through 100 mmHg at 50 mL and rises 2.5 mmHg for each mL; the ventricle fills to '+nm+' mL and throws against '+p.P+' mmHg; give the stroke volume, in mL',
  f:(x,p)=>{ const e=qa(Q(50),qd(Q(2*(p.P-100)),Q(5))); return qpos(x)&&qlt(e,x)&&qlt(x,Q(300))?qsub(x,e):null; },
  w:(x,p)=>{ const e=qa(Q(50),qd(Q(2*(p.P-100)),Q(5))); return W_r15bio2(qsub(x,e),[['the throw is taken to end at 50 mL whatever the pressure',qsub(x,Q(50))],['the end is moved down the squeeze line, not up',qsub(x,qsub(Q(50),qd(Q(2*(p.P-100)),Q(5))))],['the whole fill is taken as thrown out',x],['the pressure step is taken as mL, not divided by 2.5',qsub(x,Q(50+p.P-100))]]); },
  ln:(x,p,r)=>'end at 50 + ('+p.P+' − 100) ÷ 2.5 = '+qs(qa(Q(50),qd(Q(2*(p.P-100)),Q(5))))+' mL; '+qs(x)+' − '+qs(qa(Q(50),qd(Q(2*(p.P-100)),Q(5))))+' = '+r});
/* breath: the work stored in the stretched lung, the area under p = V/c, V²/(2c) */
nl('15·bio2.recoil',{cite:'the breath technique',mk:()=>({c:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a lung stretches '+qs(p.c)+' L for each cmH₂O, so its recoil is a straight line from 0, and a breath takes in '+nm+' L; give the work stored in the stretched lung, the area under the recoil line, in L·cmH₂O',
  f:(x,p)=>qpos(x)&&qlt(x,Q(6))?qd(qm(x,x),qm(Q(2),p.c)):null,
  w:(x,p)=>W_r15bio2(qd(qm(x,x),qm(Q(2),p.c)),[['the half of the triangle is left out',qd(qm(x,x),p.c)],['the volume is not squared',qd(x,qm(Q(2),p.c))],['the stretchiness is multiplied, not divided',qd(qm(qm(x,x),p.c),Q(2))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ (2 × '+qs(p.c)+') = '+r});
/* capping: the flow of a forced out-breath, the recoil pressure over the resistance upstream of the equal point */
nl('15·bio2.cap',{cite:'the capping technique',mk:()=>({R:pick([Q(5,2),Q(2),Q(4),Q(5),Q(3)]),P:pick([20,40,60])}),
  say:(p,x,nm)=>'at one lung volume the recoil pull is '+nm+' cmH₂O, the airway upstream of the equal point has a resistance of '+qs(p.R)+' cmH₂O·s a litre, and the chest pushes with '+p.P+' cmH₂O; give the flow out, in litres a second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(x,p.R):null,
  w:(x,p)=>W_r15bio2(qd(x,p.R),[['the push is added to the recoil',qd(qa(x,Q(p.P)),p.R)],['the recoil is multiplied by the resistance',qm(x,p.R)],['the push alone is taken to drive the flow',qd(Q(p.P),p.R)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.R)+' = '+r});
/* speed: the force-speed curve, v = b(F₀ − F)/(F + a) */
const M_r15bio2=(x,p)=>{ if(!x||!(x.q>=1)) return {F:Q(400),a:Q(100),b:Q(1,4)}; const v=m=>qd(qm(m.b,qsub(m.F,x)),qa(x,m.a)), P={F:Q(400),a:Q(100),b:Q(1,4)}; if(qlt(x,P.F)&&sm(v(P))) return P; const F=qm(x,Q(p.k)); return {F,a:qd(F,Q(4)),b:Q(1,4),made:1}; };
nl('15·bio2.speed',{cite:'the speed technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>{ const m=M_r15bio2(x,p); return 'a muscle with greatest pull '+qs(m.F)+' N obeys (F + '+qs(m.a)+')(v + '+qs(m.b)+') = ('+qs(m.F)+' + '+qs(m.a)+') × '+qs(m.b)+', with F in N and v in m/s; give how fast it shortens against a load of '+nm+' N, in m/s'; },
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(1000),x)) return null; const m=M_r15bio2(x,p); if(m.made&&!(x.q===1&&x.p>=4&&(p.k*x.p)%4===0)) return null; return qd(qm(m.b,qsub(m.F,x)),qa(x,m.a)); },
  w:(x,p)=>{ const m=M_r15bio2(x,p), v0=qd(qm(m.b,m.F),m.a); return W_r15bio2(qd(qm(m.b,qsub(m.F,x)),qa(x,m.a)),[['the trade is taken as a straight line from the top speed',qm(v0,qsub(Q(1),qd(x,m.F)))],['the b on the left is forgotten',qd(qm(m.b,qa(m.F,m.a)),qa(x,m.a))],['the a in the bottom is left out',qd(qm(m.b,qsub(m.F,x)),x)]]); },
  ln:(x,p,r)=>{ const m=M_r15bio2(x,p); return qs(m.b)+' × ('+qs(m.F)+' − '+qs(x)+') ÷ ('+qs(x)+' + '+qs(m.a)+') = '+r; }});
sd('15·bio2.counts','15·bio2','strip widths, volumes, pressures and loads',()=>pick([pick([1,2,Q(1,2)]),pick([120,150,140,130,160]),pick([Q(1,2),Q(1),Q(3,4),10,20]),pick([100,200,50,150])]));
//@st
const SI_r15bio2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15bio2=v=>nice(v)&&SI_r15bio2(v);
const V_r15bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15bio2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loop: the work of one beat to the heart's power at a pulse rate */
T('15·bio2.beat','15·bio2','joules','watts','the loop technique',
  q=>{ const b=pk([60,70,72,75,90,120,80].filter(b=>OK_r15bio2(qd(qm(q.v,Q(b)),Q(60)))&&qf(q.v)<=50)); return b?{b}:null; },
  p=>'that is the work of one beat, the area inside a heart’s pressure-volume loop, and the heart beats '+p.b+' times a minute: find its power, in watts',
  (p,x)=>qd(qm(x,Q(p.b)),Q(60)),
  (p,x)=>V_r15bio2(qd(qm(x,Q(p.b)),Q(60)),[[qm(x,Q(p.b)),'the beats a minute are taken as beats a second'],[qd(qm(x,Q(60)),Q(p.b)),'the rate is turned over'],[x,'the work of a beat is taken as the power']]));
/* work-loop: the net work of one cycle to the muscle's power at so many cycles a second */
T('15·bio2.cyc','15·bio2','millijoules','milliwatts','the work-loop technique',
  q=>{ const f=pk([5,4,2,3,10,6].filter(f=>OK_r15bio2(qm(q.v,Q(f)))&&qf(q.v)<=500)); return f?{f}:null; },
  p=>'that is the net work of one cycle of a swimming muscle, the area inside its force-length loop, and the tail beats '+p.f+' times a second: find the muscle’s power, in milliwatts',
  (p,x)=>qm(x,Q(p.f)),
  (p,x)=>V_r15bio2(qm(x,Q(p.f)),[[qd(x,Q(p.f)),'the work is divided by the cycles a second'],[x,'the work of a cycle is taken as the power'],[qm(x,Q(60*p.f)),'the cycles a second are taken a minute']]));
/* build: a muscle's volume to its pulling section, the volume over the fibre length */
T('15·bio2.sect','15·bio2','millilitres','square centimetres','the build technique',
  q=>{ const L=pk([3,30,5,10,4,12,6,2].filter(L=>OK_r15bio2(qd(q.v,Q(L)))&&qf(q.v)<=5000)); return L?{L}:null; },
  p=>'that is the volume of a muscle, a millilitre being a cubic centimetre, and its fibres are '+p.L+' cm long: find its pulling section, the area cut if every fibre is cut across once, in square centimetres',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r15bio2(qd(x,Q(p.L)),[[qm(x,Q(p.L)),'the volume is multiplied by the fibre length'],[qd(x,Q(p.L*p.L)),'the volume is divided by the fibre length squared'],[x,'the volume is taken as the section']]));
/* build: the pulling section to the muscle's greatest pull, about 25 newtons a square centimetre */
T('15·bio2.pull','15·bio2','square centimetres','newtons','the build technique',
  q=>OK_r15bio2(qm(q.v,Q(25)))&&qf(q.v)<=400?{}:null,
  ()=>'that is a muscle’s pulling section, and muscle pulls at most about 25 newtons for each square centimetre of it: find its greatest pull, in newtons',
  (p,x)=>qm(x,Q(25)),
  (p,x)=>V_r15bio2(qm(x,Q(25)),[[qd(x,Q(25)),'the section is divided by the pull per area'],[qm(x,Q(2500)),'the square centimetres are turned into square millimetres for a pull per square centimetre'],[qa(x,Q(25)),'25 is added to the section']]));
//@src
S('15·bio2.s_loop','15·bio2','millijoules','a muscle strip on a motor',()=>{ const n=pk([18,24,12,30,15]), w=pk(WHO); return {v:Q(n),story:w+' drives a strip of fish muscle back and forth on a motor at '+AT()+' and finds the area inside its work loop: '+n+' millijoules.'}; });
S('15·bio2.s_muscle','15·bio2','millilitres','a muscle’s volume',()=>{ const n=pk([300,120,240,600,150]), w=pk(WHO); return {v:Q(n),story:w+' measures a muscle’s volume from scans at '+AT()+': '+n+' millilitres.'}; });
S('15·bio2.s_beat','15·bio2','joules','a heart’s loop',()=>{ const n=pk([1,2]), w=pk(WHO); return {v:Q(n),story:w+' reads a resting heart’s pressure-volume loop at '+AT()+' and finds the area inside it: about '+n+' joule'+(n===1?'':'s')+'.'}; });
