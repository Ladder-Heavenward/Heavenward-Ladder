/* 39·comp19 How Do Many Parts Share One Wire? (computing, rung 39). Techniques: start-stop, mark-space, let-go, turn-taking,
   share-the-pins, reading-request. Numbers from the page: 1 + 8 + 1 = 10 bits a byte (9600 to 960 bytes a second); the last sample
   nine and a half bits after the fall; a leader of 9 and 4.5 ms, a mark of 0.5625 ms, a 0's space 0.5625 ms and a 1's three times
   that, each byte with its turnover, two bytes and turnovers 67.5 ms; k address bits give 2ᵏ enables; twenty sensors asked in turn,
   25 ms each, a worst wait of about 500 ms; 4 × 7 = 28 pins against 7 + 4 = 11; n pins drive n(n − 1) lamps; (256A + B) ÷ 4 turns a
   minute, coolant A − 40 degrees. Sensor counts, byte counts and the pieces of the speed other than the page's are cases.
   Stations: start-stop (line rate to data rate, kilobits a second) and turn-taking (milliseconds a question to the worst wait).
   No link: the contest's settling sum depends on a whole table of messages and periods. */
//@nl
const W_r39comp19=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* start-stop: with n data bits, the last sample, in the stop bit, falls n + 3/2 bits after the start edge */
nl('39·comp19.last',{cite:'the start-stop technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame has a start bit, '+nm+' data bits and a stop bit, sampled at mid-bit from the start edge; give how many bits after the edge the last sample falls',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=60?qa(x,Q(3,2)):null; },
  w:x=>W_r39comp19(qa(x,Q(3,2)),[['the stop bit is sampled at its end',qa(x,Q(2))],['the stop bit is left out',qa(x,Q(1,2))],['the samples are taken at the edges of the bits',qa(x,Q(1))]]),
  ln:(x,p,r)=>'1 start + '+qs(x)+' data + ½ of the stop bit = '+r});
