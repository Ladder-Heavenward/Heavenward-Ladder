/* 13·eng11 How Should Control Loops Be Arranged? (engineering, rung 13). Techniques: late-correction, nested and selector, climb-trip,
   yielding-line, rounds. Numbers only from the page: a 4 s delay and 1 °C a second to a 4 °C swing, a round about 4 delays (16 s);
   outer 40 minutes and inner 2 minutes, 20 times quicker; asks of 80 and 50 per cent; set heat 57 °C from 20 °C, a climb trip at 8 °C a
   minute, fire 10 and smoulder 4 °C a minute (3.7 and 9.3 minutes); generators of 100 and 50 kW, 50 Hz at no load to 47.5 at full,
   90 kW to 0.6 of each, 60 and 30 kW, 48.5 Hz; rounds of 10 ms, delay up to two rounds; each round multiplies the error by a share less
   than one. Other delays, rates, gaps, sizes and shares are cases.
   No link: the selector passes the lower ask, which hands back one of its inputs unchanged. */
//@nl
const W3_r13eng11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* yielding-line: each generator takes the same share of its size, so one's load is the total times its size over the sizes' sum */
nl('13·eng11.share',{cite:'the yielding-line technique',mk:()=>pick([{a:100,b:50},{a:200,b:100},{a:60,b:40},{a:150,b:50},{a:80,b:40},{a:300,b:100}]),
  say:(p,x,nm)=>'generators of '+p.a+' kW and '+p.b+' kW share a load of '+nm+' kW on one line, each on a yielding line that sets its frequency by its share of its own size; give the larger one’s load, in kW',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.a+p.b))&&x.q<=4?qm(x,Q(p.a,p.a+p.b)):null,
  w:(x,p)=>W3_r13eng11(qm(x,Q(p.a,p.a+p.b)),[['the load is split equally',qd(x,Q(2))],['the smaller one’s load is given',qm(x,Q(p.b,p.a+p.b))],['the larger one is taken to carry the whole load',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/('+p.a+' + '+p.b+') = '+r});
/* nested and selector: how many times quicker the inner loop settles than the outer */
nl('13·eng11.nest',{cite:'the nested and selector technique',mk:()=>({d:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a nested pair the outer loop settles in about '+nm+' minutes and the inner loop in about '+p.d+'; give how many times quicker the inner loop is',
  f:(x,p)=>qpos(x)&&qlt(Q(p.d),x)&&qlt(x,Q(400))?qd(x,Q(p.d)):null,
  w:(x,p)=>W3_r13eng11(qd(x,Q(p.d)),[['the times are taken away, not divided',qsub(x,Q(p.d))],['the ratio is turned over',qd(Q(p.d),x)],['the times are multiplied',qm(x,Q(p.d))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* rounds: each round multiplies the error by a share s less than one, so after k rounds it is s to the k times as big */
nl('13·eng11.rounds',{cite:'the rounds technique',mk:()=>pick([{s:Q(1,2),k:2},{s:Q(1,2),k:3},{s:Q(1,3),k:2},{s:Q(2,3),k:2},{s:Q(1,2),k:1},{s:Q(3,4),k:1}]),
  say:(p,x,nm)=>'a loop that works in rounds multiplies its error by '+qs(p.s)+' each round, and the error is '+nm+' now; give the error after '+p.k+' round'+(p.k===1?'':'s'),
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qm(x,qpow(p.s,p.k)):null,
  w:(x,p)=>W3_r13eng11(qm(x,qpow(p.s,p.k)),[['the share is multiplied by the rounds, not raised to them',qm(x,qm(p.s,Q(p.k)))],['the share is taken off once a round',qm(x,qsub(Q(1),qm(qsub(Q(1),p.s),Q(p.k))))],['only one round is counted',qm(x,p.s)],['the error is divided by the share',qd(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.s)+')'+(p.k===1?'':(p.k===2?'²':'³'))+' = '+r});
sd('13·eng11.sizes','13·eng11','loads, settling times and errors',()=>pick([pick([30,45,60,90,120]),pick([10,20,30,40,60]),pick([8,9,12,16,18,24,36])]));
//@st
const DZ_r13eng11=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const SI_r13eng11=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13eng11=(v,u)=>u?SI_r13eng11(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13eng11=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13eng11=[0,-9,0], MS_r13eng11=[-3,-9,0], HZ_r13eng11=[0,0,9], sub_r13eng11=(a,b)=>qa(a,qn(b));
/* late-correction: a loop's delay to its swing each way, the turning rate times the delay */
T('13·eng11.swing','13·eng11','seconds','degrees','the late-correction technique',
  q=>{ const r=pk([Q(1),Q(2),Q(1,2),Q(3,2)].filter(r=>qf(q.v)<=60&&OK_r13eng11(qm(q.v,r)))); return r?{r}:null; },
  p=>'that is the delay round a shower’s loop, from a turn of the mixing tap to the first sign of it at the head, and the tap is turned at '+DZ_r13eng11(p.r)+' degree'+(qe(p.r,Q(1))?'':'s')+' a second for as long as the water feels off: find the swing past its mark each way, in degrees',
  (p,x)=>qm(x,p.r),
  (p,x)=>V3_r13eng11(qm(x,p.r),[[qd(x,p.r),'the delay is divided by the rate'],[qm(x,qm(p.r,Q(4))),'the whole round, four delays, is used'],[qm(x,qm(p.r,Q(1,2))),'the swing is taken as half the rate times the delay']]));
/* late-correction: a loop's delay to one round of its swing, about four delays */
T('13·eng11.round','13·eng11','seconds','seconds','the late-correction technique',
  q=>qf(q.v)<=200&&OK_r13eng11(qm(q.v,Q(4)),S_r13eng11)?{}:null,
  ()=>'that is a loop’s delay, and with each correction made from news as old as the delay, one round of its swing, up, over, down and under, takes about four delays: find one round, in seconds',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V3_r13eng11(qm(x,Q(4)),[[qm(x,Q(2)),'only the way up and over is counted'],[x,'the round is taken as one delay'],[qm(x,Q(8)),'each of the four legs is taken as two delays']],S_r13eng11));
/* climb-trip: the gap to a detector's set heat to the minutes until the level trip acts, the gap over the climb */
T('13·eng11.climb','13·eng11','degrees','minutes','the climb-trip technique',
  q=>{ const c=pk([10,4,5,8,2,3].filter(c=>qf(q.v)<=200&&OK_r13eng11(qd(q.v,Q(c))))); return c?{c}:null; },
  p=>'that is how far the air sits below a heat detector’s set heat, and the air climbs steadily at '+p.c+' degrees a minute: by the nearby line, find the time until the level trip acts, in minutes',
  (p,x)=>qd(x,Q(p.c)),
  (p,x)=>V3_r13eng11(qd(x,Q(p.c)),[[qm(x,Q(p.c)),'the gap is multiplied by the climb'],[qd(Q(p.c),x),'the climb is divided by the gap'],[qm(qd(x,Q(p.c)),Q(60)),'the answer is given in seconds']]));
/* yielding-line: a village line's load to its frequency, 50 − 2.5 × the share of the generators' total size */
const F_r13eng11_droop=(p,x)=>sub_r13eng11(Q(50),qm(Q(5,2),qd(x,Q(p.a+p.b))));
T('13·eng11.droop','13·eng11','kilowatts','hertz','the yielding-line technique',
  (q,c)=>{ const cs=[]; [[100,50],[200,100],[60,40],[150,50],[300,100],[80,20]].forEach(([a,b])=>{ const p={a,b}; if(qf(q.v)>0&&qf(q.v)<a+b&&OK_r13eng11(F_r13eng11_droop(p,q.v),HZ_r13eng11)) cs.push(p); }); return cs.length?pk(cs):null; },
  p=>'that is the load on a village line fed by generators of '+p.a+' kW and '+p.b+' kW, each set to fall from 50 Hz at no load to 47.5 Hz at full load, so all sit at one frequency and the same share of their sizes: find the line’s frequency, in hertz',
  F_r13eng11_droop,
  (p,x)=>V3_r13eng11(F_r13eng11_droop(p,x),[[sub_r13eng11(Q(50),qm(Q(5,2),qd(x,Q(p.a)))),'the share is taken of the larger generator alone'],[sub_r13eng11(Q(50),qd(x,Q(p.a+p.b))),'the 2.5 Hz fall is left out'],[qa(Q(50),qm(Q(5,2),qd(x,Q(p.a+p.b)))),'the frequency is raised, not lowered'],[Q(95,2),'the full-load frequency is taken whatever the load']],HZ_r13eng11));
/* rounds: a frozen round's length to the longest delay it adds, one round to read and one to act */
T('13·eng11.frozen','13·eng11','milliseconds','milliseconds','the rounds technique',
  q=>qf(q.v)<=400&&OK_r13eng11(qm(q.v,Q(2)),MS_r13eng11)?{}:null,
  ()=>'that is the round of a controller that freezes every input at the start of a round, works all its rules on that copy and sets every output at once at its end; a change can just miss one round’s copy and then wait out the next: find the longest delay from an input changing to the output it causes, in milliseconds',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r13eng11(qm(x,Q(2)),[[x,'the delay is taken as one round'],[qd(x,Q(2)),'half a round is taken, the average wait'],[qm(x,Q(3)),'reading, working and acting are each counted as a round']],MS_r13eng11));
//@src
S('13·eng11.s_shower','13·eng11','seconds','a shower’s pipe',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' times a shower at '+AT()+': a turn of the mixing tap first shows at the head '+n+' seconds later.'}; });
S('13·eng11.s_line','13·eng11','kilowatts','a village line’s load',()=>{ const n=pk([30,45,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the load on a small village line at '+AT()+': '+n+' kW.'}; });
S('13·eng11.s_heat','13·eng11','degrees','a workshop below its set heat',()=>{ const n=pk([20,30,36,37,40]), w=pk(WHO); return {v:Q(n),story:w+' checks a heat detector at '+AT()+': the air is '+n+' degrees below its set heat.'}; });
