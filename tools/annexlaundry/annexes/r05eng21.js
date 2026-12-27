/* 5·eng21 How Does a Steady Beat Pace the Work? (engineering, rung 5). Techniques: beat, escapement, step, on-share, small-step.
   Numbers only from the page: a cam at 20 turns a minute with 3 lobes, 60 rings a minute, one lobe masked 40; a space of 2.5 mm,
   4 strokes a second, 10 mm a second; 200 steps a turn, 400 pulses a second, 2 turns a second; pockets of 0.5 mL, 6 a turn,
   10 turns a second, 30 mL a second; on for three parts of every four, three quarters of the heat; one 6 mm step or three of 2 mm.
   Other lobes, spaces, steps, pockets, shares and speeds are stated cases. Every technique linked; the doses of the step
   technique leave in litres a minute, the live web's unit for a flow. */
//@nl
const W3_r05eng21=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* on-share: a heater switched on for a share of every beat gives that share of its full power */
nl('5·eng21.onshare',{cite:'the on-share technique',mk:()=>pick([{a:3,b:4},{a:1,b:2},{a:1,b:4},{a:2,b:3},{a:1,b:3},{a:3,b:5}]),
  say:(p,x,nm)=>'a heater gives '+nm+' watts while its switch is on, and the switch is on for '+p.a+' part'+(p.a===1?'':'s')+' of every '+p.b+' of each beat; give the heat it gives on average, in watts',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W3_r05eng21(qm(x,Q(p.a,p.b)),[['the off share is used instead of the on share',qm(x,Q(p.b-p.a,p.b))],['the heater is taken to give its full heat, as a dial would leave it',x],['the full heat is divided by the share instead of multiplied',qm(x,Q(p.b,p.a))],['the parts on are taken as a share of the parts off',qm(x,Q(p.a,Math.max(1,p.b-p.a)))]]),
  ln:(x,p,r)=>'average = on-share × full = '+p.a+'/'+p.b+' × '+qs(x)+' = '+r});
sd('5·eng21.watts','5·eng21','full powers of heaters, in watts',()=>pick([120,200,300,400,600,800,900]));
//@st
const V_r05eng21=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* beat: a cam's turns a minute to the beats each second, turns × active lobes, a minute being 60 seconds */
T('5·eng21.beat','5·eng21','turns a minute','hertz','the beat technique',
  q=>{ const L=pk([1,2,3,4,6].filter(L=>qf(q.v)<=3000&&nice(qm(q.v,Q(L,60))))); return L?{L}:null; },
  p=>'that is the speed of a cam that opens a nozzle once for each of its '+p.L+' active lobe'+(p.L===1?'':'s')+' as it turns, one ring dropped at each beat, whatever the push on the batter: find the beats each second, in hertz',
  (p,x)=>qm(x,Q(p.L,60)),
  (p,x)=>V_r05eng21(qm(x,Q(p.L,60)),[[qm(x,Q(p.L)),'the beats a minute are given, not the beats each second'],[qd(x,Q(60*p.L)),'the turns are divided by the lobes, so the units fail'],[qd(x,Q(60)),'the lobes are forgotten, one beat a turn'],[qm(x,Q(p.L*60)),'the minute’s 60 seconds multiply instead of divide']]));
