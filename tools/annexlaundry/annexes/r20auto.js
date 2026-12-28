/* 20·auto How Do Car Computers Talk and Decide? (road vehicles, rung 20). Techniques: message, lowest-name, gap-keeping,
   contact-time, lane. Numbers only from the page: a message is 1 + 11 + 3 + 4 bits, then 8 bits a data byte, then 15 + 1 + 2 + 7 bits;
   3 quiet bits after each message; a spacer bit after five bits alike; 500,000 bits a second (2 µs a bit); 222 µs a full message,
   270 µs with every spacer bit; 20 messages every 10 ms; gap of 5 m plus 1.8 s times the speed; ask = 0.1 × shortfall + 0.5 × speed
   difference, brake limit 3.5 m/s²; braking at 9 m/s², last moment to brake v ÷ 2b, crossing speed 2b times the steering time;
   lane: drift = speed × b (25 m/s, b = 0.012). Other bit rates, gap settings, counts and speeds are cases.
   No link of its own for the lowest-name contest itself (it compares names bit by bit, not amounts); its wait count is linked. */
//@nl
const W3_r20auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gap-keeping: metres short of the wanted gap and a closing speed to the brake ask, 0.1 × shortfall + 0.5 × closing speed */
nl('20·auto.ask',{cite:'the gap-keeping technique',mk:()=>({c:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a following car is '+nm+' m short of its wanted gap and closing on the car ahead at '+p.c+' m/s; it asks for a braking of 0.1 times the shortfall plus 0.5 times the closing speed: give the braking it asks for, in m/s²',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(40),x)) return null; const r=qa(qm(x,Q(1,10)),Q(p.c,2)); return qlt(Q(7,2),r)?null:r; },
  w:(x,p)=>W3_r20auto(qa(qm(x,Q(1,10)),Q(p.c,2)),[['the closing speed is left out',qm(x,Q(1,10))],['the gap’s shortfall is left out',Q(p.c,2)],['the two shares are swapped',qa(qm(x,Q(1,2)),Q(p.c,10))],['the two parts are taken away from each other, not added',qlt(qm(x,Q(1,10)),Q(p.c,2))?qsub(Q(p.c,2),qm(x,Q(1,10))):qsub(qm(x,Q(1,10)),Q(p.c,2))]]),
  ln:(x,p,r)=>'0.1 × '+qs(x)+' + 0.5 × '+p.c+' = '+r});
/* message: a run of n bits all alike gets one spacer bit after every five */
nl('20·auto.spacer',{cite:'the message technique',mk:()=>({}),
  say:(p,x,nm)=>'in the middle of a message on a car’s shared wires come '+nm+' bits all alike, with more bits after them; the sender slips in one opposite bit after every five bits alike, and that spacer starts a fresh count: give how many spacer bits go in',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=200?Q(Math.floor(n/5)):null; },
  w:x=>{ const n=wh(x); return W3_r20auto(Q(Math.floor(n/5)),[['the spacer is counted as one of the next five, so one goes in every four',Math.floor(n/4)],['a spacer is put after every six bits',Math.floor(n/6)],['the last five are left without a spacer',Math.floor((n-1)/5)],['one spacer is put after every bit past the fifth',n-5],['the bits themselves are given',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 5, the whole part = '+r});
/* message: the bits of a message to the microseconds it holds the wire, (bits + 3 quiet bits) × the time of one bit */
nl('20·auto.wire',{cite:'the message technique',mk:()=>pick([{b:500000,t:2},{b:250000,t:4},{b:500000,t:2},{b:1000000,t:1}]),
  say:(p,x,nm)=>'a message on a car’s shared wires is '+nm+' bits long, spacer bits included, and three quiet bits follow it; the bus runs at '+p.b.toLocaleString('en-US')+' bits a second, so each bit takes '+p.t+' µs: give the microseconds the message holds the wire',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&(n+3)*p.t<=999?Q((n+3)*p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20auto(Q((n+3)*p.t),[['the quiet bits are left out',n*p.t],['only the 64 data bits are timed',64*p.t],['each bit is timed twice, once on each wire',2*(n+3)*p.t],['the quiet bits are taken as one bit',(n+1)*p.t],['the bits are divided by the time of a bit',p.t>1&&(n+3)%p.t===0?(n+3)/p.t:null]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 3) × '+p.t+' = '+r});
sd('20·auto.counts','20·auto','bit runs and gap shortfalls',()=>pick([10,12,15,18,20,25,30,9,6,4,5]));
//@st
const OK_r20auto=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r20auto=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r20auto(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* message: bytes of data to the bits of a whole message, 19 before the data, 8 a byte, 25 after */
T('20·auto.frame','20·auto','bytes','bits','the message technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=8?{}:null,
  ()=>'those bytes are the data of one message on a car’s shared wires; before them go a start bit, an 11-bit name, 3 control bits and a 4-bit count, after them a 15-bit check, a gap bit, a 2-bit answer slot and 7 end bits: find the bits in the message, spacer bits left aside',
  (p,x)=>qa(qm(x,Q(8)),Q(44)),
  (p,x)=>V_r20auto(qa(qm(x,Q(8)),Q(44)),'bits',[[qm(x,Q(8)),'only the data bits are counted'],[qa(x,Q(44)),'each byte is counted as one bit'],[qa(qm(x,Q(8)),Q(19)),'the check, answer slot and end are left out'],[qa(qm(x,Q(8)),Q(25)),'the start, name, control bits and count are left out']]));
/* message: microseconds a message to the share of time the wire is busy, n such messages every P ms */
T('20·auto.busy','20·auto','microseconds','percent','the message technique',
  (q,c)=>{ const C=pk([[20,10],[10,10],[25,10],[40,20],[20,20],[5,10]].filter(([n,P])=>{ const v=qd(qm(q.v,Q(n)),Q(10*P)); return qf(q.v)>=50&&qf(q.v)<=1000&&qf(v)<100&&nice(v); })); return C?{n:C[0],P:C[1]}:null; },
  p=>'that is how long one message holds a car’s shared wires, and '+p.n+' such messages are each sent once every '+p.P+' ms ('+(p.P*1000).toLocaleString('en-US')+' µs): find the share of time the wire is busy, in percent',
  (p,x)=>qd(qm(x,Q(p.n)),Q(10*p.P)),
  (p,x)=>V_r20auto(qd(qm(x,Q(p.n)),Q(10*p.P)),'percent',[[qd(x,Q(10*p.P)),'one message is counted, not all '+p.n],[qd(qm(x,Q(p.n)),Q(p.P)),'the milliseconds are taken as tenths of the microseconds'],[qd(qm(x,Q(p.n)),Q(1000*p.P)),'the share is left as a fraction of one, not made a percent'],[qd(qm(x,Q(p.n)),Q(20*p.P)),'the repeat time is doubled']]));
/* lowest-name: lower-named messages ready at once to the longest wait, 222 µs each plus one of 270 µs already on the wire */
T('20·auto.wait','20·auto','messages','microseconds','the lowest-name technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=40?{}:null,
  ()=>'that many messages with lower names are ready on a car’s bus at the moment a message wants the wire; each takes 222 µs, and one message of 270 µs, the longest a message can be, has just begun: find the longest the message may wait, in microseconds',
  (p,x)=>qa(qm(x,Q(222)),Q(270)),
  (p,x)=>V_r20auto(qa(qm(x,Q(222)),Q(270)),'microseconds',[[qm(x,Q(222)),'the message already on the wire is forgotten'],[qm(qa(x,Q(1)),Q(222)),'the message already on the wire is taken as a full message without spacer bits'],[qm(qa(x,Q(1)),Q(270)),'every message is taken as the longest'],[Q(270),'only the message on the wire is waited for, as if lower names did not go first']]),{par:1});
/* gap-keeping: speed to the wanted gap, a standstill length of 5 m plus the time gap times the speed */
T('20·auto.gap','20·auto','metres a second','metres','the gap-keeping technique',
  (q,c)=>{ const t=pk([Q(9,5),Q(1),Q(3,2),Q(2),Q(9,5)].filter(t=>qf(q.v)>=5&&qf(q.v)<=40&&OK_r20auto(qa(Q(5),qm(t,q.v)),'metres'))); return t?{t}:null; },
  p=>'that is the speed of a car following another with its gap setting at '+qs(p.t)+' s; the wanted gap is a standstill length of 5 m plus the time gap times the car’s own speed: find the wanted gap in metres',
  (p,x)=>qa(Q(5),qm(p.t,x)),
  (p,x)=>V_r20auto(qa(Q(5),qm(p.t,x)),'metres',[[qm(p.t,x),'the standstill length is left out'],[qa(Q(5),x),'the time gap is left out, one second’s travel kept'],[qa(Q(5),qd(x,p.t)),'the speed is divided by the time gap'],[qm(qa(Q(5),x),p.t),'the standstill length is multiplied by the time gap too']]),{par:1});
/* contact-time: distance to the thing ahead to the time to contact, over the closing speed */
T('20·auto.ttc','20·auto','metres','seconds','the contact-time technique',
  q=>{ const v=pk([10,12,15,20,25,30].filter(v=>qf(q.v)>=5&&qf(q.v)<=150&&OK_r20auto(qd(q.v,Q(v)),'seconds'))); return v?{v}:null; },
  p=>'that is the distance from a car to a stopped car ahead, which it closes at '+p.v+' m/s; the time to contact is the distance over the closing speed: find it in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r20auto(qd(x,Q(p.v)),'seconds',[[qm(x,Q(p.v)),'the distance is multiplied by the speed'],[qd(Q(p.v),x),'the speed is divided by the distance'],[qd(x,Q(2*p.v)),'the closing speed is doubled, as in the last moment to brake']]));
/* contact-time: closing speed to the last moment to brake, v ÷ 2b */
T('20·auto.brake','20·auto','metres a second','seconds','the contact-time technique',
  (q,c)=>{ const b=pk([9,8,6,10].filter(b=>qf(q.v)>=5&&qf(q.v)<=40&&OK_r20auto(qd(q.v,Q(2*b)),'seconds'))); return b?{b}:null; },
  p=>'that is a car’s closing speed on a stopped car ahead; braking at '+p.b+' m/s² still stops it in time while the time to contact is more than the closing speed over twice the braking: find that last moment to brake, as a time to contact in seconds',
  (p,x)=>qd(x,Q(2*p.b)),
  (p,x)=>V_r20auto(qd(x,Q(2*p.b)),'seconds',[[qd(x,Q(p.b)),'the 2 is left out'],[qd(qm(x,x),Q(2*p.b)),'the stopping distance, v² over 2b, is given as the time'],[qd(Q(2*p.b),x),'the fraction is turned over'],[qm(x,Q(2*p.b)),'the speed is multiplied by twice the braking']]));
/* contact-time: the time to steer aside to the crossing speed, above which steering is the later escape, 2b times that time */
T('20·auto.cross','20·auto','seconds','metres a second','the contact-time technique',
  q=>{ const b=pk([9,8,6,10].filter(b=>qf(q.v)>=0.25&&qf(q.v)<=3&&OK_r20auto(qm(q.v,Q(2*b)),'metres a second'))); return b?{b}:null; },
  p=>'that is the time a car needs to steer aside round a stopped car, the same at every speed, and it brakes at '+p.b+' m/s², so the last moment to brake, as a time to contact, is the closing speed over 2 × '+p.b+'; above some closing speed the steering is the later escape: find that crossing speed in metres a second',
  (p,x)=>qm(x,Q(2*p.b)),
  (p,x)=>V_r20auto(qm(x,Q(2*p.b)),'metres a second',[[qm(x,Q(p.b)),'the 2 is left out'],[qd(x,Q(2*p.b)),'the time is divided by twice the braking'],[qd(Q(2*p.b),x),'twice the braking is divided by the time']]));
/* lane: distance from the tyre to the line to the time to the line, over the drift v × b */
T('20·auto.line','20·auto','metres','seconds','the lane technique',
  q=>{ const C=pk([[25,'0.012',Q(3,250)],[25,'0.02',Q(1,50)],[20,'0.025',Q(1,40)],[30,'0.01',Q(1,100)],[25,'0.008',Q(1,125)]].filter(([v,s,b])=>qf(q.v)<=2&&OK_r20auto(qd(q.v,qm(Q(v),b)),'seconds'))); return C?{v:C[0],s:C[1],b:C[2]}:null; },
  p=>'that is the gap from a car’s tyre to the lane’s painted line; the car runs at '+p.v+' m/s and its heading against the lane is the turn (a, b) with b = '+p.s+', so it drifts toward the line at the speed times b: find the time to the line in seconds',
  (p,x)=>qd(x,qm(Q(p.v),p.b)),
  (p,x)=>V_r20auto(qd(x,qm(Q(p.v),p.b)),'seconds',[[qd(x,Q(p.v)),'the gap is divided by the speed, not the drift'],[qd(x,p.b),'the gap is divided by b alone'],[qm(x,qm(Q(p.v),p.b)),'the gap is multiplied by the drift']]));
//@src
S('20·auto.s_data','20·auto','bytes','the data in one message',()=>{ const n=pk([1,2,4,6,8,8]), w=pk(WHO); return {v:Q(n),story:w+' looks at one message from a car’s brake computer at '+AT()+': it carries '+n+' '+(n===1?'byte':'bytes')+' of data.'}; });
S('20·auto.s_msg','20·auto','bits','a message caught on the wires',()=>{ const n=pk([60,80,100,108,120,135]), w=pk(WHO); return {v:Q(n),story:w+' catches one message on a car’s shared wires at '+AT()+' and counts it, spacer bits included: '+n+' bits.'}; });
S('20·auto.s_queue','20·auto','messages','messages waiting for the wire',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' counts the messages with lower names waiting on a car’s bus at '+AT()+': '+n+' messages.'}; });
S('20·auto.s_speed','20·auto','metres a second','a car’s speed',()=>{ const n=pk([15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' drives with the cruise set at '+AT()+': '+n+' metres a second.'}; });
S('20·auto.s_ahead','20·auto','metres','a car stopped ahead',()=>{ const n=pk([15,20,30,40,45,60]), w=pk(WHO); return {v:Q(n),story:w+'’s car reads by radar at '+AT()+' that a stopped car is '+n+' metres ahead.'}; });
