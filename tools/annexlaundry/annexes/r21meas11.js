/* 21·meas11 How Do You See the Frequencies in a Signal? (measuring instruments, rung 21). Techniques: swept-window, window-width,
   noise-floor, network-analyser, known-end, echo-timing. Numbers only from the page: a window at 10.7 MHz, a sweep tone less 10.7 shown,
   the second answer at the sweep tone plus 10.7; sweep time T ≥ k S / B², k about 2 to 3 (2.5 used), S = 1 MHz and B = 10 kHz give 25 ms;
   the floor rises ten times the log of the window width in hertz; a return share of size 0.1 sends back 0.1² = 1 per cent of the power;
   lag = 2πfτ, 0.6π over 10 MHz is 30 ns; reading = leak + scale × true share, 0.22 = 0.03 + 0.95 × 0.2; cable speed 0.66 of light’s,
   about 2 × 10⁸ m/s, 150 ns gives 15 m; R = Z₀ (1 + Γ)/(1 − Γ), the trace at (1 + Γ) times the step. Other widths, spans, shares,
   leaks, scales, speeds and traces are cases.
   No link of its own for the dBm level of the floor (−174 dBm and its sums are below nothing) nor for correcting a tone near the floor
   (powers like 10^−10.7 are not exact). */
//@nl
const W3_r21meas11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas11=v=>v&&sm(v)&&v.p>0?v:null;
const WIN_r21meas11=Q(107,10);
/* swept-window: the screen shows the sweep tone less the window's frequency */
nl('21·meas11.shown',{cite:'the swept-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a spectrum analyser keeps only what falls in a fixed narrow window at 10.7 MHz after its mixer, and its sweep tone stands at '+nm+' MHz; give the frequency it reads at that moment, in MHz',
  f:x=>qpos(x)&&qlt(WIN_r21meas11,x)&&qlt(x,Q(1000))?R_r21meas11(qsub(x,WIN_r21meas11)):null,
  w:x=>W3_r21meas11(qsub(x,WIN_r21meas11),[['the window’s frequency is added, which gives the second answer, not the one shown',qa(x,WIN_r21meas11)],['the sweep tone is read as the frequency itself',x],['the window is taken off twice',qsub(x,qm(Q(2),WIN_r21meas11))]]),
  ln:(x,p,r)=>'f = f_s − 10.7 = '+qs(x)+' − 10.7 = '+r});
/* swept-window: the second answer lies twice the window's frequency above the frequency shown */
nl('21·meas11.image',{cite:'the swept-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a spectrum analyser with its window at 10.7 MHz and no filter before its mixer shows a peak at '+nm+' MHz; the sweep tone then stands 10.7 above it, and a tone 10.7 above the sweep tone passes too: give that second frequency, in MHz',
  f:x=>qpos(x)&&qlt(x,Q(900))?R_r21meas11(qa(x,qm(Q(2),WIN_r21meas11))):null,
  w:x=>W3_r21meas11(qa(x,qm(Q(2),WIN_r21meas11)),[['the sweep tone itself is given',qa(x,WIN_r21meas11)],['the second answer is put below the shown frequency',qsub(x,WIN_r21meas11)],['the peak is taken for its double, as a second tone at twice the frequency',qm(Q(2),x)]]),
  ln:(x,p,r)=>'f_s = '+qs(x)+' + 10.7, second answer = f_s + 10.7 = '+qs(x)+' + 21.4 = '+r});
/* window-width: a window n times narrower makes the sweep n² times slower */
nl('21·meas11.narrow',{cite:'the window-width technique',mk:()=>({n:pick([2,3,4,10])}),
  say:(p,x,nm)=>'a swept analyser takes '+nm+' seconds over its span; the window is made '+p.n+' times narrower, same span: give the least sweep time now, in seconds',
  f:(x,p)=>qpos(x)?R_r21meas11(qm(x,Q(p.n*p.n))):null,
  w:(x,p)=>W3_r21meas11(qm(x,Q(p.n*p.n)),[['the time is taken to grow only as the narrowing',qm(x,Q(p.n))],['a narrower window is taken to sweep faster',qd(x,Q(p.n*p.n))],['the narrowing is cubed',qm(x,Q(p.n*p.n*p.n))]]),
  ln:(x,p,r)=>'T goes as 1/B²: '+qs(x)+' × '+p.n+'² = '+r});
/* network-analyser: a return share of size r sends back r² of the power, as a percentage */
nl('21·meas11.back',{cite:'the network-analyser technique',mk:()=>({}),
  say:(p,x,nm)=>'a network analyser reads a return share of size '+nm+' on an aerial, a voltage share; give the percentage of the power sent in that comes back',
  f:x=>qpos(x)&&qlt(x,Q(1))?R_r21meas11(qm(Q(100),qm(x,x))):null,
  w:x=>W3_r21meas11(qm(Q(100),qm(x,x)),[['the voltage share is read as the power share',qm(Q(100),x)],['the power that goes in is given instead',qsub(Q(100),qm(Q(100),qm(x,x)))],['the share is doubled, not squared',qm(Q(200),x)]]),
  ln:(x,p,r)=>'power back = '+qs(x)+'² = '+r+' per cent'});
