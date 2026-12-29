/* 21·phys7 How Do Sine Waves Add, Multiply and Average? (physics, rung 21). Techniques: peak-ratio, band-check, swing-figure,
   drawbar, mixing, outline-power, taking-turns, sum-difference. Numbers only from the page: pulses on a share D have mean square D
   times the peak squared, peak ratio 1 ÷ √D; up frequency over across = touches on the top over touches on the side; a drawbar of
   footage F sounds 8 ÷ F times the note (16, 5⅓, 8, 4, 2⅔, 2, 1⅗, 1⅓, 1); the difference of two frequencies is heard, the dividing
   detector gives one swing for every ten; a sine's mean power is peak² ÷ 2R (50 V into 50 Ω: 25 W), fully swelled its outline peak
   power is 4 times and its mean 1½ times; frames more than twice the fastest swing, slots = frames × (channels + 1); L = ((L + R) +
   (L − R)) ÷ 2. Shares D of 1/4, 1/9, 1/16, 1/25, 1/100 and the other touches and tunings are made-up exact cases.
   No link: the band check answers yes or no, not an amount; an averaging meter's 1.11 and a tonewheel's cents carry π and twelfth
   roots of two; the sine of an ellipse's lag is read straight off as its crossing over its height, a read, not a step. */
//@nl
const W3_r21phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const isq_r21phys7=n=>{ const s=Math.round(Math.sqrt(n)); return n>0&&s*s===n?s:null; };
/* peak-ratio: pulses on one cycle in n (a share 1/n) have peak ratio √n, exact when n is a square */
nl('21·phys7.ratio',{cite:'the peak-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a supply sends pulses that are on for one part in '+nm+' of each cycle and off for the rest; give their peak ratio, the peak over the heating value',
  f:x=>{ const n=wh(x); if(!(n>=4)) return null; const s=isq_r21phys7(n); return s?Q(s):null; },
  w:x=>{ const n=wh(x), s=isq_r21phys7(n)||1; return W3_r21phys7(Q(s),[['the square root is not taken',n],['the ratio is turned over, heating value over peak',Q(1,s)],['the root is halved, as if the pulses were a sine',Q(s,2)],['the share is doubled before the root, as for there and back',null]]); },
  ln:(x,p,r)=>'peak ratio = 1 ÷ √(1/'+qs(x)+') = √'+qs(x)+' = '+r});
/* swing-figure: up frequency over across = touches on the top over touches on the side */
nl('21·phys7.touch',{cite:'the swing-figure technique',mk:()=>({s:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a figure drawn by one signal across and another up touches its top '+nm+' times and its side '+p.s+' time'+(p.s===1?'':'s')+'; give the up frequency over the across frequency',
  f:(x,p)=>{ const t=wh(x); if(!(t>0)||t>24||t===p.s) return null; return Q(t,p.s); },
  w:(x,p)=>W3_r21phys7(Q(x.p,p.s),[['the side and top are swapped',Q(p.s,x.p)],['the touches are added',x.p+p.s],['the top touches alone are given',x.p],['the touches are taken off each other',x.p-p.s],['the touches are multiplied',x.p*p.s]]),
  ln:(x,p,r)=>'up ÷ across = '+qs(x)+' ÷ '+p.s+' = '+r});
/* drawbar: a drawbar of footage F sounds 8 ÷ F times the note */
nl('21·phys7.multiple',{cite:'the drawbar technique',mk:()=>({}),
  say:(p,x,nm)=>'an organ drawbar is marked '+nm+' feet, and an 8-foot pipe sounds the note itself, a pipe half as long twice its frequency; give the multiple of the note’s frequency it adds',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||qe(x,Q(8))) return null; const r=qd(Q(8),x); return ok_r21phys7(r)&&r.p<=16*r.q?r:null; },
  w:x=>W3_r21phys7(qd(Q(8),x),[['the footage is put over 8',qd(x,Q(8))],['the frequency is taken to grow with the pipe’s length',qd(x,Q(8))],['16 feet is taken as the note',qd(Q(16),x)],['4 feet is taken as the note',qd(Q(4),x)]]),
  ln:(x,p,r)=>'multiple = 8 ÷ '+qs(x)+' = '+r});
/* mixing: a call at a thousand hertz times a tuned sine at t thousand hertz is heard at the difference */
nl('21·phys7.mix',{cite:'the mixing technique',mk:()=>({t:pick([5,10,20,25,30,40,45])}),
  say:(p,x,nm)=>'a bat detector multiplies a call at '+nm+' thousand hertz by its own sine tuned to '+p.t+' thousand hertz and keeps the difference; give the pitch heard, in thousand hertz',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||!(x.p>p.t*x.q)) return null; const r=qa(x,Q(-p.t)); return ok_r21phys7(r)?r:null; },
  w:(x,p)=>W3_r21phys7(qa(x,Q(-p.t)),[['the sum is kept, not the difference',qa(x,Q(p.t))],['the half of the identity is taken as a halving of the pitch',qd(qa(x,Q(-p.t)),Q(2))],['the call is taken to be heard as it is',x]]),
  ln:(x,p,r)=>'heard = '+qs(x)+' − '+p.t+' = '+r});
