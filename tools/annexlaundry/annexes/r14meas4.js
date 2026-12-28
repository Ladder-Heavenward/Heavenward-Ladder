/* 14·meas4 How Fast Is It Turning? (measuring instruments, rung 14). Techniques: mark-count, speed-generator, slotted-disc,
   strobe-check, still-balance, trial-weight. Numbers only from the page: one flash a second is 60 turns a minute; a gap of 20 ms is
   3000 turns a minute; a four-cylinder engine fires two cylinders a turn; 20 volts for each 1000 turns a minute (29.4 V gives 1470);
   1024 slots, 1024 pulses a turn; the strobe found at 1480, checked at 740 and 2960, a mark creeping once round in 6 s at 1470 is
   10 turns a minute of difference; 6 g at 100 mm is 600 g mm, the same as 4 g at 150 mm; shake 8.0 falling to 3.0 with a 10 g trial
   means 16 g in all. Other plate values, slot counts, distances and shakes are cases.
   All techniques linked. */
//@nl
/* mark-count: a count in a fixed second is out by one mark, which is 60 ÷ marks a turn in turns a minute */
nl('14·meas4.err',{cite:'the mark-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a tachometer counts, for one second, a mark that passes '+nm+' times a turn, and the count is out by up to one mark; give how far out that leaves the speed, in turns a minute',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?qd(Q(60),Q(n)):null; },
  w:x=>{ const n=wh(x); return [['the one mark is taken as one turn a minute',Q(1)],['the marks a turn are left out',Q(60)],['the marks a turn multiply instead of divide',Q(60*n)],['the minute is left as a second',qd(Q(1),Q(n))]]; },
  ln:(x,p,r)=>'one mark in a second = 60 marks a minute; ÷ '+qs(x)+' marks a turn = '+r});
/* mark-count: a rev counter counts sparks, two a turn on a four-cylinder engine */
nl('14·meas4.sparks',{cite:'the mark-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a rev counter on a four-cylinder engine counts '+nm+' sparks a minute, and the engine fires two cylinders each turn; give its speed, in turns a minute',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=1998?qd(x,Q(2)):null; },
  w:x=>[['each spark is taken as a turn',x],['the sparks are doubled, not halved',qm(x,Q(2))],['every one of the four cylinders is taken to fire each turn',qd(x,Q(4))]],
  ln:(x,p,r)=>qs(x)+' sparks ÷ 2 a turn = '+r});
/* strobe-check: going down from above, a single still mark shows at the speed, at a half of it, then at a third */
nl('14·meas4.third',{cite:'the strobe-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a fan turns at '+nm+' turns a minute; a stroboscope swept down from well above it freezes a single still mark first at that rate, then at a half of it, then at a third; give the flash rate of the third still mark met, in flashes a minute',
  f:x=>qpos(x)&&x.q<=4?qd(x,Q(3)):null,
  w:x=>[['the second still mark, at a half, is given',qd(x,Q(2))],['the rate is tripled, which shows three marks, not one',qm(x,Q(3))],['the speed itself is given, as if the first still mark were the third',x]],
  ln:(x,p,r)=>'third still mark = '+qs(x)+' ÷ 3 = '+r});