/* network-analyser: the delay is the rise in lag over 2π times the rise in frequency */
nl('21·meas11.delay',{cite:'the network-analyser technique',mk:()=>({df:pick([5,10,20,25])}),
  say:(p,x,nm)=>'the lag of a filter’s through share grows by '+nm+' times π radians over '+p.df+' MHz of sweep; the delay is that growth over 2π times the change in frequency: give the delay in nanoseconds',
  f:(x,p)=>qpos(x)?R_r21meas11(qd(qm(x,Q(500)),Q(p.df))):null,
  w:(x,p)=>W3_r21meas11(qd(qm(x,Q(500)),Q(p.df)),[['the 2 of 2π is left out',qd(qm(x,Q(1000)),Q(p.df))],['the delay is halved as if the wave went there and back',qd(qm(x,Q(250)),Q(p.df))],['the change in frequency is put on top',qd(qm(Q(500),Q(p.df)),x)]]),
  ln:(x,p,r)=>'τ = '+qs(x)+'π ÷ (2π × '+p.df+' MHz) = '+qs(x)+' ÷ '+(2*p.df)+' µs = '+r+' ns'});
/* known-end: the true share is the reading less the leak, over the scale (all in thousandths) */
nl('21·meas11.part',{cite:'the known-end technique',mk:()=>pick([[10,Q(4,5)],[20,Q(9,10)],[30,Q(3,4)],[50,Q(1,2)],[40,Q(4,5)],[20,Q(3,4)]]),
  say:(p,x,nm)=>'an analyser’s known ends give a leak of '+p[0]+' thousandths and a scale of '+qs(p[1])+'; a part reads '+nm+' thousandths: give its true return share, in thousandths',
  f:(x,p)=>qpos(x)&&qlt(Q(p[0]),x)?R_r21meas11(qd(qsub(x,Q(p[0])),p[1])):null,
  w:(x,p)=>W3_r21meas11(qd(qsub(x,Q(p[0])),p[1]),[['the leak is taken off but the scale not divided out',qsub(x,Q(p[0]))],['the scale is divided out but the leak left in',qd(x,p[1])],['the scale is multiplied in, not divided out',qm(qsub(x,Q(p[0])),p[1])]]),
  ln:(x,p,r)=>'Γ = (m − D) ÷ T = ('+qs(x)+' − '+p[0]+') ÷ '+qs(p[1])+' = '+r});