/* outline-power: a sine swelled fully by a voice: outline peak power 4 times its resting power, mean power 1½ times */
nl('21·phys7.swell',{cite:'the outline-power technique',mk:()=>pick([{k:'outline peak power',r:Q(4)},{k:'mean power',r:Q(3,2)}]),
  say:(p,x,nm)=>'a radio’s steady sine has a mean power of '+nm+' watts, and a voice then swells its size from nothing up to twice its resting size; give its '+p.k+' in watts',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p.r); return ok_r21phys7(r)?r:null; },
  w:(x,p)=>W3_r21phys7(qm(x,p.r),p.r.p===4?[['the size is doubled but not squared',qm(x,Q(2))],['the mean power is given instead',qm(x,Q(3,2))],['the resting power is given',x]]:[['the outline peak power is given instead',qm(x,Q(4))],['only one side sine’s quarter is added',qm(x,Q(5,4))],['the side sines are taken at half the power each',qm(x,Q(2))]]),
  ln:(x,p,r)=>p.k+' = '+qs(p.r)+' × '+qs(x)+' = '+r});
/* taking-turns: frames must be more than twice the fastest swing; the fewest whole frames a second */
nl('21·phys7.frames',{cite:'the taking-turns technique',mk:()=>({}),
  say:(p,x,nm)=>'the readings on a link taken in turn swing at most '+nm+' times a second; give the fewest whole frames a second that sample each more than twice as often',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=Math.floor(2*x.p/x.q)+1; return r<=999?Q(r):null; },
  w:x=>W3_r21phys7(Q(Math.floor(2*x.p/x.q)+1),[['exactly twice is taken as enough',qm(x,Q(2))],['once a swing is taken as enough',x],['four times is taken',qm(x,Q(4))]]),
  ln:(x,p,r)=>'more than 2 × '+qs(x)+' = '+qs(qm(x,Q(2)))+', so '+r});