sd('14·meas4.counts','14·meas4','marks a turn, sparks a minute and speeds',()=>pick([pick([1,2,3,4,6]),pick([1200,1480,2400,3000,1800,900]),pick([120,300,600,1470])]));
//@st
const SI_r14meas4=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14meas4=(v,u)=>u?SI_r14meas4(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14meas4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14meas4=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14meas4=(a,b)=>qa(a,qn(b)), lt_r14meas4=(a,b)=>a.p*b.q<b.p*a.q, F_r14meas4=a=>a.p/a.q;
const MS_r14meas4=[-3,-9,0], G_r14meas4=[0,-6,3];
/* mark-count: the gap between marks, in milliseconds, to the speed: 60,000 ÷ (gap × marks a turn) */
T('14·meas4.gap','14·meas4','milliseconds','turns a minute','the mark-count technique',
  (q,c)=>{ const m=pk([1,2].filter(m=>F_r14meas4(q.v)>=1&&OK_r14meas4(qd(Q(60000),qm(q.v,Q(m)))))); return m?{m}:null; },
  p=>p.m===1?'that is the gap a tachometer times between flashes from one strip of shiny tape on a turning chuck, one flash a turn, and a minute is 60,000 milliseconds: find the speed, in turns a minute'
    :'that is the gap a rev counter times between sparks of a four-cylinder engine, which fires two cylinders each turn, and a minute is 60,000 milliseconds: find the speed, in turns a minute',
  (p,x)=>qd(Q(60000),qm(x,Q(p.m))),
  (p,x)=>V3_r14meas4(qd(Q(60000),qm(x,Q(p.m))),[[p.m===1?qd(Q(30000),x):qd(Q(60000),x),p.m===1?'a second mark is counted, as from a bright bolt beside the tape':'each spark is taken as a turn'],[qd(Q(1000),qm(x,Q(p.m))),'turns a second are given as turns a minute'],[qd(Q(60),qm(x,Q(p.m))),'the milliseconds are taken as seconds'],[qm(x,Q(60*p.m)),'the gap is multiplied, not divided into the minute']]));
/* speed-generator: volts to the speed, k volts for each 1000 turns a minute */
T('14·meas4.tacho','14·meas4','volts','turns a minute','the speed-generator technique',
  q=>{ const k=pk([5,10,20,50].filter(k=>F_r14meas4(q.v)<=500&&OK_r14meas4(qd(qm(q.v,Q(1000)),Q(k)))&&F_r14meas4(qd(qm(q.v,Q(1000)),Q(k)))>=10)); return k?{k}:null; },
  p=>'that is what a speed generator on a motor’s shaft reads, on an input drawing almost no current; its plate says '+p.k+' volts for each 1000 turns a minute: find the speed, in turns a minute',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.k)),
  (p,x)=>V3_r14meas4(qd(qm(x,Q(1000)),Q(p.k)),[[qm(x,Q(p.k)),'the reading is multiplied by the plate value'],[qd(x,Q(p.k)),'the thousand is left off'],[qd(qm(x,Q(100)),Q(p.k)),'the plate is read as for each 100 turns a minute'],[qm(x,Q(1000*p.k)),'the plate value multiplies the reading as well']]));
/* slotted-disc: the pulse rate from n slots, in hertz, to turns a minute: × 60 ÷ n */
T('14·meas4.slots','14·meas4','hertz','turns a minute','the slotted-disc technique',
  q=>{ const n=pk([60,100,120,200,250,360,500,1000,1024].filter(n=>OK_r14meas4(qd(qm(q.v,Q(60)),Q(n)))&&F_r14meas4(qd(qm(q.v,Q(60)),Q(n)))>=1)); return n?{n}:null; },
  p=>'that is the rate of pulses from a light cell behind a disc cut with '+p.n+' slots round its edge, one pulse a slot, counted over whole turns, and a minute is 60 seconds: find the shaft’s speed, in turns a minute',
  (p,x)=>qd(qm(x,Q(60)),Q(p.n)),
  (p,x)=>V3_r14meas4(qd(qm(x,Q(60)),Q(p.n)),[[qm(x,Q(60)),'each pulse is taken as a turn'],[qd(x,Q(p.n)),'turns a second are given as turns a minute'],[qd(qm(x,Q(30)),Q(p.n)),'the pulses of a second ring of slots are counted too'],[qd(qm(x,Q(p.n)),Q(60)),'the slots multiply and the minute divides']]));
