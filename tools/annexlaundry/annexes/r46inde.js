/* 46·inde How Do the Machines on a Line Share One Record of Every Unit? (industrial engineering). Techniques: unit-record,
   store-and-forward, genealogy, bus-cycle, carried-changeover, agreed-adjustment. Numbers only from the page: at each station
   “motor arrived”, the keeper’s answer and the result, one message each way and the result back; results numbered from the station’s
   own count, a lost acknowledgment sends a result again and the keeper drops the repeat; the scan after fit 4415 with a chute of up to
   6 old stators gives fits 4416 to 4421 both lots and 4422 on the new lot; 32 devices × 8 bytes + 60 bytes of headers and gaps, × 8 bits,
   over 10⁸ bits a second, plus about 1 µs passing each device. Frame sizes and device counts in the stations are made-up cases.
   No link: the carried changeover and the agreed adjustment decide when a setting changes, by the unit’s type and by every yes; they
   order events and count no amount. */
//@nl
const W_r46inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* unit-record: each station sends “unit arrived”, gets the keeper’s answer and sends its result back */
nl('46·inde.msgs',{cite:'the unit-record technique',mk:()=>({}),
  say:(p,x,nm)=>'a unit passes '+nm+' stations; at each the station asks the record keeper whether the unit holds a pass from every step before, the keeper answers, and the station sends its result back; give the messages one unit costs',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(3*n):null; },
  w:x=>{ const n=wh(x); return W_r46inde(Q(3*n),[['the result sent back is forgotten',2*n],['one message a station is counted',n],['each message is taken to need a reply of its own',6*n]]); },
  ln:(x,p,r)=>'3 messages a station · '+qs(x)+' = '+r});
/* store-and-forward: results held while the link was down are all sent, and those whose acknowledgment was lost are sent again */
nl('46·inde.resend',{cite:'the store-and-forward technique',mk:()=>({r:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a station holds '+nm+' numbered results while its link is down; when the link is back it sends each, and the '+(p.r===1?'acknowledgment':'acknowledgments')+' of '+p.r+' of them '+(p.r===1?'is':'are')+' lost, so '+(p.r===1?'that one is':'those are')+' sent again; give the results the keeper receives, repeats counted',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<=500?Q(n+p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46inde(Q(n+p.r),[['the repeats are left out, though the keeper still receives them',n],['the lost acknowledgments are taken as lost results',n-p.r],['each repeat is counted twice',n+2*p.r]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.r+' sent again = '+r});
/* genealogy: a lot change scanned after fit c, a chute of k old parts: the first fit surely of the new lot */
nl('46·inde.lot',{cite:'the genealogy technique',mk:()=>({k:pick([4,6,8,10])}),
  say:(p,x,nm)=>'the scan of a new lot of parts lands after fit '+nm+', counted on the station’s own controller, and the chute still holds up to '+p.k+' parts of the old lot; give the first fit that is surely of the new lot',
  f:(x,p)=>{ const c=wh(x); return c&&c>=1&&c+p.k+1<=999?Q(c+p.k+1):null; },
  w:(x,p)=>{ const c=wh(x); return W_r46inde(Q(c+p.k+1),[['the chute is forgotten, so the next fit is taken as new',c+1],['the last fit that may hold either lot is given',c+p.k],['the count of fits given both lots is given',p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' in the chute + 1 = '+r});
/* bus-cycle: a frame's bytes are the devices' data plus 60 bytes of headers and gaps */
nl('46·inde.frame',{cite:'the bus-cycle technique',mk:()=>({b:pick([2,4,8])}),
  say:(p,x,nm)=>'a fieldbus cable joins '+nm+' devices to one controller, each needing '+p.b+' bytes a cycle, and the frame adds 60 bytes of headers and gaps; give the frame’s bytes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.b+60<=999?Q(n*p.b+60):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46inde(Q(n*p.b+60),[['the headers and gaps are left out',n*p.b],['the headers are counted for every device',(n+60)*p.b],['one byte a device is counted',n+60]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' + 60 = '+r});
sd('46·inde.counts','46·inde','counts of stations, devices and fits',()=>pick([pick([4,6,8,12,16,24,32]),pick([100,250,415,811])]));
//@st
const OK_r46inde=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)||f>99999) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r46inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bus-cycle: a frame's bytes to its microseconds on a 100 Mbit/s line, 8 bits a byte */
T('46·inde.line','46·inde','bytes','microseconds','the bus-cycle technique',
  q=>{ const v=qm(q.v,Q(8,100)); return OK_r46inde(v)&&qf(v)<=999&&V_r46inde(v,[[qm(q.v,Q(1,100)),''],[qm(q.v,Q(8,1000)),''],[qm(q.v,Q(8,10)),''],[qm(q.v,Q(100,8)),'']]).length===3?{}:null; },
  ()=>'that is the size of one fieldbus frame, headers and gaps counted; it goes out on a cable that carries 100 million bits a second, 8 bits to a byte: find the time its bits take on the line in microseconds',
  (p,x)=>qm(x,Q(8,100)),
  (p,x)=>V_r46inde(qm(x,Q(8,100)),[[qm(x,Q(1,100)),'the bytes are taken as bits'],[qm(x,Q(8,1000)),'the line rate is read as a thousand million bits a second'],[qm(x,Q(8,10)),'the line rate is read as ten million bits a second'],[qm(x,Q(100,8)),'the rate is divided by the bits']]));
/* bus-cycle: the frame's time on the line plus about 1 µs passing each device gives the cycle's time */
T('46·inde.pass','46·inde','microseconds','microseconds','the bus-cycle technique',
  q=>{ const n=pk([8,12,16,24,32].filter(n=>OK_r46inde(qa(q.v,Q(n)))&&qf(q.v)+n<=999)); return n?{n}:null; },
  p=>'that is the time a fieldbus frame’s bits take on the line; the frame also passes through '+p.n+' devices, each delaying it by about 1 microsecond as it reads and writes on the fly: find the time the frame takes round, in microseconds',
  (p,x)=>qa(x,Q(p.n)),
  (p,x)=>V_r46inde(qa(x,Q(p.n)),[[x,'the delay in each device is left out'],[qa(x,Q(2*p.n)),'each device is taken to delay the frame going out and coming back'],[qm(x,Q(p.n)),'the line time is multiplied by the devices'],[Q(p.n),'only the devices’ delay is counted']]),{par:1});
//@src
S('46·inde.s_frame','46·inde','bytes','one fieldbus frame',()=>{ const n=pk([250,320,500,625,1000,1250]), w=pk(WHO); return {v:Q(n),story:w+' counts one fieldbus frame on a line controller at '+AT()+': '+n.toLocaleString('en-US')+' bytes with headers and gaps.'}; });