/* sum-difference: L = (sum + difference) ÷ 2 */
nl('21·phys7.left',{cite:'the sum-difference technique',mk:()=>({d:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a station sends the sum of its left and right signals, '+nm+', and their difference, left less right, '+p.d+'; give the left signal',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||!(x.p>p.d*x.q)) return null; const r=qd(qa(x,Q(p.d)),Q(2)); return ok_r21phys7(r)?r:null; },
  w:(x,p)=>W3_r21phys7(qd(qa(x,Q(p.d)),Q(2)),[['the sum and difference are added but not halved',qa(x,Q(p.d))],['the right signal is given',qd(qa(x,Q(-p.d)),Q(2))],['the sum is halved alone',qd(x,Q(2))]]),
  ln:(x,p,r)=>'L = ('+qs(x)+' + '+p.d+') ÷ 2 = '+r});
sd('21·phys7.counts','21·phys7','wave readings: shares, touches, footages, powers and sums',()=>pick([pick([4,9,16,25,100]),pick([1,2,3,4,5,6]),pick([16,Q(16,3),4,Q(8,3),2,Q(8,5),Q(4,3),1]),pick([46,48,50,55]),pick([10,20,25,40])]));
//@st
const OK_r21phys7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys7=a=>a.p/a.q;
/* peak-ratio: the peak of pulses on a share D to their heating value, peak × √D */
T('21·phys7.heat','21·phys7','volts','volts','the peak-ratio technique',
  q=>{ const c=pk([[Q(1,4),Q(1,2),'a quarter'],[Q(1,9),Q(1,3),'a ninth'],[Q(1,16),Q(1,4),'a sixteenth'],[Q(1,25),Q(1,5),'a twenty-fifth'],[Q(1,100),Q(1,10),'a hundredth']].filter(c=>F_r21phys7(q.v)>=1&&F_r21phys7(q.v)<=1000&&OK_r21phys7(qm(q.v,c[1]),'volts'))); return c?{D:c[0],r:c[1],s:c[2]}:null; },
  p=>'that is the peak of pulses that are on for '+p.s+' of each cycle and off for the rest; their mean square is that share times the peak squared, and the heating value is its square root: find the heating value in volts',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r21phys7(qm(x,p.r),'volts',[[qm(x,p.D),'the square root of the share is not taken'],[qd(x,p.r),'the peak is divided by the root, not multiplied'],[qd(x,Q(2)),'a sine’s rule is used'],[x,'the peak is taken as the heating value']]));
/* swing-figure: the across signal's frequency to the up signal's, times top touches over side touches */
T('21·phys7.figure','21·phys7','hertz','hertz','the swing-figure technique',
  q=>{ const c=pk([[3,2],[2,1],[1,2],[3,1],[4,3],[5,4],[2,3],[1,3],[3,4],[5,2]].filter(([a,b])=>F_r21phys7(q.v)>=10&&F_r21phys7(q.v)<=5000&&OK_r21phys7(qm(q.v,Q(a,b)),'hertz'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the frequency of the signal drawn across a screen against another drawn up; the figure touches its top '+p.a+' time'+(p.a===1?'':'s')+' and its side '+p.b+' time'+(p.b===1?'':'s')+': find the up signal’s frequency in hertz',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r21phys7(qm(x,Q(p.a,p.b)),'hertz',[[qm(x,Q(p.b,p.a)),'the top and side touches are swapped'],[qm(x,Q(p.a)),'the top touches alone are used'],[qm(x,Q(p.a+p.b)),'the touches are added']]));
/* drawbar: the note's frequency to the frequency a drawbar of footage F adds, 8 ÷ F times */
T('21·phys7.bar','21·phys7','hertz','hertz','the drawbar technique',
  q=>{ const c=pk([['16',Q(1,2)],['5⅓',Q(3,2)],['4',Q(2)],['2⅔',Q(3)],['2',Q(4)],['1⅗',Q(5)],['1⅓',Q(6)],['1',Q(8)]].filter(([s,k])=>F_r21phys7(q.v)>=30&&F_r21phys7(q.v)<=2000&&OK_r21phys7(qm(q.v,k),'hertz'))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the frequency of a note played on an organ with drawbars; an 8-foot pipe sounds the note itself and a pipe half as long twice it, so the '+p.s+'-foot drawbar adds a sine at 8 over its footage times the note: find that frequency in hertz',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21phys7(qm(x,p.k),'hertz',[[qd(x,p.k),'the footage is put over 8, as if longer pipes sounded higher'],[qm(x,qm(p.k,Q(2))),'16 feet is taken as the note'],[qm(x,qd(p.k,Q(2))),'4 feet is taken as the note']]));
/* mixing: the dividing detector gives one swing for every ten of the call */
T('21·phys7.divide','21·phys7','hertz','hertz','the mixing technique',
  q=>F_r21phys7(q.v)>=1000&&F_r21phys7(q.v)<=999999&&OK_r21phys7(qd(q.v,Q(10)),'hertz')?{}:null,
  ()=>'that is the pitch of a bat’s call, brought into hearing by a detector that counts the call’s crossings of zero and gives one swing for every ten: find the pitch heard, in hertz',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V_r21phys7(qd(x,Q(10)),'hertz',[[qm(x,Q(10)),'the ten is multiplied, not divided'],[qd(x,Q(20)),'each swing is taken as two crossings and halved again'],[qd(x,Q(100)),'the slowing detector’s ten is taken on top of the dividing one']]));
/* outline-power: a sine's peak to its mean power into R ohms, peak² ÷ 2R */
T('21·phys7.mean','21·phys7','volts','watts','the outline-power technique',
  (q,c)=>{ const R=pk([50,75,25,100,8].filter(R=>F_r21phys7(q.v)>=1&&F_r21phys7(q.v)<=1000&&OK_r21phys7(qd(qm(q.v,q.v),Q(2*R)),'watts'))); return R?{R}:null; },
  p=>'that is the peak of a steady sine sent into a '+p.R+' Ω aerial, whose mean power is the peak squared over twice the resistance: find the mean power in watts',
  (p,x)=>qd(qm(x,x),Q(2*p.R)),
  (p,x)=>V_r21phys7(qd(qm(x,x),Q(2*p.R)),'watts',[[qd(qm(x,x),Q(p.R)),'the 2 is left out, as for a steady voltage'],[qd(x,Q(2*p.R)),'the peak is not squared'],[qd(qm(x,x),Q(4*p.R)),'the 2 is squared with the peak']]));
/* taking-turns: frames a second to slots a second, frames × (channels + 1) */
T('21·phys7.slots','21·phys7','hertz','samples a second','the taking-turns technique',
  q=>{ const n=pk([2,3,4,5,6,8].filter(n=>F_r21phys7(q.v)>=1&&F_r21phys7(q.v)<=5000&&Number.isInteger(F_r21phys7(q.v))&&OK_r21phys7(qm(q.v,Q(n+1)),'samples a second'))); return n?{n}:null; },
  p=>'that is the frame rate of a link that sends '+p.n+' slow channels in turn, each frame a marker and one reading from every channel: find the slots a second, readings and markers, in samples a second',
  (p,x)=>qm(x,Q(p.n+1)),
  (p,x)=>V_r21phys7(qm(x,Q(p.n+1)),'samples a second',[[qm(x,Q(p.n)),'the marker is forgotten'],[qm(x,Q(2*(p.n+1))),'the frames are doubled again for the sampling rule'],[qa(x,Q(p.n+1)),'the slots in a frame are added, not multiplied']]));
//@src
S('21·phys7.s_peak','21·phys7','volts','a pulse supply',()=>{ const n=pk([10,12,20,24,30,50,100]), w=pk(WHO); return {v:Q(n),story:w+' sets a bench supply at '+AT()+' to send pulses with a peak of '+n+' volts.'}; });
S('21·phys7.s_note','21·phys7','hertz','a note on an organ',()=>{ const n=pk([110,120,220,240,330,440]), w=pk(WHO); return {v:Q(n),story:w+' plays a note at '+AT()+' on an organ with drawbars: '+n+' hertz.'}; });