/* escapement: strokes a second to the carriage's speed, one space a stroke */
T('5·eng21.escape','5·eng21','hertz','centimetres a second','the escapement technique',
  q=>{ const s=pk([[Q(5,2),'2.5'],[Q(2),'2'],[Q(3),'3']].filter(([s])=>qf(q.v)<=200&&nice(qm(q.v,qd(s,Q(10)))))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the rate of key strokes on a carriage pulled by a spring and held by two catches that take turns, so each stroke lets it go exactly one space of '+p.ss+' mm: find the carriage’s speed in centimetres a second',
  (p,x)=>qm(x,qd(p.s,Q(10))),
  (p,x)=>V_r05eng21(qm(x,qd(p.s,Q(10))),[[qm(x,p.s),'the millimetres are left as they are and read as centimetres'],[qd(qd(x,p.s),Q(10)),'the strokes are divided by the space instead of multiplied'],[qm(x,qd(p.s,Q(5))),'each catch is taken to let a space through, two a stroke'],[qd(p.s,Q(10)),'one space is taken as the speed, whatever the strokes']]));
/* step: pulses a second to turns a second, one step a pulse */
T('5·eng21.step','5·eng21','hertz','turns a second','the step technique',
  q=>{ const N=pk([200,100,48,24].filter(N=>qf(q.v)<=20000&&nice(qd(q.v,Q(N)))&&qf(q.v)>=N/12)); return N?{N}:null; },
  p=>'that is the rate of pulses sent to a stepping motor that moves one step for each pulse, '+p.N+' steps to a turn: find its speed in turns a second',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>V_r05eng21(qd(x,Q(p.N)),[[qm(qd(x,Q(p.N)),Q(60)),'the turns a minute are given'],[x,'each pulse is taken as a whole turn'],[qd(x,Q(2*p.N)),'each pulse is taken as half a step'],[qm(qd(x,Q(p.N)),Q(2)),'each pulse is taken as two steps']]));
/* step: a drum's turns a minute to its flow, mL a pocket × pockets a turn × turns, a litre being 1,000 mL */
T('5·eng21.dose','5·eng21','turns a minute','litres a minute','the step technique',
  q=>{ const m=pk([[Q(1,2),6,'0.5'],[Q(1),4,'1'],[Q(2),6,'2'],[Q(5),8,'5'],[Q(1,2),8,'0.5']].filter(([v,n])=>{ const r=qm(q.v,qd(qm(v,Q(n)),Q(1000))); return qf(q.v)<=6000&&nice(r)&&qf(r)>=0.1&&qf(r)<=500; })); return m?{v:m[0],n:m[1],vs:m[2]}:null; },
  p=>'that is the speed of a drum that carries fuel round in fixed pockets of '+p.vs+' mL, '+p.n+' pockets to a turn: find the flow it meters, in litres a minute',
  (p,x)=>qm(x,qd(qm(p.v,Q(p.n)),Q(1000))),
  (p,x)=>V_r05eng21(qm(x,qd(qm(p.v,Q(p.n)),Q(1000))),[[qm(x,qm(p.v,Q(p.n))),'the millilitres are not turned into litres'],[qm(x,qd(p.v,Q(1000))),'the pockets a turn are forgotten'],[qm(x,qd(Q(p.n),Q(1000))),'the pocket’s size is forgotten, one millilitre a pocket'],[qm(x,qd(qm(p.v,Q(p.n)),Q(100))),'a litre is taken as 100 millilitres']]));
/* small-step: one small step to the speed of the work, steps a cycle × cycles a second, however the advance is split */
T('5·eng21.small','5·eng21','millimetres','centimetres a second','the small-step technique',
  q=>{ const m=pk([[3,1],[3,2],[2,3],[4,2],[2,5]].filter(([k,c])=>qf(q.v)<=20&&nice(qm(q.v,Q(k*c,10))))); return m?{k:m[0],c:m[1]}:null; },
  p=>'that is each small step by which a machine moves its work, '+p.k+' small steps in each cycle and '+p.c+' cycle'+(p.c===1?'':'s')+' a second: find how fast the work moves, in centimetres a second',
  (p,x)=>qm(x,Q(p.k*p.c,10)),
  (p,x)=>V_r05eng21(qm(x,Q(p.k*p.c,10)),[[qm(x,Q(p.c,10)),'one step a cycle is counted, as if the steps were the whole advance'],[qm(x,Q(p.c,10*p.k)),'the split is taken to slow the work, so the step is divided by the steps a cycle'],[qm(x,Q(p.k*p.c)),'the millimetres are read as centimetres'],[qm(x,Q(p.k,10)),'the cycles a second are forgotten']]));
//@src
S('5·eng21.s_cam','5·eng21','turns a minute','a cam or drum on a feeder',()=>{ const n=pk([20,30,40,60,120,600]), w=pk(WHO); return {v:Q(n),story:w+' times the drive of a feeder at '+AT()+': it turns at '+n+' turns a minute.'}; });
S('5·eng21.s_pulse','5·eng21','hertz','a pulse rate',()=>{ const n=pk([4,100,200,400,800]), w=pk(WHO); return {v:Q(n),story:w+' sets a beat on a machine at '+AT()+': '+n+' beats each second, '+n+' hertz.'}; });
