/* 14·meas3 How Do You Time Something Very Short? (measuring instruments, rung 14). Techniques: hand-timing, gate-timer, line-camera,
   sweep, climb-time, strobe, delay-stage. Numbers only from the page: start delay about a fifth of a second, stop delay about 0; a
   crystal off by up to 20 parts in a million (0.2 ms over 10 s); 5 V falling in 0.5 ms, a wobble of 0.02 V, slip 2 μs, a counter at
   ten million ticks a second; 2000 readings a second, 10 m/s, 5 mm a column; 4.2 divisions at 0.2 ms, a slip of 0.2 division, 2.4%;
   scope climb time 0.35 over the bandwidth (100 MHz, 3.5 ns), shown² = true² + scope²; 1500 flashes a minute, 25 turns a second; flashes
   of ten millionths of a second, 30 m/s, 0.3 mm; light 0.3 mm a picosecond, a stage moved 0.15 mm gives 1 ps. Other rates, wobbles,
   bandwidths and flash lengths are made-up cases. All techniques linked. */
//@nl
const W_r14meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sweep: a time is the divisions it spans times the time per division */
nl('14·meas3.sweep',{cite:'the sweep technique',mk:()=>pick([{t:Q(1,5),s:'0.2'},{t:Q(1,10),s:'0.1'},{t:Q(1,2),s:'0.5'},{t:Q(2),s:'2'},{t:Q(5),s:'5'}]),
  say:(p,x,nm)=>'one cycle of a signal spans '+nm+' divisions across a scope screen set to '+p.s+' ms a division; give the cycle’s time in milliseconds',
  f:(x,p)=>qpos(x)&&!qlt(Q(10),x)?qm(x,p.t):null,
  w:(x,p)=>W_r14meas3(qm(x,p.t),[['the divisions are divided by the time per division',qd(x,p.t)],['the time per division is added',qa(x,p.t)],['the whole screen of ten divisions is taken',qm(Q(10),p.t)],['the divisions are read as the time',x]]),
  ln:(x,p,r)=>qs(x)+' div × '+p.s+' ms/div = '+r});
/* sweep: a slip of a fifth of a division is 20 ÷ divisions percent of the time read */
nl('14·meas3.share',{cite:'the sweep technique',mk:()=>({}),
  say:(p,x,nm)=>'a time spans '+nm+' divisions of a scope screen, and the reading slips by about a fifth of a division whatever the setting; give that slip as a percent of the time',
  f:x=>qpos(x)&&!qlt(Q(10),x)&&!qe(x,Q(1))?qd(Q(20),x):null,
  w:x=>W_r14meas3(qd(Q(20),x),[['the slip is multiplied by the divisions',qm(Q(20),x)],['a whole division is taken as the slip',qd(Q(100),x)],['the slip is left as a share, not a percent',qd(Q(1,5),x)],['the slip is counted again at the other end of the time',qd(Q(40),x)]]),
  ln:(x,p,r)=>'0.2 ÷ '+qs(x)+' × 100 = '+r});
/* climb-time: a scope's own climb time is about 0.35 over its bandwidth: 350 ÷ megahertz nanoseconds */
nl('14·meas3.scope',{cite:'the climb-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a scope and its probe pass frequencies well up to a bandwidth of '+nm+' megahertz; their own climb time is about 0.35 over the bandwidth: give it in nanoseconds',
  f:x=>qpos(x)?qd(Q(350),x):null,
  w:x=>W_r14meas3(qd(Q(350),x),[['the megahertz are turned into nanoseconds one power of ten short',qd(Q(35),x)],['the bandwidth is divided by 0.35',qd(x,Q(350))],['the 0.35 multiplies the bandwidth',qm(x,Q(7,20))],['the megahertz are taken as hertz and the time given in microseconds',qd(Q(7,20),x)]]),
  ln:(x,p,r)=>'0.35 ÷ '+qs(x)+' MHz = 350 ÷ '+qs(x)+' ns = '+r});
