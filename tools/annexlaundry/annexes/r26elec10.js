/* 26·elec10 How Does a Radio Pick Out One Station? (electrical engineering, rung 26). Techniques: stagger, feedback, grow-and-quench,
   down-mix, outline, pace-to-voltage, counting, step-and-wrap. Numbers only from the page: two stages pulled half a band each way pass
   4/(4 + x⁴); feedback cancelling R_f of R narrows the band by R/(R − R_f) (Q = 50 to 500 at R_f = 0.9R); a 455 kHz middle pace lets
   a station 2 × 455 kHz up land there too (1000 and 1910 kHz); RC = 10 kΩ × 2 nF = 20 μs; N = BP + A with A the remainder by P,
   every N from P(P − 1) up (P = 10: 1009 = 100 × 10 + 9); a step M on an n-place counter makes M f_c / 2ⁿ; a loop gain k leaves a
   drift 1/(1 + k). Other stations, loop gains, clocks and resistors are made-up cases.
   No link: grow-and-quench times go as logs of the signal and never come out exact; the pace-to-voltage curve 4x/(4 + x⁴) is exact
   only at x = 1 and 2, so its link is the drift-cutting loop instead. */
//@nl
const W_r26elec10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stagger: at a detune of x half bands a staggered pair passes 4/(4 + x⁴), so it is (4 + x⁴)/4 times below the centre */
nl('26·elec10.stagger',{cite:'the stagger technique',mk:()=>({}),
  say:(p,x,nm)=>'two tuned stages pulled half a band each way pass a share 4/(4 + x⁴) of the power, where x is the detune in half bands; at a detune of '+nm+' half bands, give how many times smaller the share is than at the centre',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=5?Q(4+n*n*n*n,4):null; },
  w:x=>{ const n=wh(x); return W_r26elec10(Q(4+n*n*n*n,4),[['the two stages are taken as tuned alike, so (1 + x²)² is used',(1+n*n)*(1+n*n)],['one stage alone is used, 1 + x²',1+n*n],['the 4 that scales the centre to 1 is left out',4+n*n*n*n],['x² is used in place of x⁴',Q(4+n*n,4)]]); },
  ln:(x,p,r)=>'(4 + '+qs(x)+'⁴) ÷ 4 = '+r});