/* share-the-pins: a keypad of r rows and c columns, read one row at a time, gives r × c keys */
nl('39·comp19.keys',{cite:'the share-the-pins technique',mk:()=>({c:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a keypad is wired as '+nm+' rows and '+p.c+' columns, one row driven low at a time while the columns are read; give how many keys it reads',
  f:(x,p)=>{ const r=wh(x); return r&&r>=2&&r*p.c<=999?Q(r*p.c):null; },
  w:(x,p)=>{ const r=wh(x); return r?W_r39comp19(Q(r*p.c),[['the pins are counted, not the keys',Q(r+p.c)],['only one row is counted',Q(p.c)],['each key is given two pins',Q(2*r*p.c)]]):[]; },
  ln:(x,p,r)=>qs(x)+' rows × '+p.c+' columns = '+r});
/* mark-space: b bytes each with its turnover: 16b bits, half 1s (2.25 ms) and half 0s (1.125 ms), after a 13.5 ms leader */
nl('39·comp19.remote',{cite:'the mark-space technique',mk:()=>({}),
  say:(p,x,nm)=>'a remote message is a leader of 9 ms mark and 4.5 ms space, then '+nm+' bytes, each followed by its turnover; a 1 lasts 2.25 ms and a 0 1.125 ms: give how many milliseconds the message lasts',
  f:x=>{ const b=wh(x); return b&&b>=1&&b<=36?qa(Q(27,2),Q(27*b)):null; },
  w:x=>{ const b=wh(x); return b?W_r39comp19(qa(Q(27,2),Q(27*b)),[['the turnovers are left out',qa(Q(27,2),Q(27*b,2))],['the leader is left out',Q(27*b)],['every bit is taken as a 1',qa(Q(27,2),Q(36*b))],['every bit is taken as a 0',qa(Q(27,2),Q(18*b))]]):[]; },
  ln:(x,p,r)=>'13.5 + '+qs(x)+' × 8 × (2.25 + 1.125) = '+r});
/* let-go: a decoder for k address bits makes 2ᵏ enables */
nl('39·comp19.decode',{cite:'the let-go technique',mk:()=>({}),
  say:(p,x,nm)=>'the parts on a shared wire take their enables from a decoder of '+nm+' address bits, one enable for each full row of the address; give the most parts it can serve',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return k?W_r39comp19(Q(Math.pow(2,k)),[['one part is served for each address bit',Q(k)],['the bits are doubled, not raised',Q(2*k)],['the row of all 0s is left out',Q(Math.pow(2,k)-1)]]):[]; },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* share-the-pins: with a let-go state on every pin, n pins drive n(n − 1) lamps */
nl('39·comp19.lamps',{cite:'the share-the-pins technique',mk:()=>({}),
  say:(p,x,nm)=>'between any two of '+nm+' pins sit two lamps, one each way, and each pin can drive high, drive low or let go; give how many lamps the pins can light one at a time',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=32?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp19(Q(n*(n-1)),[['a pin is paired with itself too',Q(n*n)],['one lamp is put between two pins, not one each way',Q(n*(n-1)/2)],['each pin is taken to drive one lamp',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) = '+r});
/* share-the-pins: d digits of seven bars share the bar wires: 7 + d pins */
nl('39·comp19.digits',{cite:'the share-the-pins technique',mk:()=>({}),
  say:(p,x,nm)=>'a display of '+nm+' digits, each of seven bars, shares the seven bar wires among the digits and gives each digit a common wire; give how many pins it takes',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=99?Q(7+d):null; },
  w:x=>{ const d=wh(x); return d?W_r39comp19(Q(7+d),[['a pin is given to every bar',Q(7*d)],['the common wires are left out',Q(7)],['each digit is given its own seven bar wires and a common wire',Q(8*d)]]):[]; },
  ln:(x,p,r)=>'7 bar wires + '+qs(x)+' common wires = '+r});
/* reading-request: engine speed from the answer bytes A and B, (256A + B) ÷ 4 turns a minute */
nl('39·comp19.rpm',{cite:'the reading-request technique',mk:()=>({A:pick([1,2,3])}),
  say:(p,x,nm)=>'an engine computer answers a request for engine speed with A = '+p.A+' and B = '+nm+'; the speed is the base 256 number of A and B in quarters of a turn a minute: give the turns a minute',
  f:(x,p)=>{ const b=wh(x); return b&&b>=1&&b<=255?Q(256*p.A+b,4):null; },
  w:(x,p)=>{ const b=wh(x); return b?W_r39comp19(Q(256*p.A+b,4),[['A and B are added, not read in base 256',Q(p.A+b,4)],['the quarters are not divided out',Q(256*p.A+b)],['B is taken as the high byte',Q(256*b+p.A,4)]]):[]; },
  ln:(x,p,r)=>'(256 × '+p.A+' + '+qs(x)+') ÷ 4 = '+r});
/* reading-request: coolant temperature, A less 40 degrees */
nl('39·comp19.coolant',{cite:'the reading-request technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine computer answers a request for coolant temperature with the byte A = '+nm+', and the rule is A less 40 degrees: give the temperature in degrees',
  f:x=>{ const a=wh(x); return a&&a>=41&&a<=255?Q(a-40):null; },
  w:x=>{ const a=wh(x); return a?W_r39comp19(Q(a-40),[['the 40 is added',Q(a+40)],['the byte is read as the temperature',Q(a)],['the shift is taken as 4',Q(a-4)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − 40 = '+r});
sd('39·comp19.counts','39·comp19','counts of pins, bits and bytes',()=>pick([pick([2,3,4,5,6,8,10]),pick([7,8,9]),pick([96,120,144,192,240])]));
//@st
const D_r39comp19=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r39comp19=(r,ws)=>D_r39comp19(r)&&ws.every(v=>D_r39comp19(v)&&!qe(v,r))&&!ws.some((v,i)=>ws.some((u,j)=>j>i&&qe(u,v)));
/* start-stop: a line rate to the data rate, 8 data bits in every frame of 10 */
T('39·comp19.data','39·comp19','kilobits a second','kilobits a second','the start-stop technique',
  q=>OK_r39comp19(qm(q.v,Q(4,5)),[q.v,qm(q.v,Q(9,10)),qm(q.v,Q(5,4))])?{}:null,
  ()=>'a wire with no clock wire frames each byte with a start bit and a stop bit: find the rate of data bits it carries, in kilobits a second',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>[[x,'the start and stop bits are counted as data'],[qm(x,Q(9,10)),'only one framing bit in ten is taken off'],[qm(x,Q(5,4)),'the framing bits are added instead of taken off']]);
/* turn-taking: asking n sensors in turn, the worst wait is one full round */
T('39·comp19.round','39·comp19','milliseconds','milliseconds','the turn-taking technique',
  q=>{ const n=pk([5,10,20,40,50].filter(n=>OK_r39comp19(qm(q.v,Q(n)),[qm(q.v,Q(n-1)),qm(q.v,Q(n,2)),qa(q.v,Q(n))]))); return n?{n}:null; },
  p=>'a controller asks '+p.n+' sensors on a shared pair of wires in turn by address, each question and answer taking the same time: find the worst wait, in milliseconds, for news that just missed its turn',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>[[qm(x,Q(p.n-1)),'the sensor’s own turn is left out of the round'],[qm(x,Q(p.n,2)),'half a round is taken as the worst wait'],[qa(x,Q(p.n)),'the sensors are added to the time, not multiplied']]);
//@src
S('39·comp19.s_wire','39·comp19','kilobits a second','a serial wire with no clock',()=>{ const n=pk([10,20,40,50,100,250]), w=pk(WHO); return {v:Q(n),story:w+' sets a weather station’s serial wire at '+AT()+' to '+n+' kilobits a second.'}; });
S('39·comp19.s_poll','39·comp19','milliseconds','a question to one sensor',()=>{ const n=pk([5,10,15,20,25,40]), w=pk(WHO); return {v:Q(n),story:w+' times one question and answer between a controller and a sensor at '+AT()+': '+n+' milliseconds.'}; });
