/* 13·meas How Does an Atomic Clock Tick? (measuring instruments, rung 13). Techniques: lock, shifts, optical clock, time signal,
   time transfer. Numbers only from the page: a flight of 1 m at 250 m/s, peak about 1 ÷ 2T wide (125 Hz; 1 Hz for a fountain);
   a rate share of 10⁻¹⁵ gains 86,400 × 10⁻¹⁵ s a day; comb teeth f = n·s + o, beat b; a station 600 km away at 300,000 km/s (2 ms);
   cable about two thirds as fast, 10 m ≈ 50 ns; two-way: half the difference of the two readings. Other tubes, speeds, shares,
   distances and comb settings are made-up cases of the same rules. No new units.
   No link: the lock technique compares two answers and steers toward the larger, a judgement with no amount to carry. The comb is
   linked as a number link on small made-up settings, as a real tooth number needs more figures than the walk shows. */
//@nl
const D_r13meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r13meas=v=>v&&qpos(v)&&v.p<=999&&v.q<=12?v:null;
/* optical clock: a comb's tooth n stands at n·s + o; a laser beating with it at b sits at n·s + o + b */
nl('13·meas.comb',{cite:'the optical clock technique',mk:()=>({s:pick([10,20,25,50]),o:pick([2,3,4,5,7]),b:pick([1,3,6,8,9])}),
  say:(p,x,nm)=>'a comb’s teeth stand '+p.s+' units apart, shifted from zero by an offset of '+p.o+'; a clock laser beats with tooth number '+nm+' at '+p.b+' above it: give the laser’s frequency in the same units',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.s+p.o+p.b<=999?Q(n*p.s+p.o+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13meas(Q(n*p.s+p.o+p.b),[['the offset is forgotten',n*p.s+p.b],['the beat is forgotten, the tooth taken as the laser',n*p.s+p.o],['the teeth are counted from 1, so one step too few',(n-1)*p.s+p.o+p.b],['the beat is taken off, not added',n*p.s+p.o-p.b]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' + '+p.o+' + '+p.b+' = '+r});
/* time transfer: two-way, half the difference of the two readings is the clock difference */
nl('13·meas.twoway',{cite:'the time transfer technique',mk:()=>({}),
  say:(p,x,nm)=>'two laboratories signal each other through one satellite at once, and their two readings of the trip differ by '+nm+' nanoseconds; the trips out and back match: give the difference of their clocks, in nanoseconds',
  f:x=>qpos(x)&&x.p<=999&&x.q<=6?R_r13meas(qd(x,Q(2))):null,
  w:x=>D_r13meas(qd(x,Q(2)),[['the whole difference is taken as the clocks’ difference',x],['the difference is doubled',qm(x,Q(2))],['it is halved twice, once for each way',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* shifts: a fountain's peak is about one over twice the watching time wide */
nl('13·meas.peak',{cite:'the shifts technique',mk:()=>({}),
  say:(p,x,nm)=>'atoms in a clock are watched for '+nm+' milliseconds between the two bursts of microwaves; the peak is about one over twice that time wide: give its width, in hertz',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=1000?R_r13meas(Q(500,n)):null; },
  w:x=>{ const n=wh(x); return D_r13meas(Q(500,n),[['the 2 is left out',Q(1000,n)],['the time is doubled and not turned upside down',Q(2*n,1000)],['the milliseconds are taken as seconds',Q(1,2*n)]]); },
  ln:(x,p,r)=>'1 ÷ (2 × '+qs(x)+' ms) = 1000 ÷ '+(2*wh(x))+' = '+r});
sd('13·meas.counts','13·meas','tooth numbers, nanoseconds and milliseconds',()=>pick([pick([4,5,8,10,12,15,20]),pick([6,10,14,20,36,50]),pick([2,4,5,10,20,25,50,100,250,500])]));
//@st
const F_r13meas=a=>a.p/a.q, SB_r13meas=(a,b)=>qa(a,qn(b)), DS_r13meas=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13meas=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13meas=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13meas=(r,u,c)=>OK_r13meas(r,u)&&V_r13meas(r,u,c).length>=2;
const W_r13meas=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·meas',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13meas(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13meas(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13meas(R(p,x),outU,W(p,x)),extra);
/* shifts: the flight path between the two bursts to the watching time, length ÷ speed */
W_r13meas('13·meas.flight','metres','seconds','the shifts technique',
  [{v:250},{v:200},{v:100},{v:125}],v=>v>=0.05&&v<=5,
  p=>'that is the gap between the two places where a beam clock’s atoms meet a burst of microwaves, and they fly it at '+p.v+' m/s: find how long each atom is watched, in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>[[qm(x,Q(p.v)),'the length is multiplied by the speed'],[qd(x,Q(2*p.v)),'the flight is halved, as if timed to the middle'],[qd(qm(x,Q(2)),Q(p.v)),'the flight is counted there and back']]);
/* shifts: the watching time to the peak's width, about 1 ÷ 2T */
W_r13meas('13·meas.width','seconds','hertz','the shifts technique',
  [{}],v=>v>=1e-9&&v<=2,
  ()=>'that is how long each atom in a clock is watched between two bursts of microwaves; the longer the watching, the finer a mistune shows, and the peak is about one over twice that time wide: find its width, in hertz',
  (p,x)=>qd(Q(1),qm(x,Q(2))),
  (p,x)=>[[qd(Q(1),x),'the 2 is left out'],[qd(Q(1),qm(x,Q(4))),'the time is doubled twice'],[qd(Q(1,2),qm(x,Q(2))),'one over two is taken again, halving it once more']],1);
/* shifts: a span of running to the time gained, span × rate share, the slope of the time error */
W_r13meas('13·meas.drift','seconds','seconds','the shifts technique',
  [{y:Q(1,1e12),t:'one part in a million million'},{y:Q(1,1e11),t:'one part in a hundred thousand million'},{y:Q(5,1e12),t:'five parts in a million million'},{y:Q(2,1e11),t:'two parts in a hundred thousand million'},{y:Q(1,1e10),t:'one part in ten thousand million'}],v=>v>=60&&v<=1e9,
  p=>'that is how long a clock runs, and its rate share, how far its frequency is off over the frequency, is '+p.t+'; the share is the slope of its time error: find how much it gains over that time, in seconds',
  (p,x)=>qm(x,p.y),
  (p,x)=>[[qm(qm(x,p.y),Q(10)),'the share is read one power of ten too big'],[qd(qm(x,p.y),Q(10)),'the share is read one power of ten too small'],[qm(qm(x,p.y),Q(2)),'the gain is doubled, as if counted out and back']]);
/* time signal: a signal's trip to the distance it came, 300 km a millisecond; walked back, the distance gives the trip */
W_r13meas('13·meas.trip','milliseconds','kilometres','the time signal technique',
  [{}],v=>v>=0.01&&v<=200,
  ()=>'that is how late a wall clock hears the start of each second from a long-wave time station, the whole delay being the radio signal’s trip at 300,000 km a second: find how far away the station is, in kilometres',
  (p,x)=>qm(x,Q(300)),
  (p,x)=>[[qm(x,Q(150)),'the trip is taken as there and back, so halved'],[qm(x,Q(300000)),'the milliseconds are taken as seconds'],[qm(x,Q(200)),'the speed in cable, two thirds of light’s, is used for radio']]);
/* time transfer: a delay measured along a cable to its length, about two thirds of light's speed, 20 cm a nanosecond */
W_r13meas('13·meas.cable','nanoseconds','metres','the time transfer technique',
  [{}],v=>v>=1&&v<=100000,
  ()=>'that is the delay a timing laboratory measures along the cable from its satellite aerial to its receiver; signals run in cable about two thirds as fast as light, some 20 cm a nanosecond: find the cable’s length, in metres',
  (p,x)=>qd(x,Q(5)),
  (p,x)=>[[qm(x,Q(3,10)),'light’s 30 cm a nanosecond in air is used, not the cable’s'],[qd(x,Q(10)),'the delay is taken as out and back'],[qm(x,Q(5)),'the 20 cm a nanosecond is turned upside down']]);
//@src
S('13·meas.s_cable','13·meas','nanoseconds','an aerial cable’s delay',()=>{ const n=pk([50,100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' times a pulse along the cable from a satellite aerial to a timing receiver at '+AT()+': '+n+' nanoseconds.'}; });
S('13·meas.s_station','13·meas','milliseconds','a time signal’s delay',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3),Q(4)]), w=pk(WHO); return {v:n,story:w+' finds at '+AT()+' that a wall clock hears a long-wave time station’s seconds '+String(+(n.p/n.q))+' milliseconds late.'}; });
S('13·meas.s_tube','13·meas','metres','a beam clock’s tube',()=>{ const n=pk([Q(1),Q(1,2),Q(3,2),Q(2),Q(1,4)]), w=pk(WHO); return {v:n,story:w+' looks after a caesium beam clock at '+AT()+': its atoms fly '+String(+(n.p/n.q))+' m between the two bursts of microwaves.'}; });