/* feedback: feedback in step cancelling a share s of R multiplies Q by 1/(1 − s) */
nl('26·elec10.regen',{cite:'the feedback technique',mk:()=>pick([{s:Q(1,2)},{s:Q(3,4)},{s:Q(4,5)},{s:Q(9,10)},{s:Q(2,3)}]),
  say:(p,x,nm)=>'a tuned circuit has Q = '+nm+', and feedback in step with its current acts as a resistance below zero that cancels '+qs(p.s)+' of its resistance; give the new Q',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W_r26elec10(qd(x,qsub(Q(1),p.s)),[['the feedback is taken to widen the band, so Q is multiplied by what is left',qm(x,qsub(Q(1),p.s))],['the cancelled share is added to Q as a share',qm(x,qa(Q(1),p.s))],['Q is divided by the cancelled share, not by what is left',qd(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.s)+') = '+r});
/* counting: N = BP + A, so A is the remainder of N by P */
nl('26·elec10.prescale',{cite:'the counting technique',mk:()=>({P:pick([8,10,12])}),
  say:(p,x,nm)=>'a fast divider divides by '+p.P+' or by '+(p.P+1)+', and a slow counter sets it to '+(p.P+1)+' for A of every B rollovers, so it divides by BP + A; the whole ratio wanted is '+nm+': give A',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.P*(p.P-1)&&n%p.P!==0?Q(n%p.P):null; },
  w:(x,p)=>{ const n=wh(x), a=n%p.P, b=(n-a)/p.P; return W_r26elec10(Q(a),[['B, the count of the slow counter, is given instead',b],['the remainder is counted down from the top',p.P-a],['the remainder is taken by P + 1',n%(p.P+1)],['the quotient by P + 1 is given',Math.floor(n/(p.P+1))]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=n%p.P; return qs(x)+' = '+((n-a)/p.P)+' × '+p.P+' + '+r; }});
/* step-and-wrap: a step M on a 12-place counter clocked at c makes M c / 4096, good only below half the clock */
nl('26·elec10.dds',{cite:'the step-and-wrap technique',mk:()=>({c:pick([1024,2048,3072,6144])}),
  say:(p,x,nm)=>'a counter of 12 binary places wraps round at 4,096, and each tick of a '+p.c.toLocaleString('en-US')+' Hz clock adds a step M = '+nm+', the count read as a share of a turn through a table of sines; give the pace of the sine it makes, in hertz',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.c<4096*p.c/2?Q(n*p.c,4096):null; },
  w:(x,p)=>{ const n=wh(x); return W_r26elec10(Q(n*p.c,4096),[['the wrap at 4,096 is left out',n*p.c],['the counter is taken to wrap at 2¹¹',Q(n*p.c,2048)],['the counter is taken to wrap at 2¹³',Q(n*p.c,8192)],['the step is divided into the clock',Q(p.c,n)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.c+' ÷ 4096 = '+r});
/* pace-to-voltage: fed back to the oscillator with a loop gain k, the drift is cut to 1/(1 + k) */
nl('26·elec10.afc',{cite:'the pace-to-voltage technique',mk:()=>({k:pick([1,2,3,4,9,11])}),
  say:(p,x,nm)=>'a receiver’s oscillator would drift '+nm+' kHz as it warms; the slow output of its pace-to-voltage detector is fed back to nudge it with a loop gain of '+p.k+'; give the drift that is left, in kHz',
  f:(x,p)=>qpos(x)?qd(x,Q(1+p.k)):null,
  w:(x,p)=>W_r26elec10(qd(x,Q(1+p.k)),[['the drift is divided by k, not 1 + k',qd(x,Q(p.k))],['the part taken away is given, not the part left',qm(x,Q(p.k,1+p.k))],['the drift is multiplied by the loop gain',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+p.k+') = '+r});
sd('26·elec10.counts','26·elec10','detunes, Qs, whole ratios and steps',()=>pick([pick([1,2,3,4,5]),pick([20,30,50,60,100]),pick([95,101,103,109,123,250,1009]),pick([1,2,3,5,10,12,40])]));
//@st
const SI_r26elec10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec10=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec10(v);
const V_r26elec10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* down-mix: a station at f with a 455 kHz middle pace, oscillator above, lets in a far station at f + 2 × 455 */
T('26·elec10.image','26·elec10','kilohertz','kilohertz','the down-mix technique',
  (q,c)=>q.v.q===1&&qf(q.v)>=100&&qf(q.v)<=30000&&OK_r26elec10(qa(q.v,Q(910)))?{}:null,
  ()=>'that is the pace of a station a receiver is tuned to, its oscillator set 455 kHz above it to shift the station down to a middle pace of 455 kHz; a station twice the middle pace further up lands on the middle pace from the far side: find the pace of that far station in kilohertz',
  (p,x)=>qa(x,Q(910)),
  (p,x)=>V_r26elec10(qa(x,Q(910)),[[qa(x,Q(455)),'the oscillator’s own pace is given'],[qa(x,Q(-910)),'the far side is looked for below the station'],[qa(x,Q(1820)),'twice the middle pace is doubled again'],[Q(910),'only the gap is given']]),{par:1});
/* outline: a drain resistor of R kΩ on a store of C nF gives RC in microseconds */
T('26·elec10.rc','26·elec10','kilohms','microseconds','the outline technique',
  q=>{ const C=pk([1,2,5,10].filter(C=>qf(q.v)<=500&&OK_r26elec10(qm(q.v,Q(C))))); return C?{C}:null; },
  p=>'that is the resistor that drains a diode detector’s store of '+p.C+' nF between the peaks of a swelling wave; RC must be long against the carrier’s period and short against the sound’s: find RC in microseconds',
  (p,x)=>qm(x,Q(p.C)),
  (p,x)=>V_r26elec10(qm(x,Q(p.C)),[[qm(x,Q(p.C*1000)),'nanofarads are read as microfarads'],[qd(x,Q(p.C)),'the resistance is divided by the store'],[qm(x,Q(p.C,1000)),'the kilo of the kilohms is left out']]));
//@src
S('26·elec10.s_station','26·elec10','kilohertz','a medium wave station',()=>{ const n=pk([590,690,790,990,1090,1190,1290,1490]), w=pk(WHO); return {v:Q(n),story:w+' tunes a set at '+AT()+' to a medium wave station at '+n.toLocaleString('en-US')+' kHz.'}; });
S('26·elec10.s_drain','26·elec10','kilohms','a detector’s drain resistor',()=>{ const n=pk([5,10,20,40,50]), w=pk(WHO); return {v:Q(n),story:w+' fits a drain resistor of '+n+' kΩ across a detector’s store at '+AT()+'.'}; });