/* strobe-check: the seconds a still mark takes to creep once round, at R flashes a minute just below the speed */
T('14·meas4.creep','14·meas4','seconds','turns a minute','the strobe-check technique',
  (q,c)=>{ if(F_r14meas4(q.v)<1||F_r14meas4(q.v)>120) return null; const R=pk([600,900,1200,1470,1800,2400,2900].filter(R=>OK_r14meas4(qa(Q(R),qd(Q(60),q.v))))); return R?{R}:null; },
  p=>'that is how long a mark on a fan takes to creep forward once round under a stroboscope set to '+p.R.toLocaleString('en-US')+' flashes a minute, just below the fan’s speed; the mark goes once round for each turn of difference, and a minute is 60 seconds: find the fan’s speed, in turns a minute',
  (p,x)=>qa(Q(p.R),qd(Q(60),x)),
  (p,x)=>V3_r14meas4(qa(Q(p.R),qd(Q(60),x)),[[sub_r14meas4(Q(p.R),qd(Q(60),x)),'the creep is taken off, as if the flashes were a little fast'],[Q(p.R),'the creep is ignored and the dial’s rate given'],[qa(Q(p.R),x),'the seconds are added as turns a minute'],[qa(Q(p.R),qd(Q(1),x)),'the difference is left in turns a second']]));
/* still-balance: grams that balance a wheel at d1 mm from the centre to the weight that does it at d2 mm, the same weight times distance */
T('14·meas4.still','14·meas4','grams','grams','the still-balance technique',
  (q,c)=>{ const s=pk([[100,150],[100,50],[150,100],[120,80],[60,90],[200,250],[80,120]].filter(([a,b])=>F_r14meas4(q.v)<=500&&OK_r14meas4(qd(qm(q.v,Q(a)),Q(b)),G_r14meas4))); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is the weight clipped to the top of a wheel on level knife edges, opposite its heavy spot, '+p.a+' mm from the centre, so that the wheel stays wherever it is set; the fixed weight must sit '+p.b+' mm from the centre instead, and any weight and distance with the same product cancel the same out-of-balance: find that weight, in grams',
  (p,x)=>qd(qm(x,Q(p.a)),Q(p.b)),
  (p,x)=>V3_r14meas4(qd(qm(x,Q(p.a)),Q(p.b)),[[qd(qm(x,Q(p.b)),Q(p.a)),'the distances are put the wrong way up, so the further weight is heavier'],[x,'the same weight is taken to do at any distance'],[qd(qm(x,Q(p.a*p.a)),Q(p.b*p.b)),'the distances are squared'],[qm(x,Q(p.a)),'the out-of-balance itself, in gram millimetres, is given as the weight']],G_r14meas4));
/* trial-weight: a trial weight that cut the shake from b to a scales to b ÷ (b − a) times itself */
T('14·meas4.trial','14·meas4','grams','grams','the trial-weight technique',
  (q,c)=>{ const s=pk([[8,3],[6,2],[10,4],[9,6],[5,1],[12,8],[4,1]].filter(([b,a])=>F_r14meas4(q.v)<=500&&OK_r14meas4(qd(qm(q.v,Q(b)),Q(b-a)),G_r14meas4))); return s?{b:s[0],a:s[1]}:null; },
  p=>'that is a trial weight clipped to a fan in its duct, opposite the heavy spot a flash showed; at the same speed it cut the shake on the bearing from '+p.b+' to '+p.a+', and the shake goes in proportion to the out-of-balance: find the weight that cures it all, in grams',
  (p,x)=>qd(qm(x,Q(p.b)),Q(p.b-p.a)),
  (p,x)=>V3_r14meas4(qd(qm(x,Q(p.b)),Q(p.b-p.a)),[[qd(qm(x,Q(p.a)),Q(p.b)),'the trial is scaled by the shake after over the shake before'],[qd(qm(x,Q(p.b-p.a)),Q(p.b)),'the trial is scaled by the drop over the shake before'],[qd(qm(x,Q(p.b)),Q(p.a)),'the trial is scaled by the shake before over the shake after'],[qa(x,Q(p.b-p.a)),'the drop in shake is added as grams']],G_r14meas4));
//@src
S('14·meas4.s_tape','14·meas4','milliseconds','a mark on a chuck',()=>{ const n=pk([20,24,25,30,40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' sticks one strip of shiny tape on a lathe’s chuck at '+AT()+' and times the gap between its flashes: '+n+' milliseconds.'}; });
S('14·meas4.s_clip','14·meas4','grams','a wheel on knife edges',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' rests a grinding wheel on knife edges at '+AT()+' and clips on weights opposite its heavy spot until it stays put: '+n+' grams.'}; });
