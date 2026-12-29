/* 21·eng16 How Does a Field Turn a Shaft? (engineering, rung 21). Techniques: lead, switch-by-angle, turning-field, unrolled.
   Numbers only from the page: a bar pulled with F at each end, r from the shaft, feels 2Fr sin θ (0.5 N, 0.02 m: 0.02 N m, half that
   at π/6); a stepping motor's step is a whole turn shared among its steps (200 a turn); a field fed at 50 cycles a second turns
   50 × 60 = 3000 times a minute, and a cage rotor trails it by a share (2880 a minute, 0.04); a walking field moves λf (0.1 m at
   20 a second: 2 m/s). Other forces, lengths and steps are made-up cases; angles are π/6, a quarter turn or a 3-4-5 triangle.
   No link: the switched coil's mean share 2/π and the two coils' √2 are not exact. */
//@st
const OK_r21eng16=(v,raw)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  if(raw){ const n=BigInt(v.p)*T, d=BigInt(v.q); return n%d===BigInt(0)&&qf(v)<=9999; }
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng16=(r,raw,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng16(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lead: a bar pulled with F at each end, r cm from the shaft, at θ from the field: turning push 2F (r/100) sin θ */
T('21·eng16.lead','21·eng16','newtons','newton metres of turning push','the lead technique',
  q=>{ const C=pk([2,5,10].flatMap(r=>[{s:Q(1),c:null,t:'a quarter turn from the field’s line'},{s:Q(1,2),c:null,t:'at π/6 from the field’s line, where the sine is 1/2'},{s:Q(3,5),c:Q(4,5),t:'at an angle from the field’s line whose sine is 3/5 and cosine 4/5'},{s:Q(4,5),c:Q(3,5),t:'at an angle from the field’s line whose sine is 4/5 and cosine 3/5'}].map(a=>({r,s:a.s,c:a.c,t:a.t}))).filter(a=>qf(q.v)<=500&&OK_r21eng16(qm(qm(q.v,Q(2*a.r,100)),a.s),false))); return C?C:null; },
  p=>'that is the pull of the field on each end of a bar magnet on a shaft, each end '+p.r+' cm from the shaft, and the bar stands '+p.t+'; each end’s lever arm is r sin θ: find the turning push of both ends together, in newton metres',
  (p,x)=>qm(qm(x,Q(2*p.r,100)),p.s),
  (p,x)=>V_r21eng16(qm(qm(x,Q(2*p.r,100)),p.s),false,[[qm(qm(x,Q(p.r,100)),p.s),'only one end is counted'],[qe(p.s,Q(1))?null:qm(x,Q(2*p.r,100)),'the sine is left out, so the most push is taken at every angle'],[p.c?qm(qm(x,Q(2*p.r,100)),p.c):null,'the cosine is used, as if the arm lay along the field'],[qm(qm(x,Q(2*p.r)),p.s),'the centimetres are not changed to metres']]));
/* switch-by-angle: a stepping motor moves one step a pulse, a whole turn shared among n steps */
T('21·eng16.step','21·eng16','steps','turns','the switch-by-angle technique',
  q=>{ const n=pk([24,48,100,200,400].filter(n=>q.v.q===1&&q.v.p<=20000&&OK_r21eng16(qd(q.v,Q(n)),true))); return n?{n}:null; },
  p=>'those are the steps a stepping motor is pulsed through, one step a pulse, its coils switched one step and held each time; a whole turn is shared among '+p.n+' steps: find the turns the shaft makes',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r21eng16(qd(x,Q(p.n)),true,[[qm(x,Q(p.n)),'the steps are multiplied by the steps a turn, not shared among them'],[qd(x,Q(p.n/2)),'each pulse is taken as two steps'],[qd(x,Q(2*p.n)),'each step is taken as half a step'],[qd(x,Q(360)),'the steps are taken as degrees']]));
/* turning-field: a field fed at f cycles a second turns 60f times a minute */
T('21·eng16.field','21·eng16','hertz','turns a minute','the turning-field technique',
  q=>qf(q.v)<=150&&OK_r21eng16(qm(q.v,Q(60)),true)?{}:null,
  ()=>'that is how many cycles a second a three-wire supply swings, feeding three coils spaced a third of a turn round a rotor, so their field turns once each cycle: find how fast the field turns, in turns a minute',
  (p,x)=>qm(x,Q(60)),
  (p,x)=>V_r21eng16(qm(x,Q(60)),true,[[x,'the turns a second are not changed to turns a minute'],[qm(x,Q(180)),'the three coils are taken to turn the field three times a cycle'],[qm(x,Q(90)),'the field’s strength of 3/2 is taken as its speed'],[qm(x,Q(20)),'the minute is shared among the three coils']]));
/* turning-field: a cage rotor trails its field by a share s, so it turns (1 − s) of the field's speed */
T('21·eng16.trail','21·eng16','turns a minute','turns a minute','the turning-field technique',
  q=>{ const C=pk([[1,25,'0.04'],[1,20,'0.05'],[1,50,'0.02'],[1,10,'0.1']].filter(([a,b])=>qf(q.v)<=6000&&OK_r21eng16(qm(q.v,Q(b-a,b)),true))); return C?{s:Q(C[0],C[1]),t:C[2]}:null; },
  p=>'that is how fast the turning field of a motor goes round, and its cage rotor trails the field by a share of '+p.t+', which makes the currents the field pushes on: find how fast the rotor turns, in turns a minute',
  (p,x)=>qm(x,qa(Q(1),qn(p.s))),
  (p,x)=>V_r21eng16(qm(x,qa(Q(1),qn(p.s))),true,[[qm(x,p.s),'the trail is given, not the rotor’s speed'],[qm(x,qa(Q(1),p.s)),'the rotor is taken to run ahead of its field'],[x,'the rotor is taken to keep up with the field'],[qd(x,qa(Q(1),p.s)),'the speed is divided by one and the trail']]));
/* unrolled: a walking field moves one pattern length λ each cycle, v = λf */
T('21·eng16.walk','21·eng16','hertz','metres a second','the unrolled technique',
  q=>{ const C=pk([[1,10],[1,5],[1,4],[1,2]].filter(([a,b])=>qf(q.v)<=200&&OK_r21eng16(qm(q.v,Q(a,b)),false))); return C?{l:Q(C[0],C[1])}:null; },
  p=>'that is the cycles a second fed to a flat row of coils, a motor’s ring cut and laid flat, whose field walks one pattern length of '+(qs(p.l)==='1/10'?'0.1':qs(p.l)==='1/5'?'0.2':qs(p.l)==='1/4'?'0.25':'0.5')+' m, from one north to the next, each cycle: find how fast the field walks, in metres a second',
  (p,x)=>qm(x,p.l),
  (p,x)=>V_r21eng16(qm(x,p.l),false,[[qd(x,p.l),'the cycles are divided by the pattern length'],[x,'the pattern length is left out'],[qm(x,qm(p.l,Q(60))),'the cycles are taken as a minute’s worth'],[qm(x,qm(p.l,Q(1,2))),'the field is taken to walk half a pattern each cycle']]));
//@src
S('21·eng16.s_supply','21·eng16','hertz','a mains supply',()=>{ const n=pk([50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a workshop compressor at '+AT()+': it runs from a supply of '+n+' hertz.'}; });
S('21·eng16.s_bar','21·eng16','newtons','the pull on a magnet’s end',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(5),Q(10)]), w=pk(WHO); return {v:n,story:w+' measures with a spring balance at '+AT()+' how hard a field pulls one end of a bar magnet: '+(qe(n,Q(1,2))?'0.5':qs(n))+' newtons.'}; });
S('21·eng16.s_steps','21·eng16','steps','pulses sent to a stepping motor',()=>{ const n=pk([400,600,800,1200,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts the pulses a controller sends a stepping motor at '+AT()+': '+n.toLocaleString('en-US')+' steps.'}; });
S('21·eng16.s_field','21·eng16','turns a minute','a motor’s turning field',()=>{ const n=pk([1000,1500,1800,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate of a cage motor at '+AT()+': its field turns at '+n.toLocaleString('en-US')+' turns a minute.'}; });
