/* 13·meas2 How Do You Measure Speed? (measuring instruments, rung 13). Techniques: wheel-count, drag-cup, position-slope, gate,
   slide, echo-pitch, laser-range. Numbers only from the page: 2.10 m a turn over a 0.42 s gap; 48 teeth, 1.95 m a turn; the law's
   limit of the true speed plus a tenth plus 4 km/h; positions good to 3 m, slope error 2e over h; a 100.0 mm flag over 0.2 s,
   shares adding; 0.05 mm a cell at 1500 pictures a second; a radar beat of 2v over the crest spacing; laser range = light's speed
   × time ÷ 2. The 24 and 30 GHz radars with crests of 12.5 and 10 mm, and other rolls, teeth, chords and picture rates, are made-up
   cases of the same rules. No new units. All techniques linked. */
//@nl
const D_r13meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r13meas2=v=>v&&qpos(v)&&v.p<=999&&v.q<=12?v:null;
/* wheel-count: pulses counted in a time to the distance gone, pulses ÷ teeth × roll per turn */
nl('13·meas2.teeth',{cite:'the wheel-count technique',mk:()=>pick([{T:8,R:Q(2)},{T:12,R:Q(2)},{T:10,R:Q(2)},{T:12,R:Q(3,2)},{T:6,R:Q(2)},{T:16,R:Q(2)}]),
  say:(p,x,nm)=>'a wheel carries a ring of '+p.T+' teeth and rolls '+qs(p.R)+' m along the ground in one turn; a sensor counts '+nm+' pulses, one a tooth: give the distance gone, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?R_r13meas2(qm(Q(n,p.T),p.R)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13meas2(qm(Q(n,p.T),p.R),[['each pulse is taken as a whole turn',qm(Q(n),p.R)],['the teeth are multiplied, not divided',qm(Q(n*p.T),p.R)],['the turns are given, not the distance',Q(n,p.T)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' × '+qs(p.R)+' = '+r});
/* gate: the shares of error in the flag's width and the time add */
nl('13·meas2.shares',{cite:'the gate technique',mk:()=>({k:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a flag’s width is known to '+nm+' parts in a thousand and a light gate’s time to '+p.k+' '+(p.k===1?'part':'parts')+' in a thousand; the speed is the width over the time: give the share of error in the speed, in parts in a thousand',
  f:(x,p)=>qpos(x)&&x.q<=4&&x.p<=400?R_r13meas2(qa(x,Q(p.k))):null,
  w:(x,p)=>D_r13meas2(qa(x,Q(p.k)),[['the shares are taken off, a quotient taken as a difference',qa(x,Q(-p.k))],['only the bigger share is kept',qlt(x,Q(p.k))?Q(p.k):x],['the shares are multiplied',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* position-slope: a centred chord, the change of position over twice the half-span */
nl('13·meas2.chord',{cite:'the position-slope technique',mk:()=>({h:pick([1,2,5,10,20])}),
  say:(p,x,nm)=>'a train’s logged position '+p.h+' s after a moment is '+nm+' m further on than its position '+p.h+' s before it; the chord centred on the moment gives the slope there: give the speed, in metres a second',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?R_r13meas2(Q(n,2*p.h)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13meas2(Q(n,2*p.h),[['the change is put over one half-span, not the whole chord',Q(n,p.h)],['the change is multiplied by the time',Q(2*n*p.h)],['the change itself is taken as the speed',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (2 × '+p.h+') = '+r});
sd('13·meas2.counts','13·meas2','pulses, metres and parts in a thousand',()=>pick([pick([24,34,36,48,60,96,120]),pick([20,40,60,100,200,300]),pick([1,2,3,5])]));
//@st
const F_r13meas2=a=>a.p/a.q, SB_r13meas2=(a,b)=>qa(a,qn(b)), DS_r13meas2=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13meas2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13meas2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13meas2=(r,u,c)=>OK_r13meas2(r,u)&&V_r13meas2(r,u,c).length>=2;
const W_r13meas2=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·meas2',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13meas2(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas2(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13meas2(q.v))) return null; const k=pk(cases.filter(p=>G_r13meas2(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13meas2(R(p,x),outU,W(p,x)),extra);
/* wheel-count: the gap between a wheel's marks to its speed, roll per turn ÷ gap */
W_r13meas2('13·meas2.gap','seconds','metres a second','the wheel-count technique',
  [{R:Q(21,10)},{R:Q(2)},{R:Q(39,20)},{R:Q(9,5)},{R:Q(3,2)}],v=>v>=0.02&&v<=5,
  p=>'that is the gap between two closings of a sensor that a magnet on a wheel passes once a turn, and the loaded wheel rolls '+DS_r13meas2(p.R)+' m along the ground in one turn: find its speed, in metres a second',
  (p,x)=>qd(p.R,x),
  (p,x)=>[[qd(x,p.R),'the time is put over the roll'],[qm(p.R,x),'the roll is multiplied by the time'],[qd(p.R,qm(x,Q(2))),'the gap is taken as half a turn']],1);
/* drag-cup: the true speed to the most a speedometer may read, true + a tenth + 4 km/h */
W_r13meas2('13·meas2.allow','kilometres an hour','kilometres an hour','the drag-cup technique',
  [{}],v=>v>=10&&v<=300,
  ()=>'that is a car’s true speed; the law lets its speedometer read more, by up to a tenth of the true speed plus 4 km/h, but never less: find the most it may read, in kilometres an hour',
  (p,x)=>qa(qm(x,Q(11,10)),Q(4)),
  (p,x)=>[[qm(x,Q(11,10)),'the 4 km/h is left out'],[qa(x,Q(4)),'the tenth is left out'],[qa(x,Q(14)),'a tenth of 100 is added whatever the speed']],1,{par:1});
/* position-slope: a position's error to the slope's error over a chord, 2e ÷ h */
W_r13meas2('13·meas2.err','metres','metres a second','the position-slope technique',
  [{h:20},{h:10},{h:5},{h:4},{h:2},{h:40}],v=>v>=0.001&&v<=50,
  p=>'that is how far either way each logged position may be out, and the speed is taken as a chord slope over '+p.h+' s; both ends may be out the opposite ways: find the most the speed may be out, in metres a second',
  (p,x)=>qd(qm(x,Q(2)),Q(p.h)),
  (p,x)=>[[qd(x,Q(p.h)),'only one end is taken to be out'],[qm(qm(x,Q(2)),Q(p.h)),'the error is multiplied by the chord’s length'],[qd(x,Q(2*p.h)),'the error is halved, not doubled']]);
/* gate: a flag's width to the glider's speed, width ÷ time blocked */
W_r13meas2('13·meas2.gate','metres','metres a second','the gate technique',
  [{t:Q(1,5)},{t:Q(1,10)},{t:Q(1,4)},{t:Q(1,2)},{t:Q(1,20)},{t:Q(2,5)}],v=>v>=0.005&&v<=0.5,
  p=>'that is the width of a flag on a glider, and it blocks a light gate’s beam for '+DS_r13meas2(p.t)+' s, the clock starting and stopping as the light passes half: find the glider’s speed, in metres a second',
  (p,x)=>qd(x,p.t),
  (p,x)=>[[qm(x,p.t),'the width is multiplied by the time'],[qd(x,qm(p.t,Q(2))),'the time is doubled for the two edges'],[qd(p.t,x),'the time is put over the width']]);
/* slide: the camera's picture rate to the speed, pictures a second × the desk's slide between pictures */
W_r13meas2('13·meas2.mouse','hertz','metres a second','the slide technique',
  [{s:Q(1,5000),t:'0.2'},{s:Q(1,10000),t:'0.1'},{s:Q(1,4000),t:'0.25'},{s:Q(1,20000),t:'0.05'},{s:Q(3,10000),t:'0.3'}],v=>v>=10&&v<=100000,
  p=>'that is how many pictures a second a mouse’s camera takes, and between one picture and the next the desk slides '+p.t+' mm under it: find the mouse’s speed, in metres a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>[[qd(p.s,x),'the slide is divided by the picture rate'],[qm(x,qd(p.s,Q(60))),'the pictures are taken as a minute’s'],[qm(x,qm(p.s,Q(1000))),'the millimetres are taken as metres']]);
/* echo-pitch: a speed towards a radar to the beat, 2v ÷ crest spacing */
W_r13meas2('13·meas2.beat','metres a second','hertz','the echo-pitch technique',
  [{f:24,l:Q(1,80),t:'12.5'},{f:30,l:Q(1,100),t:'10'},{f:15,l:Q(1,50),t:'20'}],v=>v>=0.1&&v<=200,
  p=>'that is the speed of a ball coming straight at a radar that sends '+p.f+' billion cycles a second, crests '+p.t+' mm apart; the echo’s path out and back shortens by twice the speed each second: find the beat it counts, in hertz',
  (p,x)=>qd(qm(x,Q(2)),p.l),
  (p,x)=>[[qd(x,p.l),'the path is taken one way only'],[qm(qm(x,Q(2)),p.l),'the speed is multiplied by the crest spacing'],[qd(x,qm(p.l,Q(2))),'the speed is halved, not doubled']]);
/* laser-range: a pulse's time out and back to the range, light's 30 cm a nanosecond × time ÷ 2 */
W_r13meas2('13·meas2.range','nanoseconds','metres','the laser-range technique',
  [{}],v=>v>=1&&v<=1000000,
  ()=>'that is how long a light pulse from a laser on a quay takes to reach a ship’s hull and come back, light covering 30 cm a nanosecond: find the range to the hull, in metres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>[[qm(x,Q(3,10)),'the time is not halved for the trip out and back'],[qm(x,Q(3,40)),'the time is halved twice'],[qm(x,Q(15)),'the 30 cm is taken as 30 m']]);
//@src
S('13·meas2.s_speed','13·meas2','kilometres an hour','a car timed between posts',()=>{ const n=pk([30,40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' times a car both ways between two posts at '+AT()+': its true speed is '+n+' km/h.'}; });
S('13·meas2.s_gap','13·meas2','seconds','a wheel’s gap between pulses',()=>{ const n=pk([Q(21,50),Q(3,10),Q(1,2),Q(7,10),Q(7,20),Q(1,4)]), w=pk(WHO); return {v:n,story:w+'’s bicycle computer at '+AT()+' times the gap between two passes of the spoke magnet: '+String(+(n.p/n.q))+' s.'}; });
S('13·meas2.s_flag','13·meas2','metres','a flag on a glider',()=>{ const n=pk([Q(1,10),Q(1,20),Q(1,40),Q(3,100),Q(1,50)]), w=pk(WHO); return {v:n,story:w+' measures the flag on a glider at '+AT()+' with a calliper: '+String(+(n.p*1000/n.q))+' mm wide.'}; });
S('13·meas2.s_pulse','13·meas2','nanoseconds','a laser pulse’s return',()=>{ const n=pk([100,200,300,400,600,800]), w=pk(WHO); return {v:Q(n),story:w+' watches a quay laser at '+AT()+' time a pulse back from a ship’s hull: '+n+' nanoseconds.'}; });