/* climb-time: the true climb time is the root of the shown one squared less the scope's squared */
nl('14·meas3.true',{cite:'the climb-time technique',mk:()=>pick([{k:Q(3,5),c:Q(4,5)},{k:Q(4,5),c:Q(3,5)},{k:Q(5,13),c:Q(12,13)},{k:Q(8,17),c:Q(15,17)},{k:Q(7,25),c:Q(24,25)}]),
  say:(p,x,nm)=>'a scope shows an edge climbing in '+nm+' ns, and the scope’s own climb time is '+qs(p.k)+' of that; the shown climb time squared is the true one squared plus the scope’s squared: give the true climb time in nanoseconds',
  f:(x,p)=>qpos(x)?qm(x,p.c):null,
  w:(x,p)=>W_r14meas3(qm(x,p.c),[['the scope’s time is taken off, not its square',qm(x,qsub(Q(1),p.k))],['the scope’s own climb time is given',qm(x,p.k)],['the square root is not taken',qm(qm(x,x),qm(p.c,p.c))],['the shown time is taken as true',x]]),
  ln:(x,p,r)=>'√('+qs(x)+'² − ('+qs(qm(x,p.k))+')²) = '+r});
/* strobe: the highest flash rate that shows one still mark is the turning rate; a minute's flashes ÷ 60 */
nl('14·meas3.strobe',{cite:'the strobe technique',mk:()=>({}),
  say:(p,x,nm)=>'turning a stroboscope down from well above a fan’s speed, one chalk mark first stands still alone at '+nm+' flashes a minute; give the fan’s speed in turns a second',
  f:x=>qpos(x)&&!qlt(x,Q(60))?qd(x,Q(60)):null,
  w:x=>W_r14meas3(qd(x,Q(60)),[['each turn is taken to show two flashes',qd(x,Q(120))],['a lower rate showing one mark is taken, half the true one',qd(x,Q(30))],['the flashes a minute are given as turns a second',x],['the minute is taken as a hundred seconds',qd(x,Q(100))]]),
  ln:(x,p,r)=>qs(x)+' a minute ÷ 60 = '+r+' turns a second'});