sd('21·meas11.counts','21·meas11','sweep tones, shares and readings',()=>pick([pick([Q(607,10),Q(1107,10),Q(307,10),Q(507,10)]),pick([50,60,100,25]),pick([Q(1,10),Q(1,5),Q(1,2),Q(3,10),Q(2,5)]),pick([Q(3,5),Q(2,5),2,3]),pick([220,110,190,300]),pick([1,2,3,6])]));
//@st
const OK_r21meas11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas11=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas11=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21meas11(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const QF_r21meas11=v=>v.p/v.q;
/* window-width: a span in hertz to the least sweep time, k S / B² */
const F_r21meas11_sweep=(p,x)=>qm(x,qd(p.k,Q(p.B*p.B))),
  W_r21meas11_sweep=(p,x)=>V_r21meas11(F_r21meas11_sweep(p,x),'seconds',[[qm(x,qd(p.k,Q(p.B))),'the width is not squared'],[qd(x,Q(p.B*p.B)),'the factor k is left out, as if one beat were enough'],[qm(x,qd(p.k,Q(p.B*p.B*10))),'the width is taken ten times too wide']]);
T('21·meas11.sweep','21·meas11','hertz','seconds','the window-width technique',
  q=>q&&q.v&&QF_r21meas11(q.v)>=1000&&QF_r21meas11(q.v)<=1e9?P_r21meas11(q,[[100,Q(5,2)],[1000,Q(5,2)],[10000,Q(5,2)],[100000,Q(5,2)],[1000,Q(2)],[10000,Q(2)],[1000,Q(3)],[10000,Q(3)],[300,Q(3)]].filter(([B])=>QF_r21meas11(q.v)>=10*B).map(([B,k])=>({B,k})),F_r21meas11_sweep,W_r21meas11_sweep,'seconds'):null,
  p=>'that is the span a spectrum analyser sweeps with a window '+p.B.toLocaleString('en-US')+' Hz wide; each frequency must sit in the window about '+qs(p.k)+' over the width, so the sweep takes at least '+qs(p.k)+' times the span over the width squared: find that least sweep time in seconds',
  F_r21meas11_sweep,W_r21meas11_sweep);
/* noise-floor: a window width in hertz to the decibels the floor rose when the window was widened to it by a power of ten */
const F_r21meas11_floor=(p,x)=>Q(10*p.k),
  W_r21meas11_floor=(p,x)=>V_r21meas11(Q(10*p.k),'decibels',[[Q(p.k),'the ten in front of the log is left off'],[Q(20*p.k),'twenty times the log is taken, as for a voltage share'],[Q(10*(p.k+1)),'the digits of the ratio are counted, not its zeros']]);
T('21·meas11.floor','21·meas11','hertz','decibels','the noise-floor technique',
  (q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ks=[1,2,3].filter(k=>{ const b=qd(q.v,Q(Math.pow(10,k))); return b.q===1&&b.p>=1; }); if(!ks.length) return null; const k=pk(ks); return {k,b:qd(q.v,Q(Math.pow(10,k)))}; },
  p=>'that is the width of an analyser’s window, widened to it from '+qs(p.b)+' Hz; warm parts make the same noise power in each hertz, so the floor rises ten times the log of the widths’ ratio: find that rise of the floor in decibels',
  F_r21meas11_floor,W_r21meas11_floor);
/* echo-timing: an echo time to the distance of the change along the cable, the speed times the time over two */
const F_r21meas11_echo=(p,x)=>qm(x,qd(qm(Q(3),p.s),Q(20))),
  W_r21meas11_echo=(p,x)=>V_r21meas11(F_r21meas11_echo(p,x),'metres',[[qm(x,qd(qm(Q(3),p.s),Q(10))),'the time is not halved, though the echo goes there and back'],[qm(x,Q(3,20)),'light’s own speed is used, not the cable’s'],[qm(x,qd(qm(Q(3),p.s),Q(40))),'the time is halved twice']]);
T('21·meas11.echo','21·meas11','nanoseconds','metres','the echo-timing technique',
  q=>q&&q.v&&QF_r21meas11(q.v)>=5&&QF_r21meas11(q.v)<=20000?P_r21meas11(q,[Q(2,3),Q(4,5),Q(2,3)].map(s=>({s})),F_r21meas11_echo,W_r21meas11_echo,'metres'):null,
  p=>'that is the time a reflectometer’s step takes to come back from a change along a cable whose speed is '+qs(p.s)+' of light’s 300 million metres a second; the distance is the speed times the time over two: find the distance to the change in metres',
  F_r21meas11_echo,W_r21meas11_echo);
/* echo-timing: a cable's line resistance to the resistance at a change, from the trace's step, R = Z₀ a / (2 − a) with a = 1 + Γ */
const F_r21meas11_fault=(p,x)=>qm(x,qd(p.a,qsub2_r21meas11(Q(2),p.a))),
  qsub2_r21meas11=(a,b)=>qa(a,qn(b)),
  W_r21meas11_fault=(p,x)=>V_r21meas11(F_r21meas11_fault(p,x),'ohms',[[qm(x,p.a),'the trace’s height is taken as the resistance ratio'],[qm(x,qd(qsub2_r21meas11(Q(2),p.a),p.a)),'the ratio is turned upside down'],[qm(x,qsub2_r21meas11(p.a,Q(1))),'the return share itself is taken as the ratio'],[qm(x,qa(p.a,Q(1))),'the trace and the step are added']]);
T('21·meas11.fault','21·meas11','ohms','ohms','the echo-timing technique',
  (q,c)=>q&&q.v&&QF_r21meas11(q.v)>=1&&QF_r21meas11(q.v)<=1000?P_r21meas11(q,[Q(3,2),Q(4,3),Q(6,5),Q(2,3),Q(8,5),Q(1,2)].map(a=>({a})),F_r21meas11_fault,W_r21meas11_fault,'ohms'):null,
  p=>'that is a cable’s line resistance, and a reflectometer’s trace settles at '+qs(p.a)+' of the step where the cable meets a change; the trace is 1 + Γ times the step and the resistance there is the line resistance times (1 + Γ) over (1 − Γ): find the resistance at the change in ohms',
  F_r21meas11_fault,W_r21meas11_fault);
//@src
S('21·meas11.s_echo','21·meas11','nanoseconds','an echo down a cable',()=>{ const n=pk([30,60,75,90,120,150,300,450]), w=pk(WHO); return {v:Q(n),story:w+' sends a sharp step down a weak aerial cable at '+AT()+': an echo comes back after '+n+' nanoseconds.'}; });
S('21·meas11.s_span','21·meas11','hertz','a span on an analyser',()=>{ const n=pk([[1,'1 MHz'],[2,'2 MHz'],[5,'5 MHz'],[10,'10 MHz'],[100,'100 MHz']]), w=pk(WHO); return {v:Q(n[0]*1000000),story:w+' sets a spectrum analyser at '+AT()+' to sweep a span of '+n[1]+'.'}; });
S('21·meas11.s_line','21·meas11','ohms','a test cable',()=>{ const n=pk([50,50,75]), w=pk(WHO); return {v:Q(n),story:w+' picks up a test cable at '+AT()+' marked with a line resistance of '+n+' ohms.'}; });