sd('14·meas3.counts','14·meas3','divisions, bandwidths and flash rates',()=>pick([pick([2,4,5,8,Q(21,5),Q(42,5),3]),pick([100,350,500,70,50,175]),pick([1500,3000,750,600,900,1200])]));
//@st
const PS_r14meas3=u=>{ const BS={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); if(!m) return null; for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['centi',-2],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS[b]&&w!=='centi') return {e,lo:BS[b][0],hi:BS[b][1]}; } return null; };
const OK_r14meas3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const P=PS_r14meas3(u); if(!P) return !!nice(v);
  for(const E of [9,6,3,0,-3,-6,-9]){ if(E<P.lo||E>P.hi) continue; const k=P.e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r14meas3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r14meas3=a=>a.p/a.q;
/* hand-timing: seconds timed to the watch's own most error in milliseconds, its rate error times the interval */
T('14·meas3.drift','14·meas3','seconds','milliseconds','the hand-timing technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([20,10,5].filter(r=>OK_r14meas3(qm(q.v,Q(r,1000)),'milliseconds'))); return r?{r}:null; },
  p=>'that is an interval timed on a watch whose quartz crystal may run off by up to '+p.r+' parts in a million; the watch’s own error is its rate error times the interval: find the most it can be out, in milliseconds',
  (p,x)=>qm(x,Q(p.r,1000)),
  (p,x)=>V_r14meas3(qm(x,Q(p.r,1000)),'milliseconds',[[qm(x,Q(p.r)),'the microseconds are taken as milliseconds'],[qm(x,Q(p.r,1000000)),'the seconds are taken as milliseconds'],[qd(x,Q(p.r)),'the interval is divided by the parts in a million'],[qm(x,Q(p.r,100)),'the parts in a million are read as parts in a hundred thousand']]));
/* hand-timing: the true seconds to what the watch reads, plus the stop delay less the start delay */
T('14·meas3.read','14·meas3','seconds','seconds','the hand-timing technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14meas3(q.v)<2||F_r14meas3(q.v)>900) return null; const v=qa(q.v,Q(-1,5)); return OK_r14meas3(v,'seconds')&&V_r14meas3(v,'seconds',[[qa(q.v,Q(1,5)),''],[q.v,''],[qa(q.v,Q(-2,5)),'']]).length===3?{}:null; },
  ()=>'that is the true length of a dash timed by hand; the timer reacts to the start, about a fifth of a second late, but sees the finish coming and presses with almost no delay, and the watch reads the true time plus the stop delay less the start delay: find what it reads, in seconds',
  (p,x)=>qa(x,Q(-1,5)),
  (p,x)=>V_r14meas3(qa(x,Q(-1,5)),'seconds',[[qa(x,Q(1,5)),'the start delay is added'],[x,'the delays are taken to cancel'],[qa(x,Q(-2,5)),'a fifth is taken off at each end']]),{par:1});
/* gate-timer: milliseconds an edge takes to fall to the slip in microseconds, the wobble over the edge's slope */
T('14·meas3.slip','14·meas3','milliseconds','microseconds','the gate-timer technique',
  q=>{ if(!(q.v.p>0)||F_r14meas3(q.v)>20) return null; const c=pk([[Q(1,50),'0.02',5],[Q(1,100),'0.01',5],[Q(1,20),'0.05',5],[Q(1,50),'0.02',4],[Q(1,25),'0.04',4]].filter(c=>OK_r14meas3(qm(q.v,qm(c[0],Q(1000,c[2]))),'microseconds'))); return c?{w:c[0],t:c[1],V:c[2]}:null; },
  p=>'that is how long a light gate’s voltage takes to fall '+p.V+' V as a card’s edge crosses the beam; a wobble of '+p.t+' V on it moves the moment it passes the set level by the wobble over the edge’s slope: find that slip in microseconds',
  (p,x)=>qm(x,qm(p.w,Q(1000,p.V))),
  (p,x)=>V_r14meas3(qm(x,qm(p.w,Q(1000,p.V))),'microseconds',[[qd(qm(p.w,Q(1000*p.V)),x),'the wobble is multiplied by the slope'],[qm(x,qm(p.w,Q(1,p.V))),'the milliseconds are not turned into microseconds'],[qm(x,qm(p.w,Q(1000))),'the fall of '+p.V+' V is left out of the slope'],[qm(x,qd(Q(1000,p.V),p.w)),'the slope is taken over the wobble']]));
/* gate-timer: microseconds to the ticks of a crystal at ten million a second */
T('14·meas3.ticks','14·meas3','microseconds','ticks','the gate-timer technique',
  q=>{ if(!(q.v.p>0)) return null; return OK_r14meas3(qm(q.v,Q(10)),'ticks')?{}:null; },
  ()=>'that is a time between two edges counted by a gate timer whose crystal ticks ten million times a second, ten ticks a microsecond: find how many ticks it counts',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r14meas3(qm(x,Q(10)),'ticks',[[qd(x,Q(10)),'the microseconds are divided by ten'],[x,'one tick a microsecond is taken'],[qm(x,Q(100)),'a hundred ticks a microsecond are taken']]));
/* line-camera: metres a second of a runner to millimetres moved between readings of the column */
T('14·meas3.col','14·meas3','metres a second','millimetres','the line-camera technique',
  q=>{ if(!(q.v.p>0)||F_r14meas3(q.v)>60) return null; const R=pk([2000,1000,4000,500].filter(R=>OK_r14meas3(qm(q.v,Q(1000,R)),'millimetres'))); return R?{R}:null; },
  p=>'that is a runner’s speed at the finish, filmed by a line camera that reads its one column of cells '+p.R.toLocaleString('en-US')+' times a second: find how far the runner moves between readings, in millimetres',
  (p,x)=>qm(x,Q(1000,p.R)),
  (p,x)=>V_r14meas3(qm(x,Q(1000,p.R)),'millimetres',[[qm(x,Q(1,p.R)),'the metres are not turned into millimetres'],[qm(x,Q(p.R,1000)),'the readings a second multiply the speed'],[qm(x,Q(1000000,p.R)),'the metres are turned into micrometres'],[qm(x,Q(2000,p.R)),'two readings are taken between moves']]));
/* strobe: metres a second of a blade tip to millimetres moved during one flash */
T('14·meas3.blur','14·meas3','metres a second','millimetres','the strobe technique',
  q=>{ if(!(q.v.p>0)||F_r14meas3(q.v)>400) return null; const u=pk([10,20,5].filter(u=>OK_r14meas3(qm(q.v,Q(u,1000)),'millimetres'))); return u?{u}:null; },
  p=>'that is the speed of a blade tip lit by a stroboscope whose flashes last '+p.u+' millionths of a second: find how far the tip moves in one flash, in millimetres',
  (p,x)=>qm(x,Q(p.u,1000)),
  (p,x)=>V_r14meas3(qm(x,Q(p.u,1000)),'millimetres',[[qm(x,Q(p.u)),'the millionths of a second are taken as thousandths'],[qm(x,Q(p.u,1000000)),'the metres are not turned into millimetres'],[qd(x,Q(p.u)),'the speed is divided by the flash'],[qm(x,Q(p.u,100)),'one power of ten is lost']]));
/* delay-stage: millimetres of stage travel to picoseconds of delay, twice the travel over 0.3 mm a picosecond */
T('14·meas3.stage','14·meas3','millimetres','picoseconds','the delay-stage technique',
  q=>{ if(!(q.v.p>0)||F_r14meas3(q.v)>100) return null; return OK_r14meas3(qm(q.v,Q(20,3)),'picoseconds')&&V_r14meas3(qm(q.v,Q(20,3)),'picoseconds',[[qm(q.v,Q(10,3)),''],[qm(q.v,Q(40,3)),''],[qm(q.v,Q(3,10)),''],[qm(q.v,Q(3,5)),'']]).length===3?{}:null; },
  ()=>'that is how far a delay stage’s mirror pair slides back; the light goes there and back, so its path grows by twice that, and light covers 0.3 mm in a picosecond: find the extra delay in picoseconds',
  (p,x)=>qm(x,Q(20,3)),
  (p,x)=>V_r14meas3(qm(x,Q(20,3)),'picoseconds',[[qm(x,Q(10,3)),'the path is taken to grow by the stage’s move only'],[qm(x,Q(40,3)),'the path is doubled twice'],[qm(x,Q(3,10)),'the move is multiplied by 0.3'],[qm(x,Q(3,5)),'twice the move is multiplied by 0.3']]));
//@src
S('14·meas3.s_dash','14·meas3','seconds','a dash timed by gates',()=>{ const n=pk([Q(21,2),Q(12),Q(53,5),Q(11),Q(117,10)]), w=pk(WHO); return {v:n,story:w+' times a dash between two posts with light gates at '+AT()+': '+(n.q===1?String(n.p):(n.p/n.q).toFixed(1))+' seconds.'}; });
S('14·meas3.s_edge','14·meas3','milliseconds','an edge through a light gate',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(1,4),Q(1,5)]), w=pk(WHO); return {v:n,story:w+' reads on a scope at '+AT()+' how long a light gate’s voltage takes to fall as a card’s edge crosses its beam: '+(n.p/n.q)+' milliseconds.'}; });
S('14·meas3.s_stage','14·meas3','millimetres','a delay stage’s move',()=>{ const n=pk([Q(3,20),Q(3,10),Q(3,2),Q(3),Q(6)]), w=pk(WHO); return {v:n,story:w+' slides a delay stage back at '+AT()+': '+(n.p/n.q)+' millimetres.'}; });
S('14·meas3.s_tip','14·meas3','metres a second','a blade tip’s speed',()=>{ const n=pk([10,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' works out a workshop fan’s blade-tip speed at '+AT()+': '+n+' metres a second.'}; });
